import { NextRequest, NextResponse } from "next/server";
import {
  type SearchResult,
  type SearchStrategy,
  processQueryWithLLM,
  buildSearchStrategies,
  searchGitHub,
  scoreGitHubResults,
  isComplexQuery,
} from "../../lib/search";
import { withAPIProtection } from "../../lib/api-protection";

/**
 * Streamlined GitHub Repository Search API
 *
 * Features:
 * - Intelligent LLM-powered query processing that understands intent like Google
 * - GitHub-focused search with smart relevance scoring
 * - Enhanced query understanding for natural language queries
 * - Progressive search fallbacks for comprehensive results
 *
 * Search Strategy:
 * - Primary: GitHub API with intelligent query expansion
 * - Smart ranking combines multiple signals for best results
 */

export const GET = withAPIProtection(
  async (request: NextRequest) => {
    try {
      const { searchParams } = new URL(request.url);
      const query = searchParams.get("q")?.trim();
      const limit = parseInt(searchParams.get("limit") || "50");

      if (!query) {
        return NextResponse.json({ repositories: [], total: 0, query: "" });
      }

      let searchStrategy: SearchStrategy = {
        keywords: [],
        searchQueries: [],
        alternativeTerms: [],
        conceptualTerms: [],
      };
      let llmProcessed = false;

      // Try LLM processing for complex queries first
      let llmProvider: string | null = null;
      let llmError: string | null = null;
      if (isComplexQuery(query)) {
        console.log(`Processing complex query with LLM: "${query}"`);
        const llmResult = await processQueryWithLLM(query);
        searchStrategy = {
          keywords: llmResult.keywords || [],
          searchQueries: llmResult.searchQueries || [],
          alternativeTerms: llmResult.alternativeTerms || [],
          conceptualTerms: llmResult.conceptualTerms || [],
        };
        llmProvider = llmResult.provider || null;
        llmError = llmResult.error || null;
        if (searchStrategy.keywords.length > 0 || searchStrategy.searchQueries.length > 0) {
          llmProcessed = true;
          console.log(`LLM extracted strategy using provider: ${llmProvider || "unknown"}`);
        } else if (llmError) {
          console.warn(`LLM failed with provider: ${llmProvider || "unknown"}. Error: ${llmError}`);
        }
      }

      const searchStrategies = buildSearchStrategies(query, searchStrategy, llmProcessed);

      const githubRepos = await searchGitHub(searchStrategies);

      const rankedResults = scoreGitHubResults(githubRepos, query, searchStrategy, llmProcessed)
        .sort((a: SearchResult, b: SearchResult) => b.relevance_score - a.relevance_score)
        .slice(0, limit);

      return NextResponse.json({
        repositories: rankedResults,
        total: rankedResults.length,
        query: query,
        llmProvider,
        llmError,
      });
    } catch (error) {
      console.error("Search error:", error);
      return NextResponse.json({ error: "Failed to search repositories" }, { status: 500 });
    }
  },
  {
    checkReferrer: true,
    rateLimitKey: "search",
    requireAuth: false,
  }
);
