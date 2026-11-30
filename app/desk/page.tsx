import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { PageShell } from "@/components/data/PageShell";
import { SectionTitle } from "@/components/data/parts";
import { billMarkets, loadBillMarket } from "@/lib/data/sovereign-bills";
import { loadBonds } from "@/lib/data/kenya-bonds";
import { loadKenyaRates } from "@/lib/data/kenya-rates";
import { loadHealth } from "@/lib/data/health";
import { loadLatency } from "@/lib/data/latency";
import { renderTime } from "@/lib/data/fetcher";
import { rpc, rpcRead } from "@/lib/store";
import { loadLiveOps } from "@/lib/data/ops-live";
import { billIndexLatest } from "@/lib/data/bill-index";
import { moneyLabel } from "@/lib/billing/plans";
import { DeskKey } from "./DeskKey";
import { OwnerDevice } from "./OwnerDevice";
import { MoneyPanel, type Money, type Referral } from "./MoneyPanel";
import { toUsd, type PilotKey } from "./money-core";
import { FunnelPanel, type Funnel } from "./FunnelPanel";
import { loadFxQuote } from "@/lib/data/fx";
import { AddCorrection, AddIdea, AddPress, GrantAccess, HideReport } from "./DeskActions";
import { country as reportCountry, item as reportItem } from "@/lib/reader-reports-core";
import { TodayPanel, type TodayFigures } from "./TodayPanel";
import { MoneyWindows } from "./MoneyWindows";
import { PeoplePanel, type PeopleList } from "./PeoplePanel";
import { TreasuryPanel, type DeskBenchmark, type DeskInvoice, type DeskWebhook, type OrgLinks, type Treasury } from "./TreasuryPanel";
import { subscriptionSecret } from "@/lib/webhooks";
import { orgLinkPath, orgLinkToken } from "@/lib/org-links";
import { Inbox } from "./Inbox";
import { PilotsPanel } from "./PilotsPanel";
import { ContentPanel, type Campaign } from "./ContentPanel";
import { SignalsPanel, type Signals } from "./SignalsPanel";
import { HealthPanel, type Freshness } from "./OpsPanels";
import { AnalysisPanel } from "./AnalysisPanel";
import { OverviewPanel, type Ask, type Channel, type Kpi, type StatusState, type StatusTile } from "./OverviewPanel";
import { ExplorePanel } from "./ExplorePanel";
import { buildSeries, fmt, windowCompare, type Pulse, type Series } from "./pulse-core";
import { captureGaps, captureNeeds, insights as buildInsights, marketPulse, timelinessMissed, type Seen } from "./analysis-core";
import {
  inboxFallback,
  inboxFromRaw,
  needsToday,
  readSocialLog,
  readStoryLog,
  type KeyRow,
  type MoneyWindow,
  type RawInbox,
  type TodayData,
} from "./today-core";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Desk", robots: { index: false, follow: false } };

type Payments = {
  recent: { reference: string; email: string | null; plan: string | null; amount: number; currency: string | null; status: string; channel: string | null; paid_at: string; access_sent_at: string | null }[];
  totals: { currency: string | null; count: number; amount: number; month_amount: number }[];
  subscriptions: { code: string; email: string | null; plan_code: string | null; status: string; next: string | null }[];
};

type Desk = {
  views_by_day: { day: string; views: number }[];
  views_7d: number;
  views_prev_7d: number;
  top_pages: { path: string; views: number }[];
  referrers: { host: string; views: number }[];
  countries: { country: string; views: number }[];
  downloads_7d: { path: string; views: number }[];
  api_7d: { path: string; caller: string; calls: number }[];
  embeds_7d: { path: string; host: string; views: number }[];
  subscribers: number;
  subscribers_7d: number;
  unsubscribed_7d: number;
  alert_subs: number;
  alert_subs_7d: number;
  leads: { when: string; organisation: string | null; interest: string; message: string | null; name: string | null; email: string }[];
  leads_total: number;
  feedback: { when: string; path: string; found: boolean; role: string | null; looking_for: string | null }[];
  feedback_found_rate: number | null;
  fx_last_day: string | null;
  wire_last: string | null;
  wire_24h: number;
  push_state: { market: string; last_date: string }[];
};

type ReaderReport = { id: number; kind: string; country: string; item: string | null; amount: number | null; place: string | null; note: string | null; contact: string | null; status: string; created_at: string };

type People = {
  people_by_day: { day: string; people: number; views: number }[];
  people_7d: number;
  people_prev_7d: number;
  people_sources_7d: { source: string; people: number }[];
  people_countries_7d: { country: string; people: number }[];
  actions_7d: { name: string; count: number | null; prev: number | null }[];
  actions_pages_7d: { name: string; path: string; count: number }[];
};

const ACTION_LABEL: Record<string, string> = {
  newsletter_signup: "Newsletter sign-ups",
  alert_signup: "Email rate alerts",
  push_alert_on: "Phone alerts switched on",
  reader_report: "Prices and rates reported",
  reader_story: "Stories sent to the editor",
  rate_check: "“Is my rate fair?” checks",
  share: "Shares",
  enquiry: "Enquiries",
  checkout_start: "Checkouts started",
};

// People per day are counted from 7 Oct 2026, when the daily marker and owner exclusion went live.
const PEOPLE_FROM = "2026-10-07";

type Audience = {
  returning_by_day: { day: string; views: number; returning: number }[];
  returning_7d: number;
  linkedin: { path: string; source: string; views: number; views_7d: number | null; last_day: string }[];
};

// Returning readers are counted from 5 Oct 2026, when the first-visit marker went live.
const RETURNING_FROM = "2026-10-05";

/** "utm:linkedin/story" -> "LinkedIn post (story)"; a bare host stays as it is. */
const sourceLabel = (source: string) => {
  const m = source.match(/^utm:linkedin\/?(.*)$/);
  return m ? `LinkedIn post${m[1] ? ` (${m[1]})` : ""}` : source;
};

const DAY = 86400000;

const EMPTY_DESK: Desk = {
  views_by_day: [], views_7d: 0, views_prev_7d: 0, top_pages: [], referrers: [], countries: [], downloads_7d: [], api_7d: [], embeds_7d: [],
  subscribers: 0, subscribers_7d: 0, unsubscribed_7d: 0, alert_subs: 0, alert_subs_7d: 0, leads: [], leads_total: 0, feedback: [],
  feedback_found_rate: null, fx_last_day: null, wire_last: null, wire_24h: 0, push_state: [],
};
const ago = (iso: string | null, now: number) => {
  if (!iso) return "never";
  const h = (now - Date.parse(iso)) / 3600000;
  return h < 1 ? `${Math.round(h * 60)} min ago` : h < 48 ? `${Math.round(h)} h ago` : `${Math.round(h / 24)} d ago`;
};
const dayFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

