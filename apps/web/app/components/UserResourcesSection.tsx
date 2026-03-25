"use client";

import { useState, useEffect } from "react";
import { useSession } from "../lib/auth-client";
import { type Resource, type Tag } from "@repo/schemas";
import {
  Card,
  CardContent,
  HoverBorderGradient,
  SearchBar,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  HoverEffect,
} from "@repo/ui";
import { Link, Filter } from "lucide-react";

export function UserResourcesSection() {
  const { data: session, isPending } = useSession();
  const [resources, setResources] = useState<Resource[]>([]);
  const [availableTags, setAvailableTags] = useState<Tag[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const fetchResources = async (search?: string, tag?: string | null) => {
    if (!session) return;

    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (tag) params.append("tags", tag);

      const response = await fetch(`/api/resources?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        setResources(data.resources);
      }
    } catch (error) {
      console.error("Error fetching resources:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchTags = async () => {
    if (!session) return;

    try {
      const response = await fetch("/api/tags");
      if (response.ok) {
        const tags = await response.json();
        setAvailableTags(tags);
      }
    } catch (error) {
      console.error("Error fetching tags:", error);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    fetchResources(query, selectedTag);
  };

  const handleTagFilter = (tag: string | null) => {
    setSelectedTag(tag);
    fetchResources(searchQuery, tag);
  };

  const handleBookmark = async (resourceId: string) => {
    if (!session) return;

    try {
      const response = await fetch("/api/resources/bookmark", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ resourceId }),
      });

      if (response.ok) {
        // Remove the resource from the list since it's no longer bookmarked
        setResources((prev) => prev.filter((resource) => resource.id !== resourceId));
      }
    } catch (error) {
      console.error("Error removing bookmark:", error);
    }
  };

  const transformedResources = resources.map((resource) => ({
    id: resource.id,
    title: resource.title,
    description: resource.description || "",
    link: resource.url,
    tags: resource.tags,
    createdAt: resource.createdAt,
    user: resource.user,
    isBookmarked: true, // All resources in this section are bookmarked
  }));

  useEffect(() => {
    if (session) {
      fetchResources();
      fetchTags();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  if (isPending) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </CardContent>
      </Card>
    );
  }

  if (!session) {
    return (
      <HoverBorderGradient containerClassName="w-full" className=" !text-card-foreground p-0 rounded-xl">
        <div className="p-20">
          <div className="flex items-center gap-2 mb-6">
            <Link className="h-5 w-5" />
            <h3 className="text-xl font-semibold">Your Resources</h3>
          </div>
          <div className="text-center py-12">
            <h3 className="text-lg font-semibold">No bookmarked resources</h3>
            <p className="text-muted-foreground mb-4">
              Browse the &quot;All Resources&quot; tab to discover and bookmark resources you find useful
            </p>
          </div>
        </div>
      </HoverBorderGradient>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
            <Link className="h-6 w-6" />
            Your Bookmarked Resources
          </h2>
          <p className="text-muted-foreground mt-2 leading-relaxed">Your saved and bookmarked development resources</p>
        </div>
      </div>

      {resources.length === 0 ? (
        <HoverBorderGradient containerClassName="w-full" className="!text-card-foreground p-0 rounded-xl">
          <div className="flex flex-col items-center justify-center py-16 px-6">
            <div className="text-center space-y-4">
              <h3 className="text-lg font-semibold">No bookmarked resources</h3>
              <p className="text-muted-foreground leading-relaxed">
                Browse the &quot;All Resources&quot; tab to discover and bookmark resources you find useful
              </p>
            </div>
          </div>
        </HoverBorderGradient>
      ) : (
        <>
          <div className="flex flex-col sm:flex-row gap-4 max-w-6xl mx-auto items-center">
            <div className="flex-1 w-full min-w-0">
              <SearchBar
                placeholder="Search your bookmarked resources..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                onSearch={() => {}}
                showSearchButton={false}
                containerClassName="w-full max-w-none"
              />
            </div>

            <div className="flex-shrink-0">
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
              : `${transformedResources.length} bookmarked resource${transformedResources.length !== 1 ? "s" : ""}`}
          </div>

          {isLoading ? (
            <div className="text-center py-16">
              <div className="text-muted-foreground">Loading your bookmarked resources...</div>
            </div>
          ) : (
            <HoverEffect
              items={transformedResources}
              onTagClick={handleTagFilter}
              onBookmark={handleBookmark}
              showBookmark={true}
              className="py-0"
            />
          )}
        </>
      )}
    </div>
  );
}
