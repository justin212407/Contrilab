import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@repo/prisma";
import { auth } from "../../lib/auth";
import { createResourceSchema, resourceQuerySchema, type CreateResourceSchema } from "@repo/schemas";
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

      const { searchParams } = new URL(request.url);
      const queryParams: Record<string, string | string[]> = {};

      if (searchParams.get("search")) queryParams.search = searchParams.get("search") as string;
      if (searchParams.get("tags")) queryParams.tags = searchParams.get("tags")?.split(",") as string[];
      if (searchParams.get("limit")) queryParams.limit = searchParams.get("limit") as string;
      if (searchParams.get("offset")) queryParams.offset = searchParams.get("offset") as string;

      const validatedQuery = resourceQuerySchema.parse(queryParams);

      const where: Prisma.ResourceWhereInput = {
        bookmarks: {
          some: {
            userId: session.user.id,
          },
        },
      };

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
          },
          orderBy: { createdAt: "desc" },
          take: validatedQuery.limit,
          skip: validatedQuery.offset,
        }),
        prisma.resource.count({ where }),
      ]);

      return NextResponse.json({
        resources,
        pagination: {
          total,
          limit: validatedQuery.limit,
          offset: validatedQuery.offset,
          hasMore: validatedQuery.offset + validatedQuery.limit < total,
        },
      });
    } catch (error) {
      console.error("Error fetching resources:", error);
      return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
  },
  {
    checkReferrer: true,
    rateLimitKey: "user-resources",
    requireAuth: true,
  }
);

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
      const validatedData: CreateResourceSchema = createResourceSchema.parse(body);

      // Create or connect tags
      const tagConnectOrCreate =
        validatedData.tags?.map((tagName) => ({
          where: { name: tagName },
          create: { name: tagName },
        })) || [];

      // Create the resource (defaul is global)
      const resource = await prisma.resource.create({
        data: {
          url: validatedData.url,
          title: validatedData.title,
          description: validatedData.description,
          userId: session.user.id,
          tags: {
            connectOrCreate: tagConnectOrCreate,
          },
        },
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
        },
      });

      // Automatically bookmark the resource for the user who created it
      await prisma.bookmark.create({
        data: {
          userId: session.user.id,
          resourceId: resource.id,
        },
      });

      return NextResponse.json(resource, { status: 201 });
    } catch (error) {
      console.error("Error creating resource:", error);

      if (error instanceof Error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }

      return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
  },
  {
    checkReferrer: true,
    rateLimitKey: "create-resource",
    requireAuth: true,
  }
);
