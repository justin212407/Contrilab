"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, AlertCircle } from "lucide-react";
import { RepoCard } from "../shad/ui/repo-card";
import { HoverBorderGradient } from "../shad/ui/hover-border-gradient";
import type { GSoCOrganizationSingleYear } from "@repo/schemas";

interface GSoCResponse {
  year: number;
  total?: number;
  organizations: GSoCOrganizationSingleYear[];
  fallback?: boolean;
}

export default function GSoCOrganizations() {
  const [data, setData] = useState<GSoCResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrgs = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/organizations/gsoc?year=2024&limit=6");
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const json = await res.json();
        setData(json as GSoCResponse);
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    };

    fetchOrgs();
  }, []);

  if (loading) {
    return (
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">GSoC organizations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="relative border border-border/40 rounded-xl p-6 bg-black/20 backdrop-blur-sm h-64 animate-pulse"
            />
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mb-12">
        <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-6">
          <div className="flex items-center gap-2 text-red-400">
            <AlertCircle className="h-5 w-5" />
            <p>Error loading GSoC organizations: {error}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mb-12">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">GSoC organizations {data?.year}</h2>
          {data?.fallback && (
            <span className="text-xs text-yellow-400 flex items-center gap-1">
              <AlertCircle className="h-3 w-3" />
              Showing cached data
            </span>
          )}
        </div>
        <p className="text-muted-foreground mt-1">Explore organizations participating in Google Summer of Code</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {data?.organizations.map((org) => (
          <RepoCard
            key={org.name}
            name={org.name}
            full_name={org.name}
            description={org.description}
            html_url={org.url}
            stargazers_count={org.num_projects}
            language={org.technologies?.[0] || "Multiple"}
            topics={org.topics || []}
            owner={{ login: org.name.split(" ")[0] || "gsoc", avatar_url: org.image_url }}
            showButton={true}
            buttonText="View projects"
            buttonUrl={org.projects_url}
          />
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <Link href="/discover/gsoc">
          <HoverBorderGradient containerClassName="h-auto" className="!bg-black/40 hover:!bg-black/60">
            <span className="text-white flex items-center font-medium">
              <Plus className="h-4 w-4 mr-2" />
              Show more
            </span>
          </HoverBorderGradient>
        </Link>
      </div>
    </section>
  );
}
