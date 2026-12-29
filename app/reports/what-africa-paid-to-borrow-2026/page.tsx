import type { Metadata } from "next";
import Link from "next/link";
import { ChartFrame } from "@/components/charts/ChartFrame";
import { PageShell } from "@/components/data/PageShell";
import { ButtonLink } from "@/components/ui/Button";
import { DataTable } from "@/components/ui/DataTable";
import {
  REPORT_PATH,
  REPORT_PDF,
  chartTitles,
  day,
  demandRows,
  gapChart,
  headline,
  limits,
  marketRows,
  measured,
  parts,
  pct,
  points,
  report,
  sitePalette,
  summary,
  title,
  waemuRows,
  type Part,
} from "@/lib/reports/borrowing-2026";
import { fitDescription, fitTitle } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: fitTitle(title),
  description: fitDescription(summary),
  alternates: { canonical: `${site.url}${REPORT_PATH}` },
  openGraph: { title, description: summary, url: `${site.url}${REPORT_PATH}`, siteName: site.name, type: "article", publishedTime: "2026-12-30" },
  twitter: { card: "summary_large_image", title, description: fitDescription(summary, 200) },
};

function Words({ part, children, label }: { part: Part; children?: React.ReactNode; label?: string }) {
  return (
    <section aria-labelledby={part.id} className="mt-12">
      {label ? <p className="t-label text-gold">{label}</p> : null}
      <h2 id={part.id} className="t-h2 scroll-mt-28 text-ink">
        {part.title}
      </h2>
      <div className="mt-3 max-w-3xl space-y-4 text-[16px] leading-7 text-ink-soft">
        {part.text.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </div>
      {children ? <div className="mt-6">{children}</div> : null}
    </section>
  );
}

function Drawn({ svg }: { svg: string }) {
  return <div className="mx-auto max-w-2xl" dangerouslySetInnerHTML={{ __html: svg }} />;
}

const cite = `Afronomics (2026). ${title}. ${site.url.replace("https://", "")}${REPORT_PATH}`;

export default function BorrowingReportPage() {
  const compiled = { source: "Afronomics, from central banks’ auction results", href: "/markets/tbills", asOf: report.cutoff };
  return (
    <PageShell
      crumbs={[{ href: "/", label: "Today" }, { href: "/receipts", label: "Stories" }, { label: title }]}
      kicker="Report · Figures to 29 December 2026"
      title={title}
      lede={summary}
    >
      <div className="flex flex-wrap gap-3">
        <ButtonLink href={REPORT_PDF} data-track="download_click">
          Download the PDF
        </ButtonLink>
        <ButtonLink href={`${REPORT_PATH}/csv`} variant="secondary" data-track="download_click">
          Get the data (CSV)
        </ButtonLink>
      </div>

      <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {headline.map((h) => (
          <div key={h.label} className="flex flex-col-reverse justify-end rounded-2xl border border-rule bg-surface px-5 py-5">
            <dt className="mt-2 text-[14px] leading-6 text-ink-soft">{h.label}</dt>
            <dd className="af-figure tabular font-serif text-[2rem] leading-none text-ink">{h.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8">
        <ChartFrame title={chartTitles.markets} unit={measured} evidence={compiled}>
          <Drawn svg={gapChart(marketRows, `${chartTitles.markets}. The figures are in the table below.`, sitePalette)} />
        </ChartFrame>
      </div>

      <Words part={parts.year}>
        <DataTable
          label="One-year borrowing cost, country by country"
          mobile="cards"
          rows={report.markets}
          rowKey={(m) => m.slug}
          columns={[
            { key: "country", header: "Country", cell: (m) => m.country },
            { key: "before", header: "End 2025", numeric: true, cell: (m) => pct(m.end_before?.rate) },
            { key: "end", header: "End 2026", numeric: true, cell: (m) => pct(m.end.rate) },
            { key: "change", header: "Change, points", numeric: true, cell: (m) => points(m.change) },
            { key: "avg25", header: "Average 2025", numeric: true, cell: (m) => pct(m.average_before) },
            { key: "avg26", header: "Average 2026", numeric: true, cell: (m) => pct(m.average) },
            { key: "low", header: "Low in 2026", numeric: true, cell: (m) => `${pct(m.low.rate)}, ${day(m.low.date)}` },
            { key: "high", header: "High in 2026", numeric: true, cell: (m) => `${pct(m.high.rate)}, ${day(m.high.date)}` },
          ]}
        />
      </Words>

      <Words part={parts.stories} />

      <Words part={parts.demand}>
        <DataTable
          label="Bids as a share of the amount on offer in 2026"
          rows={demandRows}
          rowKey={(m) => m.slug}
          columns={[
            { key: "country", header: "Country", cell: (m) => m.country },
            { key: "cover", header: "Bids, % of offer", numeric: true, cell: (m) => `${m.demand?.cover_pct.toFixed(1)}%` },
            { key: "auctions", header: "Auctions", numeric: true, cell: (m) => m.demand?.auctions },
            { key: "short", header: "Fell short", numeric: true, cell: (m) => m.demand?.short },
          ]}
        />
      </Words>

      <Words part={parts.waemu}>
        <ChartFrame title={chartTitles.waemu} unit="12-month bill, weighted average yield at the last sale of each year, % a year" evidence={{ source: "UMOA-Titres", href: "https://www.umoatitres.org/fr/emissions/", asOf: "2026-11-11" }} note="Togo sold once in 2026, in March; Niger four times.">
          <Drawn svg={gapChart(waemuRows, `${chartTitles.waemu}: ${waemuRows.map((r) => `${r.country} ${r.after.toFixed(2)}%`).join(", ")}.`, sitePalette)} />
        </ChartFrame>
      </Words>

      <Words part={parts.view} label="Opinion" />

      <section aria-labelledby="limits" className="mt-12 max-w-3xl">
        <h2 id="limits" className="t-h2 text-ink">
          What this report does not say
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-7 text-ink-soft">
          {limits.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="sources" className="mt-12 max-w-3xl">
        <h2 id="sources" className="t-h2 scroll-mt-28 text-ink">
          Sources and how to cite
        </h2>
        <ul className="mt-3 space-y-1.5 text-[14px] leading-6 text-ink-soft">
          {report.markets.map((m) => (
            <li key={m.slug}>
              {m.country}:{" "}
              <a href={m.source} target="_blank" rel="noopener noreferrer" data-track="source_click" className="text-ink underline underline-offset-2 hover:text-forest">
                {m.publisher}
              </a>
              , {m.measure}
            </li>
          ))}
          <li>
            CFA franc area:{" "}
            <a href="https://www.umoatitres.org/fr/emissions/" target="_blank" rel="noopener noreferrer" data-track="source_click" className="text-ink underline underline-offset-2 hover:text-forest">
              UMOA-Titres
            </a>
            , weighted average yield
          </li>
        </ul>
        <p className="mt-4 rounded-xl border border-rule bg-surface px-4 py-3 text-[14px] leading-6 text-ink [overflow-wrap:anywhere]">{cite}</p>
        <p className="mt-4 text-[14px] leading-6 text-ink-soft">
          Free to share and quote with credit and a link. The numbers were worked out by code; the text was written by an AI agent under our{" "}
          <Link href="/editorial-standards#ai" className="underline underline-offset-2">
            editorial standards
          </Link>
          . Something wrong?{" "}
          <Link href="/corrections" className="underline underline-offset-2">
            Tell us
          </Link>
          . Information, not advice.
        </p>
      </section>
    </PageShell>
  );
}
