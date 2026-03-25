export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  topics: string[];
  owner: {
    login: string;
    avatar_url: string;
  };
  updated_at: string;
}

export interface SearchResult extends GitHubRepo {
  relevance_score: number;
  match_type: "exact_name" | "name_contains" | "description_contains" | "topics_contains" | "llm_enhanced";
  source: "github";
}

export interface SearchStrategy {
  keywords: string[];
  searchQueries: string[];
  alternativeTerms: string[];
  conceptualTerms: string[];
  provider?: string;
  error?: string;
}
