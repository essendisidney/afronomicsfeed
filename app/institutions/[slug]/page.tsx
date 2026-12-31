import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageShell } from "@/components/data/PageShell";
import { TopicChips } from "@/components/ui/TopicChips";
import { getArticlesByInstitution, toIndexItem } from "@/lib/content";
import { articleHref, categoryLabel, formatDate } from "@/lib/format";
import { visibleReceipts } from "@/lib/receipts";
import { getInstitution, institutions } from "@/lib/taxonomy";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return institutions.map((institution) => ({ slug: institution.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const institution = getInstitution(slug);
  if (!institution) return {};
  return { title: institution.short, description: institution.mandate, alternates: { canonical: `${site.url}/institutions/${institution.slug}` } };
}

export default async function InstitutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const institution = getInstitution(slug);
  if (!institution) notFound();

  const articles = getArticlesByInstitution(institution.slug).map(toIndexItem);
  // Receipts carry no institution tag; one that links to the institution's own site among its sources cites it.
  const host = new URL(institution.url).hostname.replace(/^www\./, "");
  const cites = (url: string) => {
    try {
      const h = new URL(url).hostname.replace(/^www\./, "");
      return h === host || h.endsWith(`.${host}`);
    } catch {
      return false;
    }
  };
  const receipts = visibleReceipts()
    .filter((r) => r.sources.some((s) => cites(s.url)))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);
  const rowLink = "group flex min-h-11 flex-col justify-center gap-0.5 py-3";

  return (
    <PageShell
      crumbs={[
        { href: "/", label: "Today" },
        { href: "/institutions", label: "Institutions" },
        { label: institution.short },
      ]}
      kicker={institution.short}
      title={institution.name}
      lede={
        <>
          <p>{institution.mandate}</p>
          <p className="mt-2">
            <a
              href={institution.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-[14px] font-semibold text-forest underline underline-offset-2 hover:text-gold sm:min-h-0"
            >
              Official site ↗
            </a>
          </p>
        </>
      }
      share={false}
    >
      <div className="max-w-3xl">
        <TopicChips topics={institution.topics} />
        {receipts.length ? (
          <section aria-labelledby="inst-receipts" className="mt-10">
            <h2 id="inst-receipts" className="t-h3 text-ink">
              Latest Receipts citing {institution.short}
            </h2>
            <ul className="mt-2 divide-y divide-rule border-y border-rule">
              {receipts.map((r) => (
                <li key={r.slug}>
                  <Link href={`/receipts/${r.slug}`} className={rowLink}>
                    <span className="text-[12px] text-muted">
                      Receipt · <time dateTime={r.date}>{formatDate(r.date)}</time>
                    </span>
                    <span className="font-serif text-[17px] leading-snug text-ink group-hover:text-forest">{r.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/receipts" className="mt-1 inline-flex min-h-11 items-center text-[14px] font-semibold text-forest underline underline-offset-2 hover:text-ink">
              Every Receipt →
            </Link>
          </section>
        ) : null}
        <section aria-labelledby="inst-stories" className="mt-10">
          <h2 id="inst-stories" className="t-h3 text-ink">
            Briefs and explainers on {institution.short}
          </h2>
          {articles.length === 0 ? (
            <p className="mt-2 text-sm text-muted">No stories filed against this institution yet.</p>
          ) : (
            // One row per story (kind, date, reading time, title): as full cards, 22 CBK stories ran to 18,000px on a phone.
            <ul className="mt-2 divide-y divide-rule border-y border-rule">
              {articles.map((article) => (
                <li key={`${article.category}-${article.slug}`}>
                  <Link href={articleHref(article.category, article.slug)} className={rowLink}>
                    <span className="text-[12px] text-muted">
                      {categoryLabel(article.category)} · <time dateTime={article.date}>{formatDate(article.date)}</time>
                      {article.minutes ? ` · ${article.minutes} min read` : ""}
                    </span>
                    <span className="font-serif text-[17px] leading-snug text-ink group-hover:text-forest">{article.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </PageShell>
  );
}
