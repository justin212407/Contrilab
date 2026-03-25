import { NextRequest, NextResponse } from "next/server";
import {
  githubContributionSchema,
  type GitHubAPIResponse,
  type GitHubUserWithContributions,
  type GitHubContribution,
} from "@repo/schemas";

interface ContributionsData {
  user: GitHubUserWithContributions;
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ username: string }> }) {
  try {
    const { username } = await params;

    // Use server-side GitHub token for public access TODO: update after 90 days
    const githubToken = process.env.GITHUB_TOKEN;

    if (!githubToken) {
      return NextResponse.json({ error: "GitHub token not configured" }, { status: 500 });
    }

    // Fetch contributions using GitHub GraphQL API with server token
    const contributions = await fetchGitHubContributions(username, githubToken);

    const validatedContributions = contributions.map((contrib) => githubContributionSchema.parse(contrib));

    return NextResponse.json(validatedContributions);
  } catch (error) {
    console.error("Error fetching GitHub contributions:", error);

    if (error instanceof Error) {
      if (error.message.includes("rate limit")) {
        return NextResponse.json({ error: "GitHub API rate limit exceeded" }, { status: 429 });
      }
      if (error.message.includes("not found")) {
        return NextResponse.json({ error: "GitHub user not found" }, { status: 404 });
      }
    }

    return NextResponse.json({ error: "Failed to fetch contributions" }, { status: 500 });
  }
}

async function fetchGitHubContributions(username: string, accessToken: string): Promise<GitHubContribution[]> {
  const query = `
    query($username: String!) {
      user(login: $username) {
        contributionsCollection {
          contributionCalendar {
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      "User-Agent": "Contrilab",
    },
    body: JSON.stringify({
      query,
      variables: { username },
    }),
  });

  if (!response.ok) {
    throw new Error(`GitHub GraphQL API error: ${response.status} ${response.statusText}`);
  }

  const result: GitHubAPIResponse<ContributionsData> = await response.json();

  if (result.errors) {
    throw new Error(`GraphQL errors: ${result.errors.map((e) => e.message).join(", ")}`);
  }

  if (!result.data?.user?.contributionsCollection?.contributionCalendar?.weeks) {
    throw new Error("User not found or no contribution data available");
  }

  // Flatten the weeks into individual days
  const contributions: GitHubContribution[] = [];
  result.data.user.contributionsCollection.contributionCalendar.weeks.forEach((week) => {
    week.contributionDays.forEach((day) => {
      contributions.push({
        date: day.date,
        count: day.contributionCount,
        level: convertContributionLevel(day.contributionLevel),
      });
    });
  });

  return contributions;
}

function convertContributionLevel(
  level: "NONE" | "FIRST_QUARTILE" | "SECOND_QUARTILE" | "THIRD_QUARTILE" | "FOURTH_QUARTILE"
): number {
  switch (level) {
    case "NONE":
      return 0;
    case "FIRST_QUARTILE":
      return 1;
    case "SECOND_QUARTILE":
      return 2;
    case "THIRD_QUARTILE":
      return 3;
    case "FOURTH_QUARTILE":
      return 4;
    default:
      return 0;
  }
}
