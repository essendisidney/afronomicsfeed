import fs from "node:fs";
import path from "node:path";
import { cache } from "react";

/** Data health, written by scripts/data_health.py at the end of each data run (see that file for the rules). */
export type HealthStatus = "ok" | "late" | "failed" | "gap";
export type HealthItem = { area: string; name: string; status: HealthStatus; detail: string; latest: string | null; due_by: string | null; link: string | null };
/** Each GitHub Actions workflow's latest result on main and how many runs in a row failed (written in Actions only). */
export type WorkflowState = { name: string; result: string; day: string; failures_in_row: number };
export type Health = { checked_on: string; summary: Record<HealthStatus, number>; items: HealthItem[]; workflows?: WorkflowState[] };

const FILE = path.join(process.cwd(), "data", "health.json");

export const loadHealth = cache((): Health | null => (fs.existsSync(FILE) ? (JSON.parse(fs.readFileSync(FILE, "utf8")) as Health) : null));

export const statusLabel: Record<HealthStatus, string> = {
  ok: "Up to date",
  late: "Late",
  failed: "Not read",
  gap: "Not available",
};

/**
 * The detail line for readers. A reader that could not open the publisher's page records the raw Python error
 * ("error: ConnectTimeout: ConnectTimeoutError(<HTTPSConnection(host='www.madison.co.ke', port=443) at 0x78…>, …)"),
 * which /status and /trust showed as-is to the risk and data teams who read them. This says the same thing in words; the
 * raw text stays in data/health.json and on the desk.
 */
export function plainDetail(detail: string): string {
  const prefix = detail.match(/^(not read on the last run): /)?.[1];
  if (!prefix) return detail;
  const why = detail.slice(prefix.length + 2);
  const host = why.match(/host='(?:www\.)?([^']+)'/)?.[1];
  const site = host ? `${host} ` : "the publisher’s site ";
  let plain: string;
  if (/timed? ?out|Timeout/i.test(why)) plain = `${site}did not answer in time`;
  else if (/pattern not found/i.test(why)) plain = "the figure was not found where it usually is on the publisher’s page";
  else if (/\b(4\d\d|5\d\d)\b/.test(why) && /HTTP|status|error/i.test(why) && !/0x[0-9a-f]+/i.test(why)) plain = `${site}answered with an error (${why.match(/\b([45]\d\d)\b/)?.[1]})`;
  else if (/ConnectionError|NameResolution|SSL|ConnectError|refused|reset/i.test(why)) plain = `${site}could not be reached`;
  else if (/error:|Error\(|0x[0-9a-f]+/i.test(why)) plain = `${site}could not be read`;
  else plain = why;
  return `${prefix}: ${plain}`;
}
