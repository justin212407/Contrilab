import { NextRequest, NextResponse } from "next/server";
import { PrismaClient, Prisma } from "@repo/prisma";
import { auth } from "../../../lib/auth";
import { resourceQuerySchema } from "@repo/schemas";
import { withAPIProtection } from "../../../lib/api-protection";

const prisma = new PrismaClient();

export const GET = withAPIProtection(
  async (request: NextRequest) => {
    try {
      const session = await auth.api.getSession({
        headers: request.headers,
      });

      const { searchParams } = new URL(request.url);
      const queryParams: Record<string, string | string[]> = {};

      if (searchParams.get("search")) queryParams.search = searchParams.get("search") as string;
      if (searchParams.get("tags")) queryParams.tags = searchParams.get("tags")?.split(",") as string[];
      if (searchParams.get("limit")) queryParams.limit = searchParams.get("limit") as string;
      if (searchParams.get("offset")) queryParams.offset = searchParams.get("offset") as string;
      if (searchParams.get("sortBy")) queryParams.sortBy = searchParams.get("sortBy") as string;

      const validatedQuery = resourceQuerySchema.parse(queryParams);

      const where: Prisma.ResourceWhereInput = {};

      if (validatedQuery.search) {
        where.OR = [
          { title: { contains: validatedQuery.search, mode: "insensitive" } },
          { description: { contains: validatedQuery.search, mode: "insensitive" } },
          { url: { contains: validatedQuery.search, mode: "insensitive" } },
        ];
      }

      if (validatedQuery.tags && validatedQuery.tags.length > 0) {
        where.tags = {
          some: {
            name: {
              in: validatedQuery.tags,
            },
          },
        };
      }

      let orderBy: Prisma.ResourceOrderByWithRelationInput[];
      switch (validatedQuery.sortBy) {
        case "recent":
          orderBy = [{ createdAt: "desc" }];
          break;
        case "oldest":
          orderBy = [{ createdAt: "asc" }];
          break;
        case "votes":
        default:
          orderBy = [{ upvotes: "desc" }, { downvotes: "asc" }, { createdAt: "desc" }];
          break;
      }

      const [resources, total] = await Promise.all([
        prisma.resource.findMany({
          where,
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                image: true,
              },
            },
            tags: true,
            votes: session
              ? {
                  where: {
                    userId: session.user.id,
                  },
                  select: {
                    type: true,
                  },
                }
              : false,
            bookmarks: session
              ? {
                  where: {
                    userId: session.user.id,
                  },
                  select: {
                    id: true,
                  },
                }
              : false,
          },
          orderBy,
          take: validatedQuery.limit,
          skip: validatedQuery.offset,
        }),
        prisma.resource.count({ where }),
      ]);

      // Transform resources to include user vote and bookmark status
      const transformedResources = resources.map((resource) => {
        const resourceWithVotes = resource as typeof resource & {
          votes?: { type: string }[];
          bookmarks?: { id: string }[];
        };

        let userVote;
        if (session && resourceWithVotes.votes && resourceWithVotes.votes.length > 0 && resourceWithVotes.votes[0]) {
          userVote = resourceWithVotes.votes[0].type;
        }

        const isBookmarked = session && resourceWithVotes.bookmarks ? resourceWithVotes.bookmarks.length > 0 : false;

        return {
          ...resource,
          userVote,
          isBookmarked,
          votes: undefined, // Remove from response
          bookmarks: undefined, // Remove from response
        };
      });

      return NextResponse.json({
        resources: transformedResources,
        pagination: {
          total,
          limit: validatedQuery.limit,
          offset: validatedQuery.offset,
          hasMore: validatedQuery.offset + validatedQuery.limit < total,
        },
      });
    } catch (error) {
      console.error("Error fetching global resources:", error);
      return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
  },
  {
    checkReferrer: true,
    rateLimitKey: "global-resources",
    requireAuth: false,
  }
);
