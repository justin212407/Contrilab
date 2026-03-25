"use client";

import { useState, useMemo } from "react";
import { z } from "zod";
import { githubPullRequestSchema } from "@repo/schemas";
import { Badge } from "../shad/ui/badge";
import { Button } from "../shad/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../shad/ui/select";
import { HoverBorderGradient } from "../shad/ui/hover-border-gradient";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../shad/ui/tabs";
import { ResultCard } from "../shad/ui/result-card";
import { cn } from "../lib/utils";

// Filter and sort schemas
const filterStateSchema = z.enum(["all", "open", "merged"]);
const sortBySchema = z.enum(["created_at", "lines_changed", "stargazers"]);

type PullRequest = z.infer<typeof githubPullRequestSchema>;
type FilterState = z.infer<typeof filterStateSchema>;
type SortBy = z.infer<typeof sortBySchema>;

interface ProofOfWorkProps {
  pullRequests: PullRequest[];
  className?: string;
}

const stateColors = {
  open: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  merged: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
} as const;

const stateIcons = {
  open: "●",
  merged: "◆",
} as const;

export function ProofOfWork({ pullRequests, className }: ProofOfWorkProps) {
  const [filter, setFilter] = useState<FilterState>("all");
  const [sortBy, setSortBy] = useState<SortBy>("created_at");
  const [showAll, setShowAll] = useState(false);

  const processedPRs = useMemo(() => {
    let filtered = pullRequests.filter((pr) => pr.state !== "closed");

    if (filter !== "all") {
      filtered = filtered.filter((pr) => pr.state === filter);
    }

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "created_at":
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        case "lines_changed": {
          const aLines = (a.additions || 0) + (a.deletions || 0);
          const bLines = (b.additions || 0) + (b.deletions || 0);
          return bLines - aLines;
        }
        case "stargazers":
          return b.repository.stargazers_count - a.repository.stargazers_count;
        default:
          return 0;
      }
    });

    return sorted;
  }, [pullRequests, filter, sortBy]);

  const counts = useMemo(() => {
    const nonClosedPRs = pullRequests.filter((pr) => pr.state !== "closed");
    return {
      all: nonClosedPRs.length,
      open: pullRequests.filter((pr) => pr.state === "open").length,
      merged: pullRequests.filter((pr) => pr.state === "merged").length,
    };
  }, [pullRequests]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getChangesSummary = (pr: PullRequest) => {
    if (pr.additions !== undefined && pr.deletions !== undefined) {
      return `+${pr.additions} -${pr.deletions}`;
    }
    return null;
  };

  const formatRepoName = (fullName: string) => {
    const parts = fullName.split("/");
    return parts.length > 1 ? parts[1] : fullName;
  };

  const convertPRToResultCard = (pr: PullRequest) => {
    const ownerLogin = pr.repository.full_name.split("/")[0] || "unknown";
    const repoName = formatRepoName(pr.repository.full_name) || pr.repository.name;

    return {
      name: repoName,
      full_name: pr.repository.full_name,
      description: pr.title + (pr.repository.description ? ` - ${pr.repository.description}` : ""),
      html_url: pr.repository.html_url,
      stargazers_count: pr.repository.stargazers_count,
      language: pr.repository.language,
      topics: [],
      owner: {
        login: ownerLogin,
        avatar_url: pr.user.avatar_url,
      },
      showButton: false, // Hide button for profile page only
    };
  };

  const handleFilterChange = (newFilter: string) => {
    const parsedFilter = filterStateSchema.parse(newFilter);
    setFilter(parsedFilter);
    setShowAll(false);
  };

  const handleSortChange = (newSort: string) => {
    const parsedSort = sortBySchema.parse(newSort);
    setSortBy(parsedSort);
  };

  return (
    <div className={cn("space-y-4 px-4 sm:px-0", className)}>
      <div className="text-center md:text-left">
        <h2 className="text-xl md:text-2xl font-bold">Proof of Work</h2>
      </div>

      <div className="flex flex-col sm:flex-row sm:justify-end mb-6 gap-2">
        <div className="flex items-center gap-2 justify-center sm:justify-end">
          <span className="text-sm text-gray-300">Sort by:</span>
          <HoverBorderGradient as="div" containerClassName="w-full sm:w-40" className="!text-white">
            <Select value={sortBy} onValueChange={handleSortChange}>
              <SelectTrigger className="w-full border-0 bg-transparent focus:ring-0 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-black border-[#01796E]/50">
                <SelectItem value="created_at" className="hover:bg-[#01796E]/10 focus:bg-[#01796E]/10 text-white">
                  Date Created
                </SelectItem>
                <SelectItem value="lines_changed" className="hover:bg-[#01796E]/10 focus:bg-[#01796E]/10 text-white">
                  Lines Changed
                </SelectItem>
                <SelectItem value="stargazers" className="hover:bg-[#01796E]/10 focus:bg-[#01796E]/10 text-white">
                  Repository Stars
                </SelectItem>
              </SelectContent>
            </Select>
          </HoverBorderGradient>
        </div>
      </div>

      <Tabs value={filter} onValueChange={handleFilterChange} className="w-full">
        <div className="flex justify-center mb-6 sm:mb-8 px-4">
          <HoverBorderGradient containerClassName="h-auto w-full sm:w-auto max-w-4xl" as="div">
            <TabsList className="grid w-full grid-cols-3 bg-black/80 border border-teal-500/20 max-w-4xl min-h-[44px] sm:min-h-[48px]">
              <TabsTrigger
                value="all"
                className="flex items-center justify-center space-x-1 sm:space-x-2 data-[state=active]:bg-teal-500/20 data-[state=active]:text-teal-300 text-xs sm:text-sm px-2 sm:px-4"
              >
                <span className="hidden sm:inline whitespace-nowrap">All ({counts.all})</span>
                <span className="sm:hidden">All</span>
              </TabsTrigger>
              <TabsTrigger
                value="open"
                className="flex items-center justify-center space-x-1 sm:space-x-2 data-[state=active]:bg-teal-500/20 data-[state=active]:text-teal-300 text-xs sm:text-sm px-2 sm:px-4"
              >
                <span className="hidden sm:inline whitespace-nowrap">Open ({counts.open})</span>
                <span className="sm:hidden">Open</span>
              </TabsTrigger>
              <TabsTrigger
                value="merged"
                className="flex items-center justify-center space-x-1 sm:space-x-2 data-[state=active]:bg-teal-500/20 data-[state=active]:text-teal-300 text-xs sm:text-sm px-2 sm:px-4"
              >
                <span className="hidden sm:inline whitespace-nowrap">Merged ({counts.merged})</span>
                <span className="sm:hidden">Merged</span>
              </TabsTrigger>
            </TabsList>
          </HoverBorderGradient>
        </div>

        {(["all", "open", "merged"] as FilterState[]).map((tabValue) => {
          const filteredPRs = processedPRs.filter((pr) => tabValue === "all" || pr.state === tabValue);
          const displayPRs = showAll ? filteredPRs : filteredPRs.slice(0, 20);

          return (
            <TabsContent key={tabValue} value={tabValue} className="space-y-4 mt-4">
              <div className="space-y-3 sm:space-y-4">
                {displayPRs.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>No {tabValue === "all" ? "" : tabValue} pull requests found.</p>
                  </div>
                ) : (
                  displayPRs.map((pr, index) => {
                    const cardData = convertPRToResultCard(pr);
                    return (
                      <div
                        key={`${pr.repository.full_name}-${pr.number}-${index}`}
                        className="relative cursor-pointer transition-transform hover:scale-[1.02]"
                        onClick={() => window.open(pr.html_url, "_blank")}
                      >
                        <ResultCard {...cardData} />
                        <div className="absolute top-4 right-4 hidden sm:flex items-center gap-2 z-20 py-10">
                          <Badge className={cn("text-xs", stateColors[pr.state as keyof typeof stateColors])}>
                            <span className="mr-1">{stateIcons[pr.state as keyof typeof stateIcons]}</span>
                            {pr.state === "merged" ? "Merged" : "Open"}
                          </Badge>
                        </div>

                        <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-sm rounded-lg p-3 text-xs text-gray-300 z-20">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <span className="font-medium">#{pr.number}</span>
                              <span className="text-gray-400">•</span>
                              <span>Created {formatDate(pr.created_at)}</span>
                              {pr.merged_at && (
                                <>
                                  <span className="text-gray-400">•</span>
                                  <span>Merged {formatDate(pr.merged_at)}</span>
                                </>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-xs">
                              {getChangesSummary(pr) && (
                                <Badge variant="outline" className="text-xs border-gray-500 bg-gray-800/50">
                                  {getChangesSummary(pr)}
                                </Badge>
                              )}
                              {pr.changed_files && <span className="text-gray-400">{pr.changed_files} files</span>}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {filteredPRs.length > 20 && !showAll && (
                <div className="text-center">
                  <Button variant="outline" onClick={() => setShowAll(true)} className="px-6">
                    Show all {filteredPRs.length} {tabValue === "all" ? "" : tabValue} PRs
                  </Button>
                </div>
              )}

              {filteredPRs.length > 0 && (
                <div className="text-center text-sm text-muted-foreground">
                  Showing {displayPRs.length} of {filteredPRs.length} {tabValue === "all" ? "" : tabValue} pull requests
                  {sortBy !== "created_at" && (
                    <span className="ml-2">
                      • Sorted by{" "}
                      {sortBy === "lines_changed"
                        ? "lines changed"
                        : sortBy === "stargazers"
                          ? "repository stars"
                          : "date"}
                    </span>
                  )}
                </div>
              )}
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
