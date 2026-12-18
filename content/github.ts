// Each project's GitHub stars and last push, asked of GitHub's API only while the site is built.
import { z } from "zod";
import { LinkKind } from "./constants";
import type { LinkInput } from "./schema";

const GITHUB_HOST = "github.com";
const GITHUB_REPOS_API_URL = "https://api.github.com/repos";
const GITHUB_MEDIA_TYPE = "application/vnd.github+json";
const GITHUB_API_VERSION = "2022-11-28";
const GITHUB_TIMEOUT_MS = 5_000;
const REPO_PATH_PATTERN = /^\/([\w.-]+\/[\w.-]+)\/?$/;
const UNKNOWN_FAILURE = "unknown error";

const GitHubHeader = {
  accept: "Accept",
  apiVersion: "X-GitHub-Api-Version",
  authorization: "Authorization",
} as const;

const GitHubField = { stars: "stargazers_count", pushedAt: "pushed_at" } as const;

// Dates read as they did in Mogadishu, not in the build server's UTC.
const DATE_PARTS_FORMAT = new Intl.DateTimeFormat("en", {
  timeZone: "Africa/Mogadishu",
  day: "2-digit",
  month: "numeric",
  year: "numeric",
});

// No stars is null, so the card leaves it blank instead of showing 0.
const repoStatsSchema = z
  .object({
    [GitHubField.stars]: z.number().int().nonnegative(),
    [GitHubField.pushedAt]: z.iso.datetime(),
  })
  .transform((repo) => ({
    stars: repo[GitHubField.stars] > 0 ? repo[GitHubField.stars] : null,
    pushedAt: new Date(repo[GitHubField.pushedAt]),
  }));
export type RepoStats = z.output<typeof repoStatsSchema>;

function findRepoPath(links: readonly LinkInput[]): string | null {
  const codeLink = links.find(({ kind }) => kind === LinkKind.code);
  const url = codeLink === undefined ? null : URL.parse(codeLink.href);
  if (url === null || url.host !== GITHUB_HOST) {
    return null;
  }

  return REPO_PATH_PATTERN.exec(url.pathname)?.[1] ?? null;
}

function buildGitHubHeaders(): Record<string, string> {
  const token = process.env.GITHUB_TOKEN;
  return {
    [GitHubHeader.accept]: GITHUB_MEDIA_TYPE,
    [GitHubHeader.apiVersion]: GITHUB_API_VERSION,
    ...(token ? { [GitHubHeader.authorization]: `Bearer ${token}` } : {}),
  };
}

export async function findRepoStats(links: readonly LinkInput[]): Promise<RepoStats | null> {
  const repoPath = findRepoPath(links);
  if (repoPath === null) {
    return null;
  }

  let failure: string;
  try {
    // CI starts with no .next/cache, so each build asks once and both pages share the answer.
    const response = await fetch(`${GITHUB_REPOS_API_URL}/${repoPath}`, {
      cache: "force-cache",
      headers: buildGitHubHeaders(),
      signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS),
    });
    const parsed = response.ok ? repoStatsSchema.safeParse(await response.json()) : undefined;
    if (parsed?.success) {
      return parsed.data;
    }

    failure = parsed === undefined ? `${response.status}` : parsed.error.name;
  } catch (error) {
    failure = error instanceof Error ? error.name : UNKNOWN_FAILURE;
  }

  // Only the repo and the reason: a response's text or the token never reaches the build log.
  process.emitWarning(`No GitHub data for ${repoPath}: ${failure}`);
  return null;
}

export function toDisplayDate(date: Date, months: readonly string[]): string {
  const parts = Object.fromEntries(
    DATE_PARTS_FORMAT.formatToParts(date).map(({ type, value }) => [type, value]),
  );
  return `${parts.day}-${months[Number(parts.month) - 1]}-${parts.year}`;
}
