import Link from "next/link";
import { SectionTitle } from "@/components/data/parts";
import type { LiveOps } from "@/lib/data/ops-live";
import type { Gap, Insight, MarketPulse } from "./analysis-core";

/**
 * The Analysis tab: what changed (worst first), whether every feed is being captured and published, the ten markets
 * at a glance, and the reader-to-payment funnel with its conversion rates.
 */

const TONE: Record<Insight["tone"], string> = { up: "bg-up", down: "bg-down", warn: "bg-opinion", neutral: "bg-rule" };
const shortSha = (s: string | null) => (s ? s.slice(0, 7) : "—");
const agoText = (at: string | null, now: number) => {
  if (!at) return "never";
  const h = (now - Date.parse(at)) / 3600000;
  return h < 1 ? `${Math.max(1, Math.round(h * 60))} min ago` : h < 48 ? `${Math.round(h)} h ago` : `${Math.round(h / 24)} d ago`;
};
const bpText = (n: number | null) => (n == null ? "—" : `${n > 0 ? "+" : ""}${n}`);
const bpTone = (n: number | null) => (n == null || n === 0 ? "text-muted" : n > 0 ? "text-down" : "text-up");

export type FunnelStep = { label: string; value: number | null };

function Cell({ label, value, note, bad }: { label: string; value: string; note?: string; bad?: boolean }) {
  return (
    <div className="min-w-0 bg-surface px-3 py-2.5">
      <p className="text-[11px] text-muted">{label}</p>
      <p className={`truncate font-serif text-lg ${bad ? "text-down" : "text-ink"}`}>{value}</p>
      {note ? <p className="truncate text-[11px] text-muted">{note}</p> : null}
    </div>
  );
}

