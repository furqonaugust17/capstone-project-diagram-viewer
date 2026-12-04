// latest.json is written by the app's release pipeline.
export const RELEASE_FEED_URL =
  import.meta.env?.VITE_RELEASE_FEED ?? 'https://files.furqonaugust.id/releases/anidraw/latest.json';

/** Returns the release, or throws when the feed cannot be trusted for a download button. */
export function parseRelease(json, feedUrl) {
  const apk = new URL(json.apkUrl);
  if (apk.protocol !== 'https:' || apk.host !== new URL(feedUrl).host) {
    throw new Error(`Unexpected APK location: ${json.apkUrl}`);
  }
  if (!json.versionName || !(json.sizeBytes > 0) || !/^[0-9a-f]{64}$/.test(json.sha256)) {
    throw new Error('Incomplete release information');
  }
  return {
    version: json.versionName,
    url: apk.href,
    sizeMb: Math.round(json.sizeBytes / (1024 * 1024)),
    sha256: json.sha256,
    releasedAt: new Date(json.releasedAt),
    notes: Array.isArray(json.notes) ? json.notes : [],
  };
}

/** Null while nothing has been released yet. */
export async function fetchLatestRelease(feedUrl = RELEASE_FEED_URL) {
  const response = await fetch(feedUrl, { cache: 'no-store' });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Release feed answered ${response.status}`);
  return parseRelease(await response.json(), feedUrl);
}
