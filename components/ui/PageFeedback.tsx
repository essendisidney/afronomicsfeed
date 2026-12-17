"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { buttonClass, chipClass } from "./Button";
import { INSTITUTIONAL_PATHS } from "./MicroSurvey";

const roles = [
  { value: "", label: "I work in… (optional)" },
  { value: "investor", label: "Investment / fund" },
  { value: "bank", label: "Bank / treasury" },
  { value: "dfi", label: "Development finance" },
  { value: "corporate", label: "Corporate" },
  { value: "research", label: "Research / policy" },
  { value: "media", label: "Media" },
  { value: "founder", label: "Founder / fintech" },
  { value: "student", label: "Student" },
  { value: "other", label: "Other" },
];

/**
 * "Did you find what you were looking for?" — one tap, optional detail. Stored anonymously. Kit chips and button: the
 * question above the two answers on a phone, so "Not quite" never wraps onto a line of its own (it did at 390px on
 * every market and data page until 17 Dec 2026), and the fields are 44px tall on a phone like every other form.
 */
export function PageFeedback() {
  const path = usePathname();
  const [found, setFound] = useState<boolean | null>(null);
  const [text, setText] = useState("");
  const [role, setRole] = useState("");
  const [state, setState] = useState<"ask" | "detail" | "done">("ask");

  const send = (payload: { found: boolean | null; text?: string; role?: string }) =>
    fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path, ...payload }),
      keepalive: true,
    }).catch(() => undefined);

  if (!path || !/^\/(markets|data|countries|capital|weekly|news|economy|climate|technology|trade|signals)(\/|$)/.test(path)) return null;
  // Institutional pages ask "What would you pay for next?" instead (MicroSurvey): one question per page.
  if (INSTITUTIONAL_PATHS.test(path)) return null;

  if (state === "done") {
    return <p className="mt-12 border-t border-rule pt-4 text-sm text-ink-soft">Thank you — the desk reads every answer.</p>;
  }

  return (
    <section className="mt-12 border-t border-rule pt-4 text-sm" aria-label="Page feedback">
      {state === "ask" ? (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <span className="text-ink-soft">Did you find what you were looking for?</span>
          <span className="flex gap-2">
            {[
              { label: "Yes", value: true },
              { label: "Not quite", value: false },
            ].map((option) => (
              <button
                key={option.label}
                type="button"
                onClick={() => {
                  setFound(option.value);
                  void send({ found: option.value });
                  setState("detail");
                }}
                className={chipClass({ className: "text-ink" })}
              >
                {option.label}
              </button>
            ))}
          </span>
        </div>
      ) : (
        <form
          className="grid gap-2 sm:grid-cols-[1fr_14rem_auto] sm:items-center"
          onSubmit={(event) => {
            event.preventDefault();
            if (text.trim() || role) void send({ found, text, role });
            setState("done");
          }}
        >
          <input
            value={text}
            onChange={(event) => setText(event.target.value)}
            maxLength={600}
            placeholder={found ? "What will you use it for? (optional)" : "What were you looking for?"}
            aria-label={found ? "What will you use it for? (optional)" : "What were you looking for?"}
            className="min-h-11 rounded-xl border border-rule bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted sm:min-h-10"
          />
          <select
            value={role}
            onChange={(event) => setRole(event.target.value)}
            aria-label="Where you work (optional)"
            className="min-h-11 rounded-xl border border-rule bg-paper px-3 py-2 text-sm text-ink sm:min-h-10"
          >
            {roles.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
          <button type="submit" className={buttonClass({ size: "sm" })}>
            Send
          </button>
        </form>
      )}
    </section>
  );
}
