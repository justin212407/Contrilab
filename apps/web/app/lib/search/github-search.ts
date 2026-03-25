import type { GitHubRepo, SearchResult, SearchStrategy } from "./types";

export const searchGitHub = async (queries: string[]): Promise<GitHubRepo[]> => {
  for (const searchQuery of queries) {
    try {
      const githubResponse = await fetch(
        `https://api.github.com/search/repositories?q=${encodeURIComponent(searchQuery)}&sort=stars&order=desc&per_page=100`,
        {
          headers: {
            Accept: "application/vnd.github.v3+json",
            "User-Agent": "Contrilab",
          },
          // Cache for 5 minutes
          cache: "default" as RequestCache,
        }
      );

      if (githubResponse.ok) {
        const data = await githubResponse.json();
        const repositories: GitHubRepo[] = data.items || [];

        if (repositories.length > 0) {
          return repositories;
        }
      }
    } catch (error) {
      console.warn(`Search failed for query: ${searchQuery}`, error);
      continue;
    }
  }
  return [];
};

export const scoreGitHubResults = (
  repos: GitHubRepo[],
  query: string,
  searchStrategy: SearchStrategy,
  llmProcessed: boolean
): SearchResult[] => {
  const allRelevantTerms = [
    ...searchStrategy.keywords,
    ...searchStrategy.alternativeTerms,
    ...searchStrategy.conceptualTerms,
  ];
  const originalQueryLower = query.toLowerCase();

  return repos
    .map((repo) => {
      const name = repo.name.toLowerCase();
      const description = repo.description?.toLowerCase() || "";
      const topics = repo.topics?.map((t: string) => t.toLowerCase()) || [];

      let relevanceScore = 0;
      let finalMatchType: SearchResult["match_type"] = "description_contains";

      if (llmProcessed && allRelevantTerms.length > 0) {
        let llmScore = 0;
        let nameMatches = 0;
        let descMatches = 0;
        let topicMatches = 0;
        let totalMatches = 0;

        // Check matches against LLM-extracted keywords with better scoring
        allRelevantTerms.forEach((keyword: string, index: number) => {
          const weight = Math.max(1, allRelevantTerms.length - index); // Higher weight for earlier keywords
          const keywordLower = keyword.toLowerCase();

          if (name.includes(keywordLower)) {
            nameMatches++;
            totalMatches++;
            llmScore += 200 * weight; // High score for name matches
          }
          if (description.includes(keywordLower)) {
            descMatches++;
            totalMatches++;
            llmScore += 100 * weight; // Medium score for description matches
          }
          if (topics.some((topic) => topic.includes(keywordLower))) {
            topicMatches++;
            totalMatches++;
            llmScore += 150 * weight; // High score for topic matches
          }
        });

        // Only include results that have meaningful matches
        if (totalMatches === 0) {
          return null;
        }

        // Determine match type and base score for LLM results
        if (nameMatches > 0) {
          relevanceScore = 1000 + llmScore;
          finalMatchType = "llm_enhanced";
        } else if (topicMatches > 0) {
          relevanceScore = 800 + llmScore;
          finalMatchType = "llm_enhanced";
        } else if (descMatches > 0) {
          relevanceScore = 600 + llmScore;
          finalMatchType = "llm_enhanced";
        } else {
          return null;
        }
      } else {
        // Traditional scoring for non-LLM queries
        // Check for matches with original query first (highest priority)
        if (name === originalQueryLower) {
          relevanceScore = 1000;
          finalMatchType = "exact_name";
        } else if (name.includes(originalQueryLower)) {
          relevanceScore = 800 + (100 - name.indexOf(originalQueryLower));
          finalMatchType = "name_contains";
        } else if (description.includes(originalQueryLower)) {
          relevanceScore = 600;
          finalMatchType = "description_contains";
        } else if (topics.some((topic) => topic.includes(originalQueryLower))) {
          relevanceScore = 500;
          finalMatchType = "topics_contains";
        }
        // Check for matches with processed keywords
        else {
          let termMatches = 0;
          let nameMatches = 0;
          let descMatches = 0;
          let topicMatches = 0;

          allRelevantTerms.forEach((term: string) => {
            if (name.includes(term)) {
              nameMatches++;
              termMatches++;
            }
            if (description.includes(term)) {
              descMatches++;
              termMatches++;
            }
            if (topics.some((topic) => topic.includes(term))) {
              topicMatches++;
              termMatches++;
            }
          });

          if (nameMatches > 0) {
            relevanceScore = 400 + nameMatches * 50;
            finalMatchType = "name_contains";
          } else if (topicMatches > 0) {
            relevanceScore = 300 + topicMatches * 30;
            finalMatchType = "topics_contains";
          } else if (descMatches > 0) {
            relevanceScore = 200 + descMatches * 20;
            finalMatchType = "description_contains";
          } else if (termMatches > 0) {
            relevanceScore = 100 + termMatches * 10;
          } else {
            // Base relevance for general matches
            relevanceScore = 50;
          }
        }
      }

      // Boost score based on stars
      const starBoost = Math.log(repo.stargazers_count + 1) * 5;
      relevanceScore += starBoost;

      // Additional boost for recent activity
      const updatedAt = new Date(repo.updated_at);
      const daysSinceUpdate = (Date.now() - updatedAt.getTime()) / (1000 * 60 * 60 * 24);
      const recencyBoost = Math.max(0, (365 - daysSinceUpdate) / 365) * 20;
      relevanceScore += recencyBoost;

      return {
        ...repo,
        relevance_score: relevanceScore,
        match_type: finalMatchType,
        source: "github" as const,
      };
    })
    .filter((result): result is SearchResult => result !== null);
};
