/**
 * Every daily count the desk knows (af_desk_pulse, migration 0051), turned into one catalogue of metrics that the
 * Overview trends and the Explore tab charts, compares and exports. Pure functions; no database or file access, so
 * the same code runs on the server (Overview) and in the browser (Explore).
 */

export type PulseDay = {
  day: string;
  readers: number;
  views: number;
  returning_views: number;
  api_calls: number;
  downloads: number;
  embeds: number;
  from_linkedin: number;
  from_google: number;
  from_ai: number;
  subscribers: number;
  unsubscribes: number;
  alerts: number;
  alerts_confirmed: number;
  leads: number;
  payments: number;
  feedback: number;
  feedback_found: number;
  reader_reports: number;
  wire: number;
  fx_codes: number;
  results_seen: number;
};

export type Pulse = {
  days: PulseDay[];
  /** Real payments (status 'success') per day and currency, in the currency's subunit. */
  paid: { day: string; currency: string; amount: number }[];
  events: { day: string; name: string; count: number }[];
  seen: { market: string; result_date: string; first_seen_at: string; source_published_at: string | null; kind: string | null }[];
  feedback: { when: string; path: string; found: boolean; looking_for: string | null; role: string | null; country: string | null }[];
};

export type MetricGroup = "Readers" | "Where they came from" | "What they did" | "Growth" | "Money" | "Voice" | "Data capture";

export type Metric = {
  id: string;
  label: string;
  group: MetricGroup;
  /** One line on what is counted, shown under the chart. */
  note: string;
  /** "up" when more is better (the default), "down" when less is (unsubscribes, searches that found nothing). */
  better?: "up" | "down";
  /** Money is shown in dollars with cents; everything else is a whole count. */
  money?: boolean;
};

const PV_NOTE = "From the privacy-first page counter (no cookies, no IPs). API, download and embed paths are counted apart.";

/** Columns of af_desk_pulse 'days', in the order the Explore menu lists them. */
const DAY_METRICS: (Metric & { key: keyof Omit<PulseDay, "day"> })[] = [
  { key: "readers", id: "readers", label: "Readers", group: "Readers", note: `One browser on one day. ${PV_NOTE}` },
  { key: "views", id: "views", label: "Page views", group: "Readers", note: PV_NOTE },
  { key: "returning_views", id: "returning_views", label: "Views from returning readers", group: "Readers", note: "Views from browsers that had visited before (counted from 5 Oct 2026)." },
  { key: "from_google", id: "from_google", label: "Readers from Google", group: "Where they came from", note: "Readers whose referrer was a Google host." },
  { key: "from_linkedin", id: "from_linkedin", label: "Readers from LinkedIn", group: "Where they came from", note: "Readers from linkedin.com or a LinkedIn-tagged link (utm_source=linkedin)." },
  { key: "from_ai", id: "from_ai", label: "Readers from AI assistants", group: "Where they came from", note: "ChatGPT, Perplexity, Claude, Gemini and Copilot referrals." },
  { key: "api_calls", id: "api_calls", label: "API calls", group: "What they did", note: "Requests to /api/*, keyed and open." },
  { key: "downloads", id: "downloads", label: "Data downloads", group: "What they did", note: "Downloads of data files (/download/*)." },
  { key: "embeds", id: "embeds", label: "Embed views", group: "What they did", note: "Views of embedded charts on other sites (/embed/*)." },
  { key: "subscribers", id: "subscribers", label: "Newsletter sign-ups", group: "Growth", note: "New rows in subscribers." },
  { key: "unsubscribes", id: "unsubscribes", label: "Unsubscribes", group: "Growth", note: "Subscribers who left that day.", better: "down" },
  { key: "alerts", id: "alerts", label: "Rate alerts created", group: "Growth", note: "Email rate alerts set up (confirmed or not)." },
  { key: "alerts_confirmed", id: "alerts_confirmed", label: "Rate alerts confirmed", group: "Growth", note: "Of the alerts created that day, how many were confirmed by email." },
  { key: "leads", id: "leads", label: "Leads", group: "Money", note: "Enquiries, pilot and invoice requests (leads table)." },
  { key: "payments", id: "payments", label: "Payments", group: "Money", note: "Real payments only (status 'success'; tests never counted)." },
  { key: "feedback", id: "feedback", label: "Page feedback", group: "Voice", note: "Answers to “Did you find what you came for?”." },
  { key: "feedback_found", id: "feedback_found", label: "Feedback: found it", group: "Voice", note: "Feedback answers that said yes." },
  { key: "reader_reports", id: "reader_reports", label: "Reader reports", group: "Voice", note: "Prices, rates and stories readers sent in." },
  { key: "wire", id: "wire", label: "Headlines archived", group: "Data capture", note: "Publisher headlines saved to the wire archive." },
  { key: "fx_codes", id: "fx_codes", label: "FX currencies archived", group: "Data capture", note: "Currencies captured by the daily FX archive (0 = the job did not land)." },
  { key: "results_seen", id: "results_seen", label: "Auction results first seen", group: "Data capture", note: "New rows in the timeliness record (af_seen)." },
];

