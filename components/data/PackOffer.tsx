import Link from "next/link";
import { priceText, rateItem } from "@/lib/billing/ratecard";

/**
 * The Investment Committee Pack, offered where Kenyan treasury readers already are: the Kenya bill and bond pages and
 * their dated auction pages. D-035 made the pack the lead product, but on 16 Dec 2026 /pack and /for-institutions had
 * 0 visitor-days in 30 days (page_views), while the Kenya auction pages had readers and only offered the global data
 * pilot. Clicks count as pricing_cta_click with ",pack" or ",pack_sample" after the page path (lib/track.ts).
 * The price comes from the rate card, so it can never drift from /pricing.
 */
export function PackOffer({ variant = "aside" }: { variant?: "aside" | "band" }) {
  const pack = rateItem("pack");
  const from = pack ? priceText(pack) : null;
  const copy = (
    <>
      On a SACCO, pension or investment committee? The{" "}
      <Link href="/pack" className="font-semibold text-forest underline underline-offset-2 hover:text-ink" data-track="pricing_cta_click" data-network="pack">
        Investment Committee Pack
      </Link>{" "}
      puts these auctions, Kenya’s yield curve and bill rates for ten markets on four sourced A4 pages, on the first of each
      month{from ? `, from ${from} a month` : ""}.{" "}
      <a
        href="/documents/committee-pack-sample.pdf"
        className="underline underline-offset-2 hover:text-forest"
        data-track="pricing_cta_click"
        data-network="pack_sample"
      >
        See a free sample (PDF)
      </a>
      . <em>Information, not advice.</em>
    </>
  );
  if (variant === "band") {
    return (
      <aside aria-label="Investment Committee Pack" className="mt-12 max-w-3xl border-l-2 border-gold px-4 py-2 text-[14px] leading-6 text-ink-soft">
        {copy}
      </aside>
    );
  }
  return <p className="mt-3 border-l-2 border-gold px-3 py-1 text-[13px] leading-5 text-ink-soft">{copy}</p>;
}
