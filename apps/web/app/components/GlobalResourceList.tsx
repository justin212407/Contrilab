"use client";

import { useState, useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  HoverBorderGradient,
  SearchBar,
  HoverEffect,
} from "@repo/ui";
import { Filter } from "lucide-react";
import { type Resource, type Tag } from "@repo/schemas";

interface GlobalResourceListProps {
  resources: Resource[];
  availableTags: Tag[];
  onSearch: (query: string) => void;
  onFilterByTag: (tag: string | null) => void;
  onSortChange: (sortBy: string) => void;
  onVote: (resourceId: string, voteType: "UPVOTE" | "DOWNVOTE") => void;
  onBookmark: (resourceId: string) => void;
  onAuthorClick: (authorName: string) => void;
  isLoading?: boolean;
  currentSort?: string;
}

export function GlobalResourceList({
  resources,
  availableTags,
  onSearch,
  onFilterByTag,
  onSortChange,
  onVote,
  onBookmark,
  onAuthorClick,
  isLoading = false,
  currentSort = "votes",
}: GlobalResourceListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const [bookmarkStates, setBookmarkStates] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const newBookmarkStates: Record<string, boolean> = {};
    resources.forEach((resource) => {
      if (!(resource.id in bookmarkStates)) {
        newBookmarkStates[resource.id] = resource.isBookmarked || false;
      }
    });
    if (Object.keys(newBookmarkStates).length > 0) {
      setBookmarkStates((prev) => ({ ...prev, ...newBookmarkStates }));
    }
  }, [resources, bookmarkStates]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    onSearch(query);
  };

  const handleTagFilter = (tag: string | null) => {
    setSelectedTag(tag);
    onFilterByTag(tag);
  };

  const handleVote = (resourceId: string, voteType: "UPVOTE" | "DOWNVOTE") => {
    onVote(resourceId, voteType);
  };

  const handleBookmark = (resourceId: string) => {
    setBookmarkStates((prev) => ({
      ...prev,
      [resourceId]: !prev[resourceId],
    }));
    onBookmark(resourceId);
  };
  const transformedResources = resources.map((resource) => ({
    id: resource.id,
    title: resource.title,
    description: resource.description || "",
    link: resource.url,
    tags: resource.tags,
    createdAt: resource.createdAt,
    user: resource.user,
    upvotes: resource.upvotes,
    downvotes: resource.downvotes,
    userVote: resource.userVote,
    isBookmarked: bookmarkStates[resource.id] ?? resource.isBookmarked ?? false,
  }));

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row gap-4 max-w-6xl mx-auto items-center">
        <div className="flex-1 w-full min-w-0">
          <SearchBar
            placeholder="Search all resources..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            onSearch={() => {}}
            showSearchButton={false}
            containerClassName="w-full max-w-none"
          />
        </div>

        <div className="flex gap-2 flex-shrink-0">
          <HoverBorderGradient
            as="div"
            containerClassName="w-[140px]"
            className="!bg-black !text-white dark:!bg-black dark:!text-white"
          >
            <Select value={currentSort} onValueChange={onSortChange}>
              <SelectTrigger className="w-full border-0 bg-transparent focus:ring-0 text-white">
                <SelectValue placeholder="Sort by" className="text-white" />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-black border-[#01796E]">
                <SelectItem value="votes" className="hover:bg-[#01796E]/10 focus:bg-[#01796E]/10">
                  Most Voted
                </SelectItem>
                <SelectItem value="recent" className="hover:bg-[#01796E]/10 focus:bg-[#01796E]/10">
                  Most Recent
                </SelectItem>
                <SelectItem value="oldest" className="hover:bg-[#01796E]/10 focus:bg-[#01796E]/10">
                  Oldest First
                </SelectItem>
              </SelectContent>
            </Select>
          </HoverBorderGradient>

          <HoverBorderGradient
            as="div"
            containerClassName="w-[160px]"
            className="!bg-black !text-white dark:!bg-black dark:!text-white"
          >
            <Select
              value={selectedTag || "all"}
              onValueChange={(value) => handleTagFilter(value === "all" ? null : value)}
            >
              <SelectTrigger className="w-full border-0 bg-transparent focus:ring-0 text-white">
                <Filter className="h-4 w-4 mr-2 text-white" />
                <SelectValue placeholder="Filter by tag" className="text-white" />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-black border-[#01796E]">
                <SelectItem value="all" className="hover:bg-[#01796E]/10 focus:bg-[#01796E]/10">
                  All Tags
                </SelectItem>
                {availableTags.map((tag) => (
                  <SelectItem key={tag.id} value={tag.name} className="hover:bg-[#01796E]/10 focus:bg-[#01796E]/10">
                    {tag.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </HoverBorderGradient>
        </div>
      </div>

      <div className="text-sm text-muted-foreground">
        {isLoading
          ? "Loading resources..."
          : `${transformedResources.length} resource${transformedResources.length !== 1 ? "s" : ""} found`}
      </div>

      {isLoading ? (
        <div className="text-center py-16">
          <div className="text-muted-foreground">Loading resources...</div>
        </div>
      ) : transformedResources.length === 0 ? (
        <HoverBorderGradient containerClassName="w-full" className="!text-card-foreground p-0 rounded-xl">
          <div className="flex flex-col items-center justify-center py-16 px-6">
            <div className="text-center space-y-4">
              <h3 className="text-lg font-semibold">No resources found</h3>
              <p className="text-muted-foreground leading-relaxed">
                {searchQuery || selectedTag
                  ? "Try adjusting your search or filter criteria"
                  : "No global resources available yet"}
              </p>
            </div>
          </div>
        </HoverBorderGradient>
      ) : (
        <HoverEffect
          items={transformedResources}
          onTagClick={handleTagFilter}
          onVote={handleVote}
          onBookmark={handleBookmark}
          onAuthorClick={onAuthorClick}
          showVoting={true}
          showBookmark={true}
          className="py-0"
        />
      )}
    </div>
  );
}