export function AnalysisPanel({
  now,
  insights,
  ops,
  gaps,
  pulse,
  capture,
  funnel,
}: {
  now: number;
  insights: Insight[];
  ops: LiveOps | null;
  gaps: Gap[];
  pulse: MarketPulse[];
  capture: { fxLastDay: string | null; wireLast: string | null; wire24h: number; lastViewDay: string | null; timelinessLatest: string | null; timelinessMissed: string[] };
  funnel: FunnelStep[];
}) {
  const failing = ops?.workflows.filter((w) => w.failStreak > 0) ?? [];
  const fxAge = capture.fxLastDay ? Math.floor((now - Date.parse(capture.fxLastDay)) / 86400000) : null;
  const top = funnel[0]?.value ?? null;
  return (
    <div className="space-y-12">
      <section aria-labelledby="changed-h">
        <SectionTitle kicker="Analysis · worst first" title="What changed" note="Capture problems first (data being lost or kept off the site), then money and readers, then the markets. Each line links to its source." />
        <ul className="mt-3 divide-y divide-rule" id="changed-h">
          {insights.map((i, n) => (
            <li key={n} className="flex gap-3 py-2.5 text-sm">
              <span aria-hidden className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${TONE[i.tone]}`} />
              <span className="min-w-0 text-ink [overflow-wrap:anywhere]">
                {i.href ? (
                  <Link href={i.href} className="hover:text-forest">
                    {i.text}
                  </Link>
                ) : (
                  i.text
                )}
              </span>
            </li>
          ))}
          {!insights.length ? <li className="py-2.5 text-sm text-muted">Nothing changed worth a line.</li> : null}
        </ul>
      </section>

      <section id="capture" className="scroll-mt-20">
        <SectionTitle
          kicker="Capture"
          title={ops?.behind || failing.some((w) => w.failStreak >= 2) || gaps.length || (fxAge ?? 9) >= 2 ? "Something is not being captured" : "Everything is being captured"}
          note="Live from GitHub (deploys and scheduled runs, checked every 10 minutes) and the database (page counter, FX and headline archives, timeliness record)."
        />
        <div className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-rule bg-rule sm:grid-cols-3 lg:grid-cols-6">
          <Cell
            label="Live site vs main"
            value={ops?.behind == null ? "unknown" : ops.behind === 0 ? "current" : `${ops.behind} behind`}
            note={ops?.behind ? `missing since ${agoText(ops.behindSince, now)}` : `deployed ${shortSha(ops?.deployedSha ?? null)}`}
            bad={Boolean(ops?.behind)}
          />
          <Cell label="Scheduled runs" value={ops?.reached ? (failing.length ? `${failing.length} failing` : "all passing") : "unread"} note={ops?.reached ? `${ops.workflows.length} workflows` : "GitHub not reached"} bad={failing.some((w) => w.failStreak >= 2)} />
          <Cell label="Page counter" value={capture.lastViewDay ?? "none"} note={gaps.length ? `${gaps.reduce((n, g) => n + g.days, 0)} days lost in 30` : "no gaps in 30 days"} bad={gaps.length > 0} />
          <Cell label="FX archive" value={capture.fxLastDay ?? "none"} note={fxAge == null ? "never" : `${fxAge} d old`} bad={fxAge == null || fxAge >= 2} />
          <Cell label="Headline archive" value={`${capture.wire24h} / 24 h`} note={`last ${agoText(capture.wireLast, now)}`} bad={capture.wire24h === 0} />
          <Cell label="Timeliness record" value={capture.timelinessLatest ? capture.timelinessLatest.slice(0, 10) : "none"} note={capture.timelinessMissed.length ? `missed ${capture.timelinessMissed.length} market${capture.timelinessMissed.length === 1 ? "" : "s"}` : "up to date"} bad={capture.timelinessMissed.length > 0} />
        </div>
        {ops?.workflows.length ? (
          <table className="data-table mt-4">
            <thead>
              <tr>
                <th>Workflow</th>
                <th>Last run</th>
                <th className="text-right">Failed in a row</th>
              </tr>
            </thead>
            <tbody>
              {ops.workflows.map((w) => (
                <tr key={w.name}>
                  <td className="text-xs">
                    <a href={w.url} className="hover:text-forest">
                      {w.name}
                    </a>
                  </td>
                  <td className={`text-xs ${w.conclusion === "success" ? "text-up" : w.failStreak ? "text-down" : "text-muted"}`}>
                    {w.conclusion} · {agoText(w.at, now)}
                  </td>
                  <td className={`text-right text-xs ${w.failStreak >= 2 ? "font-semibold text-down" : ""}`}>{w.failStreak || ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : null}
      </section>

      <section id="markets" className="scroll-mt-20">
        <SectionTitle
          kicker="Markets · latest auction"
          title="Ten markets at a glance"
          href="/markets/tbills"
          hrefLabel="All bills →"
          note="Rate at the latest auction, change in basis points from the prior auction and from about four weeks earlier, and demand (bid ÷ offered). Rising rates in red. Age in days against each market's normal cycle."
        />
        <div className="mt-3 overflow-x-auto">
          <table className="data-table min-w-[640px]">
            <thead>
              <tr>
                <th>Market</th>
                <th>Latest</th>
                {[91, 182, 364].map((t) => (
                  <th key={t} className="text-right">
                    {t}-day
                  </th>
                ))}
                <th className="text-right">Cover</th>
              </tr>
            </thead>
            <tbody>
              {pulse.map((m) => (
                <tr key={m.slug}>
                  <td className="text-sm">
                    <Link href={m.href} className="hover:text-forest">
                      {m.country}
                    </Link>
                  </td>
                  <td className={`text-xs ${m.stale ? "font-semibold text-down" : "text-muted"}`}>
                    {m.last ?? "none"}
                    {m.age != null ? ` · ${m.age} d` : ""}
                    {m.stale ? ` (≤${m.cadence})` : ""}
                  </td>
                  {([91, 182, 364] as const).map((tenor) => {
                    const t = m.tenors.find((x) => x.tenor === tenor);
                    return (
                      <td key={tenor} className="text-right text-xs tabular-nums">
                        {t ? (
                          <>
                            <span className="font-semibold text-ink">{t.rate.toFixed(2)}</span>{" "}
                            <span className={bpTone(t.bps)}>{bpText(t.bps)}</span>
                            <span className="text-muted"> / </span>
                            <span className={bpTone(t.bps4w)}>{bpText(t.bps4w)}</span>
                          </>
                        ) : (
                          <span className="text-muted">—</span>
                        )}
                      </td>
                    );
                  })}
                  <td className={`text-right text-xs tabular-nums ${m.cover != null && m.cover < 1 ? "font-semibold text-down" : ""}`}>{m.cover == null ? "—" : `${m.cover.toFixed(2)}×`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[12px] text-muted">Each cell: rate % · bp vs prior auction / bp vs ~4 weeks. Cover is total bid over total offered at the latest auction, where the central bank publishes both.</p>
      </section>

      <section id="funnel-30" className="scroll-mt-20">
        <SectionTitle kicker="30 days" title="From reader to payment" note="Each step as a share of readers. Readers are one browser a day; everything after is what people did." />
        <div className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-rule bg-rule sm:grid-cols-3 lg:grid-cols-6">
          {funnel.map((s, i) => (
            <Cell
              key={s.label}
              label={s.label}
              value={s.value == null ? "—" : s.value.toLocaleString("en-US")}
              note={i === 0 || s.value == null || !top ? undefined : `${((s.value / top) * 100).toFixed(s.value / top < 0.01 ? 2 : 1)}% of readers`}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
