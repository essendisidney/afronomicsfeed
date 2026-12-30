import data from "@/data/reports/africa-borrowing-2026.json";
import { documentHtml, esc, exhibit, section, type DocMeta } from "@/lib/documents/design";
import { site } from "@/lib/site";

/**
 * "What Africa paid to borrow in 2026": the words and charts, used by the page and by the PDF so the two never differ.
 * Every number comes from data/reports/africa-borrowing-2026.json, frozen by scripts/borrowing_report.py; the claims
 * made in words are checked against that file in tests/site/test_borrowing_report.py.
 */

export const REPORT_PATH = "/reports/what-africa-paid-to-borrow-2026";
export const REPORT_PDF = "/documents/what-africa-paid-to-borrow-2026.pdf";
export const report = data;
export type ReportMarket = (typeof data.markets)[number];
export type ReportWaemu = (typeof data.waemu)[number];

export const title = "What Africa paid to borrow in 2026";
export const summary =
  "Ten governments, one question: what did a one-year loan in their own currency cost? On average, every one of them paid less than in 2025. By the end of the year, four were paying more again.";

const get = (slug: string) => {
  const m = data.markets.find((x) => x.slug === slug);
  if (!m) throw new Error(`no ${slug} in the report`);
  return m;
};
const getWaemu = (slug: string) => {
  const m = data.waemu.find((x) => x.slug === slug);
  if (!m) throw new Error(`no ${slug} in the report`);
  return m;
};
export const pct = (v: number | null | undefined) => (v == null ? "—" : `${v.toFixed(2)}%`);
export const points = (v: number | null | undefined) => (v == null ? "—" : `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(2)}`);
const dayFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
export const day = (iso: string) => dayFmt.format(new Date(`${iso}T00:00:00Z`));

const [eg, ng, gh, ke, za, tz, mw, zm, ug, mz] = ["egypt", "nigeria", "ghana", "kenya", "southafrica", "tanzania", "malawi", "zambia", "uganda", "mozambique"].map(get);
const [sn, ci, ne, bf] = ["senegal", "cote-divoire", "niger", "burkina-faso"].map(getWaemu);
const cover = (m: ReportMarket) => `${Math.round(m.demand?.cover_pct ?? 0)}%`;

export const headline: { value: string; label: string }[] = [
  { value: "10 of 10", label: "governments paid less on average for one-year money than in 2025" },
  { value: "4 of 10", label: "ended 2026 paying more than they did at the end of 2025" },
  { value: `${mw.change != null ? Math.abs(mw.change).toFixed(0) : ""} points`, label: `the biggest fall: Malawi, from ${pct(mw.end_before?.rate)} to ${pct(mw.end.rate)}` },
  { value: `${(eg.end.rate - tz.end.rate).toFixed(1)} points`, label: `between the dearest, Egypt at ${pct(eg.end.rate)}, and the cheapest, Tanzania at ${pct(tz.end.rate)}` },
];

export type Part = { id: string; title: string; text: string[] };

