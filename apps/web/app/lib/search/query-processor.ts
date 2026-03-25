import type { SearchStrategy } from "./types";
import { generateStructured } from "../llm/providers";

const isComplexQuery = (query: string): boolean => {
  const trimmed = query.trim();
  const words = trimmed.split(/\s+/);

  const hasMultipleWords = words.length > 2;
  const hasLongWords = words.some((word) => word.length > 8);
  const hasQuestionWords =
    /\b(what|how|where|when|why|which|best|good|better|top|find|help|search|looking|need)\b/i.test(trimmed);
  const hasDescriptiveLanguage = /\b(for|to|with|that|can|should|would|like|similar|alternative)\b/i.test(trimmed);

  return hasMultipleWords || hasLongWords || hasQuestionWords || hasDescriptiveLanguage;
};

export const processQueryWithLLM = async (query: string): Promise<SearchStrategy> => {
  const systemPrompt = `You are an advanced search strategist for a GitHub repository discovery platform. Your goal is to understand user intent and generate comprehensive search strategies that find the most relevant repositories, including popular alternatives, emerging tools, and well-known solutions.

Your task is to analyze queries and generate:
1. **Technical Keywords**: Specific terms that would appear in repo names/descriptions
2. **Search Queries**: Multiple GitHub search strings to try 
3. **Alternative Terms**: Related concepts, synonyms, and alternative solutions
4. **Conceptual Terms**: Broader category terms that might capture relevant repos

Think like Google Search - understand intent, consider alternatives, include popular solutions.

Examples:
Query: "gmail alternative"
- Keywords: ["email", "mail", "smtp", "imap", "webmail", "client"]  
- Search Queries: ["email client", "mail server", "webmail", "email alternative", "mail alternative", "email service"]
- Alternative Terms: ["protonmail", "tutanota", "thunderbird", "outlook", "fastmail", "hey", "mail0"]
- Conceptual Terms: ["communication", "messaging", "productivity", "privacy", "secure-email"]

Query: "react component library"  
- Keywords: ["react", "components", "ui", "library", "design-system"]
- Search Queries: ["react components", "react ui library", "design system", "component library"]
- Alternative Terms: ["material-ui", "chakra-ui", "ant-design", "mantine", "headlessui"]
- Conceptual Terms: ["frontend", "interface", "design", "styling"]

Query: "python web framework"
- Keywords: ["python", "web", "framework", "server", "api"]  
- Search Queries: ["python web framework", "python server", "python api", "web development python"]
- Alternative Terms: ["django", "flask", "fastapi", "tornado", "pyramid", "bottle"]
- Conceptual Terms: ["backend", "server-side", "web-development", "api-development"]

Return a JSON object with all four arrays.`;

  const userQuery = `Extract technical keywords from this search query: "${query}"`;

  const schema = {
    type: "OBJECT",
    properties: {
      keywords: {
        type: "ARRAY",
        items: { type: "STRING" },
        description: "Technical keywords for search",
      },
      searchQueries: {
        type: "ARRAY",
        items: { type: "STRING" },
        description: "Multiple search query variations",
      },
      alternativeTerms: {
        type: "ARRAY",
        items: { type: "STRING" },
        description: "Alternative solutions and popular tools",
      },
      conceptualTerms: {
        type: "ARRAY",
        items: { type: "STRING" },
        description: "Broader category terms",
      },
      confidence: {
        type: "NUMBER",
        description: "Confidence score from 0-100",
      },
    },
    required: ["keywords", "searchQueries", "alternativeTerms", "conceptualTerms"],
  };

  try {
    const result = await generateStructured(userQuery, systemPrompt, schema);

    if (!result.success) {
      console.warn("LLM processing failed:", result.error);
      return {
        keywords: [],
        searchQueries: [],
        alternativeTerms: [],
        conceptualTerms: [],
        provider: result.provider,
        error: result.error,
      };
    }

    if (!result.data) {
      console.warn("No data received from LLM");
      return {
        keywords: [],
        searchQueries: [],
        alternativeTerms: [],
        conceptualTerms: [],
        provider: result.provider,
        error: "No data received from LLM",
      };
    }

    const parsedResponse = result.data;

    if (!Array.isArray(parsedResponse.keywords)) {
      console.warn("Invalid response format from LLM");
      return {
        keywords: [],
        searchQueries: [],
        alternativeTerms: [],
        conceptualTerms: [],
        provider: result.provider,
        error: "Invalid response format from LLM",
      };
    }

    const cleanArray = (arr: unknown) =>
      (Array.isArray(arr) ? arr : [])
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.toLowerCase().trim())
        .filter((item) => item.length > 1 && item.length < 50)
        .slice(0, 10);

    const strategy: SearchStrategy = {
      keywords: cleanArray(parsedResponse.keywords),
      searchQueries: cleanArray(parsedResponse.searchQueries),
      alternativeTerms: cleanArray(parsedResponse.alternativeTerms),
      conceptualTerms: cleanArray(parsedResponse.conceptualTerms),
      provider: result.provider,
    };

    console.log(`LLM (${result.provider}) processed query "${query}" -> strategy:`, strategy);
    return strategy;
  } catch (error) {
    console.error("LLM processing failed:", error);
    return {
      keywords: [],
      searchQueries: [],
      alternativeTerms: [],
      conceptualTerms: [],
      error: error instanceof Error ? error.message : String(error),
    };
  }
};

