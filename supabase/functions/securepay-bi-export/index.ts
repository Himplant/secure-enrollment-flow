// Himplant BI export endpoint (contract v1). Server-to-server only.
// Auth: `Authorization: Bearer <HBI_SECUREPAY_EXPORT_TOKEN>`; fails closed (503)
// when the secret is not configured. Read-only, fixed query, no caller input.
// No CORS headers on purpose: browsers are not a supported caller.
import { createClient } from "npm:@supabase/supabase-js@2.57.2";
import { BI_EXPORT_RPC, BI_EXPORT_TOKEN_ENV, handleBiExport } from "../_shared/bi-export.ts";

Deno.serve((req) =>
  handleBiExport(req, {
    token: Deno.env.get(BI_EXPORT_TOKEN_ENV),
    fetchSnapshot: async (signal) => {
      const supabase = createClient(
        Deno.env.get("SUPABASE_URL")!,
        Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
        { auth: { persistSession: false, autoRefreshToken: false } },
      );
      const { data, error } = await supabase.rpc(BI_EXPORT_RPC).abortSignal(signal);
      if (error) throw new Error("snapshot query failed");
      return data;
    },
    // Outcome metadata only (status, counts, size, duration).
    log: (info) => console.log(JSON.stringify({ fn: "securepay-bi-export", ...info })),
  })
);
