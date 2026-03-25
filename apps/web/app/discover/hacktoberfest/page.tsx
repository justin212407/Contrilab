"use client";

import { useEffect, useState, useCallback } from "react";
import { HacktoberfestResponse, HacktoberfestRepo, HACKTOBERFEST_LANGUAGES } from "@repo/schemas";
import { SearchBar, FilterDropdown, RepoCard, HoverBorderGradient, cn } from "@repo/ui";
import { Star, Code, Search, ChevronDown } from "lucide-react";
import { useSession } from "../../lib/auth-client";
import Link from "next/link";

export default function HacktoberfestPage() {
  const { data: session, isPending } = useSession();
  const [repos, setRepos] = useState<HacktoberfestRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [appliedSearchQuery, setAppliedSearchQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("stars");
  const [minStars, setMinStars] = useState<number>(0);
  const [minForks, setMinForks] = useState<number>(0);
  const [tempMinStars, setTempMinStars] = useState<string>("");
  const [tempMinForks, setTempMinForks] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [hasNextPage, setHasNextPage] = useState(false);

  const fetchRepos = useCallback(
    async (page: number = 1, append: boolean = false) => {
      try {
        if (page === 1) {
          setLoading(true);
          setRepos([]);
        } else {
          setLoadingMore(true);
        }
        setError(null);

        // Build query params
        const params = new URLSearchParams({
          limit: "50",
          sort: sortBy,
          order: "desc",
          page: page.toString(),
        });

        if (appliedSearchQuery.trim()) {
          params.set("search", appliedSearchQuery.trim());
        }

        if (selectedLanguage !== "all") {
          params.set("language", selectedLanguage);
        }

        if (minStars > 0) {
          params.set("min_stars", minStars.toString());
        }

        if (minForks > 0) {
          params.set("min_forks", minForks.toString());
        }

        const response = await fetch(`/api/organizations/hacktoberfest?${params.toString()}`);

        if (!response.ok) {
          throw new Error("Failed to fetch Hacktoberfest repositories");
        }

        const data: HacktoberfestResponse = await response.json();

        if (append) {
          setRepos((prev) => [...prev, ...(data.repositories || [])]);
        } else {
          setRepos(data.repositories || []);
        }

        setTotalCount(data.total_count || 0);
        setHasNextPage(data.has_next_page || false);
        setCurrentPage(page);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [appliedSearchQuery, selectedLanguage, sortBy, minStars, minForks]
  );

  useEffect(() => {
    setCurrentPage(1);
    fetchRepos(1, false);
  }, [fetchRepos]);

  const applyFilters = () => {
    const stars = parseInt(tempMinStars) || 0;
    const forks = parseInt(tempMinForks) || 0;
    setMinStars(stars);
    setMinForks(forks);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      applyFilters();
    }
  };

  const handleLoadMore = () => {
    fetchRepos(currentPage + 1, true);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchSubmit = () => {
    setAppliedSearchQuery(searchQuery);
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearchSubmit();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-20">
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">🎃 Hacktoberfest 2025</h1>
              <p className="text-gray-300 mb-6">Loading Hacktoberfest repositories...</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="h-[146px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg animate-pulse"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-20">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">🎃 Hacktoberfest 2025</h1>
            <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-6">
              <p className="text-red-400">Error loading Hacktoberfest repositories: {error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Authentication check
  if (isPending) {
    return (
      <div className="min-h-screen bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-20">
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">🎃 Hacktoberfest 2025</h1>
              <p className="text-gray-300 mb-6">Checking authentication...</p>
            </div>
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-400"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-20">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">🎃 Hacktoberfest 2025</h1>
              <p className="text-gray-300 mb-8">
                Please sign in to discover repositories participating in Hacktoberfest 2025!
              </p>

              <div className="bg-gradient-to-r from-emerald-400/20 via-teal-500/20 to-cyan-600/20 border border-emerald-400/30 rounded-xl p-8 max-w-md mx-auto">
                <div className="text-6xl mb-4">🔐</div>
                <h2 className="text-xl font-semibold text-white mb-4">Authentication Required</h2>
                <p className="text-gray-300 mb-6">
                  Join the Contrilab community to explore amazing Hacktoberfest repositories and start contributing!
                </p>
                <Link
                  href="/auth/signin"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-600 text-black px-6 py-3 rounded-lg font-medium hover:from-emerald-500 hover:via-teal-600 hover:to-cyan-700 transition-all duration-200"
                >
                  Sign In to Continue
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black" style={{ scrollBehavior: "auto" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-20" style={{ position: "relative" }}>
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">🎃 Hacktoberfest 2025</h1>
            <p className="text-gray-300 mb-6">
              Discover repositories participating in Hacktoberfest 2025. Contribute to open source and earn rewards!
            </p>

            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center mb-6">
              <div className="relative flex-1 max-w-2xl">
                <SearchBar
                  placeholder="Search GitHub repositories with hacktoberfest topic... (Press Enter to search)"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onKeyPress={handleSearchKeyPress}
                  onSearch={handleSearchSubmit}
                  containerClassName="w-full"
                  showSearchButton={true}
                />
              </div>

              <div className="flex flex-wrap gap-2 min-h-[40px] items-center" style={{ scrollBehavior: "auto" }}>
                <div className="relative">
                  <FilterDropdown
                    label="Language"
                    groups={[
                      {
                        label: "Languages",
                        options: [
                          { value: "all", label: "All Languages" },
                          ...HACKTOBERFEST_LANGUAGES.map((lang) => ({ value: lang.value, label: lang.label })),
                        ],
                      },
                    ]}
                    selectedLanguage={selectedLanguage}
                    onSelect={setSelectedLanguage}
                    icon={<Code className="h-4 w-4" />}
                    className="w-40"
                  />
                </div>

                <div className="relative">
                  <FilterDropdown
                    label="Sort"
                    groups={[
                      {
                        label: "Sort by",
                        options: [
                          { value: "stars", label: "Stars" },
                          { value: "forks", label: "Forks" },
                          { value: "updated", label: "Updated" },
                        ],
                      },
                    ]}
                    selectedCategory={sortBy}
                    onSelect={setSortBy}
                    icon={<Star className="h-4 w-4" />}
                    className="w-32"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-300">Min Stars:</label>
                <input
                  type="number"
                  min="0"
                  placeholder="e.g. 100"
                  value={tempMinStars}
                  onChange={(e) => setTempMinStars(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-24 px-2 py-1 text-sm bg-gray-800 border border-gray-600 rounded text-white placeholder-gray-400"
                />
              </div>

              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-300">Min Forks:</label>
                <input
                  type="number"
                  min="0"
                  placeholder="e.g. 10"
                  value={tempMinForks}
                  onChange={(e) => setTempMinForks(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-24 px-2 py-1 text-sm bg-gray-800 border border-gray-600 rounded text-white placeholder-gray-400"
                />
              </div>

              <HoverBorderGradient
                containerClassName="rounded-lg"
                as="button"
                className="bg-black text-white flex items-center space-x-2 px-4 py-2"
                onClick={applyFilters}
              >
                <Search className="h-4 w-4" />
                <span>Apply Filters</span>
              </HoverBorderGradient>

              {(minStars > 0 || minForks > 0) && (
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <span>Active filters:</span>
                  {minStars > 0 && <span className="bg-gray-700 px-2 py-1 rounded">Stars ≥ {minStars}</span>}
                  {minForks > 0 && <span className="bg-gray-700 px-2 py-1 rounded">Forks ≥ {minForks}</span>}
                </div>
              )}
            </div>
          </div>

          <div className="mb-6 flex items-center justify-between">
            <p className="text-gray-300">
              {repos.length} of {totalCount.toLocaleString()} repositories
              {appliedSearchQuery.trim() && ` matching "${appliedSearchQuery}"`}
            </p>
            {repos.length > 0 && <p className="text-sm text-gray-400">Page {currentPage}</p>}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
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

          {/* Show More Button */}
          {hasNextPage && !loading && (
            <div className="text-center mb-8">
              <HoverBorderGradient
                containerClassName="rounded-lg"
                as="button"
                className={cn(
                  "bg-black text-white flex items-center space-x-2 px-8 py-3",
                  loadingMore && "opacity-50 cursor-not-allowed"
                )}
                onClick={loadingMore ? undefined : handleLoadMore}
              >
                {loadingMore ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Loading more...</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-4 w-4" />
                    <span>Show More Repositories</span>
                  </>
                )}
              </HoverBorderGradient>
            </div>
          )}

          {repos.length === 0 && !loading && (
            <div className="text-center py-12">
              <p className="text-gray-400">
                {appliedSearchQuery.trim()
                  ? `No repositories found matching "${appliedSearchQuery}" with hacktoberfest topic.`
                  : "No Hacktoberfest repositories found matching your criteria."}
              </p>
              {appliedSearchQuery.trim() && (
                <p className="text-gray-500 mt-2 text-sm">Try adjusting your search terms or filters</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
