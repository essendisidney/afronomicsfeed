import Link from "next/link";
import { institutionalPilot } from "@/lib/billing/ratecard";

/**
 * The paid offer, next to the download on the country debt pages. ChatGPT and Google send most of the site's
 * likely buyers straight to these pages (60-day referrer check, 29 Nov 2026), and until now the only mention of the
 * pilot was one line in the link list at the foot. Clicks count as pricing_cta_click with the page's path.
 */
export function PilotOffer({ next }: { next: string }) {
  return (
    <p className="mt-3 border-l-2 border-gold px-3 py-1 text-[13px] leading-5 text-ink-soft">
      Need every auction as CSV or API? Banks, funds and SACCOs get a{" "}
      <Link href={institutionalPilot.href} className="font-semibold text-forest underline underline-offset-2 hover:text-ink" data-track="pricing_cta_click" data-network="pilot">
        free {institutionalPilot.days}-day pilot
      </Link>
      .{" "}
      <a href={`/downloads?next=${encodeURIComponent(next)}`} className="underline underline-offset-2" rel="nofollow">
        Have a key? Sign in
      </a>
    </p>
  );
}
