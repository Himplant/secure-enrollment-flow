import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import {
  ENROLLMENT_FIELDS,
  EVENT_FIELDS,
  MAX_ENROLLMENTS,
  handleBiExport,
  projectSnapshot,
  timingSafeEqual,
} from "../../supabase/functions/_shared/bi-export";

const SQL = readFileSync("supabase/migrations/20261215050000_hbi_securepay_export_v1.sql", "utf8");
const INDEX = readFileSync("supabase/functions/securepay-bi-export/index.ts", "utf8");
const SHARED = readFileSync("supabase/functions/_shared/bi-export.ts", "utf8");

const TOKEN = "t".repeat(48);
const URL_ = "https://example.test/functions/v1/securepay-bi-export";
const T0 = "2026-12-15T05:00:00+00:00";

const enrollment = (id: string, extra: Record<string, unknown> = {}) => ({
  enrollment_id: id, zoho_module: "Deals", zoho_record_id: "z" + id, status: "paid",
  amount_cents: 50000, currency: "usd", payment_method_type: "card",
  created_at: T0, updated_at: T0, expires_at: T0, opened_at: T0, processing_at: null,
  paid_at: T0, failed_at: null, expired_at: null, refunded_at: null,
  extracted_at: T0, surgeon_id: "zs1", ...extra,
});
const event = (id: string, extra: Record<string, unknown> = {}) => ({
  event_id: id, enrollment_id: "e1", event_type: "paid", created_at: T0, extracted_at: T0, ...extra,
});
const snapshot = () => ({
  extracted_at: T0, enrollment_count: 2, event_count: 1,
  enrollments: [enrollment("e1"), enrollment("e2")], events: [event("v1")],
});

const call = (
  opts: { token?: string | undefined; auth?: string; method?: string; fetch?: () => Promise<unknown> } = {},
) => {
  const fetchSnapshot = vi.fn(async (_signal: AbortSignal): Promise<unknown> => (opts.fetch ? opts.fetch() : snapshot()));
  const log = vi.fn();
  const headers: Record<string, string> = {};
  if (opts.auth !== undefined) headers.authorization = opts.auth;
  const req = new Request(URL_ + "?fields=patient_email&sql=select", { method: opts.method ?? "GET", headers });
  const token = "token" in opts ? opts.token : TOKEN;
  return handleBiExport(req, { token, fetchSnapshot, log }).then((res) => ({ res, fetchSnapshot, log }));
};

describe("BI export endpoint: authentication fails closed", () => {
  it("returns 503 and never queries when the secret is absent, empty or too short", async () => {
    for (const token of [undefined, "", "short-token"]) {
      const { res, fetchSnapshot } = await call({ token, auth: `Bearer ${token ?? ""}` });
      expect(res.status).toBe(503);
      expect(await res.json()).toEqual({ error: "not_configured" });
      expect(fetchSnapshot).not.toHaveBeenCalled();
    }
  });

  it("returns 401 for a missing, malformed or wrong token and never queries", async () => {
    for (const auth of [undefined, "", TOKEN, `Basic ${TOKEN}`, "Bearer ", `Bearer ${TOKEN}x`, `Bearer ${"u".repeat(48)}`]) {
      const { res, fetchSnapshot } = await call({ auth });
      expect(res.status).toBe(401);
      expect(res.headers.get("WWW-Authenticate")).toBe("Bearer");
      expect(fetchSnapshot).not.toHaveBeenCalled();
    }
  });

  it("never reflects the presented or the configured token", async () => {
    const wrong = "w".repeat(48);
    const { res, log } = await call({ auth: `Bearer ${wrong}` });
    const text = (await res.text()) + JSON.stringify([...res.headers]) + JSON.stringify(log.mock.calls);
    expect(text).not.toContain(wrong);
    expect(text).not.toContain(TOKEN);
  });

  it("compares tokens by digest, so equal strings match and any difference does not", async () => {
    expect(await timingSafeEqual(TOKEN, TOKEN)).toBe(true);
    expect(await timingSafeEqual(TOKEN, TOKEN + "x")).toBe(false);
    expect(await timingSafeEqual("", TOKEN)).toBe(false);
    expect(SHARED).not.toMatch(/provided\s*===|===\s*expected/);
  });

  it("only allows GET once authenticated", async () => {
    for (const method of ["POST", "PUT", "DELETE", "OPTIONS"]) {
      const { res, fetchSnapshot } = await call({ auth: `Bearer ${TOKEN}`, method });
      expect(res.status).toBe(405);
      expect(fetchSnapshot).not.toHaveBeenCalled();
    }
  });
});

