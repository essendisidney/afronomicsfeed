import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/data/PageShell";
import { getArticlesByInstitution } from "@/lib/content";
import { institutions } from "@/lib/taxonomy";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Institutions: who publishes what in Kenya",
  alternates: { canonical: `${site.url}/institutions` },
  description: "The Kenyan regulators and publishers Afronomics cites as primary sources: CBK, CMA, NSE, the Treasury, SASRA and IRA.",
};

export default function InstitutionsPage() {
  return (
    <PageShell
      crumbs={[{ href: "/", label: "Today" }, { label: "Institutions" }]}
      kicker="Institutions"
      title="Who publishes what"
      lede={
        <p>
          The Kenyan regulators and publishers our stories cite as primary sources, what each is responsible for, and the stories filed
          against each. Mandates are role descriptions, not this week’s figures; the official sites remain the source of record.
        </p>
      }
      share={false}
    >
      <ul className="grid max-w-5xl gap-4 sm:grid-cols-2">
        {institutions.map((institution) => {
          const count = getArticlesByInstitution(institution.slug).length;
          return (
            <li key={institution.slug}>
              <Link
                href={`/institutions/${institution.slug}`}
                className="block h-full rounded-2xl border border-rule bg-surface px-5 py-5 hover:border-gold"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-serif text-2xl text-ink">{institution.short}</h2>
                  <span className="font-medium text-[12.5px] text-muted">
                    {count} {count === 1 ? "story" : "stories"}
                  </span>
                </div>
                <p className="mt-1 text-sm text-forest">{institution.name}</p>
                <p className="mt-3 text-sm leading-6 text-ink-soft">{institution.mandate}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </PageShell>
  );
}
