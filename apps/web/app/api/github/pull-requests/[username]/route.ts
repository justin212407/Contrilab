import { NextRequest, NextResponse } from "next/server";
import { githubPullRequestSchema, type GitHubAPIResponse, type GitHubPullRequest } from "@repo/schemas";

interface GitHubPullRequestNode {
  id: string;
  number: number;
  title: string;
  state: "OPEN" | "CLOSED" | "MERGED";
  createdAt: string;
  updatedAt: string;
  closedAt: string | null;
  mergedAt: string | null;
  url: string;
  additions: number;
  deletions: number;
  changedFiles: number;
  repository: {
    name: string;
    nameWithOwner: string;
    url: string;
    description: string | null;
    primaryLanguage: {
      name: string;
    } | null;
    stargazerCount: number;
  };
}

interface PullRequestsData {
  user: {
    pullRequests: {
      pageInfo: {
        hasNextPage: boolean;
        endCursor: string | null;
      };
      nodes: GitHubPullRequestNode[];
    };
  };
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ username: string }> }) {
  try {
    const { username } = await params;

    const githubToken = process.env.GITHUB_TOKEN;

    if (!githubToken) {
      return NextResponse.json({ error: "GitHub token not configured" }, { status: 500 });
    }

    // Fetch pull requests using GitHub GraphQL API
    const pullRequests = await fetchGitHubPullRequests(username, githubToken);

    const validatedPullRequests = pullRequests.map((pr) => githubPullRequestSchema.parse(pr));

    return NextResponse.json(validatedPullRequests);
  } catch (error) {
    console.error("Error fetching GitHub pull requests:", error);

    if (error instanceof Error) {
      if (error.message.includes("rate limit")) {
        return NextResponse.json({ error: "GitHub API rate limit exceeded" }, { status: 429 });
      }
      if (error.message.includes("not found")) {
        return NextResponse.json({ error: "GitHub user not found" }, { status: 404 });
      }
    }

    return NextResponse.json({ error: "Failed to fetch pull requests" }, { status: 500 });
  }
}

async function fetchGitHubPullRequests(username: string, accessToken: string): Promise<GitHubPullRequest[]> {
  let allPullRequests: GitHubPullRequestNode[] = [];
  let hasNextPage = true;
  let cursor: string | null = null;

  while (hasNextPage) {
    const query = `
      query($username: String!, $cursor: String) {
        user(login: $username) {
          pullRequests(first: 100, after: $cursor, orderBy: {field: CREATED_AT, direction: DESC}) {
            pageInfo {
              hasNextPage
              endCursor
            }
            nodes {
              id
              number
              title
              state
              createdAt
              updatedAt
              closedAt
              mergedAt
              url
              additions
              deletions
              changedFiles
              repository {
                name
                nameWithOwner
                url
                description
                primaryLanguage {
                  name
                }
                stargazerCount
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
        variables: { username, cursor },
      }),
    });

    if (!response.ok) {
      throw new Error(`GitHub GraphQL API error: ${response.status} ${response.statusText}`);
    }

    const result: GitHubAPIResponse<PullRequestsData> = await response.json();

    if (result.errors) {
      throw new Error(`GraphQL errors: ${result.errors.map((e) => e.message).join(", ")}`);
    }

    if (!result.data?.user?.pullRequests?.nodes) {
      break;
    }

    const pullRequests = result.data.user.pullRequests.nodes;
    allPullRequests = allPullRequests.concat(pullRequests);

    hasNextPage = result.data.user.pullRequests.pageInfo.hasNextPage;
    cursor = result.data.user.pullRequests.pageInfo.endCursor;

    // Safety check to prevent infinite loops (max 10 pages = 1000 PRs)
    if (allPullRequests.length >= 1000) {
      break;
    }
  }

  // Transform GraphQL response to match schema
  const pullRequests: GitHubPullRequest[] = allPullRequests.map((pr) => ({
    id: parseInt(pr.id.replace(/\D/g, "")), // Extract numeric ID
    number: pr.number,
    title: pr.title,
    state: convertPullRequestState(pr.state),
    created_at: pr.createdAt,
    updated_at: pr.updatedAt,
    closed_at: pr.closedAt,
    merged_at: pr.mergedAt,
    html_url: pr.url,
    user: {
      login: username, // Since we're querying by username
      avatar_url: `https://github.com/${username}.png`, // Fallback avatar
    },
    repository: {
      name: pr.repository.name,
      full_name: pr.repository.nameWithOwner,
      html_url: pr.repository.url,
      description: pr.repository.description,
      language: pr.repository.primaryLanguage?.name || null,
      stargazers_count: pr.repository.stargazerCount,
    },
    additions: pr.additions,
    deletions: pr.deletions,
    changed_files: pr.changedFiles,
  }));

  return pullRequests;
}

function convertPullRequestState(state: "OPEN" | "CLOSED" | "MERGED"): "open" | "closed" | "merged" {
  switch (state) {
    case "OPEN":
      return "open";
    case "CLOSED":
      return "closed";
    case "MERGED":
      return "merged";
    default:
      return "closed";
  }
}
