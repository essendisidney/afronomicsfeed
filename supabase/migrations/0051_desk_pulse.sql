-- The desk's Overview and Explore tabs (app/desk/OverviewPanel.tsx, app/desk/ExplorePanel.tsx): every daily count the
-- business has, in one call, so the desk can trend, compare and chart anything over 90 days.
--
-- Adds one function and nothing else:
--   * af_desk_pulse(p_secret): for each of the last 90 days (UTC), readers, views, returning views, API calls,
--     downloads, embeds, visits from LinkedIn / Google / AI assistants, newsletter sign-ups and unsubscribes, rate
--     alerts created and confirmed, leads, real payments (status 'success') by currency, feedback (and how many found
--     what they came for), reader reports, wire items captured, FX codes archived and auction results first seen.
--     Plus every events_daily total by day and name, the 30 latest af_seen rows and the 20 latest feedback rows.
--     No emails, names or free text typed by payers; feedback rows carry only what the page form asks.
--
-- Not yet applied (needs the founder's go-ahead in Supabase). Read-only and safe to apply on the live database at any time; no table, row or existing function changes.
-- Before it is applied, /desk still works: Overview builds from the existing desk functions and Explore says it
-- needs this migration.
--
-- Same model as 0040 / 0048: SECURITY DEFINER, gated by the cron secret (af_secret_ok).

create or replace function public.af_desk_pulse(p_secret text)
returns jsonb
language sql
stable
security definer
set search_path to 'public'
as $function$
  with ok as (select public.af_secret_ok(p_secret) as yes),
  days as (select d::date as day from generate_series(current_date - 89, current_date, interval '1 day') d),
  pv as (
    select day,
      sum(visitors) filter (where path not like '/api/%' and path not like '/download/%' and path not like '/embed/%') readers,
      sum(views) filter (where path not like '/api/%' and path not like '/download/%' and path not like '/embed/%') views,
      sum(returning_views) filter (where path not like '/api/%' and path not like '/download/%' and path not like '/embed/%') returning_views,
      sum(views) filter (where path like '/api/%') api_calls,
      sum(views) filter (where path like '/download/%') downloads,
      sum(views) filter (where path like '/embed/%') embeds,
      sum(visitors) filter (where path not like '/api/%' and (referrer ilike '%linkedin%')) from_linkedin,
      sum(visitors) filter (where path not like '/api/%' and (referrer ilike '%google%')) from_google,
      sum(visitors) filter (where path not like '/api/%' and (referrer ~* '(chatgpt|openai|perplexity|claude|gemini|copilot|bing\.com/chat)')) from_ai
    from public.page_views
    where (select yes from ok) and day > current_date - 90
    group by day
  ),
  subs as (
    select created_at::date as day, count(*) n from public.subscribers
    where (select yes from ok) and created_at > current_date - 90 group by 1
  ),
  unsubs as (
    select unsubscribed_at::date as day, count(*) n from public.subscribers
    where (select yes from ok) and unsubscribed_at > current_date - 90 group by 1
  ),
  alerts as (
    select created_at::date as day, count(*) n, count(confirmed_at) confirmed from public.rate_alerts
    where (select yes from ok) and created_at > current_date - 90 group by 1
  ),
  lds as (
    select created_at::date as day, count(*) n from public.leads
    where (select yes from ok) and created_at > current_date - 90 group by 1
  ),
  pays as (
    select paid_at::date as day, count(*) n from public.payments
    where (select yes from ok) and status = 'success' and paid_at > current_date - 90 group by 1
  ),
  fb as (
    select created_at::date as day, count(*) n, count(*) filter (where found) found from public.feedback
    where (select yes from ok) and created_at > current_date - 90 group by 1
  ),
  rr as (
    select created_at::date as day, count(*) n from public.reader_reports
    where (select yes from ok) and created_at > current_date - 90 group by 1
  ),
  wire as (
    select captured_at::date as day, count(*) n from public.wire_archive
    where (select yes from ok) and captured_at > current_date - 90 group by 1
  ),
  fx as (
    select day, count(distinct code) n from public.fx_daily
    where (select yes from ok) and day > current_date - 90 group by 1
  ),
  seen as (
    select first_seen_at::date as day, count(*) n from public.af_seen
    where (select yes from ok) and first_seen_at > current_date - 90 group by 1
  )
  select case when not (select yes from ok) then null else jsonb_build_object(
    'days', (select coalesce(jsonb_agg(jsonb_build_object(
        'day', d.day,
        'readers', coalesce(pv.readers, 0),
        'views', coalesce(pv.views, 0),
        'returning_views', coalesce(pv.returning_views, 0),
        'api_calls', coalesce(pv.api_calls, 0),
        'downloads', coalesce(pv.downloads, 0),
        'embeds', coalesce(pv.embeds, 0),
        'from_linkedin', coalesce(pv.from_linkedin, 0),
        'from_google', coalesce(pv.from_google, 0),
        'from_ai', coalesce(pv.from_ai, 0),
        'subscribers', coalesce(subs.n, 0),
        'unsubscribes', coalesce(unsubs.n, 0),
        'alerts', coalesce(alerts.n, 0),
        'alerts_confirmed', coalesce(alerts.confirmed, 0),
        'leads', coalesce(lds.n, 0),
        'payments', coalesce(pays.n, 0),
        'feedback', coalesce(fb.n, 0),
        'feedback_found', coalesce(fb.found, 0),
        'reader_reports', coalesce(rr.n, 0),
        'wire', coalesce(wire.n, 0),
        'fx_codes', coalesce(fx.n, 0),
        'results_seen', coalesce(seen.n, 0)
      ) order by d.day), '[]'::jsonb)
      from days d
      left join pv on pv.day = d.day
      left join subs on subs.day = d.day
      left join unsubs on unsubs.day = d.day
      left join alerts on alerts.day = d.day
      left join lds on lds.day = d.day
      left join pays on pays.day = d.day
      left join fb on fb.day = d.day
      left join rr on rr.day = d.day
      left join wire on wire.day = d.day
      left join fx on fx.day = d.day
      left join seen on seen.day = d.day),
    'paid', (select coalesce(jsonb_agg(jsonb_build_object('day', day, 'currency', currency, 'amount', amount) order by day), '[]'::jsonb)
      from (select paid_at::date as day, coalesce(currency, 'KES') currency, sum(amount) amount from public.payments
            where status = 'success' and paid_at > current_date - 90 group by 1, 2) p),
    'events', (select coalesce(jsonb_agg(jsonb_build_object('day', day, 'name', name, 'count', n) order by day), '[]'::jsonb)
      from (select day, name, sum(count) n from public.events_daily where day > current_date - 90 group by 1, 2) e),
    'seen', (select coalesce(jsonb_agg(jsonb_build_object(
        'market', market, 'result_date', result_date, 'first_seen_at', first_seen_at, 'source_published_at', source_published_at, 'kind', kind)
        order by first_seen_at desc), '[]'::jsonb)
      from (select * from public.af_seen order by first_seen_at desc limit 30) s),
    'feedback', (select coalesce(jsonb_agg(jsonb_build_object(
        'when', created_at, 'path', path, 'found', found, 'looking_for', looking_for, 'role', role, 'country', country)
        order by created_at desc), '[]'::jsonb)
      from (select * from public.feedback order by created_at desc limit 20) f)
  ) end;
$function$;

revoke all on function public.af_desk_pulse(text) from public;
grant execute on function public.af_desk_pulse(text) to anon, authenticated, service_role;
