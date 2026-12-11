"use client";

import { useState, type FormEvent } from "react";
import { buttonClass } from "@/components/ui/Button";

const uses = [
  { value: "research", label: "Research or a thesis" },
  { value: "fund", label: "A fund or asset manager" },
  { value: "bank", label: "A bank, pension fund or insurer" },
  { value: "fintech", label: "An app or fintech product" },
  { value: "media", label: "Journalism" },
  { value: "teaching", label: "Teaching" },
  { value: "personal", label: "My own investing or curiosity" },
  { value: "other", label: "Something else" },
];

/** The free developer key form (/api/developer-key). The key arrives by email, never on screen. */
export function DeveloperKeyForm() {
  const [state, setState] = useState<"idle" | "pending" | "done" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries([...form.entries()].map(([k, v]) => [k, String(v)]));
    setState("pending");
    setMessage(null);
    try {
      const response = await fetch("/api/developer-key", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, source: window.location.pathname }),
      });
      const body = (await response.json().catch(() => ({}))) as { ok?: boolean; status?: string; email?: string; emailed?: boolean; reason?: string };
      if (response.ok && body.ok) {
        setState("done");
        setMessage(
          body.status === "exists"
            ? `${body.email} already has a developer key. Lost it? Write to the desk and we replace it.`
            : body.status === "limited"
              ? "We have issued a lot of keys today. Please try again tomorrow, or write to the desk."
              : body.emailed === false
                ? "Your key was issued but the email did not go out. Write to the desk and we resend it."
                : `Sent. Your key is on its way to ${body.email}.`,
        );
      } else {
        setState("error");
        setMessage(body.reason ?? "That didn’t go through. Please try again.");
      }
    } catch {
      setState("error");
      setMessage("That didn’t go through. Please try again.");
    }
  }

  const field = "mt-1 min-h-11 w-full border border-rule bg-paper px-3 py-2.5 text-sm text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-gold/40";
  const label = "text-[13px] font-medium text-muted";

  if (state === "done") return <p className="border border-forest/40 bg-paper-2 px-4 py-4 text-sm text-ink">{message}</p>;

  return (
    <form className="grid gap-3 sm:grid-cols-2" onSubmit={submit}>
      <label className="block">
        <span className={label}>Email</span>
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="block">
        <span className={label}>Organisation (optional)</span>
        <input name="organisation" autoComplete="organization" className={field} />
      </label>
      <label className="block sm:col-span-2">
        <span className={label}>What will you use it for?</span>
        <select name="use" required defaultValue="" className={field}>
          <option value="" disabled>
            Choose one
          </option>
          {uses.map((u) => (
            <option key={u.value} value={u.value}>
              {u.label}
            </option>
          ))}
        </select>
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="sm:col-span-2">
        <button type="submit" disabled={state === "pending"} className={buttonClass({ variant: "primary" })}>
          {state === "pending" ? "Sending…" : "Email me a free key"}
        </button>
        {message ? <p className="mt-2 text-sm text-gold">{message}</p> : null}
      </div>
    </form>
  );
}
