import { NextRequest, NextResponse } from "next/server";
import { auth } from "../../../lib/auth";
import { prisma } from "../../../lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const chatSessions = await prisma.chatSession.findMany({
      where: {
        userId: session.user.id,
      },
      select: {
        id: true,
        title: true,
        createdAt: true,
        updatedAt: true,
        _count: {
          select: {
            messages: true,
          },
        },
      },
      orderBy: {
        updatedAt: "desc",
      },
    });

    const response = {
      sessions: chatSessions.map((chatSession) => ({
        id: chatSession.id,
        title: chatSession.title,
        createdAt: chatSession.createdAt.toISOString(),
        updatedAt: chatSession.updatedAt.toISOString(),
        messageCount: chatSession._count.messages,
      })),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Chat history API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
