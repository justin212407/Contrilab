"use client";

import { useEffect, useState } from "react";
import { HacktoberfestResponse } from "@repo/schemas";
import { RepoCard } from "../shad/ui/repo-card";
import { HoverBorderGradient } from "../shad/ui/hover-border-gradient";
import { Plus } from "lucide-react";
import Link from "next/link";

export function HacktoberfestRepositories() {
  const [hacktoberfestRepos, setHacktoberfestRepos] = useState<HacktoberfestResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHacktoberfestRepos = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/organizations/hacktoberfest?limit=6");

        if (!response.ok) {
          throw new Error("Failed to fetch Hacktoberfest repositories");
        }

        const data: HacktoberfestResponse = await response.json();
        setHacktoberfestRepos(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchHacktoberfestRepos();
  }, []);

  if (loading) {
    return (
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">🎃 Hacktoberfest 2024</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="relative border border-border/40 rounded-xl p-6 bg-black/20 backdrop-blur-sm h-80 animate-pulse"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-muted"></div>
                <div className="flex-1">
                  <div className="h-5 bg-muted rounded mb-2"></div>
                  <div className="h-4 bg-muted/60 rounded mb-2 w-1/2"></div>
                </div>
              </div>
              <div className="space-y-2 mb-4">
                <div className="h-4 bg-muted/40 rounded"></div>
                <div className="h-4 bg-muted/40 rounded w-4/5"></div>
              </div>
              <div className="absolute bottom-4 left-6 right-6 flex justify-between items-center">
                <div className="h-4 bg-muted rounded w-16"></div>
                <div className="flex gap-2">
                  <div className="h-6 bg-muted rounded w-16"></div>
                  <div className="h-6 bg-muted rounded w-20"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">🎃 Hacktoberfest 2024</h2>
        <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-6">
          <p className="text-red-400">Error loading Hacktoberfest repositories: {error}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="mb-12">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white">🎃 Hacktoberfest 2024</h2>
            <p className="text-gray-400 mt-1">Participate in open source and earn rewards</p>
          </div>
          <Link href="/discover/hacktoberfest">
            <HoverBorderGradient containerClassName="h-auto" className="!bg-transparent !px-3 !py-2 !text-sm">
              <div className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                View All
              </div>
            </HoverBorderGradient>
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {hacktoberfestRepos?.repositories?.map((repo) => (
          <RepoCard
            key={repo.id}
            name={repo.name}
            full_name={repo.full_name}
            description={repo.description}
            html_url={repo.html_url}
            stargazers_count={repo.stargazers_count}
            language={repo.language}
            topics={repo.topics || []}
            updated_at={repo.updated_at}
            owner={repo.owner}
          />
        ))}
      </div>
    </section>
  );
}
