// Himplant BI export (contract v1): request authentication and response shaping.
// Runtime-neutral (no Deno APIs) so the exact contract is covered by vitest.
// This module never logs or returns the token or any source record.

export const BI_EXPORT_TOKEN_ENV = "HBI_SECUREPAY_EXPORT_TOKEN";
export const BI_EXPORT_RPC = "hbi_securepay_export_v1";
export const BI_EXPORT_CONTRACT_VERSION = "1";

/** A configured token shorter than this is treated as not configured. */
export const MIN_TOKEN_LENGTH = 32;
/** Explicit snapshot limits. Exceeding one fails the request; it never truncates. */
export const MAX_ENROLLMENTS = 50_000;
export const MAX_EVENTS = 500_000;
export const MAX_PAYLOAD_BYTES = 32 * 1024 * 1024;
/**
 * How long to wait for the database response. This aborts the request only: it
 * does not cancel the query in PostgreSQL (the function's statement_timeout is
 * meant to) and does not bound the synchronous projection/serialization after.
 */
export const SNAPSHOT_TIMEOUT_MS = 20_000;

export const ENROLLMENT_FIELDS = [
  "enrollment_id",
  "zoho_module",
  "zoho_record_id",
  "status",
  "amount_cents",
  "currency",
  "payment_method_type",
  "created_at",
  "updated_at",
  "expires_at",
  "opened_at",
  "processing_at",
  "paid_at",
  "failed_at",
  "expired_at",
  "refunded_at",
  "extracted_at",
  "surgeon_id",
] as const;

export const EVENT_FIELDS = [
  "event_id",
  "enrollment_id",
  "event_type",
  "created_at",
  "extracted_at",
] as const;

type Row = Record<string, unknown>;

export interface BiSnapshot {
  extracted_at: string;
  enrollment_count: number;
  event_count: number;
  enrollments: Row[];
  events: Row[];
}

export class BiExportError extends Error {
  constructor(public code: string, public status: number) {
    super(code);
  }
}

async function sha256(value: string): Promise<Uint8Array> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return new Uint8Array(digest);
}

/** Constant-time comparison: both sides are hashed first, so length is not leaked either. */
export async function timingSafeEqual(a: string, b: string): Promise<boolean> {
  const [ha, hb] = await Promise.all([sha256(a), sha256(b)]);
  let diff = 0;
  for (let i = 0; i < ha.length; i++) diff |= ha[i] ^ hb[i];
  return diff === 0;
}

function pick(row: unknown, fields: readonly string[]): Row {
  if (!row || typeof row !== "object" || Array.isArray(row)) {
    throw new BiExportError("snapshot_invalid", 500);
  }
  const out: Row = {};
  for (const f of fields) out[f] = (row as Row)[f] ?? null;
  return out;
}

/**
 * Re-projects the database result onto the v1 allowlist. Anything the contract
 * does not name is dropped here, so a change to the database function alone can
 * never widen what leaves this project.
 */
export function projectSnapshot(raw: unknown): BiSnapshot {
  const r = raw as Row | null;
  if (
    !r || typeof r !== "object" || typeof r.extracted_at !== "string" ||
    !Array.isArray(r.enrollments) || !Array.isArray(r.events)
  ) {
    throw new BiExportError("snapshot_invalid", 500);
  }
  const enrollments = r.enrollments.map((x) => pick(x, ENROLLMENT_FIELDS));
  const events = r.events.map((x) => pick(x, EVENT_FIELDS));
  if (
    Number(r.enrollment_count) !== enrollments.length ||
    Number(r.event_count) !== events.length
  ) {
    throw new BiExportError("snapshot_invalid", 500);
  }
  if (enrollments.length > MAX_ENROLLMENTS || events.length > MAX_EVENTS) {
    throw new BiExportError("snapshot_too_large", 507);
  }
  return {
    extracted_at: r.extracted_at,
    enrollment_count: enrollments.length,
    event_count: events.length,
    enrollments,
    events,
  };
}

export interface BiExportDeps {
  /** Value of HBI_SECUREPAY_EXPORT_TOKEN, or undefined when it is not configured. */
  token: string | undefined;
  /** Runs the fixed snapshot query. Takes no caller input. */
  fetchSnapshot: (signal: AbortSignal) => Promise<unknown>;
  /** Receives outcome metadata only: never the token, never records. */
  log?: (info: Record<string, string | number>) => void;
}

const BASE_HEADERS: Record<string, string> = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "Pragma": "no-cache",
  "X-Content-Type-Options": "nosniff",
  "X-HBI-Contract-Version": BI_EXPORT_CONTRACT_VERSION,
};

function respond(status: number, body: string, extra: Record<string, string> = {}): Response {
  return new Response(body, { status, headers: { ...BASE_HEADERS, ...extra } });
}

function fail(status: number, code: string, extra: Record<string, string> = {}): Response {
  return respond(status, JSON.stringify({ error: code }), extra);
}

export async function handleBiExport(req: Request, deps: BiExportDeps): Promise<Response> {
  const log = deps.log ?? (() => {});

  // 1. Fail closed when the dedicated secret is missing or too weak.
  const expected = deps.token ?? "";
  if (expected.length < MIN_TOKEN_LENGTH) {
    log({ outcome: "not_configured", status: 503 });
    return fail(503, "not_configured");
  }

  // 2. Bearer token, compared in constant time. The header is never echoed.
  const header = req.headers.get("authorization") ?? "";
  const match = /^Bearer (.+)$/.exec(header);
  const provided = match ? match[1] : "";
  const ok = await timingSafeEqual(provided, expected);
  if (!match || !ok) {
    log({ outcome: "unauthorized", status: 401 });
    return fail(401, "unauthorized", { "WWW-Authenticate": "Bearer" });
  }

  // 3. Read-only: GET only. Query string and body are ignored entirely.
  if (req.method !== "GET") {
    log({ outcome: "method_not_allowed", status: 405 });
    return fail(405, "method_not_allowed", { Allow: "GET" });
  }

  const started = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SNAPSHOT_TIMEOUT_MS);
  try {
    const raw = await deps.fetchSnapshot(controller.signal);
    const snapshot = projectSnapshot(raw);
    const body = JSON.stringify(snapshot);
    const bytes = new TextEncoder().encode(body).length;
    if (bytes > MAX_PAYLOAD_BYTES) throw new BiExportError("snapshot_too_large", 507);
    log({
      outcome: "ok",
      status: 200,
      enrollment_count: snapshot.enrollment_count,
      event_count: snapshot.event_count,
      bytes,
      ms: Date.now() - started,
    });
    return respond(200, body);
  } catch (err) {
    const name = String((err as { name?: unknown } | null)?.name ?? "");
    if (err instanceof BiExportError) {
      log({ outcome: err.code, status: err.status });
      return fail(err.status, err.code);
    }
    if (controller.signal.aborted || name === "TimeoutError" || name === "AbortError") {
      log({ outcome: "snapshot_timeout", status: 504 });
      return fail(504, "snapshot_timeout");
    }
    // Database error text is not logged or returned.
    log({ outcome: "snapshot_failed", status: 500 });
    return fail(500, "snapshot_failed");
  } finally {
    clearTimeout(timer);
  }
}
