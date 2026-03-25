import { NextRequest, NextResponse } from "next/server";
import { popularReposResponseSchema, type GitHubRepository, discoverQuerySchema, validateQuery } from "@repo/schemas";
import { withAPIProtection } from "../../../lib/api-protection";

export const GET = withAPIProtection(
  async (request: NextRequest) => {
    try {
      const { searchParams } = new URL(request.url);
      const { limit, language } = validateQuery(discoverQuerySchema, searchParams);

      // GitHub Search API query for most popular repositories OF ALL TIME
      // This queries for the repositories with the highest star count ever
      // sorted by star count in descending order
      const searchQuery = [
        "is:public",
        "archived:false",
        "stars:>1000",
        ...(language ? [`language:${language}`] : []),
      ].join(" ");

      const githubResponse = await fetch(
        `https://api.github.com/search/repositories?q=${encodeURIComponent(searchQuery)}&sort=stars&order=desc&per_page=${limit}`,
        {
          headers: {
            Accept: "application/vnd.github.v3+json",
            "User-Agent": "Contrilab",
            ...(process.env.GITHUB_TOKEN && {
              Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
            }),
          },
          next: { revalidate: 3600 }, // 1 hour
        }
      );

      if (!githubResponse.ok) {
        throw new Error(`GitHub API error: ${githubResponse.status}`);
      }

      const data = await githubResponse.json();
      const repositories: GitHubRepository[] = data.items || [];

      const response = popularReposResponseSchema.parse({
        repositories,
        last_updated: new Date().toISOString(),
      });

      return NextResponse.json(response);
    } catch (error) {
      console.error("Error fetching popular repositories:", error);
      return NextResponse.json({ error: "Failed to fetch popular repositories" }, { status: 500 });
    }
  },
  {
    checkReferrer: true,
    rateLimitKey: "popular-repos",
    requireAuth: false,
  }
);