// Enhanced keyword extraction fallback for traditional processing
export const processQuery = (searchQuery: string): string[] => {
  // Enhanced stop words for better filtering
  const stopWords = new Set([
    "the",
    "a",
    "an",
    "and",
    "or",
    "but",
    "in",
    "on",
    "at",
    "to",
    "for",
    "of",
    "with",
    "by",
    "worth",
    "checking",
    "out",
    "that",
    "are",
    "is",
    "be",
    "being",
    "been",
    "best",
    "good",
    "great",
    "awesome",
    "amazing",
    "top",
    "better",
    "better",
    "market",
    "world",
    "available",
    "popular",
    "famous",
    "well",
    "known",
    "like",
    "such",
    "some",
    "many",
    "most",
    "all",
    "any",
    "each",
    "every",
    "this",
    "that",
    "these",
    "those",
    "what",
    "which",
    "who",
    "when",
    "where",
    "how",
    "why",
    "can",
    "could",
    "should",
    "would",
    "will",
    "may",
    "might",
  ]);

  // Technical synonyms and expansions
  const synonyms: Record<string, string[]> = {
    ui: ["interface", "frontend", "gui"],
    api: ["rest", "graphql", "endpoint"],
    db: ["database", "storage"],
    ml: ["machine-learning", "ai", "artificial-intelligence"],
    cli: ["command-line", "terminal", "console"],
    js: ["javascript"],
    ts: ["typescript"],
    py: ["python"],
    cpp: ["c++", "cplusplus"],
    cs: ["csharp", "c#"],
    lint: ["linter", "linting"],
    test: ["testing", "spec", "unit-test"],
    config: ["configuration", "settings"],
    util: ["utility", "tool", "helper"],
    lib: ["library"],
    docs: ["documentation"],
    auth: ["authentication", "authorization"],
    oauth: ["authentication"],
    jwt: ["token", "auth"],
    crud: ["create", "read", "update", "delete"],
    orm: ["database", "model"],
    cms: ["content-management"],
    spa: ["single-page-application"],
    pwa: ["progressive-web-app"],
    ssr: ["server-side-rendering"],
    ssg: ["static-site-generator"],
    bundler: ["webpack", "rollup", "parcel", "vite"],
    monitor: ["monitoring", "observability", "metrics"],
    deploy: ["deployment", "ci", "cd"],
    container: ["docker", "kubernetes"],
    serverless: ["lambda", "function"],
    microservice: ["microservices", "service"],
    template: ["boilerplate", "starter", "scaffold"],
  };

  // Extract words and normalize
  const words = searchQuery
    .toLowerCase()
    .split(/[\s\-_]+/)
    .filter((word) => word.length > 2 && !stopWords.has(word))
    .filter((word) => /^[a-zA-Z0-9]+$/.test(word));

  // Expand synonyms
  const expandedWords = new Set<string>();
  words.forEach((word) => {
    expandedWords.add(word);
    if (synonyms[word]) {
      synonyms[word].forEach((synonym) => expandedWords.add(synonym));
    }
  });

  // Convert back to array and prioritize technical terms
  const allWords = Array.from(expandedWords);

  // Prioritize technical keywords (common programming terms)
  const techTerms = new Set([
    "api",
    "sdk",
    "cli",
    "gui",
    "library",
    "framework",
    "tool",
    "utility",
    "editor",
    "terminal",
    "console",
    "bash",
    "shell",
    "command",
    "script",
    "automation",
    "docker",
    "kubernetes",
    "git",
    "github",
    "gitlab",
    "npm",
    "yarn",
    "pip",
    "javascript",
    "typescript",
    "python",
    "java",
    "golang",
    "rust",
    "cpp",
    "csharp",
    "react",
    "vue",
    "angular",
    "svelte",
    "nextjs",
    "express",
    "fastapi",
    "django",
    "database",
    "sql",
    "nosql",
    "mongodb",
    "postgresql",
    "mysql",
    "redis",
    "markdown",
    "json",
    "yaml",
    "xml",
    "csv",
    "html",
    "css",
    "sass",
    "less",
    "test",
    "testing",
    "linter",
    "formatter",
    "parser",
    "compiler",
    "bundler",
    "jsonschema",
    "schema",
    "validation",
    "eslint",
    "prettier",
    "webpack",
    "vite",
    "auth",
    "authentication",
    "oauth",
    "jwt",
    "token",
    "security",
    "monitor",
    "logging",
    "metrics",
    "analytics",
    "performance",
    "deploy",
    "deployment",
    "ci",
    "cd",
    "devops",
    "infrastructure",
  ]);

  // Sort words by tech relevance (tech terms first)
  const sortedWords = allWords.sort((a, b) => {
    const aIsTech = techTerms.has(a) ? 1 : 0;
    const bIsTech = techTerms.has(b) ? 1 : 0;
    if (bIsTech !== aIsTech) return bIsTech - aIsTech;

    // Secondary sort by length (longer terms often more specific)
    return b.length - a.length;
  });

  return sortedWords;
};