/** events_daily names (af_event, migrations 0020 / 0043) with the words the desk uses for them. */
export const EVENT_LABEL: Record<string, string> = {
  newsletter_signup: "Newsletter sign-up clicks",
  alert_signup: "Alert sign-up clicks",
  push_alert_on: "Phone alerts switched on",
  rate_check: "“Is my rate fair?” checks",
  share: "Shares",
  enquiry: "Enquiries sent",
  checkout_start: "Checkouts started",
  pricing_cta_click: "Pricing button clicks",
  pilot_form_start: "Pilot form started",
  pilot_form_submit: "Pilot form sent",
  download_click: "Download clicks",
  source_click: "Clicks to a source",
  partner_click: "Partner clicks",
  reader_report: "Reports sent (event)",
  reader_story: "Stories sent (event)",
  survey_answer: "Survey answers",
  read_depth: "Read past half",
  engaged: "Engaged 30 s+",
  first_visit: "First visits",
  return_reader: "Return visits",
  search_miss: "Searches that found nothing",
  bot_query: "Bot questions",
};

const EVENT_GROUP: Record<string, MetricGroup> = {
  newsletter_signup: "Growth", alert_signup: "Growth", push_alert_on: "Growth",
  checkout_start: "Money", pricing_cta_click: "Money", pilot_form_start: "Money", pilot_form_submit: "Money", enquiry: "Money",
  reader_report: "Voice", reader_story: "Voice", survey_answer: "Voice", search_miss: "Voice",
  first_visit: "Readers", return_reader: "Readers",
};

export type Series = {
  /** UTC days, oldest first; the last is today (still filling). */
  days: string[];
  metrics: Metric[];
  values: Record<string, number[]>;
};

/** One aligned series per metric: the day columns, every event seen in 90 days, revenue in dollars, and net sign-ups. */
export function buildSeries(p: Pulse, perUsd: Record<string, number>): Series {
  const days = p.days.map((d) => d.day.slice(0, 10));
  const at = new Map(days.map((d, i) => [d, i]));
  const metrics: Metric[] = [];
  const values: Record<string, number[]> = {};
  const zeros = () => days.map(() => 0);

  for (const m of DAY_METRICS) {
    metrics.push({ id: m.id, label: m.label, group: m.group, note: m.note, better: m.better });
    values[m.id] = p.days.map((d) => Number(d[m.key]) || 0);
  }

  values.net_subscribers = values.subscribers.map((n, i) => n - values.unsubscribes[i]);
  metrics.push({ id: "net_subscribers", label: "Net newsletter growth", group: "Growth", note: "Sign-ups minus unsubscribes." });

  const revenue = zeros();
  for (const r of p.paid) {
    const i = at.get(r.day.slice(0, 10));
    const rate = perUsd[(r.currency || "KES").toUpperCase()];
    if (i != null && rate) revenue[i] += Number(r.amount) / 100 / rate;
  }
  values.revenue_usd = revenue;
  metrics.push({ id: "revenue_usd", label: "Revenue (US$)", group: "Money", note: "Real payments converted to dollars at today’s rates.", money: true });

  const names = [...new Set(p.events.map((e) => e.name))].sort((a, b) => (EVENT_LABEL[a] ?? a).localeCompare(EVENT_LABEL[b] ?? b));
  for (const name of names) {
    const id = `event:${name}`;
    values[id] = zeros();
    metrics.push({
      id,
      label: EVENT_LABEL[name] ?? name.replace(/_/g, " "),
      group: EVENT_GROUP[name] ?? "What they did",
      note: `Anonymous action count (events_daily “${name}”).`,
      better: name === "search_miss" ? "down" : "up",
    });
  }
  for (const e of p.events) {
    const i = at.get(e.day.slice(0, 10));
    if (i != null) values[`event:${e.name}`][i] += Number(e.count) || 0;
  }
  return { days, metrics, values };
}

const sum = (a: number[]) => a.reduce((n, x) => n + x, 0);

/**
 * A window of complete days ending yesterday (today is still filling) and the window before it. `n` days each.
 * Null when the series is too short for the prior window.
 */
export function windowCompare(v: number[], n: number) {
  const end = v.length - 1; // index of today, left out
  const cur = v.slice(Math.max(0, end - n), end);
  const prev = v.slice(Math.max(0, end - 2 * n), Math.max(0, end - n));
  const a = sum(cur);
  const b = prev.length === n ? sum(prev) : null;
  return { current: a, previous: b, change: b ? Math.round(((a - b) / b) * 100) : null, today: v[end] ?? 0 };
}

/** Group a daily series into buckets: by day, or by ISO week starting Monday. Sums, except where `avg` is asked. */
export function bucket(days: string[], v: number[], by: "day" | "week") {
  if (by === "day") return days.map((d, i) => ({ label: d, value: v[i] }));
  const out: { label: string; value: number }[] = [];
  days.forEach((d, i) => {
    const t = new Date(`${d}T00:00:00Z`);
    const monday = new Date(t.getTime() - ((t.getUTCDay() + 6) % 7) * 86400000).toISOString().slice(0, 10);
    const last = out.at(-1);
    if (last && last.label === monday) last.value += v[i];
    else out.push({ label: monday, value: v[i] });
  });
  return out;
}

/** Pearson correlation of two equal-length daily series; null when either is flat. */
export function correlation(a: number[], b: number[]) {
  const n = Math.min(a.length, b.length);
  if (n < 3) return null;
  const ma = sum(a.slice(0, n)) / n;
  const mb = sum(b.slice(0, n)) / n;
  let num = 0, da = 0, db = 0;
  for (let i = 0; i < n; i += 1) {
    num += (a[i] - ma) * (b[i] - mb);
    da += (a[i] - ma) ** 2;
    db += (b[i] - mb) ** 2;
  }
  return da && db ? num / Math.sqrt(da * db) : null;
}

export const fmt = (n: number, money?: boolean) =>
  money ? `$${n < 100 ? n.toFixed(2) : Math.round(n).toLocaleString("en-US")}` : Math.round(n).toLocaleString("en-US");
