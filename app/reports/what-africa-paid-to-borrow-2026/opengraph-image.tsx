import { cardSize } from "@/lib/og-card";
import { renderSignature } from "@/lib/og-signature";
import { headline, summary, title } from "@/lib/reports/borrowing-2026";
import { sectionSignature } from "@/lib/share-cards";

export const alt = `${title}. ${summary}`;
export const size = cardSize;
export const contentType = "image/png";

export default function Image() {
  return renderSignature({ ...sectionSignature("Afronomics report", title, null, null), stamp: { word: "REPORT", date: "2026" }, figure: headline[0], source: "Afronomics · from each central bank's auction results · to 29 December 2026" });
}