export const parts: Record<"year" | "stories" | "demand" | "waemu" | "view", Part> = {
  year: {
    id: "the-year",
    title: "Cheaper on average, dearer at the end for four",
    text: [
      `Averaged over the whole year, one-year money cost less in all ten countries. The biggest drops were in Malawi, from ${pct(mw.average_before)} to ${pct(mw.average)}, and Ghana, from ${pct(gh.average_before)} to ${pct(gh.average)}. The smallest was in South Africa, from ${pct(za.average_before)} to ${pct(za.average)}.`,
      `The end of the year tells a different story. Egypt finished ${eg.change?.toFixed(2)} points higher at ${pct(eg.end.rate)}, Tanzania ${tz.change?.toFixed(2)} higher at ${pct(tz.end.rate)}, South Africa ${za.change?.toFixed(2)} at ${pct(za.end.rate)} and Nigeria ${ng.change?.toFixed(2)} at ${pct(ng.end.rate)}. The other six finished lower, three of them by a quarter of a point or less.`,
    ],
  },
  stories: {
    id: "four-stories",
    title: "Four stories inside the table",
    text: [
      `Malawi. The one-year bill sat at ${pct(mw.end_before?.rate)} through 2025. The first sale of 2026, on ${day(mw.high.date)}, was at ${pct(mw.high.rate)}, and it ended the year at ${pct(mw.end.rate)}.`,
      `Zambia. The rate fell from ${pct(zm.end_before?.rate)} to ${pct(zm.low.rate)} by ${day(zm.low.date)}, and it was still ${pct(zm.end.rate)} at the last sale of the year.`,
      `Kenya. A round trip: ${pct(ke.end_before?.rate)} at the end of 2025, down to ${pct(ke.low.rate)} on ${day(ke.low.date)}, back to ${pct(ke.end.rate)} by the end of December.`,
      `Uganda. The rate touched ${pct(ug.low.rate)} on ${day(ug.low.date)}, then climbed to ${pct(ug.high.rate)} on ${day(ug.high.date)}. It ended at ${pct(ug.end.rate)}, almost where it started.`,
    ],
  },
  demand: {
    id: "who-showed-up",
    title: "Lenders showed up nearly everywhere",
    text: [
      `Seven of the ten publish both what they asked for and what they were offered. Over the year, six drew more bids than they wanted. In Nigeria, bids came to ${cover(ng)} of the amount on offer; in Egypt, ${cover(eg)}.`,
      `Mozambique was the exception. Bids came to ${cover(mz)} of the amount on offer, and fell short at ${mz.demand?.short} of ${mz.demand?.auctions} auctions.`,
    ],
  },
  waemu: {
    id: "one-currency",
    title: "One currency, very different prices",
    text: [
      `Eight West African countries share the CFA franc and one central bank. Six of them sold one-year bills in 2026, and they did not pay the same price.`,
      `On ${day(ci.end.date)} Côte d’Ivoire borrowed for a year at ${pct(ci.end.rate)}. On ${day(sn.end.date)} Senegal paid ${pct(sn.end.rate)}, more than twice as much. Niger paid ${pct(ne.end.rate)} at its last sale; Burkina Faso, ${pct(bf.end.rate)}. With the currency the same, the gap points to how lenders see each borrower, though the size and timing of each sale matter too.`,
    ],
  },
  view: {
    id: "our-view",
    title: "There is no African interest rate",
    text: [
      `In our view, the most useful number here is the ${(eg.end.rate - tz.end.rate).toFixed(1)}-point gap between Egypt and Tanzania. Anyone who prices “Africa” as one risk is averaging countries that have little in common.`,
      `The second is how fast prices moved. Malawi’s fell by ${Math.abs(mw.change ?? 0).toFixed(0)} points in a year and Zambia’s by ${Math.abs(zm.change ?? 0).toFixed(1)}. An opinion of either formed a year ago is out of date.`,
    ],
  },
};

export const limits: string[] = [
  "Each rate is in the country’s own currency, before tax, inflation and any change in the exchange rate. A high rate is not a high return for a lender from abroad.",
  "Central banks measure differently: most print an average of accepted bids, Nigeria a stop rate, Uganda and Zambia a cut-off yield. Small gaps between countries can come from the method.",
  "A year’s average counts every day at the rate then in force, so markets that sell weekly and monthly are treated alike. Malawi sold no one-year bill in 2026 before 17 March, so its average carries the 2025 rate until then.",
  "We could not read every Ugandan result: our 2026 record starts on 12 February. Our West African record runs to 11 November.",
  "Morocco is left out because our record of its bills does not cover both years. Longer bonds are not in this report.",
];

/* ---------- charts: drawn here, once, for the page (site colours) and the PDF (print colours) ---------- */

type Palette = { ink: string; muted: string; rule: string; up: string; down: string; paper: string };
export const sitePalette: Palette = { ink: "var(--ink)", muted: "var(--muted)", rule: "var(--rule)", up: "var(--down)", down: "var(--up)", paper: "var(--surface)" };
const printPalette: Palette = { ink: "#1d1512", muted: "#6c5e55", rule: "#e0d6cd", up: "#c4263e", down: "#0f7f57", paper: "#ffffff" };

type Row = { country: string; before: number | null; after: number };

