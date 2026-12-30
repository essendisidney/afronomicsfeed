"use client";

import { type KeyboardEvent, type ReactNode, useEffect, useRef, useState } from "react";

const KEY = "af_board";

/**
 * Today's figures for Africa or for one country. Every view is in the page the server sends; this only shows one and
 * remembers the choice in the browser. Standard tabs: arrow keys move between them.
 */
export function CountrySwitch({ views }: { views: { id: string; label: string; panel: ReactNode }[] }) {
  const [active, setActive] = useState(views[0].id);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    // Browser storage can only be read after mount, so the reader's last choice is set from this effect.
    try {
      const held = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (held && views.some((v) => v.id === held)) setActive(held);
    } catch {
      // Storage blocked (private window): Africa stays.
    }
  }, [views]);
  const choose = (id: string) => {
    setActive(id);
    try {
      localStorage.setItem(KEY, id);
    } catch {
      // The choice holds for this visit only.
    }
  };
  const onKey = (e: KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + views.length) % views.length;
    choose(views[next].id);
    tabs.current[next]?.focus();
  };
  return (
    <>
      <div role="tablist" aria-label="Choose a country" className="swipe-row -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
        {views.map((v, i) => (
          <button
            key={v.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`board-tab-${v.id}`}
            aria-selected={v.id === active}
            aria-controls={`board-${v.id}`}
            tabIndex={v.id === active ? 0 : -1}
            onClick={() => choose(v.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={`inline-flex min-h-11 shrink-0 items-center rounded-full border px-4 text-[13.5px] font-semibold ${v.id === active ? "border-ink bg-ink text-paper" : "border-rule bg-surface text-ink-soft hover:border-ink hover:text-ink"}`}
          >
            {v.label}
          </button>
        ))}
      </div>
      {views.map((v) => (
        <div key={v.id} role="tabpanel" id={`board-${v.id}`} aria-labelledby={`board-tab-${v.id}`} hidden={v.id !== active}>
          {v.panel}
        </div>
      ))}
    </>
  );
}
