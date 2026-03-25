import { z } from "zod";

export const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  emailVerified: z.boolean(),
  image: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const githubUserSchema = z.object({
  login: z.string(),
  id: z.number(),
  node_id: z.string(),
  avatar_url: z.string().url(),
  gravatar_id: z.string(),
  url: z.string().url(),
  html_url: z.string().url(),
  followers_url: z.string().url(),
  following_url: z.string(),
  gists_url: z.string(),
  starred_url: z.string(),
  subscriptions_url: z.string().url(),
  organizations_url: z.string().url(),
  repos_url: z.string().url(),
  events_url: z.string(),
  received_events_url: z.string().url(),
  type: z.literal("User"),
  user_view_type: z.string(),
  site_admin: z.boolean(),
  name: z.string().nullable(),
  company: z.string().nullable(),
  blog: z.string(),
  location: z.string().nullable(),
  email: z.string().email().nullable(),
  hireable: z.boolean().nullable(),
  bio: z.string().nullable(),
  twitter_username: z.string().nullable(),
  public_repos: z.number(),
  public_gists: z.number(),
  followers: z.number(),
  following: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const githubContributionSchema = z.object({
  date: z.string(),
  count: z.number(),
  level: z.number().min(0).max(4), // GitHub uses 0-4 levels
});

export const githubPullRequestSchema = z.object({
  id: z.number(),
  number: z.number(),
  title: z.string(),
  state: z.enum(["open", "closed", "merged"]),
  created_at: z.string(),
  updated_at: z.string(),
  closed_at: z.string().nullable(),
  merged_at: z.string().nullable(),
  html_url: z.string().url(),
  user: z.object({
    login: z.string(),
    avatar_url: z.string().url(),
  }),
  repository: z.object({
    name: z.string(),
    full_name: z.string(),
    html_url: z.string().url(),
    description: z.string().nullable(),
    language: z.string().nullable(),
    stargazers_count: z.number(),
  }),
  additions: z.number().optional(),
  deletions: z.number().optional(),
  changed_files: z.number().optional(),
});

export const githubRepositorySchema = z.object({
  id: z.number(),
  name: z.string(),
  full_name: z.string(),
  description: z.string().nullable(),
  html_url: z.string().url(),
  language: z.string().nullable(),
  stargazers_count: z.number(),
  forks_count: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  topics: z.array(z.string()).optional(),
});

export type User = z.infer<typeof userSchema>;
export type GitHubUser = z.infer<typeof githubUserSchema>;
export type GitHubContribution = z.infer<typeof githubContributionSchema>;
export type GitHubPullRequest = z.infer<typeof githubPullRequestSchema>;
export type GitHubRepository = z.infer<typeof githubRepositorySchema>;

// GitHub API types
export interface GitHubContributionDay {
  date: string;
  contributionCount: number;
  contributionLevel: "NONE" | "FIRST_QUARTILE" | "SECOND_QUARTILE" | "THIRD_QUARTILE" | "FOURTH_QUARTILE";
}

export interface GitHubContributionWeek {
  contributionDays: GitHubContributionDay[];
}

export interface GitHubContributionCalendar {
  weeks: GitHubContributionWeek[];
}

export interface GitHubContributionsCollection {
  contributionCalendar: GitHubContributionCalendar;
}

export interface GitHubUserWithContributions {
  contributionsCollection: GitHubContributionsCollection;
  pullRequests: {
    nodes: Array<{
      id: string;
      number: number;
      title: string;
      state: "OPEN" | "CLOSED" | "MERGED";
      createdAt: string;
      updatedAt: string;
      closedAt: string | null;
      mergedAt: string | null;
      url: string;
      additions: number;
      deletions: number;
      changedFiles: number;
      repository: {
        name: string;
        nameWithOwner: string;
        url: string;
        description: string | null;
        primaryLanguage: {
          name: string;
        } | null;
        stargazerCount: number;
      };
    }>;
  };
}

export interface GitHubAPIResponse<T> {
  data: T | null;
  errors?: Array<{
    message: string;
    locations?: Array<{
      line: number;
      column: number;
    }>;
    path?: string[];
  }>;
}
