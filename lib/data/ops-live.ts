import { fetchJson } from "./fetcher";

/**
 * Live operations for the desk, read from the public GitHub API: is the deployed site on the latest commit, and is
 * each scheduled workflow passing. Unlike data/health.json (written by the data run itself), this still reports when
 * the runs stop or the site stops deploying, which is when it matters most. Read fresh on every desk view (two or three
 * calls), never from the data cache: a cached read is served stale-while-revalidate, so the first view after a quiet
 * night showed the previous visit's runs (a day-old "3 failing" and yesterday's Morning). The desk is owner-only, so
 * this stays well inside GitHub's unauthenticated limit. GITHUB_TOKEN, when set, is not needed and not used.
 */

const API = "https://api.github.com/repos/essendisidney/afronomicsfeed";
const OPTS = { revalidate: 0, timeoutMs: 6000, retries: 0, accept: "application/vnd.github+json" } as const;

type Run = { name: string | null; path: string; status: string; conclusion: string | null; created_at: string; html_url: string; event: string };

export type WorkflowLive = { name: string; conclusion: string; at: string; failStreak: number; url: string };

export type LiveOps = {
  /** False when GitHub could not be read; every other field is then null or empty. */
  reached: boolean;
  deployedSha: string | null;
  mainSha: string | null;
  mainAt: string | null;
  /** Commits on main the live site does not have; 0 when current, null when unknown (local build, no Vercel sha). */
  behind: number | null;
  /** When the oldest commit the site is missing was made: how long the site has been behind. */
  behindSince: string | null;
  workflows: WorkflowLive[];
};

const FAILED = new Set(["failure", "startup_failure", "timed_out"]);

export async function loadLiveOps(): Promise<LiveOps> {
  const deployedSha = process.env.VERCEL_GIT_COMMIT_SHA ?? null;
  const [runs, main] = await Promise.all([
    fetchJson<{ workflow_runs?: Run[] }>(`${API}/actions/runs?branch=main&per_page=100`, OPTS),
    fetchJson<{ sha?: string; commit?: { committer?: { date?: string } } }>(`${API}/commits/main`, OPTS),
  ]);
  const mainSha = main?.sha ?? null;

  let behind: number | null = null;
  let behindSince: string | null = null;
  if (deployedSha && mainSha) {
    if (deployedSha === mainSha) behind = 0;
    else {
      const cmp = await fetchJson<{ ahead_by?: number; commits?: { commit?: { committer?: { date?: string } } }[] }>(`${API}/compare/${deployedSha}...${mainSha}`, OPTS);
      behind = cmp?.ahead_by ?? null;
      behindSince = cmp?.commits?.[0]?.commit?.committer?.date ?? null;
    }
  }

  // One row per workflow: its latest finished run and how many finished runs in a row failed.
  const byName = new Map<string, Run[]>();
  for (const r of runs?.workflow_runs ?? []) {
    if (r.status !== "completed") continue;
    const name = r.name || r.path.split("/").pop() || r.path;
    byName.set(name, [...(byName.get(name) ?? []), r]);
  }
  const workflows: WorkflowLive[] = [...byName].map(([name, list]) => {
    list.sort((a, b) => b.created_at.localeCompare(a.created_at));
    let failStreak = 0;
    for (const r of list) {
      if (r.conclusion && FAILED.has(r.conclusion)) failStreak += 1;
      else break;
    }
    return { name, conclusion: list[0].conclusion ?? "unknown", at: list[0].created_at, failStreak, url: list[0].html_url };
  });
  workflows.sort((a, b) => b.failStreak - a.failStreak || a.name.localeCompare(b.name));

  return { reached: Boolean(runs || main), deployedSha, mainSha, mainAt: main?.commit?.committer?.date ?? null, behind, behindSince, workflows };
}
