import { NextRequest, NextResponse } from "next/server";
import { chatRequestSchema, chatResponseSchema } from "@repo/schemas";
import { auth } from "../../lib/auth";
import { z } from "zod";
import { generateText } from "../../lib/llm/providers";
import { prisma } from "../../lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { message, sessionId } = chatRequestSchema.parse(body);

    let chatSession;
    if (sessionId) {
      chatSession = await prisma.chatSession.findFirst({
        where: {
          id: sessionId,
          userId: session.user.id,
        },
        include: {
          messages: {
            orderBy: {
              createdAt: "asc",
            },
            take: 50, // Limit context to last 50 messages
          },
        },
      });

      if (!chatSession) {
        return NextResponse.json({ error: "Chat session not found" }, { status: 404 });
      }
    } else {
      chatSession = await prisma.chatSession.create({
        data: {
          userId: session.user.id,
          title: message.slice(0, 50) + (message.length > 50 ? "..." : ""),
        },
        include: {
          messages: true,
        },
      });
    }

    await prisma.chatMessage.create({
      data: {
        role: "USER",
        content: message,
        userId: session.user.id,
        sessionId: chatSession.id,
      },
    });

    // Build conversation context
    const systemPrompt = `You are a helpful AI assistant for ContriLab, a platform for discovering open source projects and resources. You help users find repositories, understand technologies, and navigate the open source ecosystem.

Key information about ContriLab:
- ContriLab is a platform for discovering open source projects and resources
- Users can search for GitHub repositories using natural language queries
- The platform supports browsing by trending/popular repositories
- Users can bookmark resources and create profiles
- ContriLab has sections for GSoC organizations, Y Combinator startups, and product alternatives

When users ask about:
- Finding repositories: Guide them to use the search functionality
- Open source projects: Provide helpful information about technologies and best practices
- Programming: Offer coding advice and explain concepts
- ContriLab features: Explain how to use the platform effectively

Keep responses helpful, concise, and relevant to open source development and the ContriLab platform.`;

    // Format conversation history
    let conversationContext = "";
    for (const msg of chatSession.messages) {
      conversationContext += `${msg.role === "USER" ? "User" : "Assistant"}: ${msg.content}\n`;
    }

    // Add the current user message
    const fullPrompt = conversationContext + `User: ${message}\nAssistant:`;

    const result = await generateText(fullPrompt, systemPrompt, {
      temperature: 0.7,
      maxTokens: 1000,
    });

    if (!result.success) {
      console.error(`LLM generation failed with provider: ${result.provider}. Error:`, result.error);
      return NextResponse.json(
        {
          error: `Failed to generate response from ${result.provider}. Please check your API keys or try again later.`,
          provider: result.provider,
          details: result.error,
        },
        { status: 500 }
      );
    }

    const content = result.content.trim();
    if (!content) {
      console.error(`No content received from LLM provider: ${result.provider}`);
      return NextResponse.json({ error: `No response generated from ${result.provider}` }, { status: 500 });
    }

    const assistantMessage = await prisma.chatMessage.create({
      data: {
        role: "ASSISTANT",
        content: content.trim(),
        userId: session.user.id,
        sessionId: chatSession.id,
      },
    });

    await prisma.chatSession.update({
      where: { id: chatSession.id },
      data: { updatedAt: new Date() },
    });

    const chatResponse = {
      id: assistantMessage.id,
      role: "assistant" as const,
      content: assistantMessage.content,
      createdAt: assistantMessage.createdAt.toISOString(),
      sessionId: chatSession.id,
    };

    const validatedResponse = chatResponseSchema.parse(chatResponse);
    return NextResponse.json(validatedResponse);
  } catch (error) {
    console.error("Chat API error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid request data", details: error.errors }, { status: 400 });
    }

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
