import { reportDocument } from "@/lib/reports/borrowing-2026";

export const dynamic = "force-static";

/** The report in the house document design; scripts/make-documents.mjs prints it to PDF. */
export function GET() {
  return new Response(reportDocument(), { headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" } });
}
