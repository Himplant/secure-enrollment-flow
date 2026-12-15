-- Himplant BI export, contract v1. NOT APPLIED until root review.
-- Fixed, allowlist-only, read-only snapshot of enrollment operational metadata.
-- One SQL statement => one consistent snapshot; extracted_at is the transaction timestamp.
-- No patient names/contacts, event_data, payment URLs/tokens, Stripe ids, consent or signature data.
-- SECURITY INVOKER on purpose: only service_role (which bypasses RLS) is granted EXECUTE,
-- and even a mistaken grant to another role would still be filtered by RLS.
CREATE OR REPLACE FUNCTION public.hbi_securepay_export_v1()
RETURNS json
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = ''
SET timezone = 'UTC'
SET statement_timeout = '15s'
AS $$
  WITH snap AS MATERIALIZED (
    SELECT transaction_timestamp() AS extracted_at
  ),
  enr AS MATERIALIZED (
    SELECT
      e.id AS sort_id,
      e.created_at AS sort_created_at,
      json_build_object(
        'enrollment_id', e.id::text,
        'zoho_module', e.zoho_module,
        'zoho_record_id', e.zoho_record_id,
        'status', e.status::text,
        'amount_cents', e.amount_cents,
        'currency', e.currency,
        'payment_method_type', e.payment_method_type::text,
        'created_at', e.created_at,
        'updated_at', e.updated_at,
        'expires_at', e.expires_at,
        'opened_at', e.opened_at,
        'processing_at', e.processing_at,
        'paid_at', e.paid_at,
        'failed_at', e.failed_at,
        'expired_at', e.expired_at,
        'refunded_at', e.refunded_at,
        'extracted_at', snap.extracted_at,
        'surgeon_id', su.zoho_id::text
      ) AS doc
    FROM public.enrollments e
    CROSS JOIN snap
    LEFT JOIN public.patients p ON p.id = e.patient_id
    LEFT JOIN public.surgeons su ON su.id = p.surgeon_id
  ),
  evt AS MATERIALIZED (
    SELECT
      ev.id AS sort_id,
      ev.created_at AS sort_created_at,
      json_build_object(
        'event_id', ev.id::text,
        'enrollment_id', ev.enrollment_id::text,
        'event_type', ev.event_type,
        'created_at', ev.created_at,
        'extracted_at', snap.extracted_at
      ) AS doc
    FROM public.enrollment_events ev
    CROSS JOIN snap
  )
  SELECT json_build_object(
    'extracted_at', (SELECT extracted_at FROM snap),
    'enrollment_count', (SELECT count(*) FROM enr),
    'event_count', (SELECT count(*) FROM evt),
    'enrollments', COALESCE(
      (SELECT json_agg(doc ORDER BY sort_created_at NULLS LAST, sort_id) FROM enr), '[]'::json),
    'events', COALESCE(
      (SELECT json_agg(doc ORDER BY sort_created_at NULLS LAST, sort_id) FROM evt), '[]'::json)
  );
$$;

REVOKE ALL ON FUNCTION public.hbi_securepay_export_v1() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.hbi_securepay_export_v1() TO service_role;

COMMENT ON FUNCTION public.hbi_securepay_export_v1() IS
  'Himplant BI export contract v1: metadata-only enrollment snapshot. service_role only. Do not add fields without approval.';
