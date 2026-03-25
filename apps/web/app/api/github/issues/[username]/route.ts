import { NextRequest, NextResponse } from "next/server";
import { githubIssueSchema, type GitHubAPIResponse, type GitHubIssue } from "@repo/schemas";

interface GitHubIssueNode {
  id: string;
  number: number;
  title: string;
  state: "OPEN" | "CLOSED";
  createdAt: string;
  updatedAt: string;
  closedAt: string | null;
  url: string;
  bodyText: string;
  comments: {
    totalCount: number;
  };
  labels: {
    nodes: Array<{
      id: string;
      name: string;
      color: string;
    }>;
  };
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

interface IssuesData {
  user: {
    issues: {
      pageInfo: {
        hasNextPage: boolean;
        endCursor: string | null;
      };
      nodes: GitHubIssueNode[];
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

    const issues = await fetchGitHubIssues(username, githubToken);

    const validatedIssues = issues.map((issue) => githubIssueSchema.parse(issue));

    return NextResponse.json(validatedIssues);
  } catch (error) {
    console.error("Error fetching GitHub issues:", error);

    if (error instanceof Error) {
      if (error.message.includes("rate limit")) {
        return NextResponse.json({ error: "GitHub API rate limit exceeded" }, { status: 429 });
      }
      if (error.message.includes("not found")) {
        return NextResponse.json({ error: "GitHub user not found" }, { status: 404 });
      }
    }

    return NextResponse.json({ error: "Failed to fetch issues" }, { status: 500 });
  }
}

async function fetchGitHubIssues(username: string, accessToken: string): Promise<GitHubIssue[]> {
  let allIssues: GitHubIssueNode[] = [];
  let hasNextPage = true;
  let cursor: string | null = null;

  while (hasNextPage) {
    const query = `
      query($username: String!, $cursor: String) {
        user(login: $username) {
          issues(first: 100, after: $cursor, orderBy: {field: CREATED_AT, direction: DESC}) {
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
              url
              bodyText
              comments {
                totalCount
              }
              labels(first: 10) {
                nodes {
                  id
                  name
                  color
                }
              }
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

    const result: GitHubAPIResponse<IssuesData> = await response.json();

    if (result.errors) {
      throw new Error(`GraphQL errors: ${result.errors.map((e) => e.message).join(", ")}`);
    }

    if (!result.data?.user?.issues?.nodes) {
      break;
    }

    const issues = result.data.user.issues.nodes;
    allIssues = allIssues.concat(issues);

    hasNextPage = result.data.user.issues.pageInfo.hasNextPage;
    cursor = result.data.user.issues.pageInfo.endCursor;

    if (allIssues.length >= 1000) {
      break;
    }
  }

  const issues: GitHubIssue[] = allIssues.map((issue) => ({
    id: parseInt(issue.id.replace(/\D/g, "")),
    number: issue.number,
    title: issue.title,
    state: issue.state.toLowerCase() as "open" | "closed",
    created_at: issue.createdAt,
    updated_at: issue.updatedAt,
    closed_at: issue.closedAt,
    html_url: issue.url,
    body: issue.bodyText,
    comments: issue.comments.totalCount,
    user: {
      login: username,
      avatar_url: `https://github.com/${username}.png`,
    },
    repository: {
      name: issue.repository.name,
      full_name: issue.repository.nameWithOwner,
      html_url: issue.repository.url,
      description: issue.repository.description,
      language: issue.repository.primaryLanguage?.name || null,
      stargazers_count: issue.repository.stargazerCount,
    },
    labels: issue.labels.nodes.map((label) => ({
      id: parseInt(label.id.replace(/\D/g, "")),
      name: label.name,
      color: label.color,
    })),
  }));

  return issues;
}
