"use client";

import React from "react";
import { SearchBar } from "../shad/ui/search-bar";
import { FilterDropdown } from "./FilterDropdown";
import { RepoCard } from "../shad/ui/repo-card";
import { OrgCard } from "../shad/ui/org-card";
import { Filter } from "lucide-react";
import { useDiscoverPage, DiscoverPageConfig } from "../hooks/useDiscoverPage";

interface DiscoverPageTemplateProps<T> {
  title: string;
  description: string;
  config: DiscoverPageConfig<T>;
  renderCard: (item: unknown, index: number) => React.ReactNode;
  searchPlaceholder?: string;
  gridClassName?: string;
  showFilters?: boolean;
  emptyStateMessage?: string;
}

export function DiscoverPageTemplate<T>({
  title,
  description,
  config,
  renderCard,
  searchPlaceholder = "Search...",
  gridClassName = "grid grid-cols-1 lg:grid-cols-2 gap-6",
  showFilters = true,
  emptyStateMessage = "No results found matching your search.",
}: DiscoverPageTemplateProps<T>) {
  const {
    loading,
    error,
    searchQuery,
    filteredData,
    selectedLanguage,
    selectedCategory,
    selectedLastUpdated,
    setSearchQuery,
    setSelectedLanguage,
    setSelectedCategory,
    setSelectedLastUpdated,
  } = useDiscoverPage(config);

  // Extract items array from filtered data
  const items = React.useMemo((): unknown[] => {
    if (!filteredData) return [];
    if (config.dataKey) {
      const result = (filteredData as Record<string, unknown>)[config.dataKey];
      return Array.isArray(result) ? result : [];
    }
    return Array.isArray(filteredData) ? filteredData : [];
  }, [filteredData, config.dataKey]);

  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-20">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{title}</h1>
            <p className="text-gray-300 mb-6">{description}</p>

            {showFilters && (
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <SearchBar
                  placeholder={searchPlaceholder}
                  value={searchQuery}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                  containerClassName="flex-1 max-w-2xl"
                  showSearchButton={false}
                />
                <FilterDropdown
                  label="Filter results"
                  groups={[]}
                  selectedLanguage={selectedLanguage}
                  selectedCategory={selectedCategory}
                  selectedLastUpdated={selectedLastUpdated}
                  onSelect={() => {}}
                  onLanguageSelect={setSelectedLanguage}
                  onCategorySelect={setSelectedCategory}
                  onLastUpdatedSelect={setSelectedLastUpdated}
                  enableNested={true}
                  icon={<Filter className="h-4 w-4" />}
                  className="w-full sm:w-48"
                />
              </div>
            )}
          </div>

          {loading ? (
            <div className={gridClassName}>
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="h-[146px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg animate-pulse"
                />
              ))}
            </div>
          ) : error ? (
            <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-6">
              <p className="text-red-400">Error loading data: {error}</p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <p className="text-gray-300">{items.length} results found</p>
              </div>

              <div className={gridClassName}>
                {" "}
                {items.map((item: unknown, index: number) => renderCard(item, index))}
              </div>

              {items.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-400">{emptyStateMessage}</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// Predefined card renderers
export const renderRepoCard = (repo: unknown, index: number) => {
  const r = repo as Record<string, unknown>;
  const ownerLogin = (r.full_name as string)?.split("/")[0] || "unknown";
  return (
    <div key={(r.id as string) || index} className="flex flex-col">
      <RepoCard
        name={r.name as string}
        full_name={r.full_name as string}
        description={r.description as string}
        html_url={r.html_url as string}
        stargazers_count={r.stargazers_count as number}
        language={r.language as string}
        topics={(r.topics as string[]) || []}
        updated_at={r.updated_at as string}
        owner={{
          login: ownerLogin,
          avatar_url: `https://github.com/${ownerLogin}.png`,
        }}
      />
    </div>
  );
};

export const renderOrgCard = (org: unknown, index: number) => {
  const o = org as Record<string, unknown>;
  return (
    <div key={(o.id as string) || (o.name as string) || index} className="flex flex-col">
      <OrgCard
        name={o.name as string}
        description={o.description as string}
        html_url={(o.html_url as string) || (o.url as string) || ""}
        stargazers_count={0}
        language={(o.category as string) || ""}
        topics={(o.tags as string[]) || (o.topics as string[]) || []}
        owner={{ login: "", avatar_url: "" }}
        full_name={o.name as string}
        category={o.category as string}
      />
    </div>
  );
};
