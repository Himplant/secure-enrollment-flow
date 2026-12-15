# Reporting

- Keep retained-deposit calculations in the shared credit economics library and reuse them in credit summaries; expired surgeon credit is not retained cash.

# BI export

- The BI export (`securepay-bi-export`, `hbi_securepay_export_v1`) is a fixed allowlist applied in both the SQL function and `_shared/bi-export.ts`; a new field must be added to both and to the tests, because either layer alone must not be able to widen what leaves the project.
- The export database function stays `service_role`-only and read-only, and the endpoint takes no caller input; the feed must never be reachable with a browser key or alter source records.
