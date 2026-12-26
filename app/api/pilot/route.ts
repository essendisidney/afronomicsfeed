import { sendEmail } from "@/lib/mail";
import { isWebmail, pilotMarkets, pilotNextOptions, type PilotResult } from "@/lib/billing/pilot";
import { emailPilotKey, issuePilotKey, pilotDay as day } from "@/lib/billing/pilot-mail";
import { localInstitutionPrices } from "@/lib/billing/ratecard";
import { emailDomain, redactEmails } from "@/lib/security";
import { rpc } from "@/lib/store";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const marketLabels = new Map<string, string>(pilotMarkets.map((m) => [m.id, m.label]));
const nextLabels = new Map<string, string>(pilotNextOptions.map((o) => [o.id, o.label]));

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Best-effort, per-instance limit on requests from one IP (in memory only), as on /api/subscribe. Since personal
// addresses get keys on the spot (0052), one sender could otherwise use up the 5-a-day personal pool, or the 40-a-day
// pool for everyone, in a few seconds (security review, 11 Dec 2026). The database caps stay the real limit.
const WINDOW_MS = 10 * 60 * 1000;
const recent = new Map<string, number[]>();
function throttled(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) for (const [k, v] of recent) if (now - (v.at(-1) ?? 0) > WINDOW_MS) recent.delete(k);
  return hits.length > 5;
}

/**
 * Self-serve 30-day pilot of the frontier local-debt data. Records a lead (af_lead, throttled to 5 a day per address)
 * and a deal at stage 'pilot' (the deals check constraint has no 'pilot_requested'), then issues a trial key at once:
 * a work address through af_trial_key_issue (0035), a personal address through af_trial_key_personal (0052, tighter
 * caps). Personal addresses used to wait for the desk, which no longer sends email (D-034), so they never got a key
 * (money sprint, 9 Dec 2026). Before 0052 is applied, a personal address still gets status 'webmail'.
 *
 * The key goes only to the address typed in the form, never into the HTTP response: anyone can type any work
 * address, so showing the key on screen would hand a pilot key to whoever typed someone else's email (security
 * review, 13 Oct 2026). The response carries the key's prefix and end date so the form can say where it went.
 */
export async function POST(request: Request) {
  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (throttled(ip)) return Response.json({ ok: false, reason: "Too many requests from here. Please try again in a few minutes." } satisfies PilotResult, { status: 429 });
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ ok: false, reason: "Please fill in the form." } satisfies PilotResult, { status: 400 });
  const str = (k: string, max: number) => (typeof body[k] === "string" ? (body[k] as string).trim().slice(0, max) : "");
  if (str("website", 200)) return Response.json({ ok: true, status: "pending", email: "" } satisfies PilotResult); // honeypot

  const name = str("name", 120);
  const email = str("email", 200).toLowerCase();
  const organisation = str("organisation", 160);
  const markets = (Array.isArray(body.markets) ? body.markets : []).filter((m): m is string => typeof m === "string" && marketLabels.has(m));
  const next = str("next", 20);
  const local = localInstitutionPrices.find((p) => p.id === str("country", 20));
  // Optional: helps the desk judge a request (above all from a personal address). One line each, for notes and the desk email.
  const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();
  const firmUrl = oneLine(str("firm_url", 200));
  const use = oneLine(str("use", 300));

  const missing = [
    !name && "your name",
    !emailPattern.test(email) && "a valid work email",
    organisation.length < 2 && "your organisation",
    !markets.length && "at least one market",
    !nextLabels.has(next) && "which you would pay for next",
  ].filter(Boolean);
  if (missing.length) return Response.json({ ok: false, reason: `Please add ${missing.join(", ")}.` } satisfies PilotResult, { status: 400 });

  const marketText = markets.map((m) => marketLabels.get(m)).join(", ");
  const nextText = nextLabels.get(next)!;
  const localText = local ? ` Local-institution price asked for: ${local.country} (${local.currency}).` : "";
  const aboutText = `${firmUrl ? ` Firm website: ${firmUrl}.` : ""}${use ? ` Use: ${use}` : ""}`;
  const webmail = isWebmail(email);
  const secret = process.env.AF_CRON_SECRET ?? "";

  const lead = await rpc("af_lead", {
    p_email: email,
    p_name: name,
    p_org: organisation,
    p_interest: "licensing",
    p_message: `30-day pilot request (self-serve). Markets: ${marketText}. Would pay for next: ${nextText}.${localText}${aboutText}`,
    p_source: `pilot:${str("source", 150) || "/data/frontier-local-debt"}`,
  });
  // Not saved (database down, 11–28 Nov 2026): say so, as the sign-up and enquiry forms do, rather than "pending"
  // for a request nobody can see.
  if (!lead.ok) {
    console.log(`[pilot] lead not stored: ${redactEmails(lead.reason)} ${JSON.stringify({ domain: emailDomain(email), organisation, markets, next })}`);
    return Response.json(
      { ok: false, reason: `We could not save your request just now. Please try again in a minute, or write to ${site.contactEmail}.` } satisfies PilotResult,
      { status: 503 },
    );
  }
  // af_lead returns false when this address has already sent five enquiries today: no new deal, no new key.
  if (lead.ok && lead.value === false) return Response.json({ ok: true, status: "duplicate", email } satisfies PilotResult);

  // A key, at once, for any address that passes the caps (lib/billing/pilot-mail.ts).
  let result: PilotResult = { ok: true, status: webmail ? "webmail" : "pending", email };
  let issuedKey: string | null = null;
  const issued = await issuePilotKey(secret, email, organisation);
  if (issued.status === "issued") {
    issuedKey = issued.key;
    result = { ok: true, status: "issued", prefix: issued.prefix, expiresAt: issued.expiresAt, email };
  } else if (issued.status === "exists") result = { ok: true, status: "exists", expiresAt: issued.expiresAt, email };
  else if (issued.status === "limited") result = { ok: true, status: "limited", email };

  if (secret && result.ok && result.status !== "exists") {
    const keyNote = result.status === "issued" ? `Trial key ${result.prefix}… issued, ends ${day(result.expiresAt)}.` : "Key to issue from /desk (plan: trial).";
    const deal = await rpc("af_deal_save", {
      p_secret: secret, p_id: null, p_organisation: organisation, p_segment: "other", p_product: "frontier_debt", p_stage: "pilot",
      // No next step or date: no follow-ups (D-034). A key still to issue shows in the desk inbox as a waiting pilot request.
      p_value_usd_month: null, p_source: "Self-serve pilot form", p_next_step: null, p_next_date: null,
      p_notes: `${name} <${email}>. Markets: ${marketText}. Would pay for next: ${nextText}.${localText}${aboutText}${webmail ? " Personal email address." : ""} ${keyNote}`, p_signed_at: null,
    });
    if (!deal.ok || deal.value == null) console.log(`[pilot] deal not stored: ${deal.ok ? "rejected" : redactEmails(deal.reason)}`);
  }

  const mailed = await notify(result, issuedKey, { name, organisation, marketText, nextText, aboutText }).catch((e) => {
    console.log(`[pilot] mail: ${redactEmails(String(e))}`);
    return false;
  });
  // The key was issued but its only copy could not be sent: the form tells the person to ask the desk for it.
  if (result.ok && result.status === "issued" && !mailed) return Response.json({ ...result, emailed: false } satisfies PilotResult);
  return Response.json(result);
}

