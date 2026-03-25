import { NextRequest, NextResponse } from "next/server";
import { trendingReposResponseSchema, type GitHubRepository, trendingQuerySchema, validateQuery } from "@repo/schemas";
import { withAPIProtection } from "../../../lib/api-protection";

export const GET = withAPIProtection(
  async (request: NextRequest) => {
    try {
      const { searchParams } = new URL(request.url);
      const { period, limit } = validateQuery(trendingQuerySchema, searchParams);

      // Calculate date range based on period
      const endDate = new Date();
      const startDate = new Date();

      switch (period) {
        case "daily":
          startDate.setDate(endDate.getDate() - 1);
          break;
        case "weekly":
          startDate.setDate(endDate.getDate() - 7);
          break;
        case "monthly":
          startDate.setMonth(endDate.getMonth() - 1);
          break;
      }

      const startDateStr = startDate.toISOString().split("T")[0];

      // GitHub Search API query for trending repositories
      // Query repos created within the time period to focus on what's gaining stars THIS PERIOD
      // Sort by stars to get the ones that gained the most stars in this timeframe
      const searchQuery = [
        "is:public",
        "archived:false",
        `created:${startDateStr}..${endDate.toISOString().split("T")[0]}`,
        "stars:>10",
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
          next: { revalidate: 3600 }, // Cache for 1 hour
        }
      );

      if (!githubResponse.ok) {
        throw new Error(`GitHub API error: ${githubResponse.status}`);
      }

      const data = await githubResponse.json();
      const repositories: GitHubRepository[] = data.items || [];

      const response = trendingReposResponseSchema.parse({
        repositories,
        period: period as "daily" | "weekly" | "monthly",
        last_updated: new Date().toISOString(),
      });

      return NextResponse.json(response);
    } catch (error) {
      console.error("Trending repos error:", error);
      return NextResponse.json({ error: "Failed to fetch trending repositories" }, { status: 500 });
    }
  },
  {
    checkReferrer: true,
    rateLimitKey: "trending-repos",
    requireAuth: false,
  }
);
