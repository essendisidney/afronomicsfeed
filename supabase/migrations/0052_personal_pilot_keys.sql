-- Pilot keys for requests from personal email addresses (money sprint, 9 Dec 2026).
--
-- Why: af_trial_key_issue (0035) refuses free-mail domains and leaves the key to the desk "within one working day".
-- Since outgoing email went on hold (D-030, D-034) the desk has not sent one: 2 of the 3 genuine pilot requests so
-- far came from personal addresses (22 Oct, 8 Dec) and neither has a key (VERIFIED, read-only SQL, 9 Dec 2026).
--
-- Adds one function and nothing else (no table, row or existing function changes):
--   * af_trial_key_personal(p_secret, p_email, p_label, p_days): the same 30-day trial key, emailed by the app only to
--     the address typed in the form (so whoever gets it controls that mailbox), with caps fit for free-mail domains:
--       - one trial key per address, ever (an expired key is not renewed by sending the form again);
--       - at most 5 personal-address trial keys across everyone in any 24 hours;
--       - the 40-a-day cap on all self-serve trial keys still applies.
--     The per-domain cap of 0035 (3 in 90 days) is skipped: it would let three strangers use up gmail.com.
--     Returns the same shapes as af_trial_key_issue: {status:'issued', key, prefix, expires_at}, {status:'exists',
--     expires_at}, {status:'limited'} or null for a wrong secret / bad input.
--
-- Checked against the live schema on 9 Dec 2026: data_keys has key_hash, prefix, label, plan, expires_at, email,
-- domain, revoked_at, created_at; af_secrets has the 'cron' row; af_trial_key_issue's live body equals 0035.
-- Applied 9 Dec 2026 (money sprint). Before it is applied, /api/pilot falls back to the old behaviour (status 'webmail', the desk issues the key).

create or replace function public.af_trial_key_personal(p_secret text, p_email text, p_label text, p_days int)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_email text := lower(trim(coalesce(p_email, '')));
  v_domain text;
  v_days int := least(greatest(coalesce(p_days, 30), 1), 30);
  v_existing timestamptz;
  v_key text;
  v_expires timestamptz;
begin
  if not exists (select 1 from public.af_secrets k where k.name = 'cron' and k.value = p_secret) then return null; end if;
  if v_email !~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$' or length(v_email) > 200 then return null; end if;
  v_domain := split_part(v_email, '@', 2);

  -- Serialise all personal issuance so two simultaneous requests cannot both pass the daily cap.
  perform pg_advisory_xact_lock(hashtext('af_trial_key_personal'));

  select max(expires_at) into v_existing from public.data_keys
  where plan = 'trial' and email = v_email and revoked_at is null and expires_at > now();
  if v_existing is not null then
    return jsonb_build_object('status', 'exists', 'expires_at', v_existing);
  end if;
  if exists (select 1 from public.data_keys where plan = 'trial' and email = v_email) then
    return jsonb_build_object('status', 'limited');
  end if;
  if (select count(*) from public.data_keys where plan = 'trial' and label like 'Pilot (personal):%' and created_at > now() - interval '1 day') >= 5 then
    return jsonb_build_object('status', 'limited');
  end if;
  if (select count(*) from public.data_keys where plan = 'trial' and email is not null and created_at > now() - interval '1 day') >= 40 then
    return jsonb_build_object('status', 'limited');
  end if;

  v_key := 'afk_' || encode(gen_random_bytes(24), 'hex');
  v_expires := now() + make_interval(days => v_days);
  insert into public.data_keys (key_hash, prefix, label, plan, expires_at, email, domain)
  values (encode(digest(v_key, 'sha256'), 'hex'), left(v_key, 10),
          left('Pilot (personal): ' || coalesce(nullif(trim(p_label), ''), v_email), 120), 'trial', v_expires, v_email, v_domain);
  return jsonb_build_object('status', 'issued', 'key', v_key, 'prefix', left(v_key, 10), 'expires_at', v_expires);
exception when check_violation then
  return null;
end;
$$;

revoke all on function public.af_trial_key_personal(text, text, text, int) from public;
grant execute on function public.af_trial_key_personal(text, text, text, int) to anon, authenticated, service_role;
