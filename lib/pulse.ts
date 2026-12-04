import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";

/**
 * The Pulse: one short item a day on the most interesting new release, report or story about African money, written
 * by the Afronomics Pulse desk. Files live in content/pulse/<YYYY-MM-DD>-<slug>.md; the URL slug drops the date.
 */
export type PulseSource = { title: string; publisher: string; url: string; date: string };

export type Pulse = {
  slug: string;
  file: string;
  title: string;
  date: string;
  desk: string;
  sector: string;
  country: string;
  number: string;
  numberLabel: string;
  summary: string;
  swSummary?: string;
  sources: PulseSource[];
  body: string;
};

const DIR = path.join(process.cwd(), "content", "pulse");

function parse(file: string): Pulse {
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
  const need = ["title", "date", "desk", "sector", "country", "number", "numberLabel", "summary"] as const;
  const missing = need.filter((k) => !data[k]);
  if (missing.length || !Array.isArray(data.sources) || data.sources.length === 0) {
    throw new Error(`Missing frontmatter in content/pulse/${file}: ${[...missing, ...(Array.isArray(data.sources) && data.sources.length ? [] : ["sources"])].join(", ")}`);
  }
  for (const s of data.sources as PulseSource[]) {
    if (!s.title || !s.publisher || !s.url || !s.date) throw new Error(`Each source in content/pulse/${file} needs title, publisher, url and date.`);
  }
  const date = String(data.date).slice(0, 10);
  return {
    slug: file.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, ""),
    file,
    title: data.title,
    date,
    desk: data.desk,
    sector: data.sector,
    country: data.country,
    number: String(data.number),
    numberLabel: data.numberLabel,
    summary: data.summary,
    swSummary: data.swSummary,
    sources: data.sources,
    body: content.trim(),
  };
}

/** Every Pulse, newest first. */
export const allPulses = cache((): Pulse[] => {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(parse)
    .sort((a, b) => (a.file < b.file ? 1 : -1));
});

export function getPulse(slug: string): Pulse | null {
  return allPulses().find((p) => p.slug === slug) ?? null;
}
