import { NextRequest, NextResponse } from "next/server";
import { auth } from "../../../lib/auth";
import { createBookmarkSchema } from "@repo/schemas";
import { prisma } from "../../../lib/prisma";
import { withAPIProtection } from "../../../lib/api-protection";

export const POST = withAPIProtection(
  async (request: NextRequest) => {
    try {
      const session = await auth.api.getSession({
        headers: request.headers,
      });

      if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }

      const body = await request.json();
      const validatedData = createBookmarkSchema.parse(body);

      const existingBookmark = await prisma.bookmark.findUnique({
        where: {
          userId_resourceId: {
            userId: session.user.id,
            resourceId: validatedData.resourceId,
          },
        },
      });

      if (existingBookmark) {
        await prisma.bookmark.delete({
          where: { id: existingBookmark.id },
        });

        return NextResponse.json({
          isBookmarked: false,
          message: "Bookmark removed",
        });
      } else {
        const bookmark = await prisma.bookmark.create({
          data: {
            userId: session.user.id,
            resourceId: validatedData.resourceId,
          },
        });

        return NextResponse.json({
          bookmark,
          isBookmarked: true,
          message: "Resource bookmarked",
        });
      }
    } catch (error) {
      console.error("Error handling bookmark:", error);

      if (error instanceof Error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }

      return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
  },
  {
    checkReferrer: true,
    rateLimitKey: "bookmark",
    requireAuth: true,
  }
);
