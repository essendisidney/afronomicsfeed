import Link from "next/link";
import { formatDate } from "@/lib/format";

/**
 * Older / all / newer links under a dated bill auction. Dates read "30 Nov 2026" (the bond pages' style; they were ISO
 * "2026-11-30" until 17 Dec 2026) and each link is 44px tall on a phone; the wording matches the bond auction pages.
 */
export function AuctionNav({ base, newer, older }: { base: string; newer: string | null; older: string | null }) {
  const link = "inline-flex min-h-11 items-center text-forest hover:text-gold sm:min-h-0";
  return (
    <nav aria-label="Other auctions" className="mt-10 flex flex-wrap justify-between gap-x-4 border-t border-rule pt-3 font-medium text-[13px] sm:pt-4">
      {older ? (
        <Link href={`${base}/${older}`} className={link}>
          ← Previous auction, {formatDate(older)}
        </Link>
      ) : (
        <span />
      )}
      <Link href={base} className={link}>
        All auctions
      </Link>
      {newer ? (
        <Link href={`${base}/${newer}`} className={link}>
          Next auction, {formatDate(newer)} →
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

export function StoryBody({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="max-w-2xl space-y-4 font-serif text-lg leading-8 text-ink">
      {paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}
