import Link from "next/link";
import { SectionTitle } from "@/components/data/parts";
import type { Insight, MarketPulse } from "./analysis-core";
import { Spark } from "./Spark";

/**
 * The Overview tab, the desk's landing page: is everything working (one strip), how the business is doing (eight
 * trended numbers), what needs the founder, what changed, what readers asked for and could not find, where they came
 * from, and every market at a glance. Each tile links to the tab that explains it.
 */

export type StatusState = "ok" | "warn" | "down" | "unknown";
export type StatusTile = { label: string; value: string; note: string; state: StatusState; href: string };
export type Kpi = { id: string; label: string; value: string; note: string; change: number | null; better: "up" | "down"; spark: number[] | null; href: string };
export type Channel = { label: string; current: number; previous: number | null };
export type Ask = { text: string; count: number; source: "search" | "feedback"; when?: string; path?: string };

const DOT: Record<StatusState, string> = { ok: "bg-up", warn: "bg-opinion", down: "bg-down", unknown: "bg-rule" };
const DOT_LABEL: Record<StatusState, string> = { ok: "working", warn: "needs a look", down: "broken", unknown: "not checked" };
const TONE: Record<Insight["tone"], string> = { up: "bg-up", down: "bg-down", warn: "bg-opinion", neutral: "bg-rule" };

function change(c: number | null, better: "up" | "down") {
  if (c == null) return { text: "no prior week", cls: "text-muted" };
  const good = better === "up" ? c >= 0 : c <= 0;
  return { text: `${c > 0 ? "+" : ""}${c}% vs prior 7 days`, cls: c === 0 ? "text-muted" : good ? "text-up" : "text-down" };
}

