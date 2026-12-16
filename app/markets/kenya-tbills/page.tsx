import type { Metadata } from "next";
import Link from "next/link";
import { LineChart } from "@/components/data/LineChart";
import { NewsletterBand } from "@/components/data/NewsletterBand";
import { AlertButton } from "@/components/ui/AlertButton";
import { CiteBlock } from "@/components/ui/CiteBlock";
import { EmailAlertBox } from "@/components/ui/RateAlertForm";
import { PageShell } from "@/components/data/PageShell";
import { DebtDataLinks } from "@/components/seo/DebtDataLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { Questions } from "@/components/seo/Questions";
import { getBillMarket } from "@/lib/data/sovereign-bills";
import { tbillDatasetJsonLd } from "@/lib/seo/schema";
import { SectionTitle, SourceLine } from "@/components/data/parts";
import { auctionWeeks, latestByTenor, loadTbills, rateHistory, tenorColor, tenorLabel, tenors } from "@/lib/data/kenya-tbills";
import { tbillAnswers } from "@/lib/seo/answers";
import { site } from "@/lib/site";
import { fitDescription, fitTitle } from "@/lib/seo";
import { FullHistoryLink } from "@/components/data/FullHistoryLink";
import { PilotOffer } from "@/components/data/PilotOffer";
import { PackOffer } from "@/components/data/PackOffer";
import { xlsxHref } from "@/lib/downloads-core";
import { ActionTile } from "@/components/ui/Card";
import { Change } from "@/components/rates/Change";
import { FollowSheet } from "@/components/rates/FollowSheet";
import { Spark } from "@/components/rates/Spark";
import { FollowLink, defaultPartner } from "@/components/rates/SeriesBits";
import { getSeries } from "@/lib/data/rate-series";
import { compareHref } from "@/lib/rate-series-core";

export function generateMetadata(): Metadata {
  const { title, description } = tbillAnswers();
  return { title: fitTitle(title), description: fitDescription(description), alternates: { canonical: `${site.url}/markets/kenya-tbills` } };
}

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const kes = (m: number | null | undefined) =>
  m == null ? "—" : `KES ${(m / 1000).toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}bn`;
const pct = (v: number | null | undefined, d = 2) => (v == null ? "—" : `${v.toFixed(d)}%`);

