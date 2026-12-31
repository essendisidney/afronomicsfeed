/**
 * The self-serve 30-day pilot of the frontier local-debt data (form on /data/frontier-local-debt, /pricing and
 * /data-api; handler at /api/pilot). Safe to import from client components: constants only.
 */

import { SESSION_HOURS } from "@/lib/downloads-core";

export const pilotMarkets = [
  { id: "egypt", label: "Egypt" },
  { id: "nigeria", label: "Nigeria" },
  { id: "kenya", label: "Kenya" },
  { id: "uganda", label: "Uganda" },
  { id: "zambia", label: "Zambia" },
  { id: "morocco", label: "Morocco" },
  { id: "waemu", label: "WAEMU (Côte d’Ivoire, Senegal and six more)" },
  { id: "ghana", label: "Ghana" },
  { id: "tanzania", label: "Tanzania" },
  { id: "southafrica", label: "South Africa" },
  { id: "malawi", label: "Malawi" },
  { id: "mozambique", label: "Mozambique" },
] as const;

/** "Which would you pay for next?" Required: it decides what the desk builds after the auction data. */
export const pilotNextOptions = [
  { id: "fx", label: "FX" },
  { id: "eurobonds", label: "Eurobonds" },
  { id: "inflation", label: "Inflation" },
] as const;

/** Free mailbox providers. Their pilot keys go through af_trial_key_personal (0052): one per address ever, 5 a day. */
const webmail = new Set([
  "gmail.com", "googlemail.com", "yahoo.com", "yahoo.co.uk", "yahoo.fr", "ymail.com", "rocketmail.com",
  "hotmail.com", "hotmail.co.uk", "hotmail.fr", "outlook.com", "outlook.fr", "live.com", "live.co.uk", "msn.com",
  "icloud.com", "me.com", "mac.com", "aol.com", "proton.me", "protonmail.com", "pm.me", "gmx.com", "gmx.net", "gmx.de",
  "web.de", "mail.com", "zoho.com", "zohomail.com", "yandex.com", "yandex.ru", "mail.ru", "qq.com", "163.com", "126.com",
  "tutanota.com", "tuta.io", "fastmail.com", "hey.com", "libero.it",
]);

export function emailDomain(email: string) {
  return email.slice(email.lastIndexOf("@") + 1).toLowerCase();
}

export function isWebmail(email: string) {
  return webmail.has(emailDomain(email));
}

/**
 * The mailbox a personal address delivers to, for the "one pilot key per address, ever" cap of af_trial_key_personal
 * (0052). Without it, `name+1@gmail.com`, `name+2@…` and `n.ame@gmail.com` each counted as a new address and got a new
 * 30-day key, all landing in the same inbox (security review, 11 Dec 2026). A `+tag` is dropped for every free-mail
 * provider; Gmail also ignores dots and treats googlemail.com as gmail.com. The key is still mailed to the address as
 * typed, which reaches the same mailbox.
 */
export function canonicalPersonalEmail(email: string) {
  const at = email.lastIndexOf("@");
  if (at < 1) return email.toLowerCase();
  let local = email.slice(0, at).toLowerCase();
  let domain = email.slice(at + 1).toLowerCase();
  local = local.split("+")[0];
  if (domain === "gmail.com" || domain === "googlemail.com") {
    domain = "gmail.com";
    local = local.replace(/\./g, "");
  }
  return `${local}@${domain}`;
}

/**
 * The no-code way to use a pilot key (D-041): sign in once on /downloads and every CSV link on the site gives the full
 * history in that browser. Said first in the key email and on the form's success screen, because the one pilot who
 * used a key did it this way, not with an API header.
 */
export const DOWNLOADS_PATH = "/downloads";
export const PILOT_NO_CODE_LINE = `No code needed: open ${DOWNLOADS_PATH}, paste the key once, and every CSV link on the site gives the full auction history in that browser for ${SESSION_HOURS} hours. The files open in Excel.`;

/** What /api/pilot answers. */
export type PilotResult =
  /** The key itself is only ever emailed; `emailed: false` when that email failed. */
  | { ok: true; status: "issued"; prefix: string; expiresAt: string; email: string; emailed?: boolean }
  | { ok: true; status: "pending" | "webmail" | "exists" | "limited" | "duplicate"; email: string; expiresAt?: string }
  | { ok: false; reason: string };
