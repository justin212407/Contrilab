import { NextRequest, NextResponse } from "next/server";
import { auth } from "../../../lib/auth";
import { githubUserSchema } from "@repo/schemas";
import { prisma } from "../../../lib/prisma";

export async function GET(request: NextRequest) {
  try {
    // Get the current session
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get the GitHub account for this user
    const githubAccount = await prisma.account.findFirst({
      where: {
        userId: session.user.id,
        providerId: "github",
      },
    });

    if (!githubAccount) {
      console.error("GitHub account not found for user:", session.user.id);
      return NextResponse.json({ error: "GitHub account not found for this user" }, { status: 400 });
    }

    // Use the accountId which should be the GitHub user ID
    const githubId = githubAccount.accountId;
    const accessToken = githubAccount.accessToken;
    console.log("Found GitHub ID:", githubId, "for user:", session.user.id);

    // Fetch user data from GitHub API with access token for better rate limits
    const headers: Record<string, string> = {
      Accept: "application/vnd.github.v3+json",
      "User-Agent": "Contrilab",
    };

    if (accessToken) {
      headers["Authorization"] = `token ${accessToken}`;
    }

    const response = await fetch(`https://api.github.com/user/${githubId}`, {
      headers,
    });
    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json({ error: "GitHub user not found" }, { status: 404 });
      }
      return NextResponse.json({ error: "Failed to fetch GitHub user data" }, { status: 500 });
    }

    const userData = await response.json();

    // Validate the response using Zod schema
    const validatedUser = githubUserSchema.parse(userData);

    // Return just the username
    return NextResponse.json({
      username: validatedUser.login,
      avatar_url: validatedUser.avatar_url,
      name: validatedUser.name,
      bio: validatedUser.bio,
    });
  } catch (error) {
    console.error("Error fetching GitHub username:", error);

    if (error instanceof Error && error.name === "AbortError") {
      return NextResponse.json({ error: "Request timed out" }, { status: 408 });
    }

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
