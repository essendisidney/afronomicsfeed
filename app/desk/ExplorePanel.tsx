"use client";

import { useMemo, useState } from "react";
import { bucket, correlation, fmt, type MetricGroup, type Series } from "./pulse-core";

/**
 * The Explore tab: any metric the desk counts, over 7, 30 or 90 days, by day or by week, alone or against a second
 * metric (side by side, or as a rate: A per 100 B). Totals, the prior period, the best day, how closely the two move
 * together, and a CSV of what is on screen or of everything. Runs in the browser over af_desk_pulse (migration 0051).
 */

const RANGES = [7, 30, 90] as const;
const GROUPS: MetricGroup[] = ["Readers", "Where they came from", "What they did", "Growth", "Money", "Voice", "Data capture"];

const PRESETS: { label: string; a: string; b: string; mode: "side" | "rate" }[] = [
  { label: "Readers → newsletter", a: "subscribers", b: "readers", mode: "rate" },
  { label: "Pricing clicks → leads", a: "leads", b: "event:pricing_cta_click", mode: "side" },
  { label: "Google vs AI assistants", a: "from_google", b: "from_ai", mode: "side" },
  { label: "Searches that failed", a: "event:search_miss", b: "readers", mode: "rate" },
  { label: "API vs readers", a: "api_calls", b: "readers", mode: "side" },
  { label: "Revenue", a: "revenue_usd", b: "", mode: "side" },
];

