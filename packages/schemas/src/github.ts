import { z } from "zod";

export const githubIssueSchema = z.object({
  id: z.number(),
  number: z.number(),
  title: z.string(),
  body: z.string().nullable(),
  state: z.enum(["open", "closed"]),
  user: z.object({
    login: z.string(),
    avatar_url: z.string(),
  }),
  labels: z.array(
    z.object({
      id: z.number(),
      name: z.string(),
      color: z.string(),
    })
  ),
  created_at: z.string(),
  updated_at: z.string(),
  html_url: z.string(),
  comments: z.number().default(0),
  repository: z
    .object({
      name: z.string(),
      full_name: z.string(),
      html_url: z.string(),
      description: z.string().nullable(),
      language: z.string().nullable(),
      stargazers_count: z.number(),
    })
    .optional(),
});

export const githubIssuesResponseSchema = z.object({
  issues: z.array(githubIssueSchema),
  total_count: z.number(),
  open_count: z.number(),
  closed_count: z.number(),
  has_more: z.boolean(),
  page: z.number(),
});

export type GitHubIssue = z.infer<typeof githubIssueSchema>;
export type GitHubIssuesResponse = z.infer<typeof githubIssuesResponseSchema>;
