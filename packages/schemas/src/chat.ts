import { z } from "zod";

export const chatMessageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  createdAt: z.string().optional(),
  sessionId: z.string().optional(),
  userId: z.string().optional(),
});

export const chatSessionSchema = z.object({
  id: z.string(),
  userId: z.string(),
  title: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
  messages: z.array(chatMessageSchema),
});

export const createChatSessionSchema = z.object({
  title: z.string().optional(),
});

export const chatRequestSchema = z.object({
  message: z.string().min(1).max(2000),
  sessionId: z.string().optional(),
});

export const chatResponseSchema = z.object({
  id: z.string(),
  role: z.literal("assistant"),
  content: z.string(),
  createdAt: z.string(),
  sessionId: z.string(),
});

export const chatHistorySchema = z.object({
  sessions: z.array(
    z.object({
      id: z.string(),
      title: z.string().nullable(),
      createdAt: z.string(),
      updatedAt: z.string(),
      messageCount: z.number(),
    })
  ),
});

export type ChatMessage = z.infer<typeof chatMessageSchema>;
export type ChatSession = z.infer<typeof chatSessionSchema>;
export type CreateChatSession = z.infer<typeof createChatSessionSchema>;
export type ChatRequest = z.infer<typeof chatRequestSchema>;
export type ChatResponse = z.infer<typeof chatResponseSchema>;
export type ChatHistory = z.infer<typeof chatHistorySchema>;