function csv(rows: (string | number)[][]) {
  return rows.map((r) => r.map((c) => (typeof c === "string" && /[",\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c)).join(",")).join("\n");
}

function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function ExplorePanel({ series, initialA, initialB }: { series: Series; initialA?: string; initialB?: string }) {
  const known = (id?: string) => (id && series.values[id] ? id : null);
  const [a, setA] = useState(known(initialA) ?? "readers");
  const [b, setB] = useState(known(initialB) ?? "");
  const [range, setRange] = useState<(typeof RANGES)[number]>(30);
  const [by, setBy] = useState<"day" | "week">("day");
  const [mode, setMode] = useState<"side" | "rate">("side");
  const [withToday, setWithToday] = useState(false);

  const metric = (id: string) => series.metrics.find((m) => m.id === id);
  const ma = metric(a)!;
  const mb = b ? metric(b) : undefined;

  // Choose a metric and keep the address shareable (?tab=explore&a=..&b=..).
  const pick = (na: string, nb: string, nm?: "side" | "rate") => {
    setA(na);
    setB(nb);
    if (nm) setMode(nm);
    try {
      const u = new URL(window.location.href);
      u.searchParams.set("tab", "explore");
      u.searchParams.set("a", na);
      if (nb) u.searchParams.set("b", nb);
      else u.searchParams.delete("b");
      window.history.replaceState(null, "", u);
    } catch {
      /* the address is a convenience only */
    }
  };

  const view = useMemo(() => {
    const end = series.days.length - (withToday ? 0 : 1);
    const start = Math.max(0, end - range);
    const days = series.days.slice(start, end);
    const va = series.values[a].slice(start, end);
    const vb = b ? series.values[b].slice(start, end) : null;
    const prevA = start - range >= 0 ? series.values[a].slice(start - range, start) : null;
    const prevB = b && start - range >= 0 ? series.values[b].slice(start - range, start) : null;
    const total = (v: number[]) => v.reduce((n, x) => n + x, 0);
    const bb = vb ? bucket(days, vb, by) : null;
    const rows = bucket(days, va, by).map((r, i) => {
      const other = bb ? bb[i].value : null;
      return { label: r.label, a: r.value, b: other, rate: other ? (100 * r.value) / other : null };
    });
    const bestI = va.reduce((bi, x, i) => (x > va[bi] ? i : bi), 0);
    return {
      days,
      rows,
      totalA: total(va),
      totalB: vb ? total(vb) : null,
      prevA: prevA ? total(prevA) : null,
      prevB: prevB ? total(prevB) : null,
      best: va.length ? { day: days[bestI], value: va[bestI] } : null,
      zeroDays: va.filter((x) => x === 0).length,
      corr: vb ? correlation(va, vb) : null,
    };
  }, [series, a, b, range, by, withToday]);

  const rate = (x: number, y: number | null) => (y ? (100 * x) / y : null);
  const pctChange = (x: number, y: number | null) => (y ? Math.round(((x - y) / y) * 100) : null);
  const chA = pctChange(view.totalA, view.prevA);
  const rateNow = view.totalB != null ? rate(view.totalA, view.totalB) : null;
  const ratePrev = view.prevB != null && view.prevA != null ? rate(view.prevA, view.prevB) : null;

  // Chart geometry: bars for A (or the rate), a line for B on its own scale.
  const plot = mode === "rate" && mb ? view.rows.map((r) => r.rate ?? 0) : view.rows.map((r) => r.a);
  const maxA = Math.max(1e-9, ...plot);
  const maxB = Math.max(1e-9, ...view.rows.map((r) => r.b ?? 0));
  const W = 960;
  const H = 200;
  const step = W / Math.max(1, view.rows.length);
  const line = mb && mode === "side"
    ? view.rows.map((r, i) => `${i ? "L" : "M"}${(i + 0.5) * step},${H - ((r.b ?? 0) / maxB) * (H - 8)}`).join(" ")
    : null;
  const per = (n: number) => (n >= 100 ? Math.round(n).toLocaleString("en-US") : n.toFixed(1));
  const shown = (n: number) => (mode === "rate" && mb ? `${per(n)} per 100` : fmt(n, ma.money));

  const select = (value: string, onChange: (v: string) => void, allowNone: boolean, id: string) => (
    <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="min-h-11 w-full rounded-lg border border-rule bg-surface px-2 text-sm text-ink">
      {allowNone ? <option value="">— none —</option> : null}
      {GROUPS.map((g) => {
        const list = series.metrics.filter((m) => m.group === g);
        return list.length ? (
          <optgroup key={g} label={g}>
            {list.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </optgroup>
        ) : null;
      })}
    </select>
  );

  const pill = (on: boolean) => `min-h-9 rounded-full border px-3 text-[13px] font-medium ${on ? "border-forest bg-forest text-on-accent" : "border-rule bg-surface text-ink-soft hover:border-forest"}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" aria-label="Quick questions">
        {PRESETS.filter((p) => series.values[p.a] && (!p.b || series.values[p.b])).map((p) => (
          <button key={p.label} type="button" onClick={() => pick(p.a, p.b, p.mode)} className={pill(a === p.a && b === p.b)}>
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-[12px] text-muted" htmlFor="ex-a">
          Metric
          {select(a, (v) => pick(v, b), false, "ex-a")}
        </label>
        <label className="block text-[12px] text-muted" htmlFor="ex-b">
          Compare with
          {select(b, (v) => pick(a, v), true, "ex-b")}
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {RANGES.map((r) => (
          <button key={r} type="button" onClick={() => setRange(r)} className={pill(range === r)} aria-pressed={range === r}>
            {r} days
          </button>
        ))}
        <span className="mx-1 h-5 w-px bg-rule" aria-hidden />
        <button type="button" onClick={() => setBy("day")} className={pill(by === "day")} aria-pressed={by === "day"}>
          By day
        </button>
        <button type="button" onClick={() => setBy("week")} className={pill(by === "week")} aria-pressed={by === "week"}>
          By week
        </button>
        {mb ? (
          <>
            <span className="mx-1 h-5 w-px bg-rule" aria-hidden />
            <button type="button" onClick={() => setMode("side")} className={pill(mode === "side")} aria-pressed={mode === "side"}>
              Side by side
            </button>
            <button type="button" onClick={() => setMode("rate")} className={pill(mode === "rate")} aria-pressed={mode === "rate"}>
              Rate (per 100)
            </button>
          </>
        ) : null}
        <label className="ml-auto flex items-center gap-2 text-[12px] text-muted">
          <input type="checkbox" checked={withToday} onChange={(e) => setWithToday(e.target.checked)} /> include today (still filling)
        </label>
      </div>

      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-rule bg-rule lg:grid-cols-4">
        <div className="bg-surface px-4 py-3">
          <p className="truncate text-[12px] text-muted">{ma.label}, {range} days</p>
          <p className="mt-0.5 font-serif text-3xl tabular-nums text-ink">{fmt(view.totalA, ma.money)}</p>
          <p className={`text-[12px] ${chA == null ? "text-muted" : (ma.better === "down" ? chA <= 0 : chA >= 0) ? "text-up" : "text-down"}`}>
            {chA == null ? (view.prevA === 0 ? "prior period was 0" : "no prior period in 90 days") : `${chA > 0 ? "+" : ""}${chA}% vs prior ${range} days (${fmt(view.prevA!, ma.money)})`}
          </p>
        </div>
        <div className="bg-surface px-4 py-3">
          <p className="text-[12px] text-muted">Per day</p>
          <p className="mt-0.5 font-serif text-3xl tabular-nums text-ink">{fmt(view.totalA / Math.max(1, view.days.length), ma.money)}</p>
          <p className="text-[12px] text-muted">{view.zeroDays} day{view.zeroDays === 1 ? "" : "s"} at zero</p>
        </div>
        <div className="bg-surface px-4 py-3">
          <p className="text-[12px] text-muted">Best day</p>
          <p className="mt-0.5 font-serif text-3xl tabular-nums text-ink">{view.best ? fmt(view.best.value, ma.money) : "—"}</p>
          <p className="text-[12px] text-muted">{view.best?.day ?? ""}</p>
        </div>
        <div className="bg-surface px-4 py-3">
          {mb ? (
            <>
              <p className="truncate text-[12px] text-muted">{ma.label} per 100 {mb.label.toLowerCase()}</p>
              <p className="mt-0.5 font-serif text-3xl tabular-nums text-ink">{rateNow == null ? "—" : per(rateNow)}</p>
              <p className="text-[12px] text-muted">
                {ratePrev == null ? "" : `prior ${per(ratePrev)} · `}
                {view.corr == null ? "no daily link to measure" : `daily correlation ${view.corr.toFixed(2)}`}
              </p>
            </>
          ) : (
            <>
              <p className="text-[12px] text-muted">Compare</p>
              <p className="mt-1 text-sm text-ink-soft">Pick a second metric to see a rate and how closely the two move together.</p>
            </>
          )}
        </div>
      </div>

      <figure>
        <svg viewBox={`0 0 ${W} ${H + 18}`} role="img" aria-label={`${ma.label}${mb ? ` and ${mb.label}` : ""}, ${by === "day" ? "daily" : "weekly"}, last ${range} days`} className="h-auto w-full">
          <line x1={0} x2={W} y1={H} y2={H} stroke="var(--rule)" />
          {plot.map((v, i) => {
            const bh = v > 0 ? Math.max(1.5, (v / maxA) * (H - 8)) : 0;
            const r = view.rows[i];
            return (
              <g key={r.label}>
                <rect x={i * step + step * 0.15} y={H - bh} width={step * 0.7} height={bh} rx={1} fill="var(--brand-accent)">
                  <title>{`${r.label}: ${shown(v)}${r.b != null && mode === "side" ? ` · ${mb!.label}: ${fmt(r.b, mb!.money)}` : ""}`}</title>
                </rect>
                {view.rows.length <= 14 || i % Math.ceil(view.rows.length / 8) === 0 ? (
                  <text x={i === 0 ? 0 : (i + 0.5) * step} y={H + 13} textAnchor={i === 0 ? "start" : "middle"} fontSize={10} fill="var(--muted)">
                    {r.label.slice(5)}
                  </text>
                ) : null}
              </g>
            );
          })}
          {line ? <path d={line} fill="none" stroke="var(--forest)" strokeWidth={2} vectorEffect="non-scaling-stroke" /> : null}
        </svg>
        <figcaption className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-muted">
          <span>
            <span className="mr-1 inline-block h-2 w-2 rounded-sm bg-accent" />
            {mode === "rate" && mb ? `${ma.label} per 100 ${mb.label.toLowerCase()}` : ma.label} (peak {shown(maxA)})
          </span>
          {line ? (
            <span>
              <span className="mr-1 inline-block h-0.5 w-3 align-middle bg-forest" />
              {mb!.label} (own scale, peak {fmt(maxB, mb!.money)})
            </span>
          ) : null}
          <span>{ma.note}</span>
        </figcaption>
      </figure>

      <details className="rounded-xl border border-rule bg-surface px-4 py-3">
        <summary className="cursor-pointer text-sm font-semibold text-ink">The numbers ({view.rows.length} {by === "day" ? "days" : "weeks"})</summary>
        <div className="mt-3 overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>{by === "day" ? "Day" : "Week of"}</th>
                <th className="text-right">{ma.label}</th>
                {mb ? <th className="text-right">{mb.label}</th> : null}
                {mb ? <th className="text-right">Per 100</th> : null}
              </tr>
            </thead>
            <tbody>
              {[...view.rows].reverse().map((r) => (
                <tr key={r.label}>
                  <td className="text-xs tabular-nums">{r.label}</td>
                  <td className="text-right text-xs tabular-nums">{fmt(r.a, ma.money)}</td>
                  {mb ? <td className="text-right text-xs tabular-nums">{fmt(r.b ?? 0, mb.money)}</td> : null}
                  {mb ? <td className="text-right text-xs tabular-nums text-muted">{r.rate == null ? "—" : per(r.rate)}</td> : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className={pill(false)}
          onClick={() =>
            download(
              `afronomics-${a}${b ? `-vs-${b}` : ""}-${range}d-${by}.csv`,
              csv([[by === "day" ? "day" : "week_of", ma.label, ...(mb ? [mb.label, "per_100"] : [])], ...view.rows.map((r) => [r.label, ma.money ? r.a.toFixed(2) : r.a, ...(mb ? [mb.money ? (r.b ?? 0).toFixed(2) : r.b ?? 0, r.rate == null ? "" : r.rate.toFixed(2)] : [])])]),
            )
          }
        >
          Download this view (CSV)
        </button>
        <button
          type="button"
          className={pill(false)}
          onClick={() =>
            download(
              "afronomics-desk-90-days.csv",
              csv([["day", ...series.metrics.map((m) => m.label)], ...series.days.map((d, i) => [d, ...series.metrics.map((m) => (m.money ? series.values[m.id][i].toFixed(2) : series.values[m.id][i]))])]),
            )
          }
        >
          Download every metric, 90 days (CSV)
        </button>
      </div>
    </div>
  );
}
