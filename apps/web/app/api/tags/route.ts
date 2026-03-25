import { NextRequest, NextResponse } from "next/server";
import { auth } from "../../lib/auth";
import { prisma } from "../../lib/prisma";
import { withAPIProtection } from "../../lib/api-protection";

export const GET = withAPIProtection(
  async (request: NextRequest) => {
    try {
      const session = await auth.api.getSession({
        headers: request.headers,
      });

      if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }

      // Get all tags used by the current user's resources
      const tags = await prisma.tag.findMany({
        where: {
          resources: {
            some: {
              userId: session.user.id,
            },
          },
        },
        orderBy: { name: "asc" },
      });

      return NextResponse.json(tags);
    } catch (error) {
      console.error("Error fetching tags:", error);
      return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
  },
  {
    checkReferrer: true,
    rateLimitKey: "user-tags",
    requireAuth: true,
  }
);
