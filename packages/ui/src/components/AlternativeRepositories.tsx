"use client";

import { useEffect, useState } from "react";
import { ProductAlternative } from "@repo/schemas";
import { RepoCard } from "../shad/ui/repo-card";
import { HoverBorderGradient } from "../shad/ui/hover-border-gradient";
import { Plus } from "lucide-react";
import Link from "next/link";

export function AlternativeRepositories() {
  const [alternatives, setAlternatives] = useState<ProductAlternative[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAlternatives = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/organizations/alternatives");

        if (!response.ok) {
          throw new Error("Failed to fetch alternatives");
        }

        const data: ProductAlternative[] = await response.json();
        // Take only first 6 alternatives
        setAlternatives(data.slice(0, 6));
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchAlternatives();
  }, []);

  if (loading) {
    return (
      <section className="mb-12">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white">Open Source Alternatives</h2>
          <p className="text-gray-400 text-sm mt-2">Open source alternatives to popular commercial software</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="relative border border-border/40 rounded-xl p-6 bg-black/20 backdrop-blur-sm h-64 animate-pulse"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-muted"></div>
                <div className="flex-1">
                  <div className="h-5 bg-muted rounded mb-2"></div>
                  <div className="h-4 bg-muted/60 rounded mb-2 w-1/2"></div>
                </div>
              </div>
              <div className="space-y-2 mb-4">
                <div className="h-4 bg-muted/60 rounded"></div>
                <div className="h-4 bg-muted/60 rounded w-3/4"></div>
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
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white">Open Source Alternatives</h2>
          <p className="text-gray-400 text-sm mt-2">Open source alternatives to popular commercial software</p>
        </div>
        <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-6">
          <p className="text-red-400">Error loading alternative repositories: {error}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="mb-12">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">Open Source Alternatives</h2>
        <p className="text-gray-400 text-sm mt-2">Open source alternatives to popular commercial software</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {alternatives?.map((alternative) => {
          // Transform alternative data to repository format for ResultCard
          const githubUrl = alternative.github_url || "";
          const parts = githubUrl.replace("https://github.com/", "").split("/");
          const ownerLogin = parts[0] || "unknown";
          const repoName = parts[1] || alternative.name;

          return (
            <RepoCard
              key={alternative.id}
              name={repoName}
              full_name={`${ownerLogin}/${repoName}`}
              description={alternative.description}
              html_url={githubUrl}
              stargazers_count={0}
              language={null}
              topics={alternative.tags || []}
              owner={{
                login: ownerLogin,
                avatar_url: alternative.logo_url || `https://github.com/${ownerLogin}.png`,
              }}
            />
          );
        })}
      </div>

      <div className="flex justify-center mt-8">
        <Link href="/discover/alternatives">
          <HoverBorderGradient containerClassName="h-auto" className="!bg-black/40 hover:!bg-black/60">
            <span className="text-white flex items-center font-medium">
              <Plus className="h-4 w-4 mr-2" />
              Show More
            </span>
          </HoverBorderGradient>
        </Link>
      </div>
    </section>
  );
}
