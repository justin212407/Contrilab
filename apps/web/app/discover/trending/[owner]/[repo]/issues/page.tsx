import { Issues, HoverBorderGradient } from "@repo/ui";
import { type GitHubIssue } from "@repo/schemas";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { TrendingUp } from "lucide-react";
import Link from "next/link";
import { headers } from "next/headers";

interface PageProps {
  params: Promise<{
    owner: string;
    repo: string;
  }>;
}

async function fetchRepositoryIssues(owner: string, repo: string): Promise<GitHubIssue[]> {
  try {
    const headersList = await headers();
    const cookieHeader = headersList.get("cookie") || "";

    let allIssues: GitHubIssue[] = [];
    let page = 1;
    let hasMore = true;

    while (hasMore) {
      const response = await fetch(
        `${process.env.BETTER_AUTH_URL || "http://localhost:3000"}/api/github/issues?owner=${owner}&repo=${repo}&state=all&per_page=100&page=${page}`,
        {
          headers: {
            "Content-Type": "application/json",
            Cookie: cookieHeader,
          },
          next: { revalidate: 300 },
        }
      );

      if (!response.ok) {
        console.warn(`Failed to fetch issues: ${response.status} ${response.statusText}`);
        break;
      }

      const data = await response.json();
      const issues = data.issues || [];

      if (issues.length === 0) {
        hasMore = false;
      } else {
        allIssues = allIssues.concat(issues);
        hasMore = data.has_more;
        page++;

        if (page > 20) {
          break;
        }
      }
    }

    return allIssues;
  } catch (error) {
    console.error("Error fetching repository issues:", error);
    return [];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { owner, repo } = await params;

  return {
    title: `Issues - ${owner}/${repo} | Trending | Contrilab`,
    description: `Explore issues in the trending ${owner}/${repo} repository on GitHub`,
  };
}

export default async function TrendingIssuesPage({ params }: PageProps) {
  const { owner, repo } = await params;

  if (!owner || !repo) {
    notFound();
  }

  const issues = await fetchRepositoryIssues(owner, repo);

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border/50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/discover" className="hover:text-foreground transition-colors">
              Discover
            </Link>
            <span>/</span>
            <Link href="/discover/trending" className="hover:text-foreground transition-colors">
              Trending
            </Link>
            <span>/</span>
            <a
              href={`https://github.com/${owner}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              {owner}
            </a>
            <span>/</span>
            <a
              href={`https://github.com/${owner}/${repo}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              {repo}
            </a>
            <span>/</span>
            <span className="text-foreground">Issues</span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-8 h-8 text-[#01796E]" />
                <h1 className="text-3xl font-bold text-foreground">
                  {owner}/{repo}
                </h1>
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#01796E]/10 text-[#01796E] text-sm font-medium rounded-full">
                  <TrendingUp className="w-4 h-4" />
                  Trending
                </span>
              </div>
              <p className="text-muted-foreground">
                Explore issues in this trending repository and discover opportunities to contribute
              </p>
            </div>
            <div className="flex items-center gap-4">
              <HoverBorderGradient as="div" containerClassName="w-auto" className="!text-white">
                <a
                  href={`https://github.com/${owner}/${repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-transparent text-white border-0 focus:ring-0"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path
                      fillRule="evenodd"
                      d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  View on GitHub
                </a>
              </HoverBorderGradient>
              <HoverBorderGradient as="div" containerClassName="w-auto" className="!text-white">
                <a
                  href={`https://github.com/${owner}/${repo}/issues/new`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-transparent text-white border-0 focus:ring-0"
                >
                  New Issue
                </a>
              </HoverBorderGradient>
              <HoverBorderGradient as="div" containerClassName="w-auto" className="!text-white">
                <Link
                  href="/discover/trending"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-transparent text-white border-0 focus:ring-0"
                >
                  <TrendingUp className="w-4 h-4" />
                  More Trending
                </Link>
              </HoverBorderGradient>
            </div>
          </div>

          <div className="mt-6 p-4 bg-muted/30 rounded-lg border border-border/50">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#01796E] rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="font-medium text-foreground mb-1">About trending repositories</h3>
                <p className="text-sm text-muted-foreground">
                  This repository is currently trending on GitHub. Issues in trending repositories are great
                  opportunities for new contributors to get involved with popular projects and make meaningful
                  contributions to the open source community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 py-8">
        <Issues issues={issues} owner={owner} repo={repo} />
      </div>
    </div>
  );
}
