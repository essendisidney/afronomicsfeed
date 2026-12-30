import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NewsletterBand } from "@/components/data/NewsletterBand";
import { Kicker } from "@/components/data/parts";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { MarkdownBody } from "@/components/ui/MarkdownBody";
import { formatDate } from "@/lib/format";
import { allPulses, getPulse } from "@/lib/pulse";
import { fitDescription, fitTitle } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return allPulses().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPulse((await params).slug);
  if (!p) return {};
  const url = `${site.url}/pulse/${p.slug}`;
  return {
    title: fitTitle(p.title),
    description: fitDescription(p.summary),
    alternates: { canonical: url },
    openGraph: { title: p.title, description: fitDescription(p.summary, 200), url, type: "article", publishedTime: p.date, siteName: site.name, locale: "en_KE" },
    twitter: { card: "summary_large_image", title: p.title, description: fitDescription(p.summary, 200) },
  };
}

export default async function PulsePage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPulse((await params).slug);
  if (!p) notFound();
  // The page ended at its sources: no next read and no way to get the next one. Three more Pulses (the same country
  // first) and the Morning sign-up, as on the auction pages.
  const more = allPulses()
    .filter((x) => x.slug !== p.slug)
    .sort((a, b) => Number(b.country === p.country) - Number(a.country === p.country) || b.date.localeCompare(a.date))
    .slice(0, 3);
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <Breadcrumbs items={[{ href: "/", label: "Today" }, { href: "/pulse", label: "Pulse" }, { label: p.title }]} />
      <article className="mt-6 max-w-3xl">
        <Kicker>
          Pulse · {p.country} · {p.sector}
        </Kicker>
        <h1 className="t-h1 mt-2 text-ink text-balance">{p.title}</h1>
        <p className="mt-2 text-[13.5px] text-muted">
          {p.desk} · <time dateTime={p.date}>{formatDate(p.date)}</time>
        </p>
        <div className="mt-5 rounded-2xl border border-rule bg-surface px-5 py-4">
          <p className="font-serif text-[2.75rem] leading-none text-ink tabular">{p.number}</p>
          <p className="mt-1.5 text-[14px] text-ink-soft">{p.numberLabel}</p>
        </div>
        <div className="mt-6">
          <MarkdownBody content={p.body} />
        </div>
        {p.swSummary ? (
          <p lang="sw" className="mt-6 border-l-2 border-gold pl-3 text-[15px] leading-6 text-ink-soft">
            <span className="font-semibold text-ink">Kwa Kiswahili: </span>
            {p.swSummary}
          </p>
        ) : null}
        <section aria-labelledby="pulse-sources" className="mt-8 border-t border-rule pt-4">
          <h2 id="pulse-sources" className="t-h3 text-ink">
            Sources
          </h2>
          <ul className="mt-2 space-y-1.5 text-[14px] leading-6">
            {p.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-forest underline underline-offset-2 hover:text-ink">
                  {s.title}
                </a>
                <span className="text-muted">
                  {" "}
                  · {s.publisher} · {formatDate(s.date)}
                </span>
              </li>
            ))}
          </ul>
        </section>
        {more.length ? (
          <nav aria-labelledby="pulse-more" className="mt-8 border-t border-rule pt-4">
            <h2 id="pulse-more" className="t-h3 text-ink">
              More Pulse
            </h2>
            <ul className="mt-1 divide-y divide-rule">
              {more.map((x) => (
                <li key={x.slug}>
                  <Link href={`/pulse/${x.slug}`} className="group flex min-h-11 items-baseline gap-3 py-2.5 text-[14.5px] leading-5">
                    <span className="shrink-0 font-semibold text-ink tabular">{x.number}</span>
                    <span className="min-w-0 text-ink-soft group-hover:text-ink">{x.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/pulse" className="mt-1 inline-flex min-h-11 items-center text-[14px] font-semibold text-forest underline underline-offset-2 hover:text-ink">
              Every Pulse →
            </Link>
          </nav>
        ) : null}
      </article>
      <NewsletterBand />
    </div>
  );
}
