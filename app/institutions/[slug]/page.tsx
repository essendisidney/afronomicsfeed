import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { PageShell } from "@/components/data/PageShell";
import { TopicChips } from "@/components/ui/TopicChips";
import { getArticlesByInstitution, toIndexItem } from "@/lib/content";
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
        <div className="mt-12 space-y-12">
          {articles.length === 0 ? (
            <p className="text-sm text-muted">No stories filed against this institution yet.</p>
          ) : (
            articles.map((article) => <ArticleCard key={`${article.category}-${article.slug}`} article={article} />)
          )}
        </div>
      </div>
    </PageShell>
  );
}
