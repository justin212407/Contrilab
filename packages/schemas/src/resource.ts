import { z } from "zod";

export const createResourceSchema = z.object({
  url: z.string().url("Please enter a valid URL"),
  title: z.string().min(1, "Title is required").max(200, "Title must be less than 200 characters"),
  description: z.string().max(1000, "Description must be less than 1000 characters").optional(),
  tags: z.array(z.string().min(1).max(50)).max(20, "Cannot have more than 20 tags").optional(),
});

export const updateResourceSchema = z.object({
  id: z.string(),
  url: z.string().url("Please enter a valid URL").optional(),
  title: z.string().min(1, "Title is required").max(200, "Title must be less than 200 characters").optional(),
  description: z.string().max(1000, "Description must be less than 1000 characters").optional(),
  tags: z.array(z.string().min(1).max(50)).max(20, "Cannot have more than 20 tags").optional(),
});

export const resourceQuerySchema = z.object({
  search: z.string().optional(),
  tags: z.array(z.string()).optional(),
  limit: z.coerce.number().min(1).max(100).default(20),
  offset: z.coerce.number().min(0).default(0),
  sortBy: z.enum(["votes", "recent", "oldest"]).default("votes"),
});

export const voteTypeSchema = z.enum(["UPVOTE", "DOWNVOTE"]);

export const voteSchema = z.object({
  id: z.string(),
  type: voteTypeSchema,
  createdAt: z.date(),
  updatedAt: z.date(),
  userId: z.string(),
  resourceId: z.string(),
});

export const bookmarkSchema = z.object({
  id: z.string(),
  createdAt: z.date(),
  userId: z.string(),
  resourceId: z.string(),
});

export const createVoteSchema = z.object({
  resourceId: z.string(),
  type: voteTypeSchema,
});

export const createBookmarkSchema = z.object({
  resourceId: z.string(),
});

export const tagSchema = z.object({
  id: z.string(),
  name: z.string(),
  color: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const resourceSchema = z.object({
  id: z.string(),
  url: z.string(),
  title: z.string(),
  description: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
  userId: z.string(),
  upvotes: z.number(),
  downvotes: z.number(),
  user: z.object({
    id: z.string(),
    name: z.string(),
    email: z.string(),
    image: z.string().nullable(),
  }),
  tags: z.array(tagSchema),
  userVote: voteTypeSchema.optional(),
  isBookmarked: z.boolean().optional(),
});

export const createTagSchema = z.object({
  name: z.string().min(1, "Tag name is required").max(50, "Tag name must be less than 50 characters"),
  color: z
    .string()
    .regex(/^#[0-9A-F]{6}$/i, "Color must be a valid hex color")
    .optional(),
});

export type CreateResourceSchema = z.infer<typeof createResourceSchema>;
export type UpdateResourceSchema = z.infer<typeof updateResourceSchema>;
export type ResourceQuerySchema = z.infer<typeof resourceQuerySchema>;
export type Resource = z.infer<typeof resourceSchema>;
export type Tag = z.infer<typeof tagSchema>;
export type CreateTagSchema = z.infer<typeof createTagSchema>;
export type VoteType = z.infer<typeof voteTypeSchema>;
export type Vote = z.infer<typeof voteSchema>;
export type Bookmark = z.infer<typeof bookmarkSchema>;
export type CreateVoteSchema = z.infer<typeof createVoteSchema>;
export type CreateBookmarkSchema = z.infer<typeof createBookmarkSchema>;
