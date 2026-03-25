"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RepoCard } from "../shad/ui/repo-card";
import { HacktoberfestRepo } from "@repo/schemas";
import { ExternalLink } from "lucide-react";

export function HacktoberfestSection() {
  const [repos, setRepos] = useState<HacktoberfestRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch("/api/organizations/hacktoberfest?limit=6&sort=stars&order=desc");
        if (response.ok) {
          const data = await response.json();
          setRepos(data.repositories || []);
        }
      } catch (error) {
        console.error("Failed to fetch Hacktoberfest repos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  if (loading) {
    return (
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">🎃 Hacktoberfest 2025</h2>
            <p className="text-gray-300 mb-8">Participate in the world&apos;s largest open source celebration</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-[200px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">🎃 Hacktoberfest 2025</h2>
          <p className="text-gray-300 mb-8">
            Participate in the world&apos;s largest open source celebration. Contribute to these featured repositories!
          </p>
          <Link
            href="/discover/hacktoberfest"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-600 to-pink-600 text-white px-6 py-3 rounded-lg font-medium hover:from-orange-700 hover:to-pink-700 transition-all duration-200"
          >
            View All Hacktoberfest Repos
            <ExternalLink className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {repos.map((repo) => (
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

        {repos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No Hacktoberfest repositories available at the moment.</p>
          </div>
        )}
      </div>
    </section>
  );
}
