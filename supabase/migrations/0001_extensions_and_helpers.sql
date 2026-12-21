-- 0001_extensions_and_helpers.sql
-- Core extensions, timestamp/immutability triggers, FY label, and strict RBAC helpers.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Enable pg_cron when supported (Supabase cloud & images that ship pg_cron).
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_available_extensions WHERE name = 'pg_cron') THEN
    CREATE EXTENSION IF NOT EXISTS pg_cron;
  END IF;
END;
$$;

-- Automatically update updated_at on row modification.
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Block UPDATE and DELETE on append-only audit/ledger/snapshot tables.
CREATE OR REPLACE FUNCTION public.prevent_mutation()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  RAISE EXCEPTION 'Table %.% is append-only; % is prohibited',
    TG_TABLE_SCHEMA, TG_TABLE_NAME, TG_OP
    USING ERRCODE = '55000';
END;
$$;

-- Indian financial year label (April 1 -> March 31), e.g., FY26-27. Never hardcode years.
CREATE OR REPLACE FUNCTION public.current_fy_label(p_ts timestamptz DEFAULT now())
RETURNS text
LANGUAGE plpgsql
IMMUTABLE
SET search_path = ''
AS $$
DECLARE
  v_ist timestamp := p_ts AT TIME ZONE 'Asia/Kolkata';
  v_year integer := EXTRACT(YEAR FROM v_ist)::integer;
  v_month integer := EXTRACT(MONTH FROM v_ist)::integer;
  v_start_year integer;
BEGIN
  IF v_month >= 4 THEN
    v_start_year := v_year;
  ELSE
    v_start_year := v_year - 1;
  END IF;
  RETURN format(
    'FY%s-%s',
    lpad((v_start_year % 100)::text, 2, '0'),
    lpad(((v_start_year + 1) % 100)::text, 2, '0')
  );
END;
$$;

-- Extract staff role strictly from server-controlled app_metadata (never user_metadata).
CREATE OR REPLACE FUNCTION public.jwt_staff_role()
RETURNS text
LANGUAGE sql
STABLE
SET search_path = ''
AS $$
  SELECT nullif(auth.jwt() -> 'app_metadata' ->> 'role', '');
$$;

-- Verify active staff account (role match + email confirmed + not banned).
CREATE OR REPLACE FUNCTION public.has_staff_role(p_allowed_roles text[])
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM auth.users u
    WHERE u.id = auth.uid()
      AND u.email_confirmed_at IS NOT NULL
      AND (u.banned_until IS NULL OR u.banned_until <= now())
      AND (u.raw_app_meta_data ->> 'role') = ANY (p_allowed_roles)
  );
$$;

REVOKE ALL ON FUNCTION public.has_staff_role(text[]) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.has_staff_role(text[]) TO authenticated, service_role;
