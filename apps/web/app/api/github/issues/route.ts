import { NextRequest, NextResponse } from "next/server";
import { githubIssueSchema, githubIssuesResponseSchema, type GitHubIssue } from "@repo/schemas";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const owner = searchParams.get("owner");
    const repo = searchParams.get("repo");
    const page = searchParams.get("page") || "1";
    const per_page = searchParams.get("per_page") || "30";
    const state = searchParams.get("state") || "all";

    if (!owner || !repo) {
      return NextResponse.json({ error: "Owner and repo parameters are required" }, { status: 400 });
    }

    const githubToken = process.env.GITHUB_TOKEN;

    if (!githubToken) {
      return NextResponse.json({ error: "GitHub token not configured" }, { status: 500 });
    }

    const repoResponse = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
      headers: {
        Authorization: `Bearer ${githubToken}`,
        "Content-Type": "application/json",
        "User-Agent": "Contrilab",
        Accept: "application/vnd.github.v3+json",
      },
    });

    if (!repoResponse.ok) {
      if (repoResponse.status === 404) {
        return NextResponse.json({ error: "Repository not found" }, { status: 404 });
      }
      if (repoResponse.status === 403) {
        return NextResponse.json({ error: "GitHub API rate limit exceeded" }, { status: 429 });
      }
      throw new Error(`GitHub API error: ${repoResponse.status} ${repoResponse.statusText}`);
    }

    // Repository exists and is accessible

    let allIssues: Record<string, unknown>[] = [];
    let pageNum = 1;
    let hasMorePages = true;

    while (hasMorePages) {
      const issuesResponse = await fetch(
        `https://api.github.com/repos/${owner}/${repo}/issues?state=${state}&page=${pageNum}&per_page=100&sort=updated&direction=desc`,
        {
          headers: {
            Authorization: `Bearer ${githubToken}`,
            "Content-Type": "application/json",
            "User-Agent": "Contrilab",
            Accept: "application/vnd.github.v3+json",
          },
        }
      );

      if (!issuesResponse.ok) {
        throw new Error(`GitHub API error: ${issuesResponse.status} ${issuesResponse.statusText}`);
      }

      const issues = await issuesResponse.json();

      if (issues.length === 0) {
        hasMorePages = false;
      } else {
        allIssues = allIssues.concat(issues);
        pageNum++;

        if (allIssues.length >= 1000) {
          hasMorePages = false;
        }
      }
    }

    const filteredIssues = allIssues.filter((issue: Record<string, unknown>) => !issue.pull_request);

    const [openCountResponse, closedCountResponse] = await Promise.all([
      fetch(`https://api.github.com/search/issues?q=repo:${owner}/${repo}+type:issue+state:open`, {
        headers: {
          Authorization: `Bearer ${githubToken}`,
          "Content-Type": "application/json",
          "User-Agent": "Contrilab",
          Accept: "application/vnd.github.v3+json",
        },
      }),
      fetch(`https://api.github.com/search/issues?q=repo:${owner}/${repo}+type:issue+state:closed`, {
        headers: {
          Authorization: `Bearer ${githubToken}`,
          "Content-Type": "application/json",
          "User-Agent": "Contrilab",
          Accept: "application/vnd.github.v3+json",
        },
      }),
    ]);

    let open_count = 0;
    let closed_count = 0;

    if (openCountResponse.ok) {
      const openData = await openCountResponse.json();
      open_count = openData.total_count || 0;
    }

    if (closedCountResponse.ok) {
      const closedData = await closedCountResponse.json();
      closed_count = closedData.total_count || 0;
    }

    const total_count = open_count + closed_count;
    const currentPage = parseInt(page);
    const perPageCount = parseInt(per_page);

    const startIndex = (currentPage - 1) * perPageCount;
    const endIndex = startIndex + perPageCount;
    const pageIssues = filteredIssues.slice(startIndex, endIndex);
    const has_more = endIndex < filteredIssues.length;

    const validatedPageIssues: GitHubIssue[] = pageIssues.map((issue: Record<string, unknown>) => {
      return githubIssueSchema.parse({
        id: issue.id,
        number: issue.number,
        title: issue.title,
        body: issue.body,
        state: issue.state,
        user: {
          login: (issue.user as Record<string, unknown>).login,
          avatar_url: (issue.user as Record<string, unknown>).avatar_url,
        },
        labels: ((issue.labels as Record<string, unknown>[]) || []).map((label: Record<string, unknown>) => ({
          id: label.id,
          name: label.name,
          color: label.color,
        })),
        created_at: issue.created_at,
        updated_at: issue.updated_at,
        html_url: issue.html_url,
        comments: Number(issue.comments) || 0,
      });
    });

    const response = {
      issues: validatedPageIssues,
      total_count,
      open_count,
      closed_count,
      has_more,
      page: currentPage,
    };

    const validatedResponse = githubIssuesResponseSchema.parse(response);

    return NextResponse.json(validatedResponse);
  } catch (error) {
    console.error("Error fetching GitHub issues:", error);

    if (error instanceof Error) {
      if (error.message.includes("rate limit")) {
        return NextResponse.json({ error: "GitHub API rate limit exceeded" }, { status: 429 });
      }
      if (error.message.includes("not found")) {
        return NextResponse.json({ error: "Repository not found" }, { status: 404 });
      }
    }

    return NextResponse.json({ error: "Failed to fetch issues" }, { status: 500 });
  }
}