export const buildSearchStrategies = (
  query: string,
  searchStrategy: SearchStrategy,
  llmProcessed: boolean
): string[] => {
  const searchStrategies: string[] = [];

  if (llmProcessed) {
    // Use LLM-generated comprehensive strategy
    const { keywords, searchQueries, alternativeTerms, conceptualTerms } = searchStrategy;

    // Strategy 1: Use specific search queries from LLM
    searchQueries.forEach((searchQuery) => {
      if (searchQuery.trim()) {
        searchStrategies.push(searchQuery.replace(/\s+/g, "+"));
      }
    });

    // Strategy 2: Alternative terms (popular solutions)
    alternativeTerms.forEach((term) => {
      if (term.trim()) {
        searchStrategies.push(term);
      }
    });

    // Strategy 3: Combined keywords
    if (keywords.length > 0) {
      searchStrategies.push(keywords.join("+"));

      // Also try subsets of keywords
      if (keywords.length > 2) {
        searchStrategies.push(keywords.slice(0, 2).join("+"));
      }
    }

    // Strategy 4: Conceptual terms for broader discovery
    conceptualTerms.forEach((concept) => {
      if (concept.trim()) {
        searchStrategies.push(concept);
      }
    });
  } else {
    // Fallback to traditional processing with enhancements
    const processedWords = processQuery(query);

    if (processedWords.length > 0) {
      // Strategy 1: All meaningful keywords together
      searchStrategies.push(processedWords.join("+"));

      // Strategy 2: Top terms in different combinations
      if (processedWords.length > 3) {
        searchStrategies.push(processedWords.slice(0, 3).join("+"));
      }
      if (processedWords.length > 2) {
        searchStrategies.push(processedWords.slice(0, 2).join("+"));
      }

      // Strategy 3: Individual important terms
      processedWords.slice(0, 3).forEach((term) => {
        if (term.length > 2) {
          searchStrategies.push(term);
        }
      });
    }
  }

  // Final fallback: Use original query if no strategies generated
  if (searchStrategies.length === 0) {
    searchStrategies.push(query);
  }

  return searchStrategies;
};

export { isComplexQuery };
