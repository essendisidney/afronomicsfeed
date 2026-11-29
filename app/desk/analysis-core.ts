import { billMarkets, billTenors, loadBillMarket, type BillMarket, type BillTenor } from "@/lib/data/sovereign-bills";
import type { LiveOps } from "@/lib/data/ops-live";
import type { Need } from "./today-core";

/**
 * The desk's analysis: what changed, whether every feed is being captured, and how the markets moved. Pure
 * functions over data the desk already loads (repo files, the desk database functions, GitHub), so the page stays
 * one render and every figure can be traced to its source.
 */

const DAY = 86400000;
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

/** How often each market normally publishes, in days: older than this and its feed is treated as stalled. */
export const CADENCE: Record<BillMarket["slug"], number> = {
  kenya: 10, nigeria: 21, ghana: 10, uganda: 21, tanzania: 21, egypt: 10, southafrica: 10, zambia: 21, malawi: 10, mozambique: 10,
};

export type TenorMove = { tenor: BillTenor; date: string; rate: number; bps: number | null; bps4w: number | null; cover: number | null };
export type MarketPulse = { slug: BillMarket["slug"]; country: string; href: string; last: string | null; age: number | null; cadence: number; stale: boolean; tenors: TenorMove[]; cover: number | null };

const bp = (a: number, b: number) => Math.round((a - b) * 100);

/** Latest result per tenor in every market, with the move from the prior auction and from about four weeks earlier. */
export function marketPulse(now: number): MarketPulse[] {
  return billMarkets.map((m) => {
    const rows = loadBillMarket(m.slug).rows;
    const last = rows[0]?.date ?? null;
    const age = last ? Math.floor((now - Date.parse(last)) / DAY) : null;
    const tenors: TenorMove[] = [];
    for (const tenor of billTenors) {
      const list = rows.filter((r) => r.tenor === tenor);
      const latest = list[0];
      if (!latest) continue;
      const monthAgo = list.find((r) => r.date <= iso(Date.parse(latest.date) - 28 * DAY));
      tenors.push({
        tenor,
        date: latest.date,
        rate: latest.rate,
        bps: list[1] ? bp(latest.rate, list[1].rate) : null,
        bps4w: monthAgo ? bp(latest.rate, monthAgo.rate) : null,
        cover: latest.offered && latest.received != null ? latest.received / latest.offered : null,
      });
    }
    // Demand at the latest auction across tenors: total bid over total offered, where the market publishes both.
    const day = rows.filter((r) => r.date === last && r.offered && r.received != null);
    const offered = day.reduce((n, r) => n + (r.offered ?? 0), 0);
    const cover = offered ? day.reduce((n, r) => n + (r.received ?? 0), 0) / offered : null;
    // Future value dates (results published before settlement) are fresh, not negative-aged.
    const stale = age == null || age > CADENCE[m.slug];
    return { slug: m.slug, country: m.country, href: m.href, last, age: age == null ? null : Math.max(0, age), cadence: CADENCE[m.slug], stale, tenors, cover };
  });
}

export type Gap = { from: string; to: string; days: number };

/** Runs of days with no page views at all in the last 30 (before today): the counter or the database was down. */
export function captureGaps(viewsByDay: { day: string; views: number }[], now: number, since: string): Gap[] {
  const seen = new Map(viewsByDay.map((d) => [d.day, d.views]));
  const gaps: Gap[] = [];
  let open: Gap | null = null;
  for (let i = 30; i >= 1; i -= 1) {
    const d = iso(now - i * DAY);
    if (d < since) continue;
    if (!seen.get(d)) {
      if (open) {
        open.to = d;
        open.days += 1;
      } else open = { from: d, to: d, days: 1 };
    } else if (open) {
      gaps.push(open);
      open = null;
    }
  }
  if (open) gaps.push(open);
  return gaps;
}

export type Seen = { market: string; result_date: string; first_seen_at: string; kind: string };

/** Results in the repo newer than the timeliness record's latest entry for that market: detections the record missed. */
export function timelinessMissed(seen: Seen[], pulse: MarketPulse[]) {
  const lastSeen = new Map<string, string>();
  for (const s of seen) if (!lastSeen.has(s.market) || s.result_date > lastSeen.get(s.market)!) lastSeen.set(s.market, s.result_date);
  const latestEntry = seen.reduce<string | null>((a, s) => (!a || s.first_seen_at > a ? s.first_seen_at : a), null);
  const missed = pulse.filter((p) => p.last && (!lastSeen.get(p.slug) || p.last > lastSeen.get(p.slug)!)).map((p) => p.country);
  return { latestEntry, missed };
}

