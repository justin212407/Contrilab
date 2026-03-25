import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@repo/prisma";
import { z } from "zod";
import { withAPIProtection } from "../../../lib/api-protection";

const prisma = new PrismaClient();

const searchUsersSchema = z.object({
  query: z.string().min(1),
});

export const GET = withAPIProtection(
  async (request: NextRequest) => {
    try {
      const { searchParams } = new URL(request.url);
      const query = searchParams.get("query");

      if (!query) {
        return NextResponse.json({ error: "Query parameter is required" }, { status: 400 });
      }

      const validatedData = searchUsersSchema.parse({ query });

      const users = await prisma.user.findMany({
        where: {
          name: {
            contains: validatedData.query,
            mode: "insensitive",
          },
        },
        select: {
          id: true,
          name: true,
          image: true,
          _count: {
            select: {
              resources: true,
            },
          },
        },
        take: 10,
      });

      return NextResponse.json(users);
    } catch (error) {
      console.error("Error searching users:", error);

      if (error instanceof z.ZodError) {
        return NextResponse.json({ error: "Invalid request data", details: error.errors }, { status: 400 });
      }

      return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
  },
  {
    checkReferrer: true,
    rateLimitKey: "search-users",
    requireAuth: false,
  }
);
