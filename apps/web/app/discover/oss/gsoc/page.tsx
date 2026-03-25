"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { GSoCOrganizationSingleYear } from "@repo/schemas";
import { SearchBar, FilterDropdown, OrgCard, Sidebar, GSoCFilterState } from "@repo/ui";
import { Filter } from "lucide-react";

interface GSoCResponse {
  year: number;
  total: number;
  organizations: GSoCOrganizationSingleYear[];
}

export default function GSoCPage() {
  const [gsocOrgs, setGSoCOrgs] = useState<GSoCResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredOrgs, setFilteredOrgs] = useState<GSoCResponse | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [filterState, setFilterState] = useState<GSoCFilterState>({});
  const [currentYear, setCurrentYear] = useState("2025");

  const [allYears, setAllYears] = useState<string[]>([]);
  const [allCategories, setAllCategories] = useState<string[]>([]);
  const [allTechnologies, setAllTechnologies] = useState<string[]>([]);
  const [allTopics, setAllTopics] = useState<string[]>([]);

  // helper to fetch a single year from the API and populate sidebar lists from that year's orgs
  const fetchYear = useCallback(
    async (year = "2025") => {
      try {
        setLoading(true);
        setCurrentYear(year);
        const res = await fetch(`/api/organizations/gsoc?year=${year}&limit=500`);
        if (!res.ok) throw new Error(`GSoC API returned ${res.status}`);
        const json: GSoCResponse = await res.json();

        const orgs = json.organizations || [];
        const categoriesSet = new Set<string>();
        const techSet = new Set<string>();
        const topicsSet = new Set<string>();

        orgs.forEach((org) => {
          if (org.category) categoriesSet.add(org.category);
          (org.technologies || []).forEach((t) => techSet.add(t));
          (org.topics || []).forEach((t) => topicsSet.add(t));
        });

        const yearsList = Array.from({ length: 10 }).map((_, i) => String(2025 - i));

        setAllYears(yearsList);
        setAllCategories(Array.from(categoriesSet));
        setAllTechnologies(Array.from(techSet));
        setAllTopics(Array.from(topicsSet));

        setGSoCOrgs(json);
        setFilteredOrgs(json);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    },
    [] // Remove currentYear dependency to prevent infinite loop
  );

  useEffect(() => {
    fetchYear("2025");
  }, [fetchYear]);

  // Memoized filtering logic to prevent unnecessary re-renders
  const basicFilteredOrgs = useMemo(() => {
    if (!gsocOrgs) return null;

    let filtered = [...gsocOrgs.organizations];

    if (selectedLanguage !== "all") {
      filtered = filtered.filter((org) => org.technologies?.includes(selectedLanguage));
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter((org) => {
        const topics = org.topics || [];
        const description = org.description?.toLowerCase() || "";

        switch (selectedCategory) {
          case "web":
            return (
              topics.some((topic) =>
                ["web", "frontend", "backend", "react", "vue", "angular", "nextjs"].includes(topic.toLowerCase())
              ) ||
              description.includes("web") ||
              description.includes("frontend") ||
              description.includes("backend")
            );
          case "data-science":
            return (
              topics.some((topic) =>
                ["data-science", "machine-learning", "data", "analytics", "pandas", "numpy"].includes(
                  topic.toLowerCase()
                )
              ) ||
              description.includes("data") ||
              description.includes("analytics") ||
              description.includes("scientific")
            );
          case "ml":
            return (
              topics.some((topic) =>
                ["machine-learning", "ai", "deep-learning", "tensorflow", "pytorch"].includes(topic.toLowerCase())
              ) ||
              description.includes("machine learning") ||
              description.includes("ai") ||
              org.category === "Machine Learning"
            );
          case "mobile":
            return (
              topics.some((topic) =>
                ["mobile", "ios", "android", "react-native", "flutter"].includes(topic.toLowerCase())
              ) ||
              description.includes("mobile") ||
              description.includes("ios") ||
              description.includes("android")
            );
          case "devops":
            return (
              topics.some((topic) =>
                ["devops", "docker", "kubernetes", "ci-cd", "deployment", "cloud-native"].includes(topic.toLowerCase())
              ) ||
              description.includes("devops") ||
              description.includes("docker") ||
              description.includes("kubernetes") ||
              org.category === "DevOps"
            );
          case "database":
            return (
              topics.some((topic) =>
                ["database", "sql", "nosql", "postgres", "mongodb"].includes(topic.toLowerCase())
              ) ||
              description.includes("database") ||
              description.includes("sql")
            );
          case "security":
            return (
              topics.some((topic) =>
                ["security", "cybersecurity", "encryption", "auth", "privacy"].includes(topic.toLowerCase())
              ) ||
              description.includes("security") ||
              description.includes("privacy") ||
              description.includes("auth")
            );
          case "gamedev":
            return (
              topics.some((topic) => ["game", "gaming", "unity", "unreal", "gamedev"].includes(topic.toLowerCase())) ||
              description.includes("game") ||
              description.includes("gaming")
            );
          case "blockchain":
            return (
              topics.some((topic) =>
                ["blockchain", "crypto", "web3", "ethereum", "bitcoin"].includes(topic.toLowerCase())
              ) ||
              description.includes("blockchain") ||
              description.includes("crypto")
            );
          case "backend":
            return (
              topics.some((topic) =>
                ["api", "backend", "server", "microservices", "rest", "graphql"].includes(topic.toLowerCase())
              ) ||
              description.includes("api") ||
              description.includes("backend") ||
              description.includes("server")
            );
          default:
            return true;
        }
      });
    }

    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (org) =>
          org.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          org.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          org.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          org.topics?.some((topic) => topic.toLowerCase().includes(searchQuery.toLowerCase())) ||
          org.technologies?.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    return { ...gsocOrgs, organizations: filtered };
  }, [searchQuery, gsocOrgs, selectedLanguage, selectedCategory]);

  // Handle year changes from sidebar
  useEffect(() => {
    if (filterState?.years && filterState.years.length > 0) {
      const selectedYear = filterState.years[0];
      if (selectedYear !== currentYear) {
        fetchYear(selectedYear);
      }
    }
  }, [filterState?.years, fetchYear, currentYear]); // Include currentYear as required

  // Memoized sidebar filter computation
  const sidebarFilteredOrgs = useMemo(() => {
    if (!gsocOrgs) return null;

    // If we're waiting for a different year to load, don't apply filters yet
    if (filterState?.years && filterState.years.length > 0 && filterState.years[0] !== currentYear) {
      return null;
    }

    // Use basicFilteredOrgs as base, or gsocOrgs if no basic filters
    const baseOrgs = basicFilteredOrgs || gsocOrgs;

    if (!filterState || Object.keys(filterState).length === 0) {
      return baseOrgs;
    }

    let filtered = [...baseOrgs.organizations];

    if (filterState.categories && filterState.categories.length > 0) {
      filtered = filtered.filter((o) => filterState.categories!.includes(o.category));
    }

    if (filterState.technologies && filterState.technologies.length > 0) {
      filtered = filtered.filter((o) =>
        (o.technologies || []).some((t: string) => filterState.technologies!.includes(t))
      );
    }

    if (filterState.topics && filterState.topics.length > 0) {
      filtered = filtered.filter((o) => (o.topics || []).some((t: string) => filterState.topics!.includes(t)));
    }

    if (filterState.firstTime) {
      filtered = filtered.filter((o) => (o.num_projects || 0) === 1);
    }

    return { ...baseOrgs, organizations: filtered };
  }, [filterState, basicFilteredOrgs, gsocOrgs, currentYear]);

  // Final filtered organizations - use sidebar filtered if available, otherwise basic filtered
  const finalFilteredOrgs = sidebarFilteredOrgs || basicFilteredOrgs;

  // Update filteredOrgs state when final computation changes
  useEffect(() => {
    if (finalFilteredOrgs) {
      setFilteredOrgs(finalFilteredOrgs);
    }
  }, [finalFilteredOrgs]);

  return (
    <>
      <div className="min-h-screen bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-20">
            <div className="flex gap-8">
              <div className="hidden lg:block w-80 flex-shrink-0">
                <div className="sticky top-24">
                  <Sidebar
                    years={allYears}
                    categories={allCategories}
                    technologies={allTechnologies}
                    topics={allTopics}
                    value={filterState}
                    onChange={(s) => setFilterState(s)}
                  />
                </div>
              </div>
              <div className="flex-1">
                <div className="mb-8">
                  <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    GSoC Organizations {gsocOrgs?.year || 2025}
                  </h1>
                  <p className="text-gray-300 mb-6">Discover Google Summer of Code participating organizations</p>

                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                    <SearchBar
                      placeholder="Search GSoC organizations..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      containerClassName="flex-1 max-w-2xl"
                      showSearchButton={false}
                    />
                    <FilterDropdown
                      label="Filter organizations"
                      groups={[]}
                      selectedLanguage={selectedLanguage}
                      selectedCategory={selectedCategory}
                      onSelect={() => {}}
                      onLanguageSelect={setSelectedLanguage}
                      onCategorySelect={setSelectedCategory}
                      enableNested={true}
                      icon={<Filter className="h-4 w-4" />}
                      className="w-full sm:w-48"
                    />
                  </div>
                </div>

                {loading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div
                        key={i}
                        className="h-80 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg animate-pulse"
                      />
                    ))}
                  </div>
                ) : error ? (
                  <div className="text-center py-12">
                    <div className="text-red-400 text-lg mb-4"> Error loading GSoC organizations</div>
                    <p className="text-gray-300">{error}</p>
                  </div>
                ) : (
                  <>
                    <div className="mb-6">
                      <p className="text-gray-300">
                        {filteredOrgs?.organizations?.length || 0} GSoC organizations found
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                      {filteredOrgs?.organizations?.map((org) => {
                        return (
                          <OrgCard
                            key={org.name}
                            name={org.name}
                            full_name={org.name}
                            description={org.description}
                            html_url={org.url}
                            stargazers_count={org.num_projects}
                            language={org.category}
                            topics={org.technologies || []}
                            owner={{
                              login: org.name.split(" ")[0] || "gsoc",
                              avatar_url: org.image_url,
                            }}
                            showButton={true}
                            buttonText="View Projects"
                            buttonUrl={org.projects_url}
                            years={[gsocOrgs?.year?.toString() || "2025", "2024"]}
                            category={org.category}
                          />
                        );
                      })}
                    </div>

                    {filteredOrgs?.organizations && filteredOrgs.organizations.length === 0 && (
                      <div className="text-center py-12">
                        <div className="text-gray-400 text-lg mb-4">🔍 No organizations found</div>
                        <p className="text-gray-300">Try adjusting your search or filter criteria</p>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
