/**
 * Shared fetch helper for every upstream publisher.
 *
 * - Uses Next's persistent data cache (`next.revalidate`) so a page render never
 *   waits on a publisher that has already been read inside the window.
 * - Memoises in-process so dozens of statically generated pages share one read.
 * - Times out without an AbortSignal (a signal would opt the call out of Next's
 *   request memoisation) and never throws: a failed read returns null.
 */

const inflight = new Map<string, { at: number; promise: Promise<unknown> }>();
const MEMO_MS = 10 * 60 * 1000;

export const USER_AGENT = "AfronomicsBot/1.0 (+https://www.afronomicsfeed.com/method)";

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T | null> {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(null), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      () => {
        clearTimeout(timer);
        resolve(null);
      },
    );
  });
}

type FetchOptions = {
  revalidate: number;
  timeoutMs?: number;
  accept?: string;
  retries?: number;
  tags?: string[];
};

/**
 * During `next build` every upstream read is capped at one try of 9 seconds. Next fails the whole build when one page
 * takes more than 60 seconds to render (three tries), and a slow publisher did exactly that: the Site QA run of
 * 17 Dec 2026 05:19 UTC failed on /countries/algeria after the World Bank stalled. A page built without the data
 * shows its fallback and is regenerated within its revalidate window; a reader on the live site still gets the
 * page's own timeout and retries. 9s (not 8s) keeps series.ts from fanning out after a slow failure.
 */
const BUILD_TIMEOUT_MS = 9000;
const building = () => process.env.NEXT_PHASE === "phase-production-build";

async function readOnce(url: string, kind: "json" | "text", options: FetchOptions) {
  const response = await fetch(url, {
    headers: { Accept: options.accept ?? (kind === "json" ? "application/json" : "*/*"), "User-Agent": USER_AGENT },
    next: { revalidate: options.revalidate, tags: options.tags },
  });
  if (!response.ok) throw new Error(`${response.status}`);
  return kind === "json" ? response.json() : response.text();
}

async function read(url: string, kind: "json" | "text", options: FetchOptions): Promise<unknown | null> {
  const key = `${kind}:${url}`;
  // revalidate 0 means "read it now": no data cache, and no in-process memo either.
  const memo = options.revalidate !== 0;
  const hit = memo ? inflight.get(key) : undefined;
  if (hit && Date.now() - hit.at < MEMO_MS) return hit.promise;

  const promise = (async () => {
    const build = building();
    const attempts = build ? 1 : (options.retries ?? 1) + 1;
    const timeoutMs = build ? Math.min(options.timeoutMs ?? 15000, BUILD_TIMEOUT_MS) : (options.timeoutMs ?? 15000);
    for (let attempt = 0; attempt < attempts; attempt += 1) {
      const value = await withTimeout(readOnce(url, kind, options), timeoutMs);
      if (value !== null) return value;
    }
    return null;
  })();

  if (memo) inflight.set(key, { at: Date.now(), promise });
  const value = await promise;
  // Do not pin a failure for the whole memo window.
  if (value === null) inflight.delete(key);
  return value;
}

export function fetchJson<T = unknown>(url: string, options: FetchOptions): Promise<T | null> {
  return read(url, "json", options) as Promise<T | null>;
}

export function fetchText(url: string, options: FetchOptions): Promise<string | null> {
  return read(url, "text", options) as Promise<string | null>;
}

/** Time of this server render. Pages are regenerated on a schedule, so "3h ago" is relative to the last regeneration. */
export function renderTime() {
  return Date.now();
}
