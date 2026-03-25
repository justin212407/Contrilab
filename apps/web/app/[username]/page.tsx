import { notFound } from "next/navigation";
import { githubUserSchema, type GitHubContribution, type GitHubPullRequest } from "@repo/schemas";
import Image from "next/image";
import Link from "next/link";

import { GitHubCalendarComponent, ProofOfWork, ShareButton } from "@repo/ui";
import { auth } from "../lib/auth";
import { headers } from "next/headers";
import { Settings } from "lucide-react";

interface ProfilePageProps {
  params: Promise<{ username: string }>;
}

async function fetchGitHubUser(username: string) {
  try {
    const response = await fetch(`https://api.github.com/users/${username}`, {
      headers: {
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "Contrilab",
      },
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error("Failed to fetch user data");
    }

    const userData = await response.json();
    return githubUserSchema.parse(userData);
  } catch (error) {
    console.error("Error fetching GitHub user:", error);
    return null;
  }
}

async function fetchGitHubContributions(username: string): Promise<GitHubContribution[]> {
  try {
    const headersList = await headers();
    const cookieHeader = headersList.get("cookie") || "";

    const response = await fetch(
      `${process.env.BETTER_AUTH_URL || "http://localhost:3000"}/api/github/contributions/${username}`,
      {
        headers: {
          "Content-Type": "application/json",
          Cookie: cookieHeader,
        },
        next: { revalidate: 300 },
      }
    );

    if (!response.ok) {
      console.warn(`Failed to fetch contributions: ${response.status} ${response.statusText}`);
      return [];
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching contributions:", error);
    return [];
  }
}

async function fetchGitHubPullRequests(username: string): Promise<GitHubPullRequest[]> {
  try {
    const headersList = await headers();
    const cookieHeader = headersList.get("cookie") || "";

    const response = await fetch(
      `${process.env.BETTER_AUTH_URL || "http://localhost:3000"}/api/github/pull-requests/${username}`,
      {
        headers: {
          "Content-Type": "application/json",
          Cookie: cookieHeader,
        },
        next: { revalidate: 300 },
      }
    );

    if (!response.ok) {
      console.warn(`Failed to fetch pull requests: ${response.status} ${response.statusText}`);
      return [];
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching pull requests:", error);
    return [];
  }
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { username } = await params;

  const headersList = await headers();
  const session = await auth.api.getSession({
    headers: headersList,
  });

  const [user, contributions, pullRequests] = await Promise.all([
    fetchGitHubUser(username),
    fetchGitHubContributions(username),
    fetchGitHubPullRequests(username),
  ]);

  if (!user) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="px-4 py-6 md:py-12">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-start gap-4 md:gap-6">
            <div className="flex-shrink-0">
              <Image
                src={user.avatar_url}
                alt={`${user.login}'s avatar`}
                width={72}
                height={72}
                className="rounded-full ring-2 ring-border md:w-20 md:h-20"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h1 className="text-xl md:text-2xl lg:text-3xl font-bold mb-2 break-words">
                  {user.name || user.login}
                </h1>
                <div className="flex items-center gap-2">
                  <ShareButton
                    title={`${user.name || user.login}'s Profile`}
                    description={user.bio || `Check out ${user.name || user.login}'s profile on Contrilab`}
                    className="text-muted-foreground hover:text-foreground"
                  />
                  {session && session.user && (
                    <Link href="/settings" className="p-2 rounded-lg hover:bg-muted transition-colors">
                      <Settings className="h-5 w-5" />
                    </Link>
                  )}
                </div>
              </div>
              {user.bio && (
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed break-words">{user.bio}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {contributions.length > 0 && (
        <section className="px-4 pb-6 md:pb-12">
          <div className="container mx-auto max-w-4xl">
            <GitHubCalendarComponent username={user.login} />
          </div>
        </section>
      )}

      {pullRequests.length > 0 && (
        <section className="px-4 pb-6 md:pb-12">
          <div className="container mx-auto max-w-4xl">
            <ProofOfWork pullRequests={pullRequests} />
          </div>
        </section>
      )}
    </div>
  );
}

export async function generateMetadata({ params }: ProfilePageProps) {
  const { username } = await params;
  const user = await fetchGitHubUser(username);

  if (!user) {
    return {
      title: "Profile Not Found",
    };
  }

  return {
    title: `${user.name || user.login} (@${user.login}) - Open Source Portfolio`,
    description: user.bio || `Open source contributions and portfolio of ${user.login}`,
    openGraph: {
      title: `${user.name || user.login} (@${user.login})`,
      description: user.bio || `Open source contributions and portfolio of ${user.login}`,
      images: [user.avatar_url],
    },
  };
}