export default function KenyaTbillsPage() {
  const file = loadTbills();
  const latest = latestByTenor(file.rows);
  const weeks = auctionWeeks(file.rows, 52);
  const history = rateHistory(file.rows);
  const first = file.rows.at(-1)?.value_date;
  const lastDate = file.rows[0]?.value_date;
  const year = lastDate?.slice(0, 4);
  const ytd = file.rows.filter((row) => row.value_date.startsWith(year ?? "----"));
  const ytdAccepted = ytd.reduce((total, row) => total + (row.accepted_kes_m ?? 0), 0);
  const ytdOffered = ytd.reduce((total, row) => total + (row.offered_kes_m ?? 0), 0);
  const ytdReceived = ytd.reduce((total, row) => total + (row.received_kes_m ?? 0), 0);

  // The shared Dataset builder (license, catalog, variables, freshness), plus this page's own Kenya CSV first.
  const kenya = getBillMarket("kenya");
  const shared = kenya ? tbillDatasetJsonLd(kenya) : null;
  const jsonLd = shared
    ? {
        ...shared,
        distribution: [
          { "@type": "DataDownload", name: "Kenya Treasury bill auctions with CBK notice links (CSV)", encodingFormat: "text/csv", contentUrl: `${site.url}/api/data/kenya-tbills` },
          ...shared.distribution,
        ],
      }
    : null;

  return (
    <PageShell
      crumbs={[{ href: "/", label: "Home" }, { href: "/markets", label: "Markets" }, { label: "Kenya T-bills" }]}
      kicker="Afronomics dataset · Kenya"
      title="Kenya Treasury bill auctions"
      lede={
        <p>
          Every result the Central Bank of Kenya has published{first ? ` since ${dateFmt.format(new Date(first))}` : ""} —{" "}
          {file.rows.length.toLocaleString("en-US")} tenor results from {file.notices.toLocaleString("en-US")} notices — read from the
          CBK’s PDFs into one table. The CBK publishes each week as a separate document; this is the only place they sit together. See also{" "}
          <Link href="/markets/kenya-bonds" className="underline underline-offset-2">
            bond auctions and the yield curve
          </Link>
          .{" "}
          <Link href="/markets/kenya-tbills/auction" className="font-semibold text-forest underline underline-offset-2">
            Bidding this week? Likely rates and “did my bid win?”
          </Link>{" "}
          <Link href="/markets/kenya-tbills/calculator" className="font-semibold text-forest underline underline-offset-2">
            What will my bill pay after tax?
          </Link>
        </p>
      }
      aside={
        <>
          <ActionTile href="/api/data/kenya-tbills" download kicker="Download" title="The table as CSV">
            <span className="block">Latest 12 months free; full history with a key</span>
            <span className="block">Every row links to its CBK notice</span>
          </ActionTile>
          <p className="mt-2 px-1 text-[13px] font-medium">
            <FullHistoryLink csv={"/api/data/kenya-tbills"} whenSignedOut="none" after={<span aria-hidden="true"> · </span>} />
            <a href={xlsxHref("/api/data/kenya-tbills")} download className="text-forest underline underline-offset-2">
              Excel workbook
            </a>
          </p>
          <PackOffer />
          <PilotOffer next="/markets/kenya-tbills" />
        </>
      }
    >
      {jsonLd ? <JsonLd data={jsonLd} /> : null}

      {file.rows.length === 0 ? (
        <p className="text-sm text-muted">The dataset is being compiled.</p>
      ) : (
        <>
          <section className="grid gap-px bg-rule sm:grid-cols-3">
            {tenors.map((tenor) => {
              const item = latest.get(tenor);
              if (!item) return <div key={tenor} className="bg-paper-2 px-5 py-5 text-sm text-muted">No {tenorLabel[tenor]} result</div>;
              const { latest: row } = item;
              const ser = getSeries(`kenya-${tenor}d`);
              return (
                <div key={tenor} className="bg-paper-2 px-5 py-5">
                  <p className="flex items-center gap-2 font-medium text-[12px] text-muted">
                    <span className="inline-block h-2 w-2 rounded-full" style={{ background: tenorColor[tenor] }} />
                    {tenorLabel[tenor]} · {dateFmt.format(new Date(row.value_date))}
                  </p>
                  <div className="mt-2 flex items-end justify-between gap-3">
                    <p className="af-figure font-serif text-4xl leading-none tracking-[-0.02em] text-ink">{pct(row.weighted_avg_rate)}</p>
                    {ser ? (
                      <span className="inline-block h-9 w-[120px]">
                        <Spark series={ser} width={120} height={36} />
                      </span>
                    ) : null}
                  </div>
                  {ser ? <p className="mt-1.5"><Change series={ser} /></p> : null}
                  <p className="mt-1 text-[11px] text-muted">Trend: last 26 auctions · Source: Central Bank of Kenya</p>
                  <dl className="mt-4 grid grid-cols-2 gap-y-1 text-xs">
                    <dt className="text-muted">Offered</dt>
                    <dd className="text-right font-mono">{kes(row.offered_kes_m)}</dd>
                    <dt className="text-muted">Bids</dt>
                    <dd className="text-right font-mono">{kes(row.received_kes_m)}</dd>
                    <dt className="text-muted">Subscription</dt>
                    <dd className="text-right font-mono">{pct(row.subscription_pct, 0)}</dd>
                    <dt className="text-muted">Accepted</dt>
                    <dd className="text-right font-mono">{kes(row.accepted_kes_m)}</dd>
                  </dl>
                  {ser ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <FollowLink series={ser} />
                      <Link
                        href={compareHref(ser.id, defaultPartner(ser.id))}
                        className="inline-flex min-h-11 items-center rounded-full border border-rule px-3 text-[13px] font-semibold text-ink hover:border-forest hover:text-forest"
                      >
                        Compare with…<span className="sr-only"> ({ser.label})</span>
                      </Link>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </section>
          <SourceLine name="Central Bank of Kenya" href={file.sourcePage} detail="weighted average rate of accepted bids" />
          <div className="mt-6">
            <AlertButton market="kenya" label="Alert me on Kenya results" />
          </div>
          <EmailAlertBox kinds={["auction", "tbill_above", "tbill_below"]} />

          <section className="mt-14">
            <SectionTitle
              kicker="History"
              title="Weighted average rate of accepted bids"
              note="One point per auction. Hover or tap for the exact figures."
            />
            <div className="mt-4">
              <LineChart
                rows={history}
                series={tenors.map((tenor) => ({ key: String(tenor), label: tenorLabel[tenor], color: tenorColor[tenor] }))}
                label="Kenya Treasury bill weighted average rates by tenor over time"
              />
            </div>
          </section>

          {year ? (
            <section className="mt-12 grid grid-cols-2 gap-px bg-rule lg:grid-cols-4">
              {[
                { label: `Offered, ${year}`, value: kes(ytdOffered) },
                { label: `Bids, ${year}`, value: kes(ytdReceived) },
                { label: `Accepted, ${year}`, value: kes(ytdAccepted) },
                { label: `Subscription, ${year}`, value: ytdOffered ? pct((ytdReceived / ytdOffered) * 100, 0) : "—" },
              ].map((stat) => (
                <div key={stat.label} className="bg-paper-2 px-4 py-4">
                  <p className="font-medium text-[12px] text-muted">{stat.label}</p>
                  {/* "KES 1,236.0bn" on one line: at 24px it broke after "KES" in a phone tile. */}
                  <p className="mt-1 whitespace-nowrap font-serif text-xl tabular-nums text-ink sm:text-2xl">{stat.value}</p>
                </div>
              ))}
            </section>
          ) : null}

          <section className="mt-14">
            <SectionTitle kicker="Table" title="The last 52 auctions" note="Rates are the weighted average of accepted bids. Click a date for the full auction report and its CBK notice." />
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Value date</th>
                    {tenors.map((tenor) => (
                      <th key={tenor} className="text-right">
                        {tenorLabel[tenor]}
                      </th>
                    ))}
                    <th className="text-right">Offered</th>
                    <th className="text-right">Bids</th>
                    <th className="text-right">Subscription</th>
                    <th className="text-right">Accepted</th>
                  </tr>
                </thead>
                <tbody>
                  {weeks.map((week) => (
                    <tr key={week.date}>
                      <td>
                        <Link href={`/markets/kenya-tbills/${week.date}`} className="font-mono text-xs hover:text-forest">
                          {week.date}
                        </Link>
                      </td>
                      {tenors.map((tenor) => {
                        const row = week.rows.find((item) => item.tenor === tenor);
                        return (
                          <td key={tenor} className="text-right font-mono text-xs">
                            {row ? pct(row.weighted_avg_rate, 3) : "—"}
                          </td>
                        );
                      })}
                      <td className="text-right font-mono text-xs">{kes(week.offered)}</td>
                      <td className="text-right font-mono text-xs">{kes(week.received)}</td>
                      <td className="text-right font-mono text-xs">{week.subscription == null ? "—" : pct(week.subscription, 0)}</td>
                      <td className="text-right font-mono text-xs">{kes(week.accepted)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <SourceLine
              name="Central Bank of Kenya, Treasury bill result notices"
              href={file.sourcePage}
              detail={`extracted by Afronomics${file.updatedAt ? ` · updated ${file.updatedAt.slice(0, 10)}` : ""}`}
            />
          </section>

          <section className="mt-14 max-w-2xl text-sm leading-6 text-ink-soft">
            <h2 className="font-serif text-xl text-ink">How this table is built</h2>
            <p className="mt-2">
              Each week the CBK posts a PDF notice. Afronomics reads every notice on the CBK Treasury bills page, extracts the auction table for
              each tenor and keeps the link to the notice on every row. Notices older than the current layout are read with the same rules;
              any that could not be read are left out rather than guessed. Spot an error? See{" "}
              <Link href="/corrections" className="underline underline-offset-2">
                corrections
              </Link>
              .
            </p>
          </section>
        </>
      )}

      <CiteBlock title="Kenya Treasury bill auction results" path="/markets/kenya-tbills" publisher="the Central Bank of Kenya" csv="/api/data/kenya-tbills" />
      <Questions items={tbillAnswers().items} />
      <DebtDataLinks country="Kenya" current="/markets/kenya-tbills" />
      <NewsletterBand lede="Kenya’s auction results in the Morning every weekday, and the week across Africa in the Weekly every Monday." />
      <FollowSheet />
    </PageShell>
  );
}
