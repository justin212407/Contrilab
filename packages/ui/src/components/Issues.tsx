"use client";

import { useState, useMemo } from "react";
import { z } from "zod";
import { githubIssueSchema } from "@repo/schemas";
import { Button } from "../shad/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../shad/ui/select";
import { HoverBorderGradient } from "../shad/ui/hover-border-gradient";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../shad/ui/tabs";
import { IssueCard } from "./IssueCard";
import { cn } from "../lib/utils";

const filterStateSchema = z.enum(["all", "open", "closed"]);
const sortBySchema = z.enum(["created_at", "updated_at", "comments"]);

type Issue = z.infer<typeof githubIssueSchema>;
type FilterState = z.infer<typeof filterStateSchema>;
type SortBy = z.infer<typeof sortBySchema>;

interface IssuesProps {
  issues: Issue[];
  owner: string;
  repo: string;
  className?: string;
}

export function Issues({ issues, owner, repo, className }: IssuesProps) {
  const [filter, setFilter] = useState<FilterState>("all");
  const [sortBy, setSortBy] = useState<SortBy>("created_at");
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [visibleCount, setVisibleCount] = useState<Record<FilterState, number>>({
    all: 15,
    open: 15,
    closed: 15,
  });

  const availableTags = useMemo(() => {
    const tagSet = new Set<string>();
    issues.forEach((issue) => {
      issue.labels.forEach((label) => {
        tagSet.add(label.name);
      });
    });
    return Array.from(tagSet).sort();
  }, [issues]);

  const processedIssues = useMemo(() => {
    let filtered = issues;
    if (selectedTag !== "all") {
      filtered = issues.filter((issue) => issue.labels.some((label) => label.name === selectedTag));
    }

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "created_at":
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        case "updated_at":
          return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
        case "comments":
          return b.comments - a.comments;
        default:
          return 0;
      }
    });

    return sorted;
  }, [issues, sortBy, selectedTag]);

  const counts = useMemo(() => {
    return {
      all: processedIssues.length,
      open: processedIssues.filter((issue) => issue.state === "open").length,
      closed: processedIssues.filter((issue) => issue.state === "closed").length,
    };
  }, [processedIssues]);

  const handleFilterChange = (newFilter: string) => {
    const parsedFilter = filterStateSchema.parse(newFilter);
    setFilter(parsedFilter);
    setVisibleCount({
      all: 15,
      open: 15,
      closed: 15,
    });
  };

  const loadMoreIssues = (tabValue: FilterState) => {
    setVisibleCount((prev) => ({
      ...prev,
      [tabValue]: prev[tabValue] + 15,
    }));
  };

  const handleSortChange = (newSort: string) => {
    const parsedSort = sortBySchema.parse(newSort);
    setSortBy(parsedSort);
  };

  const handleTagFilterChange = (tag: string) => {
    setSelectedTag(tag);
    setVisibleCount({
      all: 15,
      open: 15,
      closed: 15,
    });
  };

  if (issues.length === 0) {
    return (
      <div className={cn("space-y-4 px-2 sm:px-4 lg:px-0", className)}>
        <div className="text-center md:text-left">
          <h2 className="text-xl sm:text-2xl md:text-2xl font-bold">Issues</h2>
        </div>
        <div className="text-center py-8 sm:py-12 text-muted-foreground">
          <p className="text-sm sm:text-base">No issues found for this repository.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("space-y-4 px-2 sm:px-4 lg:px-0", className)}>
      <div className="text-center md:text-left">
        <h2 className="text-xl sm:text-2xl md:text-2xl font-bold">Issues</h2>
      </div>

      <div className="flex flex-col gap-3 sm:gap-4 mb-6">
        <div className="flex flex-col sm:flex-row sm:justify-end gap-3 sm:gap-4">
          <div className="flex flex-col xs:flex-row items-start xs:items-center gap-2 xs:gap-3">
            <span className="text-sm text-gray-300 whitespace-nowrap">Filter by tag:</span>
            <HoverBorderGradient as="div" containerClassName="w-full xs:w-auto sm:w-48 md:w-52" className="!text-white">
              <Select value={selectedTag} onValueChange={handleTagFilterChange}>
                <SelectTrigger className="w-full border-0 bg-transparent focus:ring-0 text-white min-w-[180px]">
                  <SelectValue placeholder="All tags" />
                </SelectTrigger>
                <SelectContent className="bg-black border-[#01796E]/50 max-h-60 overflow-y-auto">
                  <SelectItem value="all" className="hover:bg-[#01796E]/10 focus:bg-[#01796E]/10 text-white">
                    All tags
                  </SelectItem>
                  {availableTags.map((tag) => (
                    <SelectItem
                      key={tag}
                      value={tag}
                      className="hover:bg-[#01796E]/10 focus:bg-[#01796E]/10 text-white"
                    >
                      {tag}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </HoverBorderGradient>
          </div>
          <div className="flex flex-col xs:flex-row items-start xs:items-center gap-2 xs:gap-3">
            <span className="text-sm text-gray-300 whitespace-nowrap">Sort by:</span>
            <HoverBorderGradient as="div" containerClassName="w-full xs:w-auto sm:w-40 md:w-44" className="!text-white">
              <Select value={sortBy} onValueChange={handleSortChange}>
                <SelectTrigger className="w-full border-0 bg-transparent focus:ring-0 text-white min-w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-black border-[#01796E]/50">
                  <SelectItem value="created_at" className="hover:bg-[#01796E]/10 focus:bg-[#01796E]/10 text-white">
                    Date Created
                  </SelectItem>
                  <SelectItem value="updated_at" className="hover:bg-[#01796E]/10 focus:bg-[#01796E]/10 text-white">
                    Last Updated
                  </SelectItem>
                  <SelectItem value="comments" className="hover:bg-[#01796E]/10 focus:bg-[#01796E]/10 text-white">
                    Most Comments
                  </SelectItem>
                </SelectContent>
              </Select>
            </HoverBorderGradient>
          </div>
        </div>
      </div>

      <Tabs value={filter} onValueChange={handleFilterChange} className="w-full">
        <div className="flex justify-center mb-6 sm:mb-8 px-2 sm:px-4">
          <HoverBorderGradient containerClassName="h-auto w-full sm:w-auto max-w-full sm:max-w-4xl" as="div">
            <TabsList className="grid w-full grid-cols-3 bg-black/80 border border-teal-500/20 min-h-[40px] xs:min-h-[44px] sm:min-h-[48px] max-w-full sm:max-w-4xl">
              <TabsTrigger
                value="all"
                className="flex items-center justify-center data-[state=active]:bg-teal-500/20 data-[state=active]:text-teal-300 text-xs xs:text-sm px-1 xs:px-2 sm:px-4 py-2"
              >
                <span className="hidden xs:inline whitespace-nowrap">All ({counts.all})</span>
                <span className="xs:hidden truncate">All</span>
              </TabsTrigger>
              <TabsTrigger
                value="open"
                className="flex items-center justify-center data-[state=active]:bg-teal-500/20 data-[state=active]:text-teal-300 text-xs xs:text-sm px-1 xs:px-2 sm:px-4 py-2"
              >
                <span className="hidden xs:inline whitespace-nowrap">Open ({counts.open})</span>
                <span className="xs:hidden truncate">Open</span>
              </TabsTrigger>
              <TabsTrigger
                value="closed"
                className="flex items-center justify-center data-[state=active]:bg-teal-500/20 data-[state=active]:text-teal-300 text-xs xs:text-sm px-1 xs:px-2 sm:px-4 py-2"
              >
                <span className="hidden xs:inline whitespace-nowrap">Closed ({counts.closed})</span>
                <span className="xs:hidden truncate">Closed</span>
              </TabsTrigger>
            </TabsList>
          </HoverBorderGradient>
        </div>

        {(["all", "open", "closed"] as FilterState[]).map((tabValue) => {
          const filteredIssues = processedIssues.filter((issue) => tabValue === "all" || issue.state === tabValue);
          const currentVisibleCount = visibleCount[tabValue];
          const displayIssues = filteredIssues.slice(0, currentVisibleCount);

          return (
            <TabsContent key={tabValue} value={tabValue} className="space-y-4 mt-4">
              <div className="grid gap-3 sm:gap-4 md:gap-4 lg:gap-5">
                {displayIssues.length === 0 ? (
                  <div className="text-center py-8 sm:py-12 text-muted-foreground">
                    <p className="text-sm sm:text-base">
                      No {tabValue === "all" ? "" : tabValue} issues found
                      {selectedTag !== "all" && (
                        <span>
                          {" "}
                          with tag <span className="text-[#01796E] font-medium">&quot;{selectedTag}&quot;</span>
                        </span>
                      )}
                      .
                    </p>
                  </div>
                ) : (
                  displayIssues.map((issue, index) => (
                    <IssueCard
                      key={`${issue.id}-${index}`}
                      issue={issue}
                      repoOwner={owner}
                      repoName={repo}
                      className="w-full"
                    />
                  ))
                )}
              </div>

              {filteredIssues.length > currentVisibleCount && (
                <div className="text-center pt-4">
                  <Button
                    variant="outline"
                    onClick={() => loadMoreIssues(tabValue)}
                    className="px-4 sm:px-6 py-2 text-sm sm:text-base"
                  >
                    <span className="hidden sm:inline">
                      Show more issues ({filteredIssues.length - currentVisibleCount} remaining)
                    </span>
                    <span className="sm:hidden">Show more ({filteredIssues.length - currentVisibleCount})</span>
                  </Button>
                </div>
              )}

              {filteredIssues.length > 0 && (
                <div className="text-center text-xs sm:text-sm text-muted-foreground px-2">
                  <div className="flex flex-col sm:flex-row sm:justify-center items-center gap-1 sm:gap-2">
                    <span>
                      Showing {displayIssues.length} of {filteredIssues.length} {tabValue === "all" ? "" : tabValue}{" "}
                      issues
                    </span>
                    {selectedTag !== "all" && (
                      <span className="flex items-center gap-1">
                        <span className="hidden sm:inline">•</span>
                        <span>
                          Filtered by tag: <span className="text-[#01796E] font-medium">{selectedTag}</span>
                        </span>
                      </span>
                    )}
                    {sortBy !== "created_at" && (
                      <span className="flex items-center gap-1">
                        <span className="hidden sm:inline">•</span>
                        <span>
                          Sorted by{" "}
                          {sortBy === "updated_at"
                            ? "last updated"
                            : sortBy === "comments"
                              ? "most comments"
                              : "date created"}
                        </span>
                      </span>
                    )}
                  </div>
                </div>
              )}
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
