import { sendEmail } from "@/lib/mail";
import { canonicalPersonalEmail, DOWNLOADS_PATH, isWebmail, PILOT_NO_CODE_LINE } from "@/lib/billing/pilot";
import { institutionalPilot } from "@/lib/billing/ratecard";
import { redactEmails } from "@/lib/security";
import { rpc } from "@/lib/store";
import { site } from "@/lib/site";

/**
 * Server only. Issuing a 30-day pilot key and emailing it, shared by the self-serve form (/api/pilot) and the desk's
 * "Send pilot key" button on a waiting pilot request (requests made before personal addresses got keys on the spot).
 */

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const pilotDay = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export type IssueResult =
  | { status: "issued"; key: string; prefix: string; expiresAt: string }
  | { status: "exists"; expiresAt?: string }
  | { status: "limited" }
  /** The database function is missing (migration not applied) or refused the call: the desk issues by hand. */
  | { status: "unavailable" };

/**
 * A work address goes through af_trial_key_issue (0035: one live key per address, 3 per domain in 90 days); a personal
 * address through af_trial_key_personal (0052: one key per address ever, 5 personal keys a day). Both share the
 * 40-a-day cap. The key comes back once and is only ever emailed to `email`.
 */
export async function issuePilotKey(secret: string, email: string, organisation: string, days = institutionalPilot.days): Promise<IssueResult> {
  if (!secret) return { status: "unavailable" };
  const personal = isWebmail(email);
  // A personal address is capped by its mailbox, not its spelling: aliases (+tag, Gmail dots) share one key ever.
  const mailbox = personal ? canonicalPersonalEmail(email) : email;
  const issued = personal
    ? await rpc("af_trial_key_personal", { p_secret: secret, p_email: mailbox, p_label: `${organisation} (${mailbox})`, p_days: days })
    : await rpc("af_trial_key_issue", { p_secret: secret, p_email: email, p_label: `Pilot: ${organisation} (${email})`, p_days: days });
  const v = issued.ok ? (issued.value as { status?: string; key?: string; expires_at?: string } | null) : null;
  if (v?.status === "issued" && v.key && v.expires_at) return { status: "issued", key: v.key, prefix: v.key.slice(0, 10), expiresAt: v.expires_at };
  if (v?.status === "exists") return { status: "exists", expiresAt: v.expires_at };
  if (v?.status === "limited") return { status: "limited" };
  if (!issued.ok && !/PGRST202|404/.test(issued.reason)) console.log(`[pilot] key not issued: ${redactEmails(issued.reason)}`);
  return { status: "unavailable" };
}

/**
 * The no-code way in, first in the key email (D-041): the only pilot who ever used a key (30 Oct) used it in the
 * browser on /downloads (a sign-in and 10 full-history CSVs), never with a header. Constants live in lib/billing/pilot
 * so the client-side success screen says the same thing. Returns whether the mail provider accepted the email, which
 * is the key's only copy.
 */
export async function emailPilotKey(p: { email: string; name: string; key: string; expiresAt: string; marketText: string }) {
  const lines = [
    `Hello ${p.name},`,
    ``,
    `Your 30-day pilot key for Afronomics Data (it works until ${pilotDay(p.expiresAt)}):`,
    ``,
    p.key,
    ``,
    PILOT_NO_CODE_LINE,
    `Sign in: ${site.url}${DOWNLOADS_PATH}`,
    ``,
    `For code: send it as a header, Authorization: Bearer ${p.key.slice(0, 10)}…`,
    `Example: curl -H "Authorization: Bearer YOUR_KEY" "${site.url}/api/v1/bonds/egypt?from=2026-01-01"`,
    `Endpoints and terms: ${site.url}/data-api`,
    ``,
    `Keep the key private; we only store a fingerprint of it. If it leaks, reply and we replace it.`,
    ``,
    ...(p.marketText ? [`Markets: ${p.marketText}`, ``] : []),
    `Questions: reply to this email or write to ${site.contactEmail}.`,
    `Information, not advice.`,
    `Afronomics · ${site.url}`,
  ];
  const text = lines.join("\n");
  const html = `<div style="font-family:Archivo,Helvetica,Arial,sans-serif;color:#1d1512;max-width:560px;line-height:1.55">${lines
    .filter(Boolean)
    .map((l) => (l === p.key ? `<p style="font-family:monospace;font-size:14px;background:#f3f1ea;padding:10px 12px;word-break:break-all">${esc(l)}</p>` : `<p style="margin:0 0 8px">${esc(l)}</p>`))
    .join("")}</div>`;
  const r = await sendEmail(p.email, "Your Afronomics Data pilot key (30 days)", html, text);
  if (!r.ok) console.log(`[pilot] key email not sent: ${redactEmails(r.reason)}`);
  return r.ok;
}