function Stat({ label, value, note, tone }: { label: string; value: string | number; note?: string; tone?: "up" | "down" | "warn" }) {
  return (
    <div className="bg-surface px-4 py-4">
      <p className="text-[12px] text-muted">{label}</p>
      <p className={`mt-1 font-serif text-3xl ${tone === "warn" ? "text-down" : "text-ink"}`}>{value}</p>
      {note ? <p className={`mt-0.5 text-[12px] ${tone === "up" ? "text-up" : tone === "down" ? "text-down" : "text-muted"}`}>{note}</p> : null}
    </div>
  );
}

function Bars({ rows, now }: { rows: { day: string; views: number; returning?: number }[]; now: number }) {
  const max = Math.max(1, ...rows.map((r) => r.views));
  const days: { day: string; views: number; returning: number }[] = [];
  for (let i = 29; i >= 0; i -= 1) {
    const d = new Date(now - i * DAY).toISOString().slice(0, 10);
    const row = rows.find((r) => r.day === d);
    days.push({ day: d, views: row?.views ?? 0, returning: row?.returning ?? 0 });
  }
  return (
    <div className="flex h-28 items-end gap-[3px]">
      {days.map((d) => (
        <div
          key={d.day}
          className="flex h-full flex-1 flex-col justify-end"
          title={`${dayFmt.format(new Date(d.day))}: ${d.views} views${d.day >= RETURNING_FROM ? `, ${d.returning} from returning readers` : ""}`}
        >
          {/* Returning readers in forest at the foot of each bar, first visits above in accent. */}
          <div className="flex w-full flex-col justify-end overflow-hidden rounded-t-sm bg-accent" style={{ height: `${Math.max(2, (d.views / max) * 100)}%` }}>
            <div className="w-full bg-forest" style={{ height: `${d.views ? (d.returning / d.views) * 100 : 0}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

type ApiKey = PilotKey & { prefix: string; expires_at?: string | null };

/** A function missing from the database (migration not applied) rather than a refusal or an outage. */
const missing = (r: { ok: boolean; reason?: string } | null) => Boolean(r && !r.ok && /PGRST202|^404/.test(r.reason ?? ""));
const value = <T,>(r: { ok: boolean; value?: unknown } | null, isOk: (v: unknown) => boolean = (v) => v != null): T | null =>
  r?.ok && isOk(r.value) ? (r.value as T) : null;

/** Nairobi is UTC+3 all year: the founder's day starts at 21:00 UTC. */
const NAIROBI = 3 * 3600000;

/** A folded reference group: everything the morning panels do not need, one tap away. */
function Ref({ id, title, note, open, children }: { id: string; title: string; note: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details id={id} open={open} className="scroll-mt-20 rounded-2xl border border-rule bg-surface px-4 py-3 sm:px-5">
      <summary className="cursor-pointer list-none">
        <span className="font-serif text-lg text-ink">{title}</span>
        <span className="block text-[12px] text-muted">{note}</span>
      </summary>
      <div className="mt-4">{children}</div>
    </details>
  );
}

/** Five tabs, one job each. Server-rendered from ?tab=, so every tab is a plain link and works without JavaScript. */
const TABS = [
  { id: "today", label: "Overview", note: "Is everything working, how it is going, what needs you" },
  { id: "explore", label: "Explore", note: "Chart, compare and export any metric over 90 days" },
  { id: "analysis", label: "Analysis", note: "What changed, capture health, markets, funnel" },
  { id: "treasury", label: "Treasury Desk", note: "The 60 targets, paying institutions, packs due" },
  { id: "people", label: "People", note: "Who signed up, and readers" },
  { id: "money", label: "Money and pilots", note: "Payments, keys, funnel" },
  { id: "site", label: "Site", note: "Content, traffic, data health" },
] as const;
type Tab = (typeof TABS)[number]["id"];
const isTab = (t: string | undefined): t is Tab => TABS.some((x) => x.id === t);

export default async function DeskPage({ searchParams }: { searchParams: Promise<{ tab?: string; a?: string; b?: string }> }) {
  const { tab: tabParam, a: exploreA, b: exploreB } = await searchParams;
  const tab: Tab = isTab(tabParam) ? tabParam : "today";
  const key = (await cookies()).get("af_desk")?.value ?? "";
  // Local development only: the desk key "preview-empty" opens the desk with no data, to check layout and empty
  // states without the real key. Never active in a production build.
  const preview = process.env.NODE_ENV === "development" && key === "preview-empty";
  const result = key && !preview ? await rpc("af_desk", { p_secret: key }) : null;
  const desk = preview ? EMPTY_DESK : result?.ok && result.value ? (result.value as Desk) : null;

  if (!desk) {
    return (
      <PageShell share={false} crumbs={[{ href: "/", label: "Home" }, { label: "Desk" }]} kicker="Private" title="The desk">
        <p className="max-w-xl text-sm text-ink-soft">The owner’s view of Afronomics: readers, content, money, API use and data health. Enter the desk key.</p>
        <div className="mt-6 max-w-sm">
          <DeskKey wrong={Boolean(key)} />
        </div>
      </PageShell>
    );
  }

  // Every desk function at once (each re-checks the key); the page waits for the slowest, not the sum.
  const call = (fn: string, args: Record<string, unknown> = {}) => (preview ? Promise.resolve(null) : rpc(fn, { p_secret: key, ...args }));
  const wantOps = tab === "today" || tab === "analysis";
  const wantPulse = tab === "today" || tab === "explore";
  const [pay, aud, ppl, mon, ref, keyList, fun, rep, tod, inb, sig, fx, pl, trs, invs, bms, hooks, ops, seenR, pulseR] = await Promise.all([
    call("af_payments"),
    call("af_desk_audience"),
    call("af_desk_people"),
    call("af_desk_money"),
    call("af_desk_referrals"),
    call("af_api_keys_list"),
    call("af_desk_funnel"),
    call("af_reader_report_list", { p_limit: 60 }),
    call("af_desk_today"),
    call("af_desk_inbox", { p_days: 30 }),
    call("af_desk_signals"),
    preview ? Promise.resolve(null) : loadFxQuote(),
    call("af_desk_people_list", { p_limit: 300 }),
    tab === "treasury" || tab === "today" ? call("af_desk_treasury") : Promise.resolve(null),
    tab === "treasury" || tab === "today" ? call("af_desk_invoices") : Promise.resolve(null),
    tab === "treasury" || tab === "today" ? call("af_desk_benchmarks") : Promise.resolve(null),
    tab === "treasury" ? call("af_desk_webhooks") : Promise.resolve(null),
    wantOps && !preview ? loadLiveOps() : Promise.resolve(null),
    wantOps && !preview ? rpcRead("af_timeliness", {}, 900) : Promise.resolve(null),
    wantPulse ? call("af_desk_pulse") : Promise.resolve(null),
  ]);
  const payments = value<Payments>(pay);
  const audience = value<Audience>(aud);
  const people = value<People>(ppl);
  const money = value<Money>(mon);
  const referrals = value<Referral[]>(ref, Array.isArray) ?? [];
  const apiKeys = value<ApiKey[]>(keyList, Array.isArray) ?? [];
  const funnel = value<Funnel>(fun);
  const reports = value<ReaderReport[]>(rep, Array.isArray) ?? [];
  const today0040 = value<TodayData>(tod);
  const rawInbox = value<RawInbox>(inb, Array.isArray);
  const signals = value<Signals>(sig);
  const peopleList = value<PeopleList>(pl);
  const treasury = value<Treasury>(trs);
  const deskInvoices = value<DeskInvoice[]>(invs, Array.isArray);
  const deskBenchmarks = value<DeskBenchmark[]>(bms, Array.isArray);
  const deskWebhooks = value<Omit<DeskWebhook, "secret">[]>(hooks, Array.isArray)?.map((w) => ({ ...w, secret: subscriptionSecret(process.env.AF_CRON_SECRET ?? "", w.id) })) ?? null;
  // Private links for each paying organisation, signed here on the server (lib/org-links.ts).
  const orgLinks: OrgLinks = {};
  for (const o of treasury?.orgs ?? []) {
    const pack = orgLinkToken(o.org_id, "pack");
    const bench = orgLinkToken(o.org_id, "benchmark");
    orgLinks[o.org_id] = { pack: pack ? orgLinkPath("pack", pack) : null, benchmark: bench ? orgLinkPath("benchmark", bench) : null };
  }
  // Units of each currency per US dollar; a fixed fallback for KES only if the live rate is unavailable.
  const perUsd: Record<string, number> = { USD: 1, ...(fx?.rates ?? { KES: 129 }) };
  const fxNote = fx ? `${fx.sourceName} rates of ${fx.updated.slice(5, 16)}` : "a fixed KES 129 to the dollar (live rate unavailable)";

  const now = renderTime();
  const todayNbo = new Date(now + NAIROBI).toISOString().slice(0, 10);
  const nboMidnight = Date.parse(`${todayNbo}T00:00:00Z`) - NAIROBI;
  const weekAgoDay = new Date(now - 7 * DAY).toISOString().slice(0, 10);

  // Money: real payments (status 'success') only. From af_desk_today (0040) or, before it, the existing functions.
  const successes = (payments?.recent ?? []).filter((p) => p.status === "success" && p.paid_at);
  const w7 = money?.windows.find((w) => w.days === 7) ?? funnel?.windows.find((w) => w.days === 7);
  const w30 = money?.windows.find((w) => w.days === 30) ?? funnel?.windows.find((w) => w.days === 30);
  const windows: MoneyWindow[] = today0040
    ? [
        { label: "today", rows: today0040.money.map((m) => ({ currency: m.currency, amount: m.today })), count: today0040.money.reduce((n, m) => n + m.n_today, 0) },
        { label: "7 days", rows: today0040.money.map((m) => ({ currency: m.currency, amount: m.d7 })) },
        { label: "30 days", rows: today0040.money.map((m) => ({ currency: m.currency, amount: m.d30 })) },
        { label: "all time", rows: today0040.money.map((m) => ({ currency: m.currency, amount: m.all_time })), count: today0040.money.reduce((n, m) => n + m.n_all, 0) },
      ]
    : [
        {
          label: "today",
          rows: successes.filter((p) => Date.parse(p.paid_at) >= nboMidnight).map((p) => ({ currency: p.currency, amount: p.amount })),
          count: successes.filter((p) => Date.parse(p.paid_at) >= nboMidnight).length,
        },
        { label: "7 days", rows: w7?.paid ?? [] },
        { label: "30 days", rows: w30?.paid ?? [] },
        {
          label: "all time",
          rows: money ? money.revenue.map((r) => ({ currency: r.currency, amount: r.all_time })) : (payments?.totals ?? []).map((t) => ({ currency: t.currency, amount: t.amount })),
          count: money ? money.revenue.reduce((n, r) => n + r.payments, 0) : (payments?.totals ?? []).reduce((n, t) => n + t.count, 0),
        },
      ];

  // Keys: the list, plus 7-day use and markets (af_desk_funnel) and days used (af_desk_today).
  const usage = new Map((funnel?.keys ?? []).map((k) => [k.id, k]));
  const days = new Map((today0040?.key_days ?? []).map((k) => [k.id, k]));
  const keys: KeyRow[] = apiKeys.map((k) => ({
    ...k,
    calls_7d: usage.get(k.id)?.calls_7d ?? null,
    last_day: usage.get(k.id)?.last_day ?? null,
    paths_30d: usage.get(k.id)?.paths_30d ?? [],
    expires_at: k.expires_at ?? days.get(k.id)?.expires_at ?? null,
    days_used: days.get(k.id)?.days_used ?? null,
    days_used_7d: days.get(k.id)?.days_used_7d ?? null,
  }));

  const inbox = rawInbox ? inboxFromRaw(rawInbox) : inboxFallback(desk.leads, desk.feedback, funnel?.survey_notes ?? []);

  // Setup gaps the server can see without revealing a value: a missing migration, an unset secret.
  const setup: { label: string; detail: string }[] = [];
  if (!preview && (missing(tod) || missing(inb))) setup.push({ label: "Apply migration 0040", detail: "supabase/migrations/0040_desk_today.sql: days used, money today, inbox “mark handled”, traffic by campaign" });
  if (!preview && missing(pl)) setup.push({ label: "Apply migration 0047", detail: "supabase/migrations/0047_desk_people_list.sql: the People tab (one row per person who gave us an email)" });
  if (!preview && (missing(invs) || missing(bms))) setup.push({ label: "Apply migration 0049", detail: "supabase/migrations/0049_benchmarks_invoices.sql: invoices and benchmark uploads on the Treasury tab (not in the database yet)" });
  if (!preview && missing(hooks)) setup.push({ label: "Apply migration 0050", detail: "supabase/migrations/0050_webhooks.sql: result webhooks for paying institutions (not in the database yet)" });
  if (!preview && missing(fun)) setup.push({ label: "Apply migration 0034", detail: "the funnel, click counts and surveys" });
  if (!preview && wantPulse && missing(pulseR)) setup.push({ label: "Apply migration 0051", detail: "supabase/migrations/0051_desk_pulse.sql: 90-day trends on Overview and the Explore tab (one read-only function)" });
  if (!process.env.PAID_KEY_SECRET) setup.push({ label: "Set PAID_KEY_SECRET in Vercel", detail: "Paid keys are derived from the Paystack secret until it is set (security review L-5). A fresh 32-byte random value." });
  if (!process.env.DOWNLOAD_SECRET) setup.push({ label: "Set DOWNLOAD_SECRET in Vercel", detail: "Download sessions are signed with a key derived from PAID_KEY_SECRET or the cron secret until it is set." });
  if (!process.env.PAYSTACK_SECRET_KEY) setup.push({ label: "PAYSTACK_SECRET_KEY is not set here", detail: "Checkout and payment checks cannot run on this deployment." });

  // Analysis: capture health, market moves and what changed, from data already loaded above.
  const pulse = marketPulse(now);
  const seen = seenR?.ok && Array.isArray(seenR.value) ? (seenR.value as Seen[]) : null;
  const tl = seen ? timelinessMissed(seen, pulse) : null;
  const gaps = captureGaps(desk.views_by_day, now, desk.views_by_day.map((d) => d.day).sort()[0] ?? weekAgoDay);
  const idx = billIndexLatest();
  const mw7 = money?.windows.find((w) => w.days === 7);
  const mw30 = money?.windows.find((w) => w.days === 30);
  const insightList = buildInsights({
    now,
    ops,
    gaps,
    pulse,
    timeliness: tl,
    fxLastDay: desk.fx_last_day,
    wireLast: desk.wire_last,
    views7d: desk.views_7d,
    viewsPrev7d: desk.views_prev_7d,
    people7d: people?.people_7d ?? null,
    peoplePrev7d: people?.people_prev_7d ?? null,
    actions: people?.actions_7d ?? [],
    actionLabel: ACTION_LABEL,
    subscribers7d: desk.subscribers_7d,
    unsubscribed7d: desk.unsubscribed_7d,
    payments7d: mw7?.payments ?? successes.filter((p) => Date.parse(p.paid_at) >= now - 7 * DAY).length,
    payments30d: mw30?.payments ?? successes.filter((p) => Date.parse(p.paid_at) >= now - 30 * DAY).length,
    index: idx ? { value: idx.latest.value, bpsWeek: idx.bpsWeek, bpsMonth: idx.bpsMonth, date: idx.latest.date } : null,
  });
  const lastViewDay = desk.views_by_day.filter((d) => d.views > 0).map((d) => d.day).sort().at(-1) ?? null;

  const needs = [...captureNeeds(insightList), ...needsToday({
    payments: payments?.recent ?? [],
    inbox,
    setup,
    now,
    treasury: treasury
      ? {
          packsUnsent: treasury.packs_due.filter((p) => !p.sent_at).map((p) => ({ name: p.name })),
          benchmarksToCheck: (deskBenchmarks ?? []).filter((b) => !b.reviewed_at).map((b) => ({ name: b.name, quarter: b.quarter })),
          unpaidInvoices: (deskInvoices ?? []).filter((i) => !i.paid_on),
          targetsDue: treasury.targets.filter((t): t is typeof t & { next_date: string } => Boolean(t.next_date) && !["won", "lost"].includes(t.stage)),
        }
      : undefined,
  })];

  // Content: the last 7 days of stories and LinkedIn posts, and what each campaign brought.
  const stories = readStoryLog(weekAgoDay);
  const posts = readSocialLog(weekAgoDay);
  const briefViews = today0040 ? new Map(today0040.briefs.map((b) => [b.path, b])) : null;
  const liBySource = new Map<string, number>();
  for (const r of audience?.linkedin ?? []) liBySource.set(r.source, (liBySource.get(r.source) ?? 0) + (r.views_7d ?? 0));
  const campaigns: Campaign[] = today0040
    ? today0040.campaigns
    : [...liBySource].map(([source, v]) => ({ campaign: sourceLabel(source), views_7d: v, people_7d: null, views_30d: null, top_path: null })).sort((a, b) => b.views_7d - a.views_7d);

  // Feed freshness from the repo files, so a stalled extractor shows here before anyone notices.
  const bonds = loadBonds().rows[0]?.value_date ?? null;
  const rates = loadKenyaRates();
  const freshness: Freshness[] = [
    ...billMarkets.map((m) => {
      const last = loadBillMarket(m.slug).rows[0]?.date ?? null;
      const age = last ? Math.round((now - Date.parse(last)) / DAY) : null;
      const expect = m.slug === "nigeria" || m.slug === "tanzania" || m.slug === "zambia" || m.slug === "uganda" ? 21 : 10;
      return { name: `${m.country} bills`, value: age == null ? "none" : `${age} d`, stale: age == null || age > expect, note: last ?? undefined };
    }),
    { name: "Kenya bonds", value: bonds ? `${Math.round((now - Date.parse(bonds)) / DAY)} d` : "none", stale: !bonds || now - Date.parse(bonds) >= 45 * DAY },
    { name: "Kenya rates", value: rates.updated_at ? ago(rates.updated_at, now) : "none", stale: !rates.updated_at || now - Date.parse(rates.updated_at) >= 3 * DAY },
    { name: "FX archive", value: desk.fx_last_day ?? "none", stale: !desk.fx_last_day || now - Date.parse(desk.fx_last_day) >= 2 * DAY },
    { name: "Wire archive", value: `${desk.wire_24h} / 24h`, stale: desk.wire_24h === 0, note: ago(desk.wire_last, now) },
    { name: "Alert checker", value: `${desk.push_state.length} markets`, stale: false },
  ];

  const change = desk.views_prev_7d ? Math.round(((desk.views_7d - desk.views_prev_7d) / desk.views_prev_7d) * 100) : null;
  const apiCalls = desk.api_7d.reduce((n, r) => n + r.calls, 0);
  const downloads = desk.downloads_7d.reduce((n, r) => n + r.views, 0);
  const returningShare = audience && desk.views_7d ? Math.round((audience.returning_7d / desk.views_7d) * 100) : null;
  const linkedin7d = audience ? audience.linkedin.reduce((n, r) => n + (r.views_7d ?? 0), 0) : null;
  const health = loadHealth();
  // The Today tab: 30-day money, readers this week, new people this week.
  const t30 = toUsd(windows[2].rows, perUsd).total;
  const todayFigures: TodayFigures = {
    collected30d: `$${t30 < 10 && t30 > 0 ? t30.toFixed(2) : Math.round(t30).toLocaleString("en-US")}`,
    // From the 50 latest payments; exact until the 51st payment in a month.
    payments30d: successes.filter((p) => Date.parse(p.paid_at) >= now - 30 * DAY).length,
    people7d: people?.people_7d ?? null,
    peoplePrev7d: people?.people_prev_7d ?? null,
    newPeople7d: peopleList?.new_7d ?? desk.subscribers_7d,
    knownPeople: peopleList?.total ?? null,
  };
  // Overview and Explore: every daily count (af_desk_pulse, migration 0051) as one aligned set of series.
  const pulseData = value<Pulse>(pulseR, (v) => Boolean(v && Array.isArray((v as Pulse).days)));
  const series: Series | null = pulseData ? buildSeries(pulseData, perUsd) : null;
  const status = overviewStatus({ ops, pulse, tl, fxLastDay: desk.fx_last_day, wireLast: desk.wire_last, wire24h: desk.wire_24h, now });
  const kpis = overviewKpis(series, { desk, people, todayFigures });
  const channels: Channel[] = series
    ? (() => {
        const w = (id: string) => windowCompare(series.values[id], 7);
        const all = w("readers");
        const rows = [
          { label: "Google", ...w("from_google") },
          { label: "LinkedIn", ...w("from_linkedin") },
          { label: "AI assistants", ...w("from_ai") },
        ];
        const known = rows.reduce((n, r) => n + r.current, 0);
        const knownPrev = rows.reduce((n, r) => n + (r.previous ?? 0), 0);
        return [
          ...rows.map((r) => ({ label: r.label, current: r.current, previous: r.previous })),
          { label: "Direct, other sites and apps", current: Math.max(0, all.current - known), previous: all.previous == null ? null : Math.max(0, all.previous - knownPrev) },
        ];
      })()
    : [];
  const monthAgoIso = new Date(now - 30 * DAY).toISOString();
  const asks: Ask[] = [
    ...(signals?.search_misses ?? []).map((m) => ({ text: m.query, count: m.count, source: "search" as const })),
    ...(pulseData?.feedback ?? desk.feedback.map((f) => ({ ...f, found: f.found, path: f.path })))
      .filter((f) => ("when" in f ? f.when : "") >= monthAgoIso && !f.found && f.looking_for?.trim())
      .map((f) => ({ text: f.looking_for!.trim().slice(0, 160), count: 1, source: "feedback" as const, path: f.path })),
  ];
  const seenByMarket: Record<string, string> = {};
  for (const s of pulseData?.seen ?? seen ?? []) if (!seenByMarket[s.market] || s.first_seen_at > seenByMarket[s.market]) seenByMarket[s.market] = s.first_seen_at;

  const moneyNote = `Real payments only (status “success”; tests never counted). Today starts at midnight Nairobi. US dollars at ${fxNote}.${today0040 ? "" : " Before migration 0040, today is read from the 50 latest payments."}`;

  return (
    <PageShell share={false} crumbs={[{ href: "/", label: "Home" }, { label: "Desk" }]} kicker={`Private · ${new Date(now + NAIROBI).toUTCString().replace(" GMT", "").slice(0, -3)} Nairobi`} title="The desk">
      <nav aria-label="Desk tabs" className="-mx-4 -mt-2 mb-6 flex gap-1 overflow-x-auto border-b border-rule px-4 sm:mx-0 sm:px-0">
        {TABS.map((t) => (
          <Link
            key={t.id}
            href={t.id === "today" ? "/desk" : `/desk?tab=${t.id}`}
            aria-current={tab === t.id ? "page" : undefined}
            className={`-mb-px inline-flex min-h-11 shrink-0 items-center border-b-2 px-3 text-sm font-semibold ${
              tab === t.id ? "border-accent text-ink" : "border-transparent text-muted hover:text-forest"
            }`}
          >
            {t.label}
          </Link>
        ))}
      </nav>

      {tab === "today" ? (
        <div className="space-y-10">
          <OverviewPanel
            status={status}
            kpis={kpis}
            kpiNote={
              series
                ? "Complete UTC days to yesterday against the 7 before; bars are the last 30 days. Tap a number to chart it in Explore."
                : "Trends and sparklines arrive with migration 0051; until then these are the desk’s existing weekly counts."
            }
            insights={insightList}
            asks={asks}
            channels={channels}
            topPages={desk.top_pages}
            markets={pulse}
            seenByMarket={seenByMarket}
            now={now}
            needs={<TodayPanel figures={null} needs={needs} />}
          />
          <Inbox items={inbox} now={now} canHandle={Boolean(rawInbox)} />
        </div>
      ) : null}

      {tab === "explore" ? (
        series ? (
          <ExplorePanel series={series} initialA={exploreA} initialB={exploreB} />
        ) : (
          <div className="max-w-2xl rounded-xl border border-rule bg-surface px-4 py-3 text-sm text-ink-soft">
            Explore charts every metric the desk counts over 90 days. It needs one read-only database function:{" "}
            <code className="text-[12px]">supabase/migrations/0051_desk_pulse.sql</code>. Apply it in Supabase (SQL editor or{" "}
            <code className="text-[12px]">supabase db push</code>) and this tab fills in; nothing else changes.
          </div>
        )
      ) : null}

      {tab === "analysis" ? (
        <AnalysisPanel
          now={now}
          insights={insightList}
          ops={ops}
          gaps={gaps}
          pulse={pulse}
          capture={{ fxLastDay: desk.fx_last_day, wireLast: desk.wire_last, wire24h: desk.wire_24h, lastViewDay, timelinessLatest: tl?.latestEntry ?? null, timelinessMissed: tl?.missed ?? [] }}
          funnel={[
            { label: "Readers", value: mw30?.people ?? null },
            { label: "Newsletter sign-ups", value: mw30?.newsletter_signups ?? null },
            { label: "Alert sign-ups", value: mw30?.alert_signups ?? null },
            { label: "Pricing page readers", value: mw30?.buying_page_people ?? null },
            { label: "Checkouts and leads", value: mw30 ? mw30.checkouts + mw30.leads + mw30.enquiries : null },
            { label: "Payments", value: mw30?.payments ?? null },
          ]}
        />
      ) : null}

      {tab === "treasury" ? (
        <TreasuryPanel
          data={treasury}
          links={orgLinks}
          invoices={deskInvoices}
          benchmarks={deskBenchmarks}
          webhooks={deskWebhooks}
          at={now}
          applyNote={missing(trs) ? "Waiting for migration 0048 (supabase/migrations/0048_treasury_desk.sql). It is applied only on the founder’s yes; until then the 60 names are in docs/sales/treasury-desk-targets.md." : null}
        />
      ) : null}

      {tab === "people" ? (
        <div>
          <PeoplePanel list={peopleList} applyNote={missing(pl) ? "Waiting for migration 0047 (supabase/migrations/0047_desk_people_list.sql). Until it is applied, the inbox on the Today tab lists pilot requests and enquiries." : null} />
          <section id="readers" className="mt-12 scroll-mt-20">
            <SectionTitle kicker={`Outside readers · counted from ${PEOPLE_FROM}`} title="People, not page views" note="One person = one browser on one day. Your own devices are left out." />
                {people ? (
              <div className="mt-3 grid gap-8 lg:grid-cols-3">
                <div>
                  <p className="font-serif text-4xl text-ink">{people.people_7d}</p>
                  <p className="text-[12px] text-muted">
                    people in the last 7 days{people.people_prev_7d ? ` (prior week ${people.people_prev_7d})` : ""}
                  </p>
                  <table className="data-table mt-3">
                    <tbody>
                      {people.people_by_day.filter((d) => d.day >= PEOPLE_FROM).slice(-10).reverse().map((d) => (
                        <tr key={d.day}>
                          <td className="text-sm">{d.day}</td>
                          <td className="text-right text-sm font-semibold">{d.people}</td>
                          <td className="text-right text-xs text-muted">{d.views} views</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">Where they came from, 7 days</p>
                  <table className="data-table mt-2">
                    <tbody>
                      {people.people_sources_7d.map((s) => (
                        <tr key={s.source}>
                          <td className="text-sm">{sourceLabel(s.source)}</td>
                          <td className="text-right text-sm font-semibold">{s.people}</td>
                        </tr>
                      ))}
                      {people.people_countries_7d.map((c) => (
                        <tr key={`c-${c.country}`}>
                          <td className="text-sm text-muted">{c.country}</td>
                          <td className="text-right text-sm">{c.people}</td>
                        </tr>
                      ))}
                      {!people.people_sources_7d.length ? (
                        <tr>
                          <td className="text-sm text-muted">No outside readers counted yet</td>
                        </tr>
                      ) : null}
                    </tbody>
                  </table>
                </div>
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">What they did, 7 days</p>
                  <table className="data-table mt-2">
                    <tbody>
                      {Object.keys(ACTION_LABEL).map((name) => {
                        const a = people.actions_7d.find((x) => x.name === name);
                        return (
                          <tr key={name}>
                            <td className="text-sm">{ACTION_LABEL[name]}</td>
                            <td className="text-right text-sm font-semibold">{a?.count ?? 0}</td>
                            <td className="text-right text-xs text-muted">{a?.prev ? `prior ${a.prev}` : ""}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  {people.actions_pages_7d.length ? (
                    <p className="mt-2 text-[12px] leading-5 text-muted">
                      Top: {people.actions_pages_7d.slice(0, 5).map((a) => `${ACTION_LABEL[a.name] ?? a.name} on ${a.path} (${a.count})`).join(" · ")}
                    </p>
                  ) : null}
                </div>
              </div>
            ) : (
              <p className="mt-2 text-sm text-muted">Not available.</p>
            )}
          </section>
        </div>
      ) : null}

      {tab === "money" ? (
        <div className="space-y-10">
          <MoneyWindows windows={windows} perUsd={perUsd} moneyNote={moneyNote} />
          <PilotsPanel keys={keys} now={now} daysKnown={Boolean(today0040)} />
          <div className="space-y-3">
            <Ref id="ref-funnel" open title="Funnel: visitor to payment" note="Real counts, 7 and 30 days; moments that matter; survey answers">
          <FunnelPanel funnel={funnel} now={now} />
        </Ref>
            <Ref id="ref-payments" title="Payments" note="The 20 latest, with “mark access granted”">
                    <section className="mt-10">
            <SectionTitle kicker="Revenue" title="Payments" />
            <div className="mt-3 flex flex-wrap gap-3 text-sm">
              {payments?.totals.length ? (
                payments.totals.map((t) => (
                  <span key={t.currency ?? "x"} className="rounded-full border border-rule bg-surface px-3 py-1">
                    <strong>{moneyLabel(t.month_amount, t.currency)}</strong> this month · {moneyLabel(t.amount, t.currency)} all time · {t.count} payment{t.count === 1 ? "" : "s"}
                  </span>
                ))
              ) : (
                <span className="text-muted">No payments yet{process.env.PAYSTACK_SECRET_KEY ? "" : " — Paystack key not set"}.</span>
              )}
            </div>
            {payments?.recent.length ? (
              <ul className="mt-2 divide-y divide-rule">
                {payments.recent.slice(0, 20).map((p) => (
                  <li key={p.reference} className="flex flex-wrap items-baseline gap-x-3 py-2 text-sm">
                    <span className="font-semibold text-ink">{moneyLabel(p.amount, p.currency)}</span>
                    <span className="text-ink-soft">{p.plan ?? "—"}</span>
                    <a href={`mailto:${p.email ?? ""}`} className="underline">{p.email ?? "no email"}</a>
                    <span className="text-[12px] text-muted">{p.channel ?? ""} · {ago(p.paid_at, now)} · {p.reference}</span>
                    {p.access_sent_at ? <span className="text-[12px] text-up">access sent</span> : <GrantAccess reference={p.reference} />}
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        </Ref>
            <Ref id="ref-money" title="Money by product and reader funnels" note="Revenue by plan, recurring, test payments counted apart, money-transfer referrals">
          <MoneyPanel money={money} referrals={referrals} />
        </Ref>
          </div>
        </div>
      ) : null}

      {tab === "site" ? (
        <div className="space-y-12">
          <ContentPanel
            stories={stories}
            posts={posts}
            briefViews={briefViews}
            campaigns={campaigns}
            campaignsNote={
              today0040
                ? "Every tagged link (utm source/campaign): LinkedIn posts, email alerts, Telegram, widgets, shares. People = one browser a day."
                : "LinkedIn only, from af_desk_audience; every campaign and people counts after migration 0040."
            }
          />
          <div className="max-w-2xl">
            <AddIdea />
          </div>
          <SignalsPanel signals={signals} />
          <HealthPanel health={health} latency={loadLatency()} freshness={freshness} />
          <div className="space-y-3">
            <Ref id="ref-audience" open title="Audience" note={`${desk.views_7d} views and ${people?.people_7d ?? "—"} people in 7 days; subscribers, sign-ups, downloads, API`}>
                    <section className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule grid-cols-2 lg:grid-cols-4">
            <Stat label="Page views, 7 days" value={desk.views_7d} note={change == null ? "no prior week" : `${change > 0 ? "+" : ""}${change}% vs prior week`} tone={change == null ? undefined : change >= 0 ? "up" : "down"} />
            <Stat label="Returning readers, 7 days" value={audience ? audience.returning_7d : "—"} note={returningShare == null ? "not available" : `${returningShare}% of views · counted from 5 Oct`} />
            <Stat label="LinkedIn visits, 7 days" value={linkedin7d ?? "—"} note="from posts and linkedin.com" />
            <Stat label="Subscribers" value={desk.subscribers} note={`+${desk.subscribers_7d} this week${desk.unsubscribed_7d ? `, −${desk.unsubscribed_7d}` : ""}`} tone="up" />
            <Stat label="Alert sign-ups" value={desk.alert_subs} note={`+${desk.alert_subs_7d} this week`} />
            <Stat label="Data downloads, 7 days" value={downloads} />
            <Stat label="API calls, 7 days" value={apiCalls} />
            <Stat label="Leads" value={desk.leads_total} note={desk.feedback_found_rate == null ? "no feedback yet" : `${desk.feedback_found_rate}% found what they came for`} />
          </section>
        </Ref>
            <Ref id="ref-traffic" open title="Traffic" note="Views over 30 days, LinkedIn by page over 90 days, top pages, referrers, downloads, API and embeds">
                    <section className="mt-10">
            <SectionTitle kicker="Traffic" title="Views, last 30 days" />
            <div className="mt-4">
              <Bars rows={audience?.returning_by_day ?? desk.views_by_day} now={now} />
            </div>
            <p className="mt-2 text-[12px] text-muted">
              <span className="mr-1 inline-block h-2 w-2 rounded-sm bg-forest" />
              returning readers (counted from 5 Oct) <span className="ml-3 mr-1 inline-block h-2 w-2 rounded-sm bg-accent" />
              first visits
            </p>
          </section>
                    <section className="mt-10">
            <SectionTitle kicker="90 days" title="Visits from LinkedIn" />
            <table className="data-table mt-2">
              <thead>
                <tr>
                  <th>Page</th>
                  <th>From</th>
                  <th className="text-right">7 days</th>
                  <th className="text-right">90 days</th>
                  <th className="text-right">Last visit</th>
                </tr>
              </thead>
              <tbody>
                {audience?.linkedin.map((r) => (
                  <tr key={`${r.path}-${r.source}`}>
                    <td className="text-xs">
                      <Link href={r.path} className="hover:text-forest">
                        {r.path}
                      </Link>
                    </td>
                    <td className="text-xs text-muted">{sourceLabel(r.source)}</td>
                    <td className="text-right text-xs">{r.views_7d ?? 0}</td>
                    <td className="text-right text-xs">{r.views}</td>
                    <td className="text-right text-xs text-muted">{dayFmt.format(new Date(r.last_day))}</td>
                  </tr>
                ))}
                {!audience?.linkedin.length ? (
                  <tr>
                    <td colSpan={5} className="text-xs text-muted">
                      No LinkedIn visits yet. Post links carry utm_source=linkedin, so each click is counted here.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </section>
                    <section className="mt-10 grid gap-10 lg:grid-cols-3">
            <div>
              <SectionTitle kicker="7 days" title="Top pages" />
              <table className="data-table mt-2">
                <tbody>
                  {desk.top_pages.map((r) => (
                    <tr key={r.path}>
                      <td className="text-xs">
                        <Link href={r.path} className="hover:text-forest">
                          {r.path}
                        </Link>
                      </td>
                      <td className="text-right text-xs">{r.views}</td>
                    </tr>
                  ))}
                  {!desk.top_pages.length ? <tr><td className="text-xs text-muted">No views yet</td></tr> : null}
                </tbody>
              </table>
            </div>
            <div>
              <SectionTitle kicker="7 days" title="Where visitors came from" />
              <table className="data-table mt-2">
                <tbody>
                  {desk.referrers.map((r) => (
                    <tr key={r.host}>
                      <td className="text-xs">{r.host}</td>
                      <td className="text-right text-xs">{r.views}</td>
                    </tr>
                  ))}
                  {desk.countries.map((r) => (
                    <tr key={`c-${r.country}`}>
                      <td className="text-xs text-muted">{r.country}</td>
                      <td className="text-right text-xs text-muted">{r.views}</td>
                    </tr>
                  ))}
                  {!desk.referrers.length && !desk.countries.length ? <tr><td className="text-xs text-muted">Nothing yet</td></tr> : null}
                </tbody>
              </table>
            </div>
            <div>
              <SectionTitle kicker="7 days" title="Downloads, API and embeds" />
              <table className="data-table mt-2">
                <tbody>
                  {desk.downloads_7d.map((r) => (
                    <tr key={r.path}>
                      <td className="text-xs">{r.path.replace("/download/data/", "")}</td>
                      <td className="text-right text-xs">{r.views}</td>
                    </tr>
                  ))}
                  {desk.api_7d.map((r) => (
                    <tr key={`${r.path}-${r.caller}`}>
                      <td className="text-xs">
                        {r.path.replace("/api/v1/", "api: ")} <span className="text-muted">{r.caller}</span>
                      </td>
                      <td className="text-right text-xs">{r.calls}</td>
                    </tr>
                  ))}
                  {desk.embeds_7d.map((r) => (
                    <tr key={`${r.path}-${r.host}`}>
                      <td className="text-xs">
                        {r.path.replace("/embed/", "embed: ")} <span className="text-muted">{r.host}</span>
                      </td>
                      <td className="text-right text-xs">{r.views}</td>
                    </tr>
                  ))}
                  {!desk.downloads_7d.length && !desk.api_7d.length && !desk.embeds_7d.length ? <tr><td className="text-xs text-muted">Nothing yet</td></tr> : null}
                </tbody>
              </table>
            </div>
          </section>
        </Ref>
            <Ref id="ref-readers" title="Reader reports" note="Stories for the editor and prices readers paid; hide a wrong figure">
                    <section className="mt-10 grid gap-10 lg:grid-cols-2">
            <div>
              <SectionTitle kicker="Readers" title="Stories for the editor" note="Never published as sent. Check before reporting anything." />
              <ul className="mt-2 divide-y divide-rule">
                {reports.filter((r) => r.kind === "story").slice(0, 20).map((r) => (
                  <li key={r.id} className={`py-3 text-sm ${r.status === "hidden" ? "opacity-50" : ""}`}>
                    <p className="text-[12px] text-muted">
                      {reportCountry(r.country)?.name ?? r.country}
                      {r.place ? ` · ${r.place}` : ""} · {ago(r.created_at, now)}
                      {r.contact ? ` · ${r.contact}` : ""} · {r.status === "hidden" ? "done" : <HideReport id={r.id} />}
                    </p>
                    <p className="mt-1 whitespace-pre-line text-[13px] text-ink-soft">{r.note}</p>
                  </li>
                ))}
                {!reports.some((r) => r.kind === "story") ? <li className="py-3 text-sm text-muted">No stories yet</li> : null}
              </ul>
            </div>
            <div>
              <SectionTitle kicker="Readers" title="Latest prices and rates" note="Hide a figure that is plainly wrong; it leaves the published medians." />
              <ul className="mt-2 divide-y divide-rule">
                {reports.filter((r) => r.kind !== "story").slice(0, 30).map((r) => (
                  <li key={r.id} className={`flex flex-wrap items-baseline gap-x-2 py-2 text-sm ${r.status === "hidden" ? "line-through opacity-50" : ""}`}>
                    <span className="text-ink">{reportItem(r.item ?? "")?.label ?? r.item}</span>
                    <span className="font-semibold">{r.amount}{r.kind === "rate" ? "%" : ` ${reportCountry(r.country)?.currency ?? ""}`}</span>
                    <span className="text-[12px] text-muted">
                      {reportCountry(r.country)?.name ?? r.country}
                      {r.place ? ` · ${r.place}` : ""} · {ago(r.created_at, now)}
                    </span>
                    {r.status !== "hidden" ? <HideReport id={r.id} /> : null}
                  </li>
                ))}
                {!reports.some((r) => r.kind !== "story") ? <li className="py-3 text-sm text-muted">No reports yet</li> : null}
              </ul>
              <p className="mt-2 text-[12px] text-muted">
                Published at <Link href="/rates/what-readers-paid" className="underline">/rates/what-readers-paid</Link>.
              </p>
            </div>
          </section>
        </Ref>
            <Ref id="ref-admin" title="Corrections and press list" note="Log a correction to a published figure; add to the Monday ASBI release list">
                    <section className="mt-10 grid gap-10 lg:grid-cols-2">
            <div>
              <SectionTitle kicker="Reference" title="Log a correction to a published figure" />
              <div className="mt-4">
                <AddCorrection />
              </div>
            </div>
            <div>
              <SectionTitle kicker="Press" title="Who gets the Monday ASBI release" />
              <div className="mt-4">
                <AddPress />
              </div>
            </div>
          </section>
        </Ref>
          </div>
          <OwnerDevice />
        </div>
      ) : null}

      <p className="mt-10 text-xs text-muted">
        Counts come from the privacy-first page counter (no cookies, no IPs). Leads, sign-ups and feedback are what people typed. GitHub Actions and Vercel logs hold the rest.
      </p>
    </PageShell>
  );
}

const worst = (...xs: StatusState[]): StatusState => (["down", "warn", "unknown", "ok"] as const).find((t) => xs.includes(t)) ?? "ok";
const agoShort = (iso: string | null, now: number) => {
  if (!iso) return "never";
  const h = (now - Date.parse(iso)) / 3600000;
  return h < 1 ? `${Math.max(1, Math.round(h * 60))} min ago` : h < 48 ? `${Math.round(h)} h ago` : `${Math.round(h / 24)} d ago`;
};

/** The Overview's "is everything working" strip: site, scheduled runs, markets, timeliness, FX, headlines, the Morning. */
function overviewStatus(x: {
  ops: Awaited<ReturnType<typeof loadLiveOps>> | null;
  pulse: ReturnType<typeof marketPulse>;
  tl: ReturnType<typeof timelinessMissed> | null;
  fxLastDay: string | null;
  wireLast: string | null;
  wire24h: number;
  now: number;
}): StatusTile[] {
  const { ops, now } = x;
  const reached = Boolean(ops?.reached);
  const failing = ops?.workflows.filter((w) => w.failStreak > 0) ?? [];
  const stale = x.pulse.filter((p) => p.stale);
  const fxAge = x.fxLastDay ? Math.floor((now - Date.parse(x.fxLastDay)) / DAY) : null;
  const wireH = x.wireLast ? (now - Date.parse(x.wireLast)) / 3600000 : null;
  const morning = ops?.workflows.find((w) => w.name === "Morning note");
  const siteCheck = ops?.workflows.find((w) => w.name === "African auctions");
  return [
    {
      label: "Live site",
      value: !reached ? "—" : ops!.behind == null ? "Deployed" : ops!.behind === 0 ? "Current" : `${ops!.behind} behind`,
      note: !reached ? "GitHub not reached" : ops!.behind ? `missing work since ${agoShort(ops!.behindSince, now)}` : siteCheck ? `site check ${siteCheck.conclusion === "success" ? "passed" : "failed"} ${agoShort(siteCheck.at, now)}` : "on main",
      state: !reached ? "unknown" : worst(ops!.behind ? ((now - Date.parse(ops!.behindSince ?? new Date(now).toISOString())) / 3600000 > 3 ? "down" : "warn") : "ok", siteCheck && siteCheck.failStreak > 0 ? "down" : "ok"),
      href: "?tab=analysis#capture",
    },
    {
      label: "Scheduled runs",
      value: !reached ? "—" : failing.length ? `${failing.length} failing` : "All passing",
      note: !reached ? "GitHub not reached" : failing.length ? failing.map((w) => w.name).join(", ") : `${ops!.workflows.length} workflows`,
      state: !reached ? "unknown" : failing.some((w) => w.failStreak >= 2) ? "down" : failing.length ? "warn" : "ok",
      href: failing[0]?.url ?? "?tab=analysis#capture",
    },
    {
      label: "Markets fresh",
      value: `${x.pulse.length - stale.length} / ${x.pulse.length}`,
      note: stale.length ? `late: ${stale.map((p) => p.country).join(", ")}` : "all inside their cycle",
      state: stale.length >= 3 ? "down" : stale.length ? "warn" : "ok",
      href: "#markets-glance",
    },
    {
      label: "Timeliness record",
      value: x.tl ? agoShort(x.tl.latestEntry, now) : "—",
      note: !x.tl ? "not read" : x.tl.missed.length ? `missed ${x.tl.missed.join(", ")}` : "every latest result seen",
      state: !x.tl ? "unknown" : x.tl.missed.length >= 3 ? "down" : x.tl.missed.length ? "warn" : "ok",
      href: "?tab=analysis#capture",
    },
    {
      label: "FX archive",
      value: x.fxLastDay ?? "never",
      note: fxAge == null ? "no capture" : fxAge === 0 ? "captured today" : `${fxAge} d ago`,
      state: fxAge == null || fxAge >= 2 ? "down" : "ok",
      href: "?tab=site#ops",
    },
    {
      label: "Headlines",
      value: `${x.wire24h} / 24 h`,
      note: `last ${agoShort(x.wireLast, now)}`,
      state: wireH == null || wireH > 36 ? "down" : x.wire24h === 0 ? "warn" : "ok",
      href: "/news",
    },
    {
      label: "The Morning",
      value: !morning ? "—" : morning.conclusion === "success" ? "Sent" : "Failed",
      note: morning ? `${morning.at.slice(0, 10)}${morning.failStreak ? ` · ${morning.failStreak} in a row` : ""}` : "no run found",
      state: !morning ? "unknown" : morning.failStreak >= 2 ? "down" : morning.failStreak ? "warn" : "ok",
      href: morning?.url ?? "/morning",
    },
  ];
}

/** The Overview's eight numbers: from the 90-day series when migration 0051 is in, else from the existing desk counts. */
function overviewKpis(series: Series | null, x: { desk: Desk; people: People | null; todayFigures: TodayFigures }): Kpi[] {
  const def: { id: string; label: string; better?: "down"; note: string }[] = [
    { id: "readers", label: "Readers", note: "one browser a day" },
    { id: "views", label: "Page views", note: "pages, not API" },
    { id: "api_calls", label: "API calls", note: "keyed and open" },
    { id: "subscribers", label: "Newsletter sign-ups", note: "new subscribers" },
    { id: "alerts", label: "Rate alerts", note: "created" },
    { id: "leads", label: "Leads", note: "enquiries and pilots" },
    { id: "revenue_usd", label: "Revenue", note: "real payments, US$" },
    { id: "event:search_miss", label: "Failed searches", better: "down", note: "searches that found nothing" },
  ];
  if (series) {
    return def
      .filter((d) => series.values[d.id])
      .map((d) => {
        const v = series.values[d.id];
        const w = windowCompare(v, 7);
        const money = d.id === "revenue_usd";
        return {
          id: d.id,
          label: d.label,
          value: fmt(w.current, money),
          note: `${d.note} · today ${fmt(w.today, money)}`,
          change: w.change,
          better: d.better ?? "up",
          spark: v.slice(-31, -1),
          href: `?tab=explore&a=${encodeURIComponent(d.id)}`,
        };
      });
  }
  const { desk, people } = x;
  const pc = (a: number | null, b: number | null) => (a != null && b ? Math.round(((a - b) / b) * 100) : null);
  return [
    { id: "readers", label: "Readers", value: people ? String(people.people_7d) : "—", note: "one browser a day", change: pc(people?.people_7d ?? null, people?.people_prev_7d ?? null), better: "up", spark: null, href: "?tab=people#readers" },
    { id: "views", label: "Page views", value: String(desk.views_7d), note: "pages, not API", change: pc(desk.views_7d, desk.views_prev_7d), better: "up", spark: null, href: "?tab=site#ref-traffic" },
    { id: "api_calls", label: "API calls", value: String(desk.api_7d.reduce((n, r) => n + r.calls, 0)), note: "keyed and open", change: null, better: "up", spark: null, href: "?tab=site#ref-traffic" },
    { id: "subscribers", label: "Newsletter sign-ups", value: String(desk.subscribers_7d), note: `${desk.subscribers} in all`, change: null, better: "up", spark: null, href: "?tab=people" },
    { id: "alerts", label: "Rate alerts", value: String(desk.alert_subs_7d), note: `${desk.alert_subs} in all`, change: null, better: "up", spark: null, href: "?tab=people" },
    { id: "people", label: "New people", value: String(x.todayFigures.newPeople7d), note: "gave us an email", change: null, better: "up", spark: null, href: "?tab=people" },
  ];
}
