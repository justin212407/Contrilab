import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { withAPIProtection } from "../../../lib/api-protection";

export const GET = withAPIProtection(
  async () => {
    try {
      const tags = await prisma.tag.findMany({
        where: {
          resources: {
            some: {},
          },
        },
        orderBy: { name: "asc" },
      });

      return NextResponse.json(tags);
    } catch (error) {
      console.error("Error fetching global tags:", error);
      return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
  },
  {
    checkReferrer: true,
    rateLimitKey: "global-tags",
    requireAuth: false,
  }
);