export type Insight = { tone: "up" | "down" | "warn" | "neutral"; text: string; href?: string; /** A few words for the Today list. */ short?: string };

const pct = (a: number, b: number) => (b ? Math.round(((a - b) / b) * 100) : null);
const signed = (n: number, unit = "") => `${n > 0 ? "+" : ""}${n}${unit}`;
const hoursSince = (at: string | null, now: number) => (at ? (now - Date.parse(at)) / 3600000 : null);

type InsightInput = {
  now: number;
  ops: LiveOps | null;
  gaps: Gap[];
  pulse: MarketPulse[];
  timeliness: ReturnType<typeof timelinessMissed> | null;
  fxLastDay: string | null;
  wireLast: string | null;
  views7d: number;
  viewsPrev7d: number;
  people7d: number | null;
  peoplePrev7d: number | null;
  actions: { name: string; count: number | null; prev: number | null }[];
  actionLabel: Record<string, string>;
  subscribers7d: number;
  unsubscribed7d: number;
  payments7d: number;
  payments30d: number;
  index: { value: number; bpsWeek: number | null; bpsMonth: number | null; date: string } | null;
};

/** What changed, worst first: capture failures, then money and readers, then the markets. Plain sentences. */
export function insights(x: InsightInput): Insight[] {
  const out: Insight[] = [];
  const { ops, now } = x;

  // 1. Capture: is everything being recorded and published?
  if (ops?.behind) {
    const h = hoursSince(ops.behindSince, now);
    out.push({ short: "Live site behind main", tone: h != null && h > 3 ? "down" : "warn", text: `The live site is ${ops.behind} commit${ops.behind === 1 ? "" : "s"} behind main${h != null ? `, missing work from the last ${h < 48 ? `${Math.round(h)} h` : `${Math.round(h / 24)} days`}` : ""}. Vercel has not deployed it: check billing and the Git connection, then redeploy.`, href: "#capture" });
  }
  for (const w of ops?.workflows.filter((w) => w.failStreak >= 2) ?? []) {
    out.push({ short: `${w.name} failing`, tone: "down", text: `${w.name} has failed ${w.failStreak} runs in a row (last ${w.at.slice(0, 10)}).`, href: w.url });
  }
  if (ops && !ops.reached) out.push({ tone: "warn", text: "GitHub could not be read, so deploys and scheduled runs are unchecked on this load.", href: "#capture" });
  const recentGap = x.gaps.find((g) => Date.parse(g.to) >= now - 4 * DAY);
  for (const g of x.gaps) {
    out.push({ short: "Page views not recorded", tone: g === recentGap ? "down" : "warn", text: `No page views were recorded ${g.days === 1 ? `on ${g.from}` : `for ${g.days} days, ${g.from} to ${g.to}`}: the counter or the database was down, and those visits are lost.`, href: "#capture" });
  }
  const fxAge = x.fxLastDay ? Math.floor((now - Date.parse(x.fxLastDay)) / DAY) : null;
  if (fxAge == null || fxAge >= 2) out.push({ short: "FX archive stalled", tone: "down", text: `The FX archive ${fxAge == null ? "has never run" : `last captured ${x.fxLastDay} (${fxAge} days ago)`}; the daily 04:15 UTC archive job is not landing.`, href: "#capture" });
  const wireH = hoursSince(x.wireLast, now);
  if (wireH == null || wireH > 36) out.push({ short: "Headline archive stalled", tone: "down", text: `The headline archive ${wireH == null ? "is empty" : `last saved a story ${Math.round(wireH / 24)} days ago`}.`, href: "#capture" });
  if (x.timeliness?.missed.length) {
    out.push({ tone: "warn", text: `The timeliness record (/reference) missed the latest result for ${x.timeliness.missed.join(", ")}; its newest entry is ${x.timeliness.latestEntry?.slice(0, 10) ?? "none"}.`, href: "#capture" });
  }
  const stale = x.pulse.filter((p) => p.stale);
  if (stale.length) out.push({ tone: "warn", text: `Past their normal cycle: ${stale.map((p) => `${p.country} (${p.age ?? "no"} d, expected ≤${p.cadence})`).join(", ")}.`, href: "#markets" });

  // 2. Money and readers.
  if (x.payments7d) out.push({ tone: "up", text: `${x.payments7d} payment${x.payments7d === 1 ? "" : "s"} in the last 7 days (${x.payments30d} in 30).`, href: "?tab=money" });
  else out.push({ tone: "neutral", text: `No payments in the last 7 days${x.payments30d ? ` (${x.payments30d} in 30)` : " or 30"}.`, href: "?tab=money" });
  const v = pct(x.views7d, x.viewsPrev7d);
  if (v != null) out.push({ tone: v >= 0 ? "up" : "down", text: `Page views ${signed(v, "%")} week on week (${x.views7d} vs ${x.viewsPrev7d}).`, href: "?tab=site#ref-traffic" });
  const p = x.people7d != null && x.peoplePrev7d ? pct(x.people7d, x.peoplePrev7d) : null;
  if (p != null) out.push({ tone: p >= 0 ? "up" : "down", text: `Readers ${signed(p, "%")} week on week (${x.people7d} people vs ${x.peoplePrev7d}).`, href: "?tab=people#readers" });
  const net = x.subscribers7d - x.unsubscribed7d;
  if (x.subscribers7d || x.unsubscribed7d) out.push({ tone: net >= 0 ? "up" : "down", text: `Subscribers ${signed(net)} net this week (${x.subscribers7d} joined, ${x.unsubscribed7d} left).`, href: "?tab=people" });
  const movers = x.actions
    .filter((a) => (a.count ?? 0) !== (a.prev ?? 0))
    .map((a) => ({ ...a, d: (a.count ?? 0) - (a.prev ?? 0) }))
    .sort((a, b) => Math.abs(b.d) - Math.abs(a.d))
    .slice(0, 2);
  for (const m of movers) out.push({ tone: m.d > 0 ? "up" : "down", text: `${x.actionLabel[m.name] ?? m.name}: ${m.count ?? 0} this week, ${signed(m.d)} on the week before.`, href: "?tab=people#readers" });

  // 3. Markets: the index and the biggest moves at the latest auctions.
  if (x.index) {
    const w = x.index.bpsWeek;
    out.push({ tone: "neutral", text: `The 364-day bill index is ${x.index.value.toFixed(2)}% (week of ${x.index.date})${w != null ? `, ${signed(w)} bp on the week` : ""}${x.index.bpsMonth != null ? `, ${signed(x.index.bpsMonth)} bp on four weeks` : ""}.`, href: "/markets/bill-index" });
  }
  const moves = x.pulse
    .flatMap((m) => m.tenors.filter((t) => t.bps != null && now - Date.parse(t.date) <= 14 * DAY).map((t) => ({ m, t })))
    .sort((a, b) => Math.abs(b.t.bps!) - Math.abs(a.t.bps!))
    .filter((a) => Math.abs(a.t.bps!) >= 5)
    .slice(0, 3);
  for (const { m, t } of moves) out.push({ tone: "neutral", text: `${m.country} ${t.tenor}-day ${t.rate.toFixed(2)}%, ${signed(t.bps!)} bp at the ${t.date} auction.`, href: m.href });
  const thin = x.pulse.filter((m) => m.cover != null && m.cover < 1 && m.last && now - Date.parse(m.last) <= 14 * DAY);
  if (thin.length) out.push({ tone: "warn", text: `Undersubscribed at the latest auction: ${thin.map((m) => `${m.country} (${m.cover!.toFixed(2)}× cover)`).join(", ")}.`, href: "#markets" });
  return out;
}

/** The capture failures that belong on the Today tab: things that lose data or keep it off the site. */
export function captureNeeds(list: Insight[]): Need[] {
  return list
    .filter((i) => i.tone === "down" && i.href && (i.href.startsWith("#capture") || i.href.startsWith("https://github.com")))
    .slice(0, 3)
    .map((i) => ({ rule: "Capture", label: i.short ?? i.text, detail: i.text, href: i.href!.startsWith("#") ? `?tab=analysis${i.href}` : i.href!, tone: "down" as const }));
}
