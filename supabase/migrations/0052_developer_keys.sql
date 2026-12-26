-- Free developer keys (/developers#key, /api/developer-key).
--
-- Why: in the 30 days to 4 Dec 2026 the open API served about 1,600 counted calls with no key (about 850 of them from
-- one caller in Singapore pulling bond auctions), and data_keys held no key at all. Callers with no key are anonymous:
-- we cannot tell a fund building on the data from a student. A free key, issued to any email address at once and
-- never expiring, gives them a reason to say who they are: it widens the free window from 12 to 24 months and from
-- 100 to 500 rows a call. Full history and commercial use still need a pilot or paid key (D-016 unchanged).
--
-- This adds:
--   * 'developer' to the data_keys plan check
--   * af_developer_key_issue: one live developer key per email, at most 10 per email domain a day, at most 200 across
--     everyone a day. Webmail is allowed (individual developers and researchers use it).
--
-- The app treats a 'developer' key as its own access level (lib/api.ts), not as a paid plan, so every check of
-- `access.plan` elsewhere still serves the free slice. Same model as 0028 and 0035: RLS on, no policies, SECURITY
-- DEFINER functions gated by the cron secret.

do $$
declare c record;
begin
  for c in
    select con.conname from pg_constraint con
    where con.conrelid = 'public.data_keys'::regclass and con.contype = 'c' and pg_get_constraintdef(con.oid) ilike '%plan%'
  loop
    execute format('alter table public.data_keys drop constraint %I', c.conname);
  end loop;
end $$;

alter table public.data_keys add constraint data_keys_plan_check
  check (plan in ('startup', 'institution', 'data_api', 'enterprise', 'trial', 'analyst', 'developer'));

create index if not exists data_keys_developer_email_idx on public.data_keys (email) where plan = 'developer';

-- Returns {status: 'issued', key, prefix} (the key itself, once), {status: 'exists'} when this email already holds a live
-- developer key, {status: 'limited'} when a cap is reached, or null for a wrong secret or bad input.
create or replace function public.af_developer_key_issue(p_secret text, p_email text, p_label text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_email text := lower(trim(coalesce(p_email, '')));
  v_domain text;
  v_key text;
begin
  if not exists (select 1 from public.af_secrets k where k.name = 'cron' and k.value = p_secret) then return null; end if;
  if v_email !~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$' or length(v_email) > 200 then return null; end if;
  v_domain := split_part(v_email, '@', 2);

  perform pg_advisory_xact_lock(hashtext('af_developer_key:' || v_email));

  if exists (select 1 from public.data_keys where plan = 'developer' and email = v_email and revoked_at is null) then
    return jsonb_build_object('status', 'exists');
  end if;
  if (select count(*) from public.data_keys where plan = 'developer' and domain = v_domain and created_at > now() - interval '1 day') >= 10 then
    return jsonb_build_object('status', 'limited');
  end if;
  if (select count(*) from public.data_keys where plan = 'developer' and created_at > now() - interval '1 day') >= 200 then
    return jsonb_build_object('status', 'limited');
  end if;

  v_key := 'afk_' || encode(gen_random_bytes(24), 'hex');
  insert into public.data_keys (key_hash, prefix, label, plan, email, domain)
  values (encode(digest(v_key, 'sha256'), 'hex'), left(v_key, 10), left(coalesce(nullif(trim(p_label), ''), v_email), 120), 'developer', v_email, v_domain);
  return jsonb_build_object('status', 'issued', 'key', v_key, 'prefix', left(v_key, 10));
exception when check_violation then
  return null;
end;
$$;

revoke all on function public.af_developer_key_issue(text, text, text) from public;
grant execute on function public.af_developer_key_issue(text, text, text) to anon, authenticated, service_role;
