import { z } from "zod";

export const hacktoberfestQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(50),
  language: z.string().optional(),
  category: z.string().optional(),
  min_stars: z.coerce.number().int().min(0).optional(),
  min_forks: z.coerce.number().int().min(0).optional(),
  sort: z.enum(["stars", "forks", "updated"]).default("stars"),
  order: z.enum(["asc", "desc"]).default("desc"),
});

export const hacktoberfestRepoSchema = z.object({
  id: z.number(),
  name: z.string(),
  full_name: z.string(),
  description: z.string().nullable(),
  html_url: z.string(),
  stargazers_count: z.number(),
  forks_count: z.number(),
  language: z.string().nullable(),
  topics: z.array(z.string()).default([]),
  owner: z.object({
    login: z.string(),
    avatar_url: z.string(),
  }),
  created_at: z.string(),
  updated_at: z.string(),
  pushed_at: z.string(),
  size: z.number(),
  open_issues_count: z.number(),
  license: z
    .object({
      key: z.string(),
      name: z.string(),
    })
    .nullable(),
  default_branch: z.string(),
  archived: z.boolean(),
  disabled: z.boolean(),
  visibility: z.string(),
});

export const hacktoberfestResponseSchema = z.object({
  repositories: z.array(hacktoberfestRepoSchema),
  total_count: z.number(),
  last_updated: z.string(),
  page: z.number().optional(),
  per_page: z.number().optional(),
  has_next_page: z.boolean().optional(),
});

export type HacktoberfestQuery = z.infer<typeof hacktoberfestQuerySchema>;
export type HacktoberfestRepo = z.infer<typeof hacktoberfestRepoSchema>;
export type HacktoberfestResponse = z.infer<typeof hacktoberfestResponseSchema>;

export const HACKTOBERFEST_LANGUAGES = [
  { label: "JavaScript", value: "javascript" },
  { label: "TypeScript", value: "typescript" },
  { label: "Python", value: "python" },
  { label: "Java", value: "java" },
  { label: "C++", value: "c++" },
  { label: "C#", value: "c#" },
  { label: "Go", value: "go" },
  { label: "Rust", value: "rust" },
  { label: "PHP", value: "php" },
  { label: "Ruby", value: "ruby" },
  { label: "Swift", value: "swift" },
  { label: "Kotlin", value: "kotlin" },
  { label: "Dart", value: "dart" },
  { label: "Shell", value: "shell" },
  { label: "HTML", value: "html" },
  { label: "CSS", value: "css" },
] as const;

export const HACKTOBERFEST_CATEGORIES = [
  {
    label: "Web Development",
    value: "web",
    keywords: ["web", "frontend", "backend", "react", "vue", "angular", "nextjs", "express", "django"],
  },
  {
    label: "Mobile Development",
    value: "mobile",
    keywords: ["mobile", "ios", "android", "react-native", "flutter", "swift", "kotlin"],
  },
  {
    label: "Data Science & AI",
    value: "data-science",
    keywords: ["data-science", "machine-learning", "ai", "deep-learning", "tensorflow", "pytorch", "pandas", "numpy"],
  },
  {
    label: "DevOps & Tools",
    value: "devops",
    keywords: ["devops", "docker", "kubernetes", "ci-cd", "deployment", "monitoring", "automation"],
  },
  {
    label: "Game Development",
    value: "gamedev",
    keywords: ["game", "gaming", "unity", "unreal", "gamedev", "graphics", "engine"],
  },
  {
    label: "Blockchain & Web3",
    value: "blockchain",
    keywords: ["blockchain", "crypto", "web3", "ethereum", "bitcoin", "defi", "smart-contracts"],
  },
  {
    label: "Security & Privacy",
    value: "security",
    keywords: ["security", "cybersecurity", "encryption", "auth", "privacy", "vulnerability"],
  },
  {
    label: "CLI & System Tools",
    value: "cli",
    keywords: ["cli", "command-line", "terminal", "system", "utilities", "tools"],
  },
  {
    label: "Documentation",
    value: "documentation",
    keywords: ["documentation", "docs", "tutorial", "guide", "learning", "education"],
  },
  {
    label: "Open Source Tools",
    value: "opensource-tools",
    keywords: ["opensource", "tools", "library", "framework", "api", "sdk"],
  },
] as const;

export type HacktoberfestLanguage = (typeof HACKTOBERFEST_LANGUAGES)[number];
export type HacktoberfestCategory = (typeof HACKTOBERFEST_CATEGORIES)[number];
