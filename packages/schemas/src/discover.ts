import { z } from "zod";

export const DISCOVER_LANGUAGES = [
  { label: "JavaScript", value: "JavaScript" },
  { label: "TypeScript", value: "TypeScript" },
  { label: "Python", value: "Python" },
  { label: "Rust", value: "Rust" },
  { label: "Go", value: "Go" },
  { label: "Java", value: "Java" },
  { label: "C++", value: "C++" },
  { label: "C#", value: "C#" },
  { label: "PHP", value: "PHP" },
  { label: "Swift", value: "Swift" },
  { label: "Ruby", value: "Ruby" },
  { label: "Kotlin", value: "Kotlin" },
  { label: "Dart", value: "Dart" },
  { label: "Shell", value: "Shell" },
  { label: "HTML", value: "HTML" },
  { label: "CSS", value: "CSS" },
] as const;

export const DISCOVER_CATEGORIES = [
  {
    label: "Web Development",
    value: "web",
    keywords: ["web", "frontend", "backend", "react", "vue", "angular", "nextjs"],
  },
  {
    label: "Data Science",
    value: "data-science",
    keywords: ["data-science", "machine-learning", "data", "analytics", "pandas", "numpy"],
  },
  {
    label: "Machine Learning",
    value: "ml",
    keywords: ["machine-learning", "ai", "deep-learning", "tensorflow", "pytorch"],
  },
  { label: "Mobile", value: "mobile", keywords: ["mobile", "ios", "android", "react-native", "flutter"] },
  { label: "DevOps", value: "devops", keywords: ["devops", "docker", "kubernetes", "ci-cd", "deployment"] },
  { label: "Database", value: "database", keywords: ["database", "sql", "nosql", "postgres", "mongodb"] },
  { label: "Security", value: "security", keywords: ["security", "cybersecurity", "encryption", "auth"] },
  { label: "Game Development", value: "gamedev", keywords: ["game", "gaming", "unity", "unreal", "gamedev"] },
  { label: "Blockchain", value: "blockchain", keywords: ["blockchain", "crypto", "web3", "ethereum", "bitcoin"] },
  {
    label: "API & Backend",
    value: "backend",
    keywords: ["api", "backend", "server", "microservices", "rest", "graphql"],
  },
] as const;

export const DISCOVER_PERIODS = ["daily", "weekly", "monthly"] as const;

export const LAST_UPDATED_OPTIONS = [
  { label: "All", value: "all" },
  { label: "Today", value: "today" },
  { label: "Last Week", value: "week" },
  { label: "Last Month", value: "month" },
  { label: "Last 3 Months", value: "3months" },
  { label: "Last 6 Months", value: "6months" },
  { label: "Last Year", value: "year" },
] as const;

export const discoverQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(30),
  language: z.string().optional(),
  category: z.string().optional(),
});

export const trendingQuerySchema = discoverQuerySchema.extend({
  period: z.enum(DISCOVER_PERIODS).default("weekly"),
});

export const gsocQuerySchema = z.object({
  year: z.coerce.number().int().min(2009).max(2030).default(2025),
  limit: z.coerce.number().int().min(1).max(500).default(50),
});

export type DiscoverLanguage = (typeof DISCOVER_LANGUAGES)[number];
export type DiscoverCategory = (typeof DISCOVER_CATEGORIES)[number];
export type DiscoverPeriod = (typeof DISCOVER_PERIODS)[number];
export type LastUpdatedOption = (typeof LAST_UPDATED_OPTIONS)[number];

export type DiscoverQuery = z.infer<typeof discoverQuerySchema>;
export type TrendingQuery = z.infer<typeof trendingQuerySchema>;
export type GSoCQuery = z.infer<typeof gsocQuerySchema>;

export const matchesCategory = (category: string, topics: string[] = [], description: string = ""): boolean => {
  const categoryConfig = DISCOVER_CATEGORIES.find((c) => c.value === category);
  if (!categoryConfig) return true;

  const lowerDescription = description.toLowerCase();
  const lowerTopics = topics.map((t) => t.toLowerCase());

  return categoryConfig.keywords.some((keyword) => lowerTopics.includes(keyword) || lowerDescription.includes(keyword));
};

export const matchesSearchQuery = (
  query: string,
  searchFields: { [key: string]: string | string[] | null | undefined }
): boolean => {
  if (!query.trim()) return true;

  const lowerQuery = query.toLowerCase();

  return Object.values(searchFields).some((field) => {
    if (typeof field === "string") {
      return field.toLowerCase().includes(lowerQuery);
    }
    if (Array.isArray(field)) {
      return field.some((item) => typeof item === "string" && item.toLowerCase().includes(lowerQuery));
    }
    return false;
  });
};

export const sortByStars = <T extends { stargazers_count?: number }>(a: T, b: T): number => {
  return (b.stargazers_count || 0) - (a.stargazers_count || 0);
};

export const sortByName = <T extends { name: string }>(a: T, b: T): number => {
  return a.name.localeCompare(b.name);
};
