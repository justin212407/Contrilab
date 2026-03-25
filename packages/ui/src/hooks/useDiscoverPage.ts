"use client";

import { useEffect, useState, useCallback } from "react";
import { matchesCategory, matchesSearchQuery } from "@repo/schemas";

export interface DiscoverPageState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  searchQuery: string;
  filteredData: T | null;
  selectedLanguage: string;
  selectedCategory: string;
  selectedLastUpdated: string;
}

export interface DiscoverPageConfig {
  apiEndpoint: string;
  dataKey?: string; // Key to extract array from response (e.g., 'repositories', 'organizations')
  searchFields: (item: unknown) => Record<string, string | string[] | null | undefined>;
  languageField?: (item: unknown) => string | null | undefined;
  topicsField?: (item: unknown) => string[] | undefined;
  descriptionField?: (item: unknown) => string | null | undefined;
  sortFunction?: (a: unknown, b: unknown) => number;
}

export function useDiscoverPage<T extends Record<string, unknown>>(
  config: DiscoverPageConfig
): DiscoverPageState<T> & {
  setSearchQuery: (query: string) => void;
  setSelectedLanguage: (language: string) => void;
  setSelectedCategory: (category: string) => void;
  setSelectedLastUpdated: (lastUpdated: string) => void;
  refetch: () => Promise<void>;
} {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredData, setFilteredData] = useState<T | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedLastUpdated, setSelectedLastUpdated] = useState<string>("all");

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(config.apiEndpoint);
      if (!response.ok) {
        throw new Error(`Failed to fetch data: ${response.statusText}`);
      }

      const result = await response.json();
      setData(result);
      setFilteredData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  }, [config.apiEndpoint]);

  // Initial fetch
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Filter data when filters change
  useEffect(() => {
    if (!data) return;

    // Extract the array from the data
    const dataArray = config.dataKey ? data[config.dataKey] : Array.isArray(data) ? data : [];
    if (!Array.isArray(dataArray)) {
      setFilteredData(data);
      return;
    }

    let filtered = [...dataArray];

    // Language filter
    if (selectedLanguage !== "all" && config.languageField) {
      filtered = filtered.filter((item) => {
        const language = config.languageField!(item);
        return language === selectedLanguage;
      });
    }

    // Category filter
    if (selectedCategory !== "all") {
      filtered = filtered.filter((item) => {
        const topics = config.topicsField ? config.topicsField(item) : [];
        const description = config.descriptionField ? config.descriptionField(item) : "";
        return matchesCategory(selectedCategory, topics, description || "");
      });
    }

    // Last Updated filter
    if (selectedLastUpdated !== "all") {
      const now = new Date();
      let cutoffDate = new Date();

      switch (selectedLastUpdated) {
        case "today":
          cutoffDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
          break;
        case "week":
          cutoffDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          break;
        case "month":
          cutoffDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          break;
        case "3months":
          cutoffDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
          break;
        case "6months":
          cutoffDate = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);
          break;
        case "year":
          cutoffDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
          break;
      }

      filtered = filtered.filter((item) => {
        const updatedAt = (item as Record<string, unknown>).updated_at as string | undefined;
        if (!updatedAt) return true; // If no updated_at field, include it
        const itemDate = new Date(updatedAt);
        return itemDate >= cutoffDate;
      });

      // Sort by updated_at descending (most recent first)
      filtered = filtered.sort((a, b) => {
        const dateA = new Date((a as Record<string, unknown>).updated_at as string).getTime();
        const dateB = new Date((b as Record<string, unknown>).updated_at as string).getTime();
        return dateB - dateA; // Descending order (most recent first)
      });
    }

    // Search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter((item) => {
        const searchFields = config.searchFields(item);
        return matchesSearchQuery(searchQuery, searchFields);
      });
    }

    // Sort if function provided AND Last Updated filter is not active
    if (config.sortFunction && selectedLastUpdated === "all") {
      filtered = filtered.sort(config.sortFunction);
    }

    // Reconstruct the data structure
    const result = config.dataKey ? { ...data, [config.dataKey]: filtered } : (filtered as unknown as T);

    setFilteredData(result);
  }, [data, searchQuery, selectedLanguage, selectedCategory, selectedLastUpdated, config]);

  return {
    data,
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
    refetch: fetchData,
  };
}

// Predefined configurations for common use cases
export const createRepoPageConfig = (endpoint: string): DiscoverPageConfig => ({
  apiEndpoint: endpoint,
  dataKey: "repositories",
  searchFields: (repo: unknown) => {
    const r = repo as Record<string, unknown>;
    return {
      name: r.name as string | null | undefined,
      full_name: r.full_name as string | null | undefined,
      description: r.description as string | null | undefined,
      language: r.language as string | null | undefined,
      topics: r.topics as string[] | null | undefined,
    };
  },
  languageField: (repo: unknown) => (repo as Record<string, unknown>).language as string,
  topicsField: (repo: unknown) => (repo as Record<string, unknown>).topics as string[],
  descriptionField: (repo: unknown) => (repo as Record<string, unknown>).description as string,
  sortFunction: (a: unknown, b: unknown) => {
    const repoA = a as Record<string, unknown>;
    const repoB = b as Record<string, unknown>;
    return ((repoB.stargazers_count as number) || 0) - ((repoA.stargazers_count as number) || 0);
  },
});

export const createOrganizationPageConfig = (endpoint: string): DiscoverPageConfig => ({
  apiEndpoint: endpoint,
  searchFields: (org: unknown) => {
    const o = org as Record<string, unknown>;
    return {
      name: o.name as string | null | undefined,
      description: o.description as string | null | undefined,
      category: o.category as string | null | undefined,
      tags: o.tags as string[] | null | undefined,
      topics: o.topics as string[] | null | undefined,
      technologies: o.technologies as string[] | null | undefined,
    };
  },
  topicsField: (org: unknown) => {
    const o = org as Record<string, unknown>;
    return (o.topics as string[]) || (o.tags as string[]) || [];
  },
  descriptionField: (org: unknown) => (org as Record<string, unknown>).description as string,
});
