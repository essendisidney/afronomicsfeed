import Link from "next/link";
import { institutionalPilot } from "@/lib/billing/ratecard";

/** The pilot link, with ?from=<tag> before the #pilot anchor so PilotForm records the page as the lead's source. */
export function pilotHref(from?: string) {
  if (!from) return institutionalPilot.href;
  const [path, hash] = institutionalPilot.href.split("#");
  return `${path}?from=${encodeURIComponent(from)}${hash ? `#${hash}` : ""}`;
}

/**
 * The paid offer, next to the download on the country debt pages. ChatGPT and Google send most of the site's
 * likely buyers straight to these pages (60-day referrer check, 29 Nov 2026), and until now the only mention of the
 * pilot was one line in the link list at the foot. Clicks count as pricing_cta_click with the page's path.
 * Since 23 Dec 2026 (D-039) it also sits on every dated T-bill auction page; `from` tags those requests.
 */
export function PilotOffer({ next, from }: { next: string; from?: string }) {
  return (
    <p className="mt-3 border-l-2 border-gold px-3 py-1 text-[13px] leading-5 text-ink-soft">
      Need every auction as CSV or API? Banks, funds and SACCOs get a{" "}
      <Link href={pilotHref(from)} className="font-semibold text-forest underline underline-offset-2 hover:text-ink" data-track="pricing_cta_click" data-network="pilot">
        free {institutionalPilot.days}-day pilot
      </Link>
      .{" "}
      <a href={`/downloads?next=${encodeURIComponent(next)}`} className="underline underline-offset-2" rel="nofollow">
        Have a key? Sign in
      </a>
    </p>
  );
}
