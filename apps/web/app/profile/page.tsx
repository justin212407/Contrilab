import { notFound } from "next/navigation";
import { auth } from "../lib/auth";
import { headers } from "next/headers";
import { PrismaClient } from "@repo/prisma";
import { GitHubConnectButton } from "../components/auth/GitHubConnectButton";
import { Button } from "@repo/ui";
import Link from "next/link";

const prisma = new PrismaClient();

async function checkGitHubConnection(userId: string) {
  const githubAccount = await prisma.account.findFirst({
    where: {
      userId: userId,
      providerId: "github",
    },
  });

  return !!githubAccount;
}

export default async function ProfilePage() {
  const headersList = await headers();
  const session = await auth.api.getSession({
    headers: headersList,
  });

  if (!session) {
    notFound();
  }

  const hasGitHubConnection = await checkGitHubConnection(session.user.id);

  return (
    <div className="min-h-screen bg-background">
      <section className="px-4 py-12">
        <div className="container mx-auto max-w-2xl">
          <div className="flex justify-end mb-6">
            <Link href="/settings">
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                Settings
              </Button>
            </Link>
          </div>

          <div className="text-center">
            <div className="bg-black/80 rounded-xl p-8 border border-border/30">
              {!hasGitHubConnection ? (
                <>
                  <h1 className="text-2xl font-bold mb-4">Connect your GitHub</h1>
                  <p className="text-muted-foreground mb-6">
                    To view your profile and contributions, you need to connect your GitHub account.
                  </p>
                  <div className="space-y-4">
                    <GitHubConnectButton />
                    <p className="text-sm text-muted-foreground">
                      Or visit{" "}
                      <Link href="/settings" className="text-primary hover:underline">
                        Settings
                      </Link>{" "}
                      to manage your account connections
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <h1 className="text-xl font-semibold mb-3">Loading your profile...</h1>
                  <p className="text-muted-foreground">Redirecting you to your GitHub profile page.</p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
