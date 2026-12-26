import { DEV_MONTHS, DEV_ROWS } from "@/lib/api";
import { sendEmail } from "@/lib/mail";
import { emailDomain, redactEmails } from "@/lib/security";
import { rpc } from "@/lib/store";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const uses = new Set(["research", "fund", "bank", "fintech", "media", "teaching", "personal", "other"]);
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export type DeveloperKeyResult =
  | { ok: true; status: "issued" | "exists" | "limited"; email: string; emailed?: boolean }
  | { ok: false; reason: string };

/**
 * A free developer key (migration 0052): to any email address, at once, never expiring. It widens the API's free
 * window (lib/api.ts, DEV_MONTHS and DEV_ROWS); full history and commercial use still need a pilot or paid key.
 *
 * The point is to learn who builds on the data: every key is recorded as a lead with what it is for, and the desk is
 * told. As with pilot keys, the key goes only to the address typed in the form, never into the HTTP response, so
 * nobody can take a key in someone else's name.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ ok: false, reason: "Please fill in the form." } satisfies DeveloperKeyResult, { status: 400 });
  const str = (k: string, max: number) => (typeof body[k] === "string" ? (body[k] as string).trim().slice(0, max) : "");
  if (str("website", 200)) return Response.json({ ok: true, status: "issued", email: "" } satisfies DeveloperKeyResult); // honeypot

  const email = str("email", 200).toLowerCase();
  const organisation = str("organisation", 160);
  const use = uses.has(str("use", 20)) ? str("use", 20) : "";
  const missing = [!emailPattern.test(email) && "a valid email", !use && "what you will use it for"].filter(Boolean);
  if (missing.length) return Response.json({ ok: false, reason: `Please add ${missing.join(" and ")}.` } satisfies DeveloperKeyResult, { status: 400 });

  const secret = process.env.AF_CRON_SECRET ?? "";
  if (!secret) return unavailable();

  const lead = await rpc("af_lead", {
    p_email: email,
    p_name: "",
    p_org: organisation,
    p_interest: "access",
    p_message: `Free developer key. Use: ${use}.${organisation ? ` Organisation: ${organisation}.` : ""}`,
    p_source: `developer-key:${str("source", 150) || "/developers"}`,
  });
  if (!lead.ok) {
    console.log(`[developer-key] lead not stored: ${redactEmails(lead.reason)} ${JSON.stringify({ domain: emailDomain(email), use })}`);
    return unavailable();
  }

  const issued = await rpc("af_developer_key_issue", { p_secret: secret, p_email: email, p_label: `Developer: ${organisation || emailDomain(email)} (${use})` });
  const v = issued.ok ? (issued.value as { status?: string; key?: string } | null) : null;
  if (!v?.status) {
    if (!issued.ok) console.log(`[developer-key] not issued: ${redactEmails(issued.reason)}`);
    return unavailable();
  }
  if (v.status !== "issued" || !v.key) {
    return Response.json({ ok: true, status: v.status === "exists" ? "exists" : "limited", email } satisfies DeveloperKeyResult);
  }

  const emailed = await mailKey(email, v.key).catch(() => false);
  const owner = process.env.PAYMENTS_NOTIFY_EMAIL ?? site.contactEmail;
  const summary = `Developer key: ${organisation || "(no organisation)"} · ${emailDomain(email)} · use: ${use}${emailed ? "" : " · KEY EMAIL FAILED: revoke and reissue on /desk"}`;
  await sendEmail(owner, summary.slice(0, 180), `<p>${esc(summary)}</p><p>A developer is building on the data. If the use is a fund, bank or fintech, it is a pilot lead: <a href="${site.url}/desk">/desk</a></p>`, `${summary}\n\n${site.url}/desk`).catch(() => undefined);
  return Response.json({ ok: true, status: "issued", email, emailed } satisfies DeveloperKeyResult);
}

function unavailable() {
  return Response.json(
    { ok: false, reason: `We could not issue a key just now. Please try again in a minute, or write to ${site.contactEmail}.` } satisfies DeveloperKeyResult,
    { status: 503 },
  );
}

async function mailKey(email: string, key: string) {
  const text = [
    `Your free Afronomics developer key:`,
    ``,
    key,
    ``,
    `It widens the free API to the latest ${DEV_MONTHS} months and ${DEV_ROWS} rows a call. Send it as a header:`,
    `curl -H "Authorization: Bearer YOUR_KEY" "${site.url}/api/v1/bonds/kenya"`,
    ``,
    `Full history, up to 5,000 rows a call and commercial use (including internal use at a fund, bank or firm) need a pilot or paid key: ${site.url}/pricing#pilot`,
    `Endpoints and terms: ${site.url}/developers`,
    ``,
    `Keep the key private; we only store a fingerprint of it. If it leaks, reply and we replace it.`,
    `Information, not advice. Afronomics · ${site.url}`,
  ].join("\n");
  const html = `<div style="font-family:Archivo,Helvetica,Arial,sans-serif;color:#1d1512;max-width:560px;line-height:1.55">${text
    .split("\n")
    .filter(Boolean)
    .map((l) => (l === key ? `<p style="font-family:monospace;font-size:14px;background:#f3f1ea;padding:10px 12px;word-break:break-all">${esc(l)}</p>` : `<p style="margin:0 0 8px">${esc(l)}</p>`))
    .join("")}</div>`;
  const r = await sendEmail(email, "Your free Afronomics developer key", html, text);
  if (!r.ok) console.log(`[developer-key] key email not sent: ${redactEmails(r.reason)}`);
  return r.ok;
}
