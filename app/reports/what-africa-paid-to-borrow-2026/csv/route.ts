import { reportCsv } from "@/lib/reports/borrowing-2026";

export const dynamic = "force-static";

export function GET() {
  return new Response(reportCsv(), {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="afronomics_africa-borrowing-2026.csv"' },
  });
}
