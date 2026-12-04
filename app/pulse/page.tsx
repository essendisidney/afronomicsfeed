import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/data/PageShell";
import { formatDate } from "@/lib/format";
import { allPulses } from "@/lib/pulse";
import { fitDescription } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pulse: one new thing about African money, every day",
  description: fitDescription(
    "Every day, the most interesting new release, report or story about African money, business, tech or climate: one number, what happened and why it matters, with the source linked.",
  ),
  alternates: { canonical: `${site.url}/pulse` },
};

export default function PulseIndexPage() {
  const pulses = allPulses();
  return (
    <PageShell
      crumbs={[{ href: "/", label: "Today" }, { label: "Pulse" }]}
      kicker="Pulse"
      title="One new thing about African money, every day"
      lede={<p>The number first, what happened, and why it matters, read from the source. Information, not advice.</p>}
    >
      {pulses.length ? (
        <ul className="max-w-3xl divide-y divide-rule border-y border-rule">
          {pulses.map((p) => (
            <li key={p.slug}>
              <Link href={`/pulse/${p.slug}`} className="group grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <span className="font-serif text-[2rem] leading-none text-ink tabular">{p.number}</span>
                <span className="min-w-0">
                  <span className="block text-[1.0625rem] font-semibold leading-6 text-ink group-hover:text-forest">{p.title}</span>
                  <span className="mt-1 block text-[13px] text-muted">
                    <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.country}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-ink-soft">The first Pulse is being checked against its source.</p>
      )}
    </PageShell>
  );
}
