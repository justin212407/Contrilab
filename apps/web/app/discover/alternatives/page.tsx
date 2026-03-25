"use client";

import { useEffect, useState, useMemo } from "react";
import Image from "next/image";
import { ProductAlternative } from "@repo/schemas";
import { SearchBar, FilterDropdown, HoverBorderGradient, TagTooltip } from "@repo/ui";
import { Filter, ExternalLink } from "lucide-react";

export default function AlternativesPage() {
  const [alternatives, setAlternatives] = useState<ProductAlternative[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedAlternativeTo, setSelectedAlternativeTo] = useState<string>("all");

  const [allCategories, setAllCategories] = useState<string[]>([]);
  const [allAlternativesTo, setAllAlternativesTo] = useState<string[]>([]);

  useEffect(() => {
    const fetchAlternatives = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/organizations/alternatives?limit=50");

        if (!response.ok) {
          throw new Error("Failed to fetch alternative repositories");
        }

        const data: ProductAlternative[] = await response.json();

        const categoriesSet = new Set<string>();
        const alternativesToSet = new Set<string>();

        data.forEach((alt) => {
          if (alt.category) categoriesSet.add(alt.category);
          alt.alternative_to.forEach((altTo) => alternativesToSet.add(altTo));
        });

        setAllCategories(Array.from(categoriesSet).sort());
        setAllAlternativesTo(Array.from(alternativesToSet).sort());

        setAlternatives(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchAlternatives();
  }, []);

  const filteredAlternatives = useMemo(() => {
    if (!alternatives) return null;

    let filtered = [...alternatives];

    if (selectedCategory !== "all") {
      filtered = filtered.filter((alt) => alt.category === selectedCategory);
    }

    // Apply alternative-to filter
    if (selectedAlternativeTo !== "all") {
      filtered = filtered.filter((alt) => alt.alternative_to.includes(selectedAlternativeTo));
    }

    // Apply search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (alt: ProductAlternative) =>
          alt.name.toLowerCase().includes(query) ||
          alt.description.toLowerCase().includes(query) ||
          alt.category.toLowerCase().includes(query) ||
          alt.alternative_to.some((altTo) => altTo.toLowerCase().includes(query)) ||
          (alt.tags && alt.tags.some((tag: string) => tag.toLowerCase().includes(query)))
      );
    }

    return filtered;
  }, [alternatives, selectedCategory, selectedAlternativeTo, searchQuery]);

  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-20">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Open Source Alternatives</h1>
            <p className="text-gray-300 mb-6">Discover free and open source alternatives to popular software</p>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-6">
              <SearchBar
                placeholder="Search open source alternatives..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                containerClassName="flex-1 max-w-2xl"
                showSearchButton={false}
              />
              <div className="flex gap-2">
                <FilterDropdown
                  label="Category"
                  groups={[
                    {
                      label: "Category",
                      options: [
                        { value: "all", label: "All Categories" },
                        ...allCategories.map((cat) => ({ value: cat, label: cat })),
                      ],
                    },
                  ]}
                  selectedCategory={selectedCategory}
                  onSelect={setSelectedCategory}
                  onLanguageSelect={() => {}}
                  onCategorySelect={() => {}}
                  enableNested={false}
                  icon={<Filter className="h-4 w-4" />}
                  className="w-48"
                />
                <FilterDropdown
                  label="Alternative to"
                  groups={[
                    {
                      label: "Alternative to",
                      options: [
                        { value: "all", label: "All" },
                        ...allAlternativesTo.map((altTo) => ({ value: altTo, label: altTo })),
                      ],
                    },
                  ]}
                  selectedLanguage={selectedAlternativeTo}
                  onSelect={setSelectedAlternativeTo}
                  onLanguageSelect={() => {}}
                  onCategorySelect={() => {}}
                  enableNested={false}
                  icon={<Filter className="h-4 w-4" />}
                  className="w-48"
                />
              </div>
            </div>

            {!loading && filteredAlternatives && (
              <p className="text-gray-300 mb-6">{filteredAlternatives.length} alternatives found</p>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="h-[140px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg animate-pulse"
                />
              ))}
            </div>
          ) : error ? (
            <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-6">
              <p className="text-red-400">Error loading alternative repositories: {error}</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredAlternatives?.map((alternative: ProductAlternative) => {
                  const githubUrl = alternative.github_url || "";
                  const parts = githubUrl.replace("https://github.com/", "").split("/");
                  const ownerLogin = parts[0] || "unknown";
                  const avatarUrl = `https://avatars.githubusercontent.com/${ownerLogin}?s=200&v=4`;
                  const tags = alternative.tags || [];
                  const visibleTags = tags.slice(0, 3);
                  const remainingTags = tags.slice(3);

                  return (
                    <div key={alternative.id} className="flex">
                      <HoverBorderGradient
                        containerClassName="rounded-2xl h-full"
                        className="bg-black text-white border-neutral-800 p-6 rounded-2xl h-full flex flex-col"
                      >
                        <div className="flex items-start gap-4 h-full">
                          <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-neutral-800">
                            <Image
                              src={avatarUrl}
                              alt={`${alternative.name} avatar`}
                              width={48}
                              height={48}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.style.display = "none";
                                target.nextElementSibling?.classList.remove("hidden");
                              }}
                            />
                            <div className="w-full h-full bg-neutral-800 hidden items-center justify-center text-white font-bold text-lg">
                              {alternative.name.charAt(0).toUpperCase()}
                            </div>
                          </div>
                          <div className="flex-1 min-w-0 flex flex-col h-full">
                            <h3 className="text-lg font-semibold text-white mb-2">{alternative.name}</h3>
                            <p className="text-sm text-gray-400 mb-3 line-clamp-2">{alternative.description}</p>

                            <div className="flex items-center gap-4 mb-3">
                              <div className="flex items-center gap-1 text-xs text-gray-400">
                                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                {alternative.category}
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-1 mb-3">
                              {visibleTags.map((tag) => (
                                <span key={tag} className="px-2 py-1 text-xs bg-blue-500/20 text-blue-300 rounded">
                                  {tag}
                                </span>
                              ))}
                              {remainingTags.length > 0 && (
                                <TagTooltip tags={remainingTags.map((tag) => ({ id: tag, name: tag }))}>
                                  <span className="px-2 py-1 text-xs bg-gray-500/20 text-gray-300 rounded cursor-help">
                                    +{remainingTags.length}
                                  </span>
                                </TagTooltip>
                              )}
                            </div>

                            <div className="flex flex-wrap gap-1 mb-4 flex-grow">
                              {alternative.alternative_to.map((altTo) => (
                                <span
                                  key={altTo}
                                  className="px-2 py-1 text-xs bg-purple-500/20 text-purple-300 rounded"
                                >
                                  {altTo}
                                </span>
                              ))}
                            </div>

                            <div className="flex gap-2 mt-auto">
                              <HoverBorderGradient
                                containerClassName="rounded-lg"
                                className="bg-neutral-900 text-white border-neutral-700 px-3 py-1.5 rounded-lg text-sm"
                              >
                                <a
                                  href={githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-1 text-white hover:text-blue-400 transition-colors"
                                >
                                  <ExternalLink className="w-3 h-3" />
                                  GitHub
                                </a>
                              </HoverBorderGradient>
                              {alternative.website && (
                                <HoverBorderGradient
                                  containerClassName="rounded-lg"
                                  className="bg-neutral-900 text-white border-neutral-700 px-3 py-1.5 rounded-lg text-sm"
                                >
                                  <a
                                    href={alternative.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1 text-white hover:text-green-400 transition-colors"
                                  >
                                    <ExternalLink className="w-3 h-3" />
                                    Website
                                  </a>
                                </HoverBorderGradient>
                              )}
                            </div>
                          </div>
                        </div>
                      </HoverBorderGradient>
                    </div>
                  );
                })}
              </div>

              {filteredAlternatives?.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-400">No alternatives found matching your search.</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
