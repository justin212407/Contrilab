"use client";

import { useEffect, useState, useMemo } from "react";
import { YCStartup } from "@repo/schemas";
import { SearchBar, FilterDropdown, HoverBorderGradient, GlowingEffect, TagTooltip } from "@repo/ui";
import { Filter, Building2, Calendar, Users, ExternalLink } from "lucide-react";

export default function YCStartupsPage() {
  const [ycStartups, setYCStartups] = useState<YCStartup[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all");
  const [selectedBatch, setSelectedBatch] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");

  // Filter options
  const [allIndustries, setAllIndustries] = useState<string[]>([]);
  const [allBatches, setAllBatches] = useState<string[]>([]);
  const [allStatuses, setAllStatuses] = useState<string[]>([]);

  useEffect(() => {
    const fetchYCStartups = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/organizations/yc-startups?limit=100");

        if (!response.ok) {
          throw new Error("Failed to fetch YC startup repositories");
        }

        const data: YCStartup[] = await response.json();

        const industriesSet = new Set<string>();
        const batchesSet = new Set<string>();
        const statusesSet = new Set<string>();

        data.forEach((startup) => {
          if (startup.industry) industriesSet.add(startup.industry);
          if (startup.subindustry && startup.subindustry !== startup.industry) {
            industriesSet.add(startup.subindustry);
          }
          if (startup.batch) batchesSet.add(startup.batch);
          if (startup.status) statusesSet.add(startup.status);
        });

        setAllIndustries(Array.from(industriesSet).sort());
        setAllBatches(
          Array.from(batchesSet).sort((a, b) => {
            // Sort batches: W25, S25, W24, S24, etc.
            const aYear = parseInt(a.slice(1));
            const bYear = parseInt(b.slice(1));
            if (aYear !== bYear) return bYear - aYear; // Newer years first
            return a[0] === "W" ? -1 : 1; // Winter before Summer for same year
          })
        );
        setAllStatuses(Array.from(statusesSet).sort());

        setYCStartups(data);
      } catch (err) {
        console.error("Error fetching YC startups:", err);
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchYCStartups();
  }, []);

  const filteredStartups = useMemo(() => {
    if (!ycStartups) return [];

    return ycStartups.filter((startup) => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        searchQuery === "" ||
        startup.name.toLowerCase().includes(searchLower) ||
        startup.description?.toLowerCase().includes(searchLower) ||
        startup.one_liner?.toLowerCase().includes(searchLower) ||
        startup.tags?.some((tag) => tag.toLowerCase().includes(searchLower));

      const matchesIndustry =
        selectedIndustry === "all" || startup.industry === selectedIndustry || startup.subindustry === selectedIndustry;

      const matchesBatch = selectedBatch === "all" || startup.batch === selectedBatch;

      const matchesStatus = selectedStatus === "all" || startup.status === selectedStatus;

      return matchesSearch && matchesIndustry && matchesBatch && matchesStatus;
    });
  }, [ycStartups, searchQuery, selectedIndustry, selectedBatch, selectedStatus]);
  const industryFilterGroups = [
    {
      label: "Industry",
      options: [
        { label: "All Industries", value: "all" },
        ...allIndustries.map((industry) => ({ label: industry, value: industry })),
      ],
    },
  ];

  const batchFilterGroups = [
    {
      label: "Batch",
      options: [{ label: "All Batches", value: "all" }, ...allBatches.map((batch) => ({ label: batch, value: batch }))],
    },
  ];

  const statusFilterGroups = [
    {
      label: "Status",
      options: [
        { label: "All Statuses", value: "all" },
        ...allStatuses.map((status) => ({ label: status, value: status })),
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-20">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">YC Open Source Companies</h1>
            <p className="text-gray-300 mb-6">
              Discover {ycStartups?.length || 0}+ open source companies backed by Y Combinator, from AI infrastructure
              to developer tools.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-6">
              <SearchBar
                placeholder="Search companies, descriptions, or technologies..."
                value={searchQuery}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                containerClassName="flex-1 max-w-2xl"
                showSearchButton={false}
              />

              <div className="flex flex-wrap gap-2">
                <FilterDropdown
                  label="Industry"
                  groups={industryFilterGroups}
                  selectedValue={selectedIndustry}
                  onSelect={setSelectedIndustry}
                  icon={<Building2 className="h-4 w-4" />}
                />

                <FilterDropdown
                  label="Batch"
                  groups={batchFilterGroups}
                  selectedValue={selectedBatch}
                  onSelect={setSelectedBatch}
                  icon={<Calendar className="h-4 w-4" />}
                />

                <FilterDropdown
                  label="Status"
                  groups={statusFilterGroups}
                  selectedValue={selectedStatus}
                  onSelect={setSelectedStatus}
                  icon={<Filter className="h-4 w-4" />}
                />
              </div>
            </div>

            <div className="text-sm text-gray-400 mb-4">
              Showing {filteredStartups.length} of {ycStartups?.length || 0} companies
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-[200px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg animate-pulse"
                />
              ))}
            </div>
          ) : error ? (
            <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-6">
              <p className="text-red-400">Error loading data: {error}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredStartups.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <p className="text-gray-400 text-lg">No companies found matching your search criteria.</p>
                </div>
              ) : (
                filteredStartups.map((startup) => (
                  <div
                    key={startup.id}
                    className="relative border border-border/40 rounded-lg p-5 bg-black/20 backdrop-blur-sm hover:bg-black/30 transition-all duration-300 overflow-visible group min-h-[146px] flex flex-col"
                  >
                    <GlowingEffect
                      disabled={false}
                      blur={2}
                      spread={40}
                      proximity={100}
                      glow={true}
                      variant="default"
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                    <div className="relative z-10 flex w-full">
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <h3 className="text-base font-semibold text-white hover:text-[#01796E] transition-colors truncate leading-tight">
                              {startup.website ? (
                                <a href={startup.website} target="_blank" rel="noopener noreferrer">
                                  {startup.name}
                                </a>
                              ) : (
                                startup.name
                              )}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-gray-400 leading-tight">
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {startup.batch}
                              </span>
                              {startup.status && (
                                <span
                                  className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                    startup.status === "Active"
                                      ? "bg-green-500/20 text-green-400"
                                      : startup.status === "Acquired"
                                        ? "bg-blue-500/20 text-blue-400"
                                        : startup.status === "Public"
                                          ? "bg-purple-500/20 text-purple-400"
                                          : "bg-gray-500/20 text-gray-400"
                                  }`}
                                >
                                  {startup.status}
                                </span>
                              )}
                            </div>
                          </div>

                          {startup.team_size && (
                            <div className="flex items-center gap-1 text-xs text-gray-300 flex-shrink-0">
                              <Users className="h-3 w-3 fill-[#01796E] text-[#01796E]" />
                              <span className="font-medium">{startup.team_size}</span>
                            </div>
                          )}
                        </div>

                        <div className="flex-1 min-h-0 flex items-center">
                          <p className="text-gray-300 text-sm line-clamp-1 leading-tight">
                            {startup.one_liner || startup.description || "No description available"}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1 min-w-0 flex-1">
                            {startup.industry && (
                              <span className="text-white text-xs px-1.5 py-0.5 bg-gray-800 border border-gray-700 rounded flex-shrink-0">
                                {startup.industry}
                              </span>
                            )}

                            {startup.tags && startup.tags.length > 0 && (
                              <TagTooltip
                                tags={startup.tags.map((tag, index) => ({
                                  id: `${index}`,
                                  name: tag,
                                  color: null,
                                }))}
                                side="top"
                                align="center"
                              >
                                <span className="text-white text-xs px-1.5 py-0.5 bg-gray-800 border border-gray-700 rounded cursor-help hover:bg-[#01796E]/20 transition-colors flex-shrink-0">
                                  +{startup.tags.length}
                                </span>
                              </TagTooltip>
                            )}
                          </div>

                          <div className="flex-shrink-0 flex items-center gap-2">
                            {startup.github_url && (
                              <a href={startup.github_url} target="_blank" rel="noopener noreferrer">
                                <HoverBorderGradient className="!bg-black/40 hover:!bg-black/60 !px-3 !py-2 !rounded-md group/btn">
                                  <span className="flex items-center gap-1 text-white font-medium">
                                    <span className="text-sm">GitHub</span>
                                    <ExternalLink className="h-2.5 w-2.5 transition-transform group-hover/btn:translate-x-0.5" />
                                  </span>
                                </HoverBorderGradient>
                              </a>
                            )}

                            {startup.url && (
                              <a href={startup.url} target="_blank" rel="noopener noreferrer">
                                <HoverBorderGradient className="!bg-black/40 hover:!bg-black/60 !px-3 !py-2 !rounded-md group/btn">
                                  <span className="flex items-center gap-1 text-white font-medium">
                                    <span className="text-sm">YC Profile</span>
                                    <ExternalLink className="h-2.5 w-2.5 transition-transform group-hover/btn:translate-x-0.5" />
                                  </span>
                                </HoverBorderGradient>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
