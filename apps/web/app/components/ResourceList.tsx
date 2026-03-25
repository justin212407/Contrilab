"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  HoverBorderGradient,
  SearchBar,
} from "@repo/ui";
import { HoverEffect } from "@repo/ui";
import { Filter } from "lucide-react";
import { type Resource, type Tag } from "@repo/schemas";

interface ResourceListProps {
  resources: Resource[];
  availableTags: Tag[];
  onSearch: (query: string) => void;
  onFilterByTag: (tag: string | null) => void;
  isLoading?: boolean;
}

export function ResourceList({
  resources,
  availableTags,
  onSearch,
  onFilterByTag,
  isLoading = false,
}: ResourceListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    onSearch(query);
  };

  const handleTagFilter = (tag: string | null) => {
    setSelectedTag(tag);
    onFilterByTag(tag);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row gap-4 max-w-6xl mx-auto items-center">
        <div className="flex-1 w-full min-w-0">
          <SearchBar
            placeholder="Search resources..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            onSearch={() => {}}
            showSearchButton={false}
            containerClassName="w-full max-w-none"
          />
        </div>
        <HoverBorderGradient
          as="div"
          containerClassName="w-[200px] flex-shrink-0"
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

      <div className="text-sm text-muted-foreground">
        {isLoading ? "Loading resources..." : `${resources.length} resource${resources.length !== 1 ? "s" : ""} found`}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse card-enhanced">
              <CardHeader className="space-y-3">
                <div className="h-4 bg-muted rounded w-3/4"></div>
                <div className="h-3 bg-muted rounded w-1/2"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-3 bg-muted rounded"></div>
                  <div className="h-3 bg-muted rounded w-2/3"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : resources.length === 0 ? (
        <HoverBorderGradient containerClassName="w-full" className="!text-card-foreground p-0 rounded-xl">
          <div className="flex flex-col items-center justify-center py-16 px-6">
            <div className="text-center space-y-4">
              <h3 className="text-lg font-semibold">No resources found</h3>
              <p className="text-muted-foreground leading-relaxed">
                {searchQuery || selectedTag
                  ? "Try adjusting your search or filter criteria"
                  : "Start by adding your first resource above"}
              </p>
            </div>
          </div>
        </HoverBorderGradient>
      ) : (
        <HoverEffect
          items={resources.map((resource) => ({
            title: resource.title,
            description: resource.description || "No description available",
            link: resource.url,
            id: resource.id,
            tags: resource.tags,
            createdAt: resource.createdAt,
          }))}
          onTagClick={handleTagFilter}
        />
      )}
    </div>
  );
}
