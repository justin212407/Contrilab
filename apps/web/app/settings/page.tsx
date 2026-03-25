"use client";

import { notFound } from "next/navigation";
import { useSession, signOut } from "../lib/auth-client";
import { Button, LoaderTwo } from "@repo/ui";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { GitHubConnectButton } from "../components/auth/GitHubConnectButton";

interface GitHubAccount {
  id: string;
  accountId: string;
  providerId: string;
}

export default function SettingsPage() {
  const { data: session, isPending } = useSession();
  const [githubAccount, setGithubAccount] = useState<GitHubAccount | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!session) return;

    const checkGitHubConnection = async () => {
      try {
        const response = await fetch("/api/user/github-username");
        if (response.ok) {
          const data = await response.json();
          setGithubAccount({ id: "1", accountId: data.username, providerId: "github" });
        }
      } catch (error) {
        console.error("Error checking GitHub connection:", error);
      } finally {
        setIsLoading(false);
      }
    };

    checkGitHubConnection();
  }, [session]);

  if (isPending || isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <section className="px-4 py-12">
          <div className="container mx-auto max-w-2xl">
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <LoaderTwo />
                <p className="text-muted-foreground mt-4">Loading settings...</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (!session) {
    notFound();
  }

  const handleSignOut = async () => {
    try {
      await signOut();
      router.push("/");
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <section className="px-4 py-12">
        <div className="container mx-auto max-w-2xl">
          <h1 className="text-2xl font-bold mb-8">Settings</h1>

          <div className="space-y-6">
            {/* User Information */}
            <div className="bg-muted/30 rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-4">Account Information</h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Name</label>
                  <p className="text-foreground">{session.user.name || "Not provided"}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Email</label>
                  <p className="text-foreground">{session.user.email}</p>
                </div>
              </div>
            </div>

            {/* GitHub Connection */}
            <div className="bg-muted/30 rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-4">GitHub Connection</h2>
              {githubAccount ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium">Connected to GitHub</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Your GitHub account is connected and you can view your full profile.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm font-medium">GitHub not connected</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Connect your GitHub account to access your full profile with contributions and projects.
                  </p>
                  <GitHubConnectButton />
                </div>
              )}
            </div>

            {/* Sign Out */}
            <div className="bg-muted/30 rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-4">Account Actions</h2>
              <Button onClick={handleSignOut} variant="destructive" size="default">
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
