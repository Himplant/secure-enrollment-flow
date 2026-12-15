# Himplant BI export (contract v1)

Read-only, metadata-only feed from SecurePay to the Himplant BI project
(`e0746886-e82e-47c3-a61e-dff67c7e068d`), which loads it into private BigQuery.
It changes no source records and touches no enrollment, payment or consent flow.

**Status (2026-12-15):** the database function is installed and the
`securepay-bi-export` function is deployed. `HBI_SECUREPAY_EXPORT_TOKEN` is not
set, so the endpoint answers 503 to every caller until it is. A successful (200)
response has not been observed yet.

## Endpoint

```
GET ${SUPABASE_URL}/functions/v1/securepay-bi-export
Authorization: Bearer <HBI_SECUREPAY_EXPORT_TOKEN>
```

`SUPABASE_URL` is this project's backend URL (`VITE_SUPABASE_URL` in `.env`), the
same host the Zoho button already calls. No query parameters, no body, no CORS.

| Status | Body | Meaning |
| --- | --- | --- |
| 200 | snapshot | Full snapshot |
| 401 | `{"error":"unauthorized"}` | Missing or wrong bearer token |
| 405 | `{"error":"method_not_allowed"}` | Authenticated, but not GET |
| 500 | `{"error":"snapshot_failed"}` / `snapshot_invalid` | Query failed or returned an unexpected shape |
| 503 | `{"error":"not_configured"}` | Secret absent or shorter than 32 characters |
| 504 | `{"error":"snapshot_timeout"}` | Snapshot exceeded the time limit |
| 507 | `{"error":"snapshot_too_large"}` | A size limit was exceeded; nothing is truncated |

Every response carries `Cache-Control: no-store` and `X-HBI-Contract-Version: 1`.
The token is never echoed or logged. Logs hold status, counts, bytes and duration only.

## Snapshot

```
{ extracted_at, enrollment_count, event_count, enrollments[], events[] }
```

- `enrollments[]`: `enrollment_id, zoho_module, zoho_record_id, status, amount_cents,
  currency, payment_method_type, created_at, updated_at, expires_at, opened_at,
  processing_at, paid_at, failed_at, expired_at, refunded_at, extracted_at, surgeon_id`
  (`surgeon_id` is the surgeon's Zoho id via enrollment -> patient -> surgeon; may be null).
- `events[]`: `event_id, enrollment_id, event_type, created_at, extracted_at`.
- Both arrays are ordered by `created_at`, then id. Timestamps are UTC.
- One SQL statement produces the whole snapshot, so counts, arrays and
  `extracted_at` (the transaction timestamp) are mutually consistent.
- Not exported, ever: patient names or contacts, `event_data`, payment URLs or
  tokens, Stripe ids, card/bank/provider credentials, consent or signature data,
  raw payloads. The edge function re-applies the allowlist to the query result.

## Limits

| Limit | Value | Where | What it actually bounds |
| --- | --- | --- | --- |
| Database statement timeout | 15 s | `SET statement_timeout` on `hbi_securepay_export_v1` | Intended to cancel the query inside PostgreSQL. Declared in the function definition; not proven by a test that forces a slow query. |
| Snapshot request abort | 20 s | edge function, `AbortController` on the database request | Stops the edge function *waiting* for the database response and returns 504. It does not cancel the query in PostgreSQL and does not cover anything after the response arrives. |
| Enrollments / events | 50,000 / 500,000 | edge function | Checked after the full result is in memory; fails with 507, never truncates. |
| Response size | 32 MB | edge function | Checked after serialization; fails with 507, never truncates. |

There is no single hard end-to-end time bound in this code. Allowlist projection
and JSON serialization run synchronously after the database response and are not
covered by either timeout; they are bounded only indirectly by the row and size
limits and by the platform's own edge function execution limits. The caller
should set its own request timeout.

Reference at build time: 488 enrollments, 2,118 events, about 0.84 MB.

## Access

- `public.hbi_securepay_export_v1()` takes no arguments, is `SECURITY INVOKER`,
  has `EXECUTE` revoked from `PUBLIC`, `anon`, `authenticated` and granted to
  `service_role` only. The Data API therefore refuses it for any browser key.
- The edge function calls it with the service role key, which never leaves this
  project. BI receives only the dedicated export token.

## Two-project setup (after root review)

1. **SecurePay:** done. Database function installed (tracked as
   `drizzle/migrations/0001_hbi_securepay_export_v1.sql`, byte-identical to the
   reviewed SQL) and `securepay-bi-export` deployed.
2. **Token:** generate one value outside chat and the repo, e.g. `openssl rand -hex 32`.
3. **SecurePay:** Project Settings -> Secrets -> add `HBI_SECUREPAY_EXPORT_TOKEN` with that value.
4. **BI project:** store the same value as a server-side secret, plus the endpoint
   URL above. Call the endpoint only from server code; never from the browser.
5. **Verify:** no header -> 401; correct token -> 200 with counts matching the source;
   `POST /rest/v1/rpc/hbi_securepay_export_v1` with the publishable key -> permission denied.
6. **Rotate:** replace the value in both projects; the old one stops working at once.

Until step 3 is done the endpoint answers 503 to everyone.
