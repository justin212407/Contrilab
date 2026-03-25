"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession } from "../lib/auth-client";
import { GlobalResourceList } from "./GlobalResourceList";
import { type Resource, type Tag } from "@repo/schemas";
import { Card, CardContent, HoverBorderGradient } from "@repo/ui";
import { Globe, Plus, X } from "lucide-react";
import { ResourceForm } from "./ResourceForm";
import { type CreateResourceSchema } from "@repo/schemas";

export function AllResourcesSection() {
  const { data: session, isPending } = useSession();
  const [resources, setResources] = useState<Resource[]>([]);
  const [availableTags, setAvailableTags] = useState<Tag[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("votes");

  const [votingStates, setVotingStates] = useState<
    Record<
      string,
      {
        userVote: "UPVOTE" | "DOWNVOTE" | null;
        upvotes: number;
        downvotes: number;
      }
    >
  >({});

  useEffect(() => {
    const newVotingStates: Record<
      string,
      {
        userVote: "UPVOTE" | "DOWNVOTE" | null;
        upvotes: number;
        downvotes: number;
      }
    > = {};

    resources.forEach((resource) => {
      if (!votingStates[resource.id]) {
        newVotingStates[resource.id] = {
          userVote: resource.userVote || null,
          upvotes: resource.upvotes,
          downvotes: resource.downvotes,
        };
      }
    });

    if (Object.keys(newVotingStates).length > 0) {
      setVotingStates((prev) => ({ ...prev, ...newVotingStates }));
    }
  }, [resources, votingStates]);

  const displayResources = resources.map((resource) => {
    const votingState = votingStates[resource.id];
    return votingState
      ? {
          ...resource,
          userVote: votingState.userVote || undefined,
          upvotes: votingState.upvotes,
          downvotes: votingState.downvotes,
        }
      : resource;
  });

  const fetchResources = useCallback(async (search?: string, tag?: string | null, sort?: string) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (tag) params.append("tags", tag);
      if (sort) params.append("sortBy", sort);

      const response = await fetch(`/api/resources/global?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        setResources(data.resources);
      }
    } catch (error) {
      console.error("Error fetching global resources:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchTags = useCallback(async () => {
    try {
      const response = await fetch("/api/tags/global");
      if (response.ok) {
        const tags = await response.json();
        setAvailableTags(tags);
      }
    } catch (error) {
      console.error("Error fetching tags:", error);
    }
  }, []);

  const handleAddResource = async (data: CreateResourceSchema) => {
    if (!session) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/resources", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        await fetchResources(searchQuery, selectedTag, sortBy);
        await fetchTags();
        setShowAddForm(false);
      } else {
        const error = await response.json();
        console.error("Error creating resource:", error);
      }
    } catch (error) {
      console.error("Error creating resource:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVote = async (resourceId: string, voteType: "UPVOTE" | "DOWNVOTE") => {
    if (!session) return;

    const currentState = votingStates[resourceId];
    if (!currentState) return;

    const currentVote = currentState.userVote;
    let newUpvotes = currentState.upvotes;
    let newDownvotes = currentState.downvotes;
    let newUserVote: "UPVOTE" | "DOWNVOTE" | null = null;

    if (voteType === "UPVOTE") {
      if (currentVote === "UPVOTE") {
        newUpvotes = currentState.upvotes - 1;
        newUserVote = null;
      } else if (currentVote === "DOWNVOTE") {
        newUpvotes = currentState.upvotes + 1;
        newDownvotes = currentState.downvotes - 1;
        newUserVote = "UPVOTE";
      } else {
        newUpvotes = currentState.upvotes + 1;
        newUserVote = "UPVOTE";
      }
    } else {
      if (currentVote === "DOWNVOTE") {
        newDownvotes = currentState.downvotes - 1;
        newUserVote = null;
      } else if (currentVote === "UPVOTE") {
        newUpvotes = currentState.upvotes - 1;
        newDownvotes = currentState.downvotes + 1;
        newUserVote = "DOWNVOTE";
      } else {
        newDownvotes = currentState.downvotes + 1;
        newUserVote = "DOWNVOTE";
      }
    }

    setVotingStates((prev) => ({
      ...prev,
      [resourceId]: {
        userVote: newUserVote,
        upvotes: newUpvotes,
        downvotes: newDownvotes,
      },
    }));

    try {
      const response = await fetch("/api/resources/vote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ resourceId, type: voteType }),
      });

      if (!response.ok) {
        setVotingStates((prev) => ({
          ...prev,
          [resourceId]: currentState,
        }));
      }
    } catch (error) {
      console.error("Error voting:", error);
      await fetchResources(searchQuery, selectedTag, sortBy);
    }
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
        setResources((prev) =>
          prev.map((resource) =>
            resource.id === resourceId ? { ...resource, isBookmarked: !resource.isBookmarked } : resource
          )
        );
      }
    } catch (error) {
      console.error("Error bookmarking:", error);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    fetchResources(query, selectedTag, sortBy);
  };

  const handleTagFilter = (tag: string | null) => {
    setSelectedTag(tag);
    fetchResources(searchQuery, tag, sortBy);
  };

  const handleSortChange = (sort: string) => {
    setSortBy(sort);
    fetchResources(searchQuery, selectedTag, sort);
  };

  const handleAuthorClick = async (authorName: string) => {
    try {
      setSearchQuery(authorName);
      await fetchResources(authorName, selectedTag, sortBy);
    } catch (error) {
      console.error("Error searching for author:", error);
    }
  };

  useEffect(() => {
    fetchResources();
    fetchTags();
  }, [fetchResources, fetchTags]);

  if (isPending) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
            <Globe className="h-6 w-6" />
            All Resources
          </h2>
          <p className="text-muted-foreground mt-2 leading-relaxed">Discover and vote on community-shared resources</p>
        </div>
        {session && (
          <HoverBorderGradient
            onClick={() => setShowAddForm(!showAddForm)}
            containerClassName="h-auto"
            className="!bg-black/40 hover:!bg-black/60"
          >
            <span className="text-white flex items-center">
              {showAddForm ? (
                <>
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Resource
                </>
              )}
            </span>
          </HoverBorderGradient>
        )}
      </div>

      {!session && (
        <HoverBorderGradient containerClassName="w-full" className="!text-card-foreground p-0 rounded-xl">
          <div className="p-6">
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">Sign in to vote and bookmark resources</p>
              <HoverBorderGradient
                as="a"
                containerClassName="w-auto h-auto"
                className="!bg-black/40 hover:!bg-black/60"
                {...({ href: "/auth/signin" } as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
              >
                <span className="text-white">Sign In</span>
              </HoverBorderGradient>
            </div>
          </div>
        </HoverBorderGradient>
      )}

      {showAddForm && session && (
        <div className="animate-in slide-in-from-top-2 duration-300">
          <ResourceForm onSubmit={handleAddResource} isLoading={isSubmitting} />
        </div>
      )}

      <GlobalResourceList
        resources={displayResources}
        availableTags={availableTags}
        onSearch={handleSearch}
        onFilterByTag={handleTagFilter}
        onSortChange={handleSortChange}
        onVote={handleVote}
        onBookmark={handleBookmark}
        onAuthorClick={handleAuthorClick}
        isLoading={isLoading}
        currentSort={sortBy}
      />
    </div>
  );
}
