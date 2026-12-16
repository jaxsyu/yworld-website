const REPO = 'jaxsyu/y-world';

export interface ReleaseAssets {
  version: string;
  tag: string;
  name: string;
  htmlUrl: string;
  publishedAt: string;
  body: string;
  macArmDmg: string | null;
  windowsX64: string | null;
  releasesPage: string;
}

const FALLBACK: ReleaseAssets = {
  version: '0.2.3-beta',
  tag: 'v0.2.3-beta',
  name: 'Yworld 0.2.3-beta',
  htmlUrl: 'https://github.com/jaxsyu/y-world/releases/tag/v0.2.3-beta',
  publishedAt: '2026-12-16T15:31:07Z',
  body: '',
  macArmDmg:
    'https://github.com/jaxsyu/y-world/releases/download/v0.2.3-beta/Yworld-0.2.3-beta-macOS15-arm64.dmg',
  windowsX64: null,
  releasesPage: 'https://github.com/jaxsyu/y-world/releases',
};

type GhRelease = {
  tag_name: string;
  name: string;
  html_url: string;
  published_at: string;
  body: string;
  assets: { name: string; browser_download_url: string }[];
};

function mapGitHubRelease(data: GhRelease): ReleaseAssets {
  const tag = data.tag_name;
  const version = tag.replace(/^v/, '');

  return {
    version,
    tag,
    name: data.name || `Yworld ${version}`,
    htmlUrl: data.html_url,
    publishedAt: data.published_at,
    body: data.body ?? '',
    macArmDmg: pickMacArm(data.assets ?? []),
    windowsX64: pickWindows(data.assets ?? []),
    releasesPage: FALLBACK.releasesPage,
  };
}

function pickMacArm(assets: { name: string; browser_download_url: string }[]) {
  return (
    assets.find(
      (a) =>
        /\.dmg$/i.test(a.name) &&
        /(aarch64|arm64|apple)/i.test(a.name) &&
        !/x86|intel/i.test(a.name),
    )?.browser_download_url ?? null
  );
}

function pickWindows(assets: { name: string; browser_download_url: string }[]) {
  return (
    assets.find(
      (a) =>
        /\.(msi|exe)$/i.test(a.name) &&
        /(x64|x86_64|win64)/i.test(a.name) &&
        !/arm/i.test(a.name),
    )?.browser_download_url ??
    assets.find((a) => /\.msi$/i.test(a.name))?.browser_download_url ??
    null
  );
}

export async function fetchLatestRelease(): Promise<ReleaseAssets> {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'yworld-website-build',
  };
  const token =
    (typeof process !== 'undefined' && process.env.GITHUB_TOKEN) || undefined;
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    let res = await fetch(
      `https://api.github.com/repos/${REPO}/releases/latest`,
      { headers },
    );

    if (res.status === 404) {
      res = await fetch(
        `https://api.github.com/repos/${REPO}/releases?per_page=1`,
        { headers },
      );
      if (!res.ok) throw new Error(`GitHub API ${res.status}`);
      const list = (await res.json()) as GhRelease[];
      const newest = list[0];
      if (!newest) throw new Error('No releases');
      return mapGitHubRelease(newest);
    }

    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const data = (await res.json()) as GhRelease;
    return mapGitHubRelease(data);
  } catch {
    return { ...FALLBACK };
  }
}