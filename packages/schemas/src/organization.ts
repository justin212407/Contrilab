import { z } from "zod";
import { githubRepositorySchema, type GitHubRepository } from "./auth";

export const gsocProjectSchema = z.object({
  title: z.string(),
  short_description: z.string(),
  description: z.string(),
  student_name: z.string(),
  code_url: z.string().nullable().optional(),
  project_url: z.string(),
});

export const gsocOrganizationYearSchema = z.object({
  projects_url: z.string(),
  num_projects: z.number(),
  projects: z.array(gsocProjectSchema),
});

export const gsocOrganizationSchema = z.object({
  name: z.string(),
  image_url: z.string(),
  image_background_color: z.string(),
  description: z.string(),
  url: z.string(),
  category: z.string(),
  irc_channel: z.string(),
  contact_email: z.string(),
  mailing_list: z.string(),
  twitter_url: z.string(),
  blog_url: z.string(),
  topics: z.array(z.string()),
  technologies: z.array(z.string()),
  years: z.record(z.string(), gsocOrganizationYearSchema),
});

export const gsocOrganizationSingleYearSchema = z.object({
  name: z.string(),
  image_url: z.string(),
  image_background_color: z.string().optional(),
  description: z.string(),
  url: z.string(),
  num_projects: z.number(),
  category: z.string(),
  projects_url: z.string(),
  irc_channel: z.string().optional(),
  contact_email: z.string().optional(),
  mailing_list: z.string().optional(),
  twitter_url: z.string().optional(),
  blog_url: z.string().optional(),
  topics: z.array(z.string()).optional(),
  technologies: z.array(z.string()).optional(),
  projects: z.array(gsocProjectSchema).optional(),
});

export const gsocYearDataSchema = z.object({
  year: z.number(),
  archive_url: z.string(),
  organizations: z.array(gsocOrganizationSingleYearSchema),
});

export const ycStartupSchema = z.object({
  id: z.union([z.string(), z.number()]).transform((val) => String(val)),
  name: z.string(),
  slug: z.string().optional(),
  description: z.string().optional(), // Use one_liner or long_description as fallback
  one_liner: z.string().optional(),
  long_description: z.string().optional(),
  website: z.string().optional(),
  batch: z.string(),
  team_size: z.number().optional(),
  industry: z.string().optional(),
  subindustry: z.string().optional(),
  tags: z.array(z.string()).optional(),
  status: z.string().optional(),
  launched_at: z.number().optional(),
  regions: z.array(z.string()).optional(),
  url: z.string().optional(), // YC company page
  // Computed/derived fields
  github_url: z.string().optional(),
  logo_url: z.string().optional(),
  category: z.string().optional(), // Derived from industry/subindustry
  founded_year: z.number().optional(), // Derived from launched_at
  employee_count: z.string().optional(), // Derived from team_size
});

export const productAlternativeSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  website: z.string().optional(),
  github_url: z.string(),
  alternative_to: z.array(z.string()), // Products this is an alternative to
  category: z.string(),
  // Derived fields (added by API)
  logo_url: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

export const ossProgramSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  website: z.string(),
  logo_url: z.string().optional(),
  organization: z.string(),
  program_type: z.enum(["internship", "mentorship", "hackathon", "fellowship", "other"]),
  duration: z.string(),
  stipend: z.string().optional(),
  application_period: z.string().optional(),
  eligibility: z.array(z.string()),
  tags: z.array(z.string()),
  is_active: z.boolean(),
  year_established: z.number().optional(),
});

export const organizationCardSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  logo_url: z.string().optional(),
  background_color: z.string().optional(),
  url: z.string(),
  type: z.enum(["gsoc", "github_repo", "yc_startup", "alternative", "oss_program"]),
  tags: z.array(z.string()),
  metadata: z
    .object({
      // For GitHub repos
      stargazers_count: z.number().optional(),
      language: z.string().optional(),
      last_updated: z.string().optional(),

      // For GSoC orgs
      years_participated: z.array(z.string()).optional(),
      project_count: z.number().optional(),
      technologies: z.array(z.string()).optional(),

      // For YC startups
      batch: z.string().optional(),
      founded_year: z.number().optional(),

      // For alternatives
      alternative_to: z.array(z.string()).optional(),

      // For OSS programs
      program_type: z.string().optional(),
      duration: z.string().optional(),
      stipend: z.string().optional(),
    })
    .optional(),
});

export const searchFiltersSchema = z.object({
  query: z.string().optional(),
  type: z.enum(["all", "gsoc", "github_repo", "yc_startup", "alternative", "oss_program"]).optional(),
  category: z.string().optional(),
  language: z.string().optional(),
  tags: z.array(z.string()).optional(),
  min_stars: z.number().optional(),
  max_stars: z.number().optional(),
  sort_by: z.enum(["relevance", "stars", "updated", "name", "created"]).optional(),
  sort_order: z.enum(["asc", "desc"]).optional(),
  limit: z.number().min(1).max(100).optional(),
  offset: z.number().min(0).optional(),
});

export const searchResultsSchema = z.object({
  organizations: z.array(organizationCardSchema),
  total: z.number(),
  has_more: z.boolean(),
  filters_applied: searchFiltersSchema,
});

export const trendingReposResponseSchema = z.object({
  repositories: z.array(githubRepositorySchema),
  period: z.enum(["daily", "weekly", "monthly"]),
  last_updated: z.string(),
});

export const popularReposResponseSchema = z.object({
  repositories: z.array(githubRepositorySchema),
  last_updated: z.string(),
});

export type GSoCProject = z.infer<typeof gsocProjectSchema>;
export type GSoCOrganizationYear = z.infer<typeof gsocOrganizationYearSchema>;
export type GSoCOrganization = z.infer<typeof gsocOrganizationSchema>;
export type GSoCOrganizationSingleYear = z.infer<typeof gsocOrganizationSingleYearSchema>;
export type GSoCYearData = z.infer<typeof gsocYearDataSchema>;
export type YCStartup = z.infer<typeof ycStartupSchema>;
export type ProductAlternative = z.infer<typeof productAlternativeSchema>;
export type OSSProgram = z.infer<typeof ossProgramSchema>;
export type OrganizationCard = z.infer<typeof organizationCardSchema>;
export type SearchFilters = z.infer<typeof searchFiltersSchema>;
export type SearchResults = z.infer<typeof searchResultsSchema>;
export type TrendingReposResponse = z.infer<typeof trendingReposResponseSchema>;
export type PopularReposResponse = z.infer<typeof popularReposResponseSchema>;
