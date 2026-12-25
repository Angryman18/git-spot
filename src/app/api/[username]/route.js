import { NextResponse } from "next/server";
import { Redis } from "@upstash/redis";
import { generateSVG } from "@/lib/badge";
import { githubUserExists, isUsernameShaped } from "@/lib/github";

// Initialize Redis client
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

const error = (message, status) => NextResponse.json({ error: message }, { status });

// --- Route Handler ---
export async function GET(req, { params }) {
  try {
    const { username = "" } = (await params) ?? {};

    if (!isUsernameShaped(username)) {
      return error("Invalid username", 400);
    }

    // GitHub usernames are case-insensitive, so they share one counter
    const name = username.toLowerCase();
    const key = `profile_views:${name}`;

    // a name that already has a counter was accepted before
    let count = await redis.get(key);
    if (count === null && !(await githubUserExists(redis, name))) {
      return error("No such GitHub user", 404);
    }

    // only count requests coming through GitHub's image proxy
    const fromGitHub = (req.headers.get("user-agent") ?? "").startsWith("github-camo");
    // INCR creates a missing key, so a new user's first view is 1
    count = fromGitHub ? await redis.incr(key) : Number(count ?? 0);

    const style = new URL(req.url).searchParams.get("style")?.toLowerCase();

    return new NextResponse(generateSVG(count, style || undefined), {
      headers: {
        "Content-Type": "image/svg+xml; charset=utf-8",
        "Cache-Control": "max-age=0, no-cache, no-store, must-revalidate",
      },
    });
  } catch (err) {
    console.error("Badge error:", err);
    return error("Internal server error", 500);
  }
}