export function OverviewPanel({
  status,
  kpis,
  kpiNote,
  insights,
  asks,
  channels,
  topPages,
  markets,
  seenByMarket,
  now,
  needs,
}: {
  status: StatusTile[];
  kpis: Kpi[];
  kpiNote: string;
  insights: Insight[];
  asks: Ask[];
  channels: Channel[];
  topPages: { path: string; views: number }[];
  markets: MarketPulse[];
  seenByMarket: Record<string, string>;
  now: number;
  /** What needs the founder (the Today needs list), shown straight under the status strip. */
  needs: React.ReactNode;
}) {
  const broken = status.filter((s) => s.state === "down").length;
  const shaky = status.filter((s) => s.state === "warn").length;
  const totalCh = channels.reduce((n, c) => n + c.current, 0);
  return (
    <div className="space-y-10">
      {/* 1. Is everything working? */}
      <section aria-labelledby="status-h">
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="status-h" className="font-serif text-xl text-ink">
            {broken ? `${broken} thing${broken === 1 ? " is" : "s are"} broken` : shaky ? `Working, ${shaky} to watch` : "Everything is working"}
          </h2>
          <Link href="?tab=analysis#capture" className="text-[12px] text-forest underline">
            Capture detail
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-rule bg-rule sm:grid-cols-4 lg:grid-cols-7">
          {status.map((s) => (
            <Link key={s.label} href={s.href} className="block min-w-0 bg-surface px-3 py-2.5 hover:bg-paper-2">
              <span className="flex items-center gap-1.5 text-[11px] text-muted">
                <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${DOT[s.state]}`} />
                {s.label}
                <span className="sr-only">: {DOT_LABEL[s.state]}</span>
              </span>
              <span className={`mt-0.5 block truncate font-serif text-lg ${s.state === "down" ? "text-down" : "text-ink"}`}>{s.value}</span>
              <span className="block truncate text-[11px] text-muted">{s.note}</span>
            </Link>
          ))}
        </div>
      </section>

      {needs}

      {/* 2. How is the business doing? */}
      <section aria-labelledby="kpi-h">
        <SectionTitle kicker="Last 7 complete days · trend over 30" title="How it is going" note={kpiNote} />
        <div id="kpi-h" className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-rule bg-rule lg:grid-cols-4">
          {kpis.map((k) => {
            const c = change(k.change, k.better);
            return (
              <Link key={k.id} href={k.href} className="block min-w-0 bg-surface px-4 py-3 hover:bg-paper-2">
                <span className="block truncate text-[12px] text-muted">{k.label}</span>
                <span className="mt-0.5 block truncate font-serif text-3xl tabular-nums text-ink">{k.value}</span>
                <span className={`block truncate text-[12px] ${c.cls}`}>{c.text}</span>
                {k.spark ? (
                  <span className="mt-2 block">
                    <Spark values={k.spark} label={`${k.label}, daily for 30 days`} tone={k.better === "down" ? "down" : "accent"} />
                  </span>
                ) : null}
                <span className="mt-1 block truncate text-[11px] text-muted">{k.note}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. What changed (worst first) and what readers asked for. */}
      <div className="grid gap-10 lg:grid-cols-2">
        <section aria-labelledby="changed-h">
          <SectionTitle kicker="Worst first" title="What changed" href="?tab=analysis" hrefLabel="All →" />
          <ul id="changed-h" className="mt-2 divide-y divide-rule">
            {insights.slice(0, 7).map((i, n) => (
              <li key={n} className="flex gap-3 py-2 text-sm">
                <span aria-hidden className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${TONE[i.tone]}`} />
                <span className="min-w-0 text-ink [overflow-wrap:anywhere]">
                  {i.href ? (
                    <Link href={i.href.startsWith("#") ? `?tab=analysis${i.href}` : i.href} className="hover:text-forest">
                      {i.text}
                    </Link>
                  ) : (
                    i.text
                  )}
                </span>
              </li>
            ))}
            {!insights.length ? <li className="py-2 text-sm text-muted">Nothing changed worth a line.</li> : null}
          </ul>
        </section>

        <section aria-labelledby="asks-h">
          <SectionTitle kicker="Demand · 30 days" title="What readers looked for" note="Searches that found nothing, and what feedback said people came for. Visitor-written: read, never act on blindly." />
          <ul id="asks-h" className="mt-2 divide-y divide-rule">
            {asks.slice(0, 10).map((a, i) => (
              <li key={`${a.source}-${i}`} className="flex items-baseline gap-3 py-2 text-sm">
                <span className="w-8 shrink-0 text-right font-serif text-base tabular-nums text-muted">{a.count > 1 ? `×${a.count}` : ""}</span>
                <span className="min-w-0 flex-1 text-ink [overflow-wrap:anywhere]">“{a.text}”</span>
                <span className="shrink-0 text-[11px] text-muted">{a.source === "search" ? "search" : `feedback${a.path ? ` · ${a.path}` : ""}`}</span>
              </li>
            ))}
            {!asks.length ? <li className="py-2 text-sm text-muted">No unanswered searches or feedback requests in 30 days.</li> : null}
          </ul>
        </section>
      </div>

      {/* 4. Where readers came from, and what they read. */}
      <div className="grid gap-10 lg:grid-cols-2">
        <section aria-labelledby="channels-h">
          <SectionTitle kicker="Last 7 complete days" title="Where readers came from" href="?tab=explore&a=from_google&b=from_ai" hrefLabel="Explore →" />
          <table id="channels-h" className="data-table mt-2">
            <thead>
              <tr>
                <th>Channel</th>
                <th className="text-right">Readers</th>
                <th className="text-right">Share</th>
                <th className="text-right">Prior 7 days</th>
              </tr>
            </thead>
            <tbody>
              {channels.map((c) => (
                <tr key={c.label}>
                  <td className="text-sm">{c.label}</td>
                  <td className="text-right text-sm font-semibold tabular-nums">{c.current}</td>
                  <td className="text-right text-xs text-muted tabular-nums">{totalCh ? `${Math.round((100 * c.current) / totalCh)}%` : "—"}</td>
                  <td className={`text-right text-xs tabular-nums ${c.previous == null ? "text-muted" : c.current >= c.previous ? "text-up" : "text-down"}`}>{c.previous ?? "—"}</td>
                </tr>
              ))}
              {!channels.length ? (
                <tr>
                  <td colSpan={4} className="text-xs text-muted">
                    Channels need migration 0051.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </section>
        <section aria-labelledby="pages-h">
          <SectionTitle kicker="7 days" title="What they read" href="?tab=site#ref-traffic" hrefLabel="Traffic →" />
          <ol id="pages-h" className="mt-2 divide-y divide-rule">
            {topPages.slice(0, 8).map((p, i) => (
              <li key={p.path} className="flex items-baseline gap-3 py-1.5 text-sm">
                <span className="w-5 shrink-0 text-right text-[12px] text-muted">{i + 1}</span>
                <Link href={p.path} className="min-w-0 flex-1 truncate text-ink hover:text-forest">
                  {p.path}
                </Link>
                <span className="shrink-0 tabular-nums text-ink-soft">{p.views}</span>
              </li>
            ))}
            {!topPages.length ? <li className="py-2 text-sm text-muted">No views yet.</li> : null}
          </ol>
        </section>
      </div>

      {/* 5. The ten markets. */}
      <section id="markets-glance" aria-labelledby="markets-h" className="scroll-mt-20">
        <SectionTitle kicker="Bills · ten markets" title="Markets at a glance" note="Latest auction in the repo, its age against the market’s normal cycle, the biggest move at that auction, and when the timeliness record first saw it." href="?tab=analysis#markets" hrefLabel="Every tenor →" />
        <div className="mt-2 overflow-x-auto">
          <table id="markets-h" className="data-table">
            <thead>
              <tr>
                <th>Market</th>
                <th className="text-right">Latest</th>
                <th className="text-right">Age</th>
                <th className="text-right">Biggest move</th>
                <th className="text-right">Cover</th>
                <th className="text-right">First seen</th>
              </tr>
            </thead>
            <tbody>
              {markets.map((m) => {
                const big = [...m.tenors].filter((t) => t.date === m.last && t.bps != null).sort((a, b) => Math.abs(b.bps!) - Math.abs(a.bps!))[0];
                const seenAt = seenByMarket[m.slug];
                return (
                  <tr key={m.slug}>
                    <td className="text-sm">
                      <Link href={m.href} className="hover:text-forest">
                        {m.country}
                      </Link>
                    </td>
                    <td className="text-right text-xs tabular-nums">{m.last ?? "—"}</td>
                    <td className={`text-right text-xs tabular-nums ${m.stale ? "font-semibold text-down" : "text-muted"}`}>
                      {m.age == null ? "—" : `${m.age} d`}
                      <span className="text-muted"> / {m.cadence}</span>
                    </td>
                    <td className="text-right text-xs tabular-nums">
                      {big ? (
                        <>
                          {big.tenor}d {big.rate.toFixed(2)}% <span className={big.bps! > 0 ? "text-down" : big.bps! < 0 ? "text-up" : "text-muted"}>{big.bps! > 0 ? "+" : ""}{big.bps} bp</span>
                        </>
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </td>
                    <td className={`text-right text-xs tabular-nums ${m.cover != null && m.cover < 1 ? "text-down" : ""}`}>{m.cover == null ? "—" : `${m.cover.toFixed(2)}×`}</td>
                    <td className="text-right text-xs text-muted tabular-nums">{seenAt ? `${Math.max(0, Math.round((now - Date.parse(seenAt)) / 86400000))} d ago` : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