/** Where each country's rate stood at the end of 2025 (ring) and of 2026 (dot), on an axis from zero. */
export function gapChart(rows: Row[], label: string, c: Palette): string {
  const W = 440;
  const left = 96;
  const right = 50;
  const rowH = 30;
  const top = 34;
  const H = top + rows.length * rowH + 22;
  const top2 = Math.ceil(Math.max(...rows.flatMap((r) => [r.before ?? 0, r.after])) / 5) * 5;
  const step = top2 > 15 ? 10 : 5;
  const x = (v: number) => left + (v / top2) * (W - left - right);
  const f = (v: number) => v.toFixed(1);
  const ticks = Array.from({ length: Math.floor(top2 / step) + 1 }, (_, i) => i * step);
  const key = `<circle cx="${left + 5}" cy="11" r="4" fill="${c.paper}" stroke="${c.muted}" stroke-width="1.6"/><text x="${left + 14}" y="15" fill="${c.muted}">end of 2025</text><circle cx="${left + 101}" cy="11" r="5" fill="${c.ink}"/><text x="${left + 111}" y="15" fill="${c.muted}">end of 2026: </text><text x="${left + 184}" y="15" fill="${c.down}" font-weight="600">cheaper</text><text x="${left + 234}" y="15" fill="${c.up}" font-weight="600">dearer</text>`;
  const grid = ticks.map((t) => `<line x1="${f(x(t))}" x2="${f(x(t))}" y1="${top - 6}" y2="${H - 20}" stroke="${c.rule}"/><text x="${f(x(t))}" y="${H - 6}" text-anchor="middle" fill="${c.muted}" font-size="11">${t}%</text>`).join("");
  const body = rows
    .map((r, i) => {
      const y = top + i * rowH + rowH / 2 - 4;
      const tone = r.before == null ? c.ink : r.after > r.before ? c.up : c.down;
      const end = Math.max(r.after, r.before ?? 0);
      return `<text x="${left - 10}" y="${y + 4}" text-anchor="end" fill="${c.ink}">${esc(r.country)}</text>${
        r.before == null ? "" : `<line x1="${f(x(r.before))}" x2="${f(x(r.after))}" y1="${y}" y2="${y}" stroke="${tone}" stroke-width="3" stroke-opacity=".55"/><circle cx="${f(x(r.before))}" cy="${y}" r="4" fill="${c.paper}" stroke="${c.muted}" stroke-width="1.6"/>`
      }<circle cx="${f(x(r.after))}" cy="${y}" r="5" fill="${tone}"/><text x="${f(x(end) + 10)}" y="${y + 4}" fill="${tone}" font-weight="600">${r.after.toFixed(2)}</text>`;
    })
    .join("");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}" font-family="inherit" font-size="12.5" style="width:100%;height:auto;display:block">${key}${grid}${body}</svg>`;
}

export const marketRows: Row[] = data.markets.map((m) => ({ country: m.country, before: m.end_before?.rate ?? null, after: m.end.rate }));
export const waemuRows: Row[] = data.waemu.map((m) => ({ country: m.country, before: m.end_before?.rate ?? null, after: m.end.rate }));
export const chartTitles = {
  markets: "Six countries ended 2026 paying less for one-year money, four more",
  waemu: "Same currency: Senegal pays more than twice what Côte d’Ivoire does",
};
export const demandRows = data.markets.filter((m) => m.demand).sort((a, b) => (b.demand?.cover_pct ?? 0) - (a.demand?.cover_pct ?? 0));
export const measured = "One-year Treasury bill rate at the last sale of each year, % a year, own currency";

/* ---------- CSV ---------- */