describe("BI export endpoint: contract v1", () => {
  it("returns exactly the contract keys, in order, with no-store", async () => {
    const { res } = await call({ auth: `Bearer ${TOKEN}` });
    expect(res.status).toBe(200);
    expect(res.headers.get("Cache-Control")).toBe("no-store");
    expect(res.headers.get("X-HBI-Contract-Version")).toBe("1");
    expect(res.headers.get("Access-Control-Allow-Origin")).toBeNull();
    const body = await res.json();
    expect(Object.keys(body)).toEqual(["extracted_at", "enrollment_count", "event_count", "enrollments", "events"]);
    expect(body.enrollment_count).toBe(2);
    expect(body.event_count).toBe(1);
    expect(Object.keys(body.enrollments[0])).toEqual([...ENROLLMENT_FIELDS]);
    expect(Object.keys(body.events[0])).toEqual([...EVENT_FIELDS]);
    expect(body.enrollments.map((e: { enrollment_id: string }) => e.enrollment_id)).toEqual(["e1", "e2"]);
  });

  it("sets no-store on every error response too", async () => {
    for (const r of [await call({ token: undefined }), await call({}), await call({ auth: `Bearer ${TOKEN}`, method: "POST" })]) {
      expect(r.res.headers.get("Cache-Control")).toBe("no-store");
    }
  });

  it("the allowlists are exactly the approved v1 fields", () => {
    expect([...ENROLLMENT_FIELDS]).toEqual([
      "enrollment_id", "zoho_module", "zoho_record_id", "status", "amount_cents", "currency",
      "payment_method_type", "created_at", "updated_at", "expires_at", "opened_at", "processing_at",
      "paid_at", "failed_at", "expired_at", "refunded_at", "extracted_at", "surgeon_id",
    ]);
    expect([...EVENT_FIELDS]).toEqual(["event_id", "enrollment_id", "event_type", "created_at", "extracted_at"]);
  });

  it("drops any field outside the allowlist even if the database returned it", async () => {
    const leaky = {
      ...snapshot(),
      secret_note: "x",
      enrollments: [enrollment("e1", { patient_email: "a@b.c", patient_name: "N", stripe_session_id: "cs_1", signature_data: "s" }), enrollment("e2")],
      events: [event("v1", { event_data: { ip: "1.2.3.4" } })],
    };
    const { res } = await call({ auth: `Bearer ${TOKEN}`, fetch: async () => leaky });
    const text = await res.text();
    for (const s of ["patient_email", "a@b.c", "patient_name", "cs_1", "signature_data", "event_data", "1.2.3.4", "secret_note"]) {
      expect(text).not.toContain(s);
    }
  });

  it("passes no caller input to the query", async () => {
    const { fetchSnapshot } = await call({ auth: `Bearer ${TOKEN}` });
    expect(fetchSnapshot).toHaveBeenCalledTimes(1);
    expect(fetchSnapshot.mock.calls[0]).toHaveLength(1);
    expect(fetchSnapshot.mock.calls[0][0]).toBeInstanceOf(AbortSignal);
    expect(INDEX).toMatch(/\.rpc\(BI_EXPORT_RPC\)/);
    expect(INDEX).not.toMatch(/req\.(json|text|url)|searchParams/);
  });

  it("fails rather than truncating: bad counts, malformed or oversized snapshots", async () => {
    expect(() => projectSnapshot({ ...snapshot(), enrollment_count: 3 })).toThrow("snapshot_invalid");
    expect(() => projectSnapshot(null)).toThrow("snapshot_invalid");
    expect(() => projectSnapshot({ ...snapshot(), events: "x" })).toThrow("snapshot_invalid");
    const big = Array.from({ length: MAX_ENROLLMENTS + 1 }, () => ({}));
    expect(() => projectSnapshot({ ...snapshot(), enrollment_count: big.length, enrollments: big })).toThrow("snapshot_too_large");
    const { res } = await call({ auth: `Bearer ${TOKEN}`, fetch: async () => ({ ...snapshot(), event_count: 9 }) });
    expect(res.status).toBe(500);
  });

  it("maps query failure and timeout to generic errors without leaking detail", async () => {
    const a = await call({ auth: `Bearer ${TOKEN}`, fetch: async () => { throw new Error("relation patient_email leaked detail"); } });
    expect(a.res.status).toBe(500);
    expect(await a.res.text()).toBe('{"error":"snapshot_failed"}');
    expect(JSON.stringify(a.log.mock.calls)).not.toContain("leaked");
    const b = await call({ auth: `Bearer ${TOKEN}`, fetch: async () => { throw new DOMException("t", "TimeoutError"); } });
    expect(b.res.status).toBe(504);
  });

  it("logs outcome metadata only", async () => {
    const { log } = await call({ auth: `Bearer ${TOKEN}` });
    const entry = log.mock.calls.at(-1)![0];
    expect(Object.keys(entry).sort()).toEqual(["bytes", "enrollment_count", "event_count", "ms", "outcome", "status"]);
    expect(INDEX.match(/console\.\w+\(/g)).toHaveLength(1);
    expect(SHARED).not.toMatch(/console\./);
  });
});

describe("BI export database function", () => {
  const body = SQL.slice(SQL.indexOf("AS $$"), SQL.lastIndexOf("$$;"));

  it("is callable by service_role only", () => {
    expect(SQL).toContain("REVOKE ALL ON FUNCTION public.hbi_securepay_export_v1() FROM PUBLIC, anon, authenticated;");
    expect(SQL).toContain("GRANT EXECUTE ON FUNCTION public.hbi_securepay_export_v1() TO service_role;");
    expect(SQL.match(/GRANT /g)).toHaveLength(1);
    expect(SQL).not.toMatch(/SECURITY DEFINER/);
  });

  it("is a single read-only statement with a timeout, fixed search path and UTC", () => {
    expect(SQL).toMatch(/LANGUAGE sql\s+STABLE/);
    expect(SQL).toContain("SET statement_timeout = '15s'");
    expect(SQL).toContain("SET search_path = ''");
    expect(SQL).toContain("SET timezone = 'UTC'");
    expect(SQL).toMatch(/hbi_securepay_export_v1\(\)\s+RETURNS json/);
    expect(body.split(";").filter((s) => s.trim()).length).toBe(1);
    expect(body).not.toMatch(/\b(INSERT|UPDATE|DELETE|TRUNCATE|EXECUTE)\b/i);
    expect(body).toContain("transaction_timestamp()");
  });

  it("selects exactly the allowlisted keys and orders deterministically", () => {
    const keys = [...body.matchAll(/^\s+'(\w+)',/gm)].map((m) => m[1]);
    expect(keys).toEqual([
      ...ENROLLMENT_FIELDS, ...EVENT_FIELDS,
      "extracted_at", "enrollment_count", "event_count", "enrollments", "events",
    ]);
    expect(body.match(/ORDER BY sort_created_at NULLS LAST, sort_id/g)).toHaveLength(2);
    expect(body).toContain("LEFT JOIN public.patients p ON p.id = e.patient_id");
    expect(body).toContain("LEFT JOIN public.surgeons su ON su.id = p.surgeon_id");
    expect(body).toContain("'surgeon_id', su.zoho_id::text");
  });

  it("references no excluded source column", () => {
    for (const col of [
      "patient_name", "patient_email", "patient_phone", "owner_", "event_data", "token", "stripe_",
      "terms_", "privacy_url", "signature", "consent", "p.name", "p.email", "p.phone", "notes",
      "su.name", "su.email", "raw_", "to_json(", "row_to_json", ".*",
    ]) {
      expect(body, col).not.toContain(col);
    }
  });
});

describe("BI export leaves the enrollment flow untouched", () => {
  it("adds its own function and config entry only", () => {
    const cfg = readFileSync("supabase/config.toml", "utf8");
    expect(cfg).toContain("[functions.securepay-bi-export]\nverify_jwt = false");
    expect(INDEX).not.toMatch(/\.(insert|update|upsert|delete)\(/);
    expect(INDEX).not.toMatch(/\.from\(/);
  });
});
