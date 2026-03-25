import { NextRequest, NextResponse } from "next/server";
import { auth } from "../../../lib/auth";
import { createVoteSchema } from "@repo/schemas";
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
      const validatedData = createVoteSchema.parse(body);

      const existingVote = await prisma.vote.findUnique({
        where: {
          userId_resourceId: {
            userId: session.user.id,
            resourceId: validatedData.resourceId,
          },
        },
      });

      let vote;
      let upvoteChange = 0;
      let downvoteChange = 0;

      if (existingVote) {
        if (existingVote.type === validatedData.type) {
          await prisma.vote.delete({
            where: { id: existingVote.id },
          });

          if (existingVote.type === "UPVOTE") {
            upvoteChange = -1;
          } else {
            downvoteChange = -1;
          }

          vote = null;
        } else {
          vote = await prisma.vote.update({
            where: { id: existingVote.id },
            data: { type: validatedData.type },
          });

          if (existingVote.type === "UPVOTE") {
            upvoteChange = -1;
            downvoteChange = 1;
          } else {
            upvoteChange = 1;
            downvoteChange = -1;
          }
        }
      } else {
        vote = await prisma.vote.create({
          data: {
            type: validatedData.type,
            userId: session.user.id,
            resourceId: validatedData.resourceId,
          },
        });

        if (validatedData.type === "UPVOTE") {
          upvoteChange = 1;
        } else {
          downvoteChange = 1;
        }
      }

      await prisma.resource.update({
        where: { id: validatedData.resourceId },
        data: {
          upvotes: { increment: upvoteChange },
          downvotes: { increment: downvoteChange },
        },
      });

      return NextResponse.json({
        vote,
        message: vote ? "Vote updated" : "Vote removed",
      });
    } catch (error) {
      console.error("Error handling vote:", error);

      if (error instanceof Error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }

      return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
  },
  {
    checkReferrer: true,
    rateLimitKey: "vote",
    requireAuth: true,
  }
);