export function reportCsv(): string {
  const q = (v: unknown) => (v == null ? "" : /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
  const line = (group: string, m: ReportMarket | ReportWaemu) =>
    [group, m.country, m.end_before?.date, m.end_before?.rate, m.end.date, m.end.rate, m.change, m.average_before, m.average, m.low.date, m.low.rate, m.high.date, m.high.rate, "demand" in m ? m.demand?.cover_pct : null, m.source].map(q).join(",");
  return [
    `# ${title}. One-year Treasury bill rates, percent a year, own currency. Figures to ${data.cutoff}.`,
    `# Compiled by Afronomics from each publisher's auction results. Free to use with credit and a link: ${site.url}${REPORT_PATH}`,
    "group,country,last_sale_2025,rate_end_2025,last_sale_2026,rate_end_2026,change_points,average_2025,average_2026,low_date,low_2026,high_date,high_2026,bids_pct_of_offer_2026,source",
    ...data.markets.map((m) => line("national", m)),
    ...data.waemu.map((m) => line("CFA franc (WAEMU)", m)),
  ].join("\n");
}

/* ---------- the PDF ---------- */

const paras = (p: Part) => p.text.map((t) => `<p>${esc(t)}</p>`).join("");
const row = (cells: string[]) => `<tr>${cells.map((c, i) => `<td class="${i ? "num" : "strong"}">${esc(c)}</td>`).join("")}</tr>`;
const table = (heads: string[], rows: string[][]) => `<table><thead><tr>${heads.map((h, i) => `<th class="${i ? "num" : ""}">${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(row).join("")}</tbody></table>`;

export function reportDocument(): string {
  const sourceLine = "Afronomics, from each central bank’s and UMOA-Titres’ auction results";
  const s = [
    { title: "The year in one page", body: `<p class="lead">${esc(summary)}</p><div class="kpis">${headline.map((k) => `<div class="kpi"><b>${esc(k.value)}</b><span>${esc(k.label)}</span></div>`).join("")}</div>${exhibit({ title: chartTitles.markets, body: `<div style="max-width:150mm">${gapChart(marketRows, chartTitles.markets, printPalette)}</div>`, source: sourceLine, asOf: data.cutoff, note: measured })}` },
    { title: parts.year.title, body: `${paras(parts.year)}${exhibit({ title: "One-year borrowing cost, country by country (% a year)", body: table(["Country", "End 2025", "End 2026", "Change, points", "Average 2025", "Average 2026", "Low in 2026", "High in 2026"], data.markets.map((m) => [m.country, pct(m.end_before?.rate), pct(m.end.rate), points(m.change), pct(m.average_before), pct(m.average), `${pct(m.low.rate)}, ${day(m.low.date)}`, `${pct(m.high.rate)}, ${day(m.high.date)}`])), source: sourceLine, asOf: data.cutoff })}<h3>${esc(parts.stories.title)}</h3>${paras(parts.stories)}` },
    { title: parts.demand.title, body: `${paras(parts.demand)}${exhibit({ title: "Bids as a share of the amount on offer, all bill lengths, 2026", body: table(["Country", "Bids, % of offer", "Auctions", "Fell short"], demandRows.map((m) => [m.country, `${m.demand?.cover_pct.toFixed(1)}%`, String(m.demand?.auctions), String(m.demand?.short)])), source: sourceLine, asOf: data.cutoff, note: "Auctions where the publisher prints both the amount offered and the bids received." })}` },
    { title: parts.waemu.title, body: `${paras(parts.waemu)}${exhibit({ title: chartTitles.waemu, body: `<div style="max-width:140mm">${gapChart(waemuRows, chartTitles.waemu, printPalette)}</div>`, source: "Afronomics, from UMOA-Titres auction results", asOf: "2026-11-11", note: "12-month bills in CFA francs, weighted average yield. Togo sold once in 2026, in March; Niger four times." })}` },
    { title: parts.view.title, body: `<p class="small muted">Opinion</p>${paras(parts.view)}<h3>What this report does not say</h3>${limits.map((l) => `<p>${esc(l)}</p>`).join("")}` },
  ];
  const meta: DocMeta = {
    series: "Annual report",
    title,
    subtitle: summary,
    number: "AF-BORROW-2026",
    edition: "2026, first edition",
    asOf: data.cutoff,
    sections: s.map((x) => x.title),
    method: [
      "Rates are the one-year (364-day; 12-month in the CFA franc area) Treasury bill as each publisher prints it, read from the publisher’s own results by one program per publisher. No figure is estimated.",
      "“End of year” is the last sale on or before 29 December 2026, against the last sale of 2025. Demand adds all bill lengths together.",
      "The numbers were worked out by code. The text was written by an AI agent under Afronomics’ published standards, and its claims are tested against the data file.",
    ],
    sources: [...data.markets.map((m) => ({ name: m.publisher, note: `${m.country}, ${m.measure}`, url: m.source })), { name: "UMOA-Titres", note: "CFA franc area", url: "https://www.umoatitres.org/fr/emissions/" }],
    licence: "Free to share and quote with credit to Afronomics and a link.",
    href: REPORT_PATH,
    pdf: REPORT_PDF.replace(/\.pdf$/, ""),
  };
  return documentHtml(meta, s.map((x, i) => section(i + 1, x.title, x.body)).join("\n"));
}
