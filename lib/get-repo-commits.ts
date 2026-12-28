import { cacheLife } from "next/cache";

import type { Activity } from "@/components/contribution-graph";

const AUTHOR = "castrogusttavo";
const DAY = 86_400_000;
const MAX_PAGES = 60;

const toDay = (date: Date) =>
  date.toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });

/** Commits do último ano num repositório, um item por dia. */
export async function getRepoCommits(repo: string): Promise<Activity[]> {
  "use cache";
  cacheLife("days");

  const now = Date.now();
  const since = new Date(now - 364 * DAY);
  const token = process.env.GITHUB_TOKEN;
  const counts = new Map<string, number>();

  for (let page = 1; page <= MAX_PAGES; page++) {
    const res = await fetch(
      `https://api.github.com/repos/${repo}/commits?author=${AUTHOR}&since=${since.toISOString()}&per_page=100&page=${page}`,
      { headers: token ? { Authorization: `Bearer ${token}` } : undefined },
    );
    if (!res.ok) {
      // Sem cache longo, para tentar de novo logo depois de um limite da API.
      cacheLife("minutes");
      return [];
    }

    const commits = (await res.json()) as {
      commit: { author: { date: string } };
    }[];
    for (const { commit } of commits) {
      const day = toDay(new Date(commit.author.date));
      counts.set(day, (counts.get(day) ?? 0) + 1);
    }
    if (commits.length < 100) break;
  }

  const max = Math.max(1, ...counts.values());

  return Array.from({ length: 365 }, (_, index) => {
    const date = toDay(new Date(now - (364 - index) * DAY));
    const count = counts.get(date) ?? 0;
    return { date, count, level: Math.ceil((count / max) * 4) };
  });
}