/** Confirmation to the requester (with the key when it was issued) and a note to the desk. Best effort. */
async function notify(result: PilotResult, issuedKey: string | null, p: { name: string; organisation: string; marketText: string; nextText: string; aboutText: string }) {
  if (!result.ok) return false;
  let delivered = true;
  if (result.status === "issued" && issuedKey) {
    delivered = await emailPilotKey({ email: result.email, name: p.name, key: issuedKey, expiresAt: result.expiresAt, marketText: p.marketText });
  } else if (result.status === "pending" || result.status === "webmail") {
    const lines = [
      `Hello ${p.name},`,
      ``,
      `We have your pilot request for ${p.organisation}. Your 30-day key arrives at this address within one working day.`,
      ``,
      `While you wait, the open API needs no key: ${site.url}/developers`,
      ``,
      `Markets: ${p.marketText}`,
      ``,
      `Questions: reply to this email or write to ${site.contactEmail}.`,
      `Information, not advice.`,
      `Afronomics · ${site.url}`,
    ];
    const text = lines.join("\n");
    const html = `<div style="font-family:Archivo,Helvetica,Arial,sans-serif;color:#1d1512;max-width:560px;line-height:1.55">${lines
      .filter(Boolean)
      .map((l) => `<p style="margin:0 0 8px">${esc(l)}</p>`)
      .join("")}</div>`;
    const r = await sendEmail(result.email, "Your Afronomics Data pilot request", html, text);
    if (!r.ok) {
      delivered = false;
      console.log(`[pilot] confirmation not sent: ${redactEmails(r.reason)}`);
    }
  }
  const owner = process.env.PAYMENTS_NOTIFY_EMAIL ?? site.contactEmail;
  const failed = result.status === "issued" && !delivered ? " · KEY EMAIL FAILED: revoke and reissue on /desk" : "";
  const summary = `Pilot ${result.status}: ${p.organisation} · ${p.name} <${result.email}> · ${p.marketText} · next: ${p.nextText}${failed}`;
  // The subject keeps the short summary; the body adds the optional website and use.
  const full = `${summary}${p.aboutText ? `\n${p.aboutText.trim()}` : ""}`;
  await sendEmail(owner, summary.slice(0, 180), `<pre style="font-family:monospace;white-space:pre-wrap">${esc(full)}</pre><p>Deals and keys: <a href="${site.url}/desk">/desk</a></p>`, `${full}\n\n${site.url}/desk`);
  return delivered;
}
