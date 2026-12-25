const DAY = 60 * 60 * 24;

// letters, digits and hyphens, at most 39 characters
export const isUsernameShaped = (name) => /^[a-z0-9-]{1,39}$/i.test(name);

// Asks GitHub whether the account exists, caching the answer in Redis so each
// name is looked up rarely. Throws if GitHub cannot say (rate limit, outage).
export async function githubUserExists(redis, username) {
  const cacheKey = `github_user:${username}`;
  const cached = await redis.get(cacheKey);
  if (cached !== null) return Number(cached) === 1;

  const token = process.env.GITHUB_TOKEN;
  const res = await fetch(`https://api.github.com/users/${username}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "github-profile-views",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    cache: "no-store",
    signal: AbortSignal.timeout(3000),
  });

  if (res.status !== 200 && res.status !== 404) {
    throw new Error(`GitHub lookup failed with status ${res.status}`);
  }

  const exists = res.status === 200;
  // unknown names expire sooner, since someone may register them later
  await redis.set(cacheKey, exists ? 1 : 0, { ex: exists ? 30 * DAY : DAY });
  return exists;
}
