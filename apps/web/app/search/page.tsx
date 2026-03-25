"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { SearchBar, Spotlight, cn, ResultCard, HoverBorderGradient, LoaderOne, LoaderTwo } from "@repo/ui";
import { ArrowRight } from "lucide-react";

interface SearchResult {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  topics: string[];
  owner: {
    login: string;
    avatar_url: string;
  };
  updated_at: string;
  relevance_score: number;
  match_type: "exact_name" | "name_contains" | "description_contains" | "topics_contains";
}

interface SearchResponse {
  repositories: SearchResult[];
  total: number;
  query: string;
}

const searchSuggestions = [
  "Explore Python libraries to build CLI tools",
  "Add a dark mode toggle to your website",
  "Discover React components for data tables",
  "Terminal-based markdown editors worth checking out",
  "jsonschema",
  "machine learning frameworks",
  "web scraping tools",
  "API documentation generators",
];

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [displayedResults, setDisplayedResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const RESULTS_PER_PAGE = 20;

  useEffect(() => {
    const initialQuery = searchParams.get("q");
    if (initialQuery) {
      setQuery(initialQuery);
      performSearch(initialQuery);
    }
  }, [searchParams]);

  const performSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      setDisplayedResults([]);
      setHasSearched(false);
      setCurrentPage(1);
      return;
    }

    setIsLoading(true);
    setHasSearched(true);
    setCurrentPage(1);

    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}&limit=50`);
      const data: SearchResponse = await response.json();
      const newResults = data.repositories || [];
      setResults(newResults);
      setDisplayedResults(newResults.slice(0, RESULTS_PER_PAGE));
    } catch (error) {
      console.error("Search failed:", error);
      setResults([]);
      setDisplayedResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    const nextPage = currentPage + 1;
    const startIndex = currentPage * RESULTS_PER_PAGE;
    const endIndex = nextPage * RESULTS_PER_PAGE;
    const moreResults = results.slice(startIndex, endIndex);

    setTimeout(() => {
      setDisplayedResults((prev) => [...prev, ...moreResults]);
      setCurrentPage(nextPage);
      setIsLoadingMore(false);
    }, 500);
  };

  const hasMoreResults = displayedResults.length < results.length;

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
    router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    performSearch(searchQuery);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch(query);
    }
  };

  const limitToWords = (text: string | null, maxWords: number = 100): string => {
    if (!text) return "";

    const words = text.split(" ").filter((word) => word.trim().length > 0);
    const limitedWords = words.slice(0, maxWords);

    return limitedWords.join(" ");
  };

  return (
    <div className="relative overflow-x-hidden">
      <div className="fixed inset-0 bg-black -z-10" />
      <div className="fixed inset-0 -top-24 overflow-hidden">
        <Spotlight
          translateY={-200}
          width={800}
          height={1600}
          smallWidth={300}
          duration={8}
          xOffset={120}
          gradientFirst="radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(174, 100%, 70%, .05) 0, hsla(174, 80%, 55%, .012) 50%, hsla(174, 60%, 40%, 0) 80%)"
          gradientSecond="radial-gradient(50% 50% at 50% 50%, hsla(174, 90%, 65%, .035) 0, hsla(174, 70%, 50%, .012) 80%, transparent 100%)"
          gradientThird="radial-gradient(50% 50% at 50% 50%, hsla(174, 80%, 60%, .025) 0, hsla(174, 60%, 45%, .008) 80%, transparent 100%)"
        />
      </div>

      {!hasSearched ? (
        <div className="relative min-h-[30vh]">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 flex items-center justify-center min-h-[40vh]">
            <div className="text-center space-y-6">
              <h1 className="text-5xl md:text-6xl font-italics text-white leading-tight mb-3">
                Search Open Source
                <span className="block ">Projects</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Discover thousands of open source repositories across different languages and topics. Find your next
                contribution opportunity.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative min-h-[10vh]">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 flex items-center justify-center">
            <div className="text-center space-y-4 w-full">
              <h1 className="text-3xl md:text-4xl font-bold text-white">Search Results</h1>
            </div>
          </div>
        </div>
      )}

      <main className="content-container section-spacing relative">
        {!hasSearched ? (
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="space-y-8">
              <SearchBar
                placeholder="e.g., machine learning libraries, jsonschema, CLI tools..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyPress}
                onSearch={() => handleSearch(query)}
                showSearchButton={true}
              />
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-lg font-medium text-foreground mb-2">Search suggestions</h3>
                  <p className="text-sm text-muted-foreground">
                    Discover interesting projects across different technologies
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
                  {searchSuggestions.map((suggestion, index) => (
                    <HoverBorderGradient
                      key={index}
                      as="button"
                      onClick={() => handleSearch(suggestion)}
                      className="!text-card-foreground text-left p-4 group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{suggestion}</span>
                        <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-[#01796E] transition-colors" />
                      </div>
                    </HoverBorderGradient>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="space-y-8">
              <div className="max-w-2xl mx-auto">
                <SearchBar
                  placeholder="Search repositories..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyPress}
                  onSearch={() => handleSearch(query)}
                  showSearchButton={true}
                  searchButtonText={isLoading ? "..." : "Search"}
                />
              </div>

              {displayedResults.length > 0 && (
                <div className="text-sm text-muted-foreground">
                  Showing {displayedResults.length} of {results.length} repositories for &quot;{query}&quot;
                </div>
              )}

              {isLoading ? (
                <div className="flex justify-center items-center py-12">
                  <LoaderOne />
                </div>
              ) : displayedResults.length > 0 ? (
                <div className="space-y-4">
                  {displayedResults.map((repo) => {
                    const limitedDescription = limitToWords(repo.description, 100);

                    return (
                      <ResultCard
                        key={repo.id}
                        name={repo.name}
                        full_name={`${repo.owner.login}/${repo.name}`}
                        description={limitedDescription}
                        html_url={repo.html_url}
                        stargazers_count={repo.stargazers_count}
                        language={repo.language}
                        topics={repo.topics}
                        owner={repo.owner}
                      />
                    );
                  })}

                  {hasMoreResults && (
                    <div className="flex justify-center pt-8">
                      <HoverBorderGradient
                        as="button"
                        onClick={isLoadingMore ? undefined : handleLoadMore}
                        className={cn(
                          "!bg-black/40 hover:!bg-black/60 !px-8 !py-3 transition-opacity",
                          isLoadingMore ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                        )}
                      >
                        <span className="text-white font-medium flex items-center">
                          {isLoadingMore ? (
                            <>
                              <LoaderTwo />
                              <span className="ml-2">Loading more...</span>
                            </>
                          ) : (
                            `Load more (${results.length - displayedResults.length} remaining)`
                          )}
                        </span>
                      </HoverBorderGradient>
                    </div>
                  )}
                </div>
              ) : hasSearched && !isLoading ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No repositories found for &quot;{query}&quot;</p>
                  <p className="text-sm text-muted-foreground mt-2">Try different keywords or check your spelling</p>
                </div>
              ) : null}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <LoaderOne />
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
