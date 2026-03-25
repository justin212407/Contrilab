import { NextRequest, NextResponse } from "next/server";
import {
  hacktoberfestResponseSchema,
  type HacktoberfestRepo,
  hacktoberfestQuerySchema,
  validateQuery,
} from "@repo/schemas";
import { withAPIProtection } from "../../../lib/api-protection";

export const GET = withAPIProtection(
  async (request: NextRequest) => {
    try {
      const { searchParams } = new URL(request.url);
      const { limit, language, category, min_stars, min_forks, sort, order } = validateQuery(
        hacktoberfestQuerySchema,
        searchParams
      );

      const userSearchQuery = searchParams.get("search") || "";
      const page = parseInt(searchParams.get("page") || "1");
      const perPage = Math.min(limit || 50, 100);

      const searchTerms = ["topic:hacktoberfest", "is:public", "archived:false"];

      if (userSearchQuery.trim()) {
        searchTerms.push(`"${userSearchQuery.trim()}"`);
      }

      // Add language filter if specified
      if (language) {
        searchTerms.push(`language:${language}`);
      }

      // Add star filter if specified
      if (min_stars) {
        searchTerms.push(`stars:>=${min_stars}`);
      }

      // Add fork filter if specified
      if (min_forks) {
        searchTerms.push(`forks:>=${min_forks}`);
      }

      // Add category-based keyword filters
      if (category) {
        const categoryKeywords = getCategoryKeywords(category);
        if (categoryKeywords.length > 0) {
          // Use OR logic for category keywords in the search
          const keywordQuery = categoryKeywords.map((keyword) => `"${keyword}"`).join(" OR ");
          searchTerms.push(`(${keywordQuery})`);
        }
      }

      // Determine sort parameter for GitHub API
      let githubSort = "stars";
      if (sort === "forks") githubSort = "forks";
      if (sort === "updated") githubSort = "updated";

      const finalSearchQuery = searchTerms.join(" ");

      const githubResponse = await fetch(
        `https://api.github.com/search/repositories?q=${encodeURIComponent(finalSearchQuery)}&sort=${githubSort}&order=${order}&per_page=${perPage}&page=${page}`,
        {
          headers: {
            Accept: "application/vnd.github.v3+json",
            "User-Agent": "Contrilab",
            ...(process.env.GITHUB_TOKEN && {
              Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
            }),
          },
          next: { revalidate: 1800 }, // Cache for 30 minutes
        }
      );

      if (!githubResponse.ok) {
        throw new Error(`GitHub API error: ${githubResponse.status}`);
      }

      const data = await githubResponse.json();
      const repositories: HacktoberfestRepo[] = data.items || [];

      // Filter repositories further based on category if needed
      const filteredRepositories = category
        ? repositories.filter((repo) => matchesCategory(category, repo.topics, repo.description))
        : repositories;

      const response = hacktoberfestResponseSchema.parse({
        repositories: filteredRepositories,
        total_count: data.total_count || 0,
        last_updated: new Date().toISOString(),
        page,
        per_page: perPage,
        has_next_page: page * perPage < (data.total_count || 0),
      });

      return NextResponse.json(response);
    } catch (error) {
      console.error("Hacktoberfest repos error:", error);
      return NextResponse.json({ error: "Failed to fetch Hacktoberfest repositories" }, { status: 500 });
    }
  },
  {
    checkReferrer: true,
    rateLimitKey: "hacktoberfest",
    requireAuth: false,
  }
);

function getCategoryKeywords(category: string): string[] {
  const categoryMap: Record<string, string[]> = {
    web: ["web", "frontend", "backend", "react", "vue", "angular", "nextjs", "express", "django"],
    mobile: ["mobile", "ios", "android", "react-native", "flutter", "swift", "kotlin"],
    "data-science": [
      "data-science",
      "machine-learning",
      "ai",
      "deep-learning",
      "tensorflow",
      "pytorch",
      "pandas",
      "numpy",
    ],
    devops: ["devops", "docker", "kubernetes", "ci-cd", "deployment", "monitoring", "automation"],
    gamedev: ["game", "gaming", "unity", "unreal", "gamedev", "graphics", "engine"],
    blockchain: ["blockchain", "crypto", "web3", "ethereum", "bitcoin", "defi", "smart-contracts"],
    security: ["security", "cybersecurity", "encryption", "auth", "privacy", "vulnerability"],
    cli: ["cli", "command-line", "terminal", "system", "utilities", "tools"],
    documentation: ["documentation", "docs", "tutorial", "guide", "learning", "education"],
    "opensource-tools": ["opensource", "tools", "library", "framework", "api", "sdk"],
  };

  return categoryMap[category] || [];
}

function matchesCategory(category: string, topics: string[] = [], description: string | null = ""): boolean {
  const categoryKeywords = getCategoryKeywords(category);
  if (categoryKeywords.length === 0) return true;

  const lowerDescription = (description || "").toLowerCase();
  const lowerTopics = topics.map((t) => t.toLowerCase());

  return categoryKeywords.some(
    (keyword) => lowerTopics.includes(keyword.toLowerCase()) || lowerDescription.includes(keyword.toLowerCase())
  );
}
