export type RepoStats = {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  pushed_at: string;
  open_issues_count: number;
};

const ORG = "draconis-engineering";

// aliases: our project id → actual repo names (case-insensitive)
const REPO_ALIAS: Record<string, string> = {
  dragonquant: "draconomics",
  durapy: "durapy",
  dracolix: "dracolix",
  draconomicon: "draconomicon",
  icarus: "icarus", // not yet public — will fallback
  draconiforge: "draconiforge",
  olympus: "olympus",
};

export type ReleaseAsset = {
  name: string;
  size: number;
  browser_download_url: string;
};

export type ReleaseInfo = {
  tag_name: string;
  name: string | null;
  html_url: string;
  published_at: string;
  tarball_url: string;
  zipball_url: string;
  assets: ReleaseAsset[];
};

function headers(): Record<string, string> {
  const token = import.meta.env.GITHUB_TOKEN ?? process.env.GITHUB_TOKEN;
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "draconis_web",
  };
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}

export async function fetchOrgRepos(): Promise<Record<string, RepoStats>> {
  try {
    const res = await fetch(`https://api.github.com/orgs/${ORG}/repos?per_page=100&sort=updated`, {
      headers: headers(),
    });
    if (!res.ok) {
      console.warn(`[github] fetch failed ${res.status} — using fallback`);
      return {};
    }
    const repos: RepoStats[] = await res.json();
    const map: Record<string, RepoStats> = {};
    for (const r of repos) {
      map[r.name.toLowerCase()] = r;
    }
    // also index by alias keys
    for (const [projId, repoName] of Object.entries(REPO_ALIAS)) {
      const key = repoName.toLowerCase();
      if (map[key] && !map[projId]) map[projId] = map[key];
    }
    return map;
  } catch (e) {
    console.warn("[github] fetch error", e);
    return {};
  }
}

export async function fetchLatestRelease(repo: string): Promise<ReleaseInfo | null> {
  try {
    const key = (REPO_ALIAS[repo.toLowerCase()] ?? repo).toLowerCase();
    const res = await fetch(`https://api.github.com/repos/${ORG}/${key}/releases/latest`, {
      headers: headers(),
    });
    if (!res.ok) return null;
    const r = await res.json();
    return {
      tag_name: r.tag_name,
      name: r.name ?? null,
      html_url: r.html_url,
      published_at: r.published_at,
      tarball_url: r.tarball_url,
      zipball_url: r.zipball_url,
      assets: (r.assets ?? []).map((a: ReleaseAsset) => ({
        name: a.name,
        size: a.size,
        browser_download_url: a.browser_download_url,
      })),
    };
  } catch (e) {
    console.warn(`[github] release fetch error for ${repo}`, e);
    return null;
  }
}

export async function fetchLatestReleases(repos: string[]): Promise<Record<string, ReleaseInfo | null>> {
  const entries = await Promise.all(repos.map(async (repo) => [repo, await fetchLatestRelease(repo)] as const));
  return Object.fromEntries(entries);
}

export function resolveRepoKey(projectId: string): string {
  return (REPO_ALIAS[projectId.toLowerCase()] ?? projectId).toLowerCase();
}

export function repoUrl(projectId: string): string {
  return `https://github.com/${ORG}/${resolveRepoKey(projectId)}`;
}