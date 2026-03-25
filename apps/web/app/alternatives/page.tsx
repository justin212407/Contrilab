"use client";

import { useState, useEffect } from "react";
import { Spotlight, ResultCard, SearchBar, LoaderOne } from "@repo/ui";
import { ProductAlternative } from "@repo/schemas";
import { Filter, SlidersHorizontal } from "lucide-react";

export default function AlternativesPage() {
  const [alternatives, setAlternatives] = useState<ProductAlternative[]>([]);
  const [filteredAlternatives, setFilteredAlternatives] = useState<ProductAlternative[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);

  useEffect(() => {
    const fetchAlternatives = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/organizations/alternatives?limit=100");
        if (response.ok) {
          const data: ProductAlternative[] = await response.json();
          setAlternatives(data);
          setFilteredAlternatives(data);
        } else {
          throw new Error("Failed to fetch alternatives");
        }
      } catch (error) {
        setError(error instanceof Error ? error.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchAlternatives();
  }, []);

  useEffect(() => {
    let filtered = alternatives;

    if (searchQuery) {
      filtered = filtered.filter(
        (alternative) =>
          alternative.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          alternative.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          alternative.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          alternative.alternative_to.some((alt) => alt.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    if (selectedCategories.length > 0) {
      filtered = filtered.filter((alternative) => selectedCategories.includes(alternative.category));
    }

    if (selectedLanguages.length > 0) {
      filtered = filtered.filter(
        (alternative) => alternative.language && selectedLanguages.includes(alternative.language)
      );
    }

    setFilteredAlternatives(filtered);
  }, [alternatives, searchQuery, selectedCategories, selectedLanguages]);

  const availableCategories = Array.from(new Set(alternatives.map((alt) => alt.category)));
  const availableLanguages = Array.from(new Set(alternatives.map((alt) => alt.language).filter(Boolean))) as string[];

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const handleLanguageToggle = (language: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(language) ? prev.filter((l) => l !== language) : [...prev, language]
    );
  };

  if (loading) {
    return (
      <div className="relative overflow-x-hidden">
        <div className="fixed inset-0 bg-black -z-10" />
        <div className="fixed inset-0 -top-24 overflow-hidden">
          <Spotlight
            translateY={-200}
            width={800}
            height={1600}
            smallWidth={300}
            duration={8}
            xOffset={120}
            gradientFirst="radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(174, 100%, 70%, .05) 0, hsla(174, 80%, 55%, .012) 50%, hsla(174, 60%, 40%, 0) 80%)"
            gradientSecond="radial-gradient(50% 50% at 50% 50%, hsla(174, 90%, 65%, .035) 0, hsla(174, 70%, 50%, .012) 80%, transparent 100%)"
            gradientThird="radial-gradient(50% 50% at 50% 50%, hsla(174, 80%, 60%, .025) 0, hsla(174, 60%, 45%, .008) 80%, transparent 100%)"
          />
        </div>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <LoaderOne />
            <p className="text-muted-foreground mt-4">Loading alternatives...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive mb-4">Error: {error}</p>
          <button onClick={() => window.location.reload()} className="text-[#01796E] hover:underline">
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-x-hidden">
      <div className="fixed inset-0 bg-black -z-10" />
      <div className="fixed inset-0 -top-24 overflow-hidden">
        <Spotlight
          translateY={-200}
          width={800}
          height={1600}
          smallWidth={300}
          duration={8}
          xOffset={120}
          gradientFirst="radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(174, 100%, 70%, .05) 0, hsla(174, 80%, 55%, .012) 50%, hsla(174, 60%, 40%, 0) 80%)"
          gradientSecond="radial-gradient(50% 50% at 50% 50%, hsla(174, 90%, 65%, .035) 0, hsla(174, 70%, 50%, .012) 80%, transparent 100%)"
          gradientThird="radial-gradient(50% 50% at 50% 50%, hsla(174, 80%, 60%, .025) 0, hsla(174, 60%, 45%, .008) 80%, transparent 100%)"
        />
      </div>

      <div className="relative min-h-[30vh]">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 flex items-center justify-center min-h-[30vh]">
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-3">Open Source Alternatives</h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Discover open source alternatives to popular proprietary software and services.
            </p>
          </div>
        </div>
      </div>

      <main className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-2xl mx-auto mb-8">
            <SearchBar
              placeholder="Search alternatives..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              showSearchButton={false}
            />
          </div>

          <div className="flex gap-8">
            <div className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-6 bg-black/20 backdrop-blur-sm border border-border/40 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <SlidersHorizontal className="h-5 w-5 text-[#01796E]" />
                  <h3 className="text-lg font-semibold text-white">Filters</h3>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-medium text-gray-300 mb-3">Category</h4>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {availableCategories.slice(0, 10).map((category) => (
                      <label key={category} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(category)}
                          onChange={() => handleCategoryToggle(category)}
                          className="rounded border-gray-600 text-[#01796E] focus:ring-[#01796E]"
                        />
                        <span className="text-sm text-gray-300">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-300 mb-3">Languages</h4>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {availableLanguages.slice(0, 10).map((language) => (
                      <label key={language} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedLanguages.includes(language)}
                          onChange={() => handleLanguageToggle(language)}
                          className="rounded border-gray-600 text-[#01796E] focus:ring-[#01796E]"
                        />
                        <span className="text-sm text-gray-300">{language}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button className="lg:hidden fixed top-32 right-4 z-50 bg-black/40 backdrop-blur-sm border border-border/40 rounded-full p-3">
              <Filter className="h-5 w-5 text-[#01796E]" />
            </button>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-6">
                <p className="text-gray-300">
                  Showing {filteredAlternatives.length} of {alternatives.length} alternatives
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredAlternatives.map((alternative) => (
                  <ResultCard
                    key={alternative.id}
                    name={alternative.name}
                    full_name={alternative.name}
                    description={alternative.description}
                    html_url={alternative.website || alternative.github_url || "#"}
                    stargazers_count={alternative.stargazers_count || 0}
                    language={alternative.language || null}
                    topics={alternative.tags}
                    owner={{
                      login: alternative.name,
                      avatar_url:
                        alternative.logo_url ||
                        `https://via.placeholder.com/40x40/01796E/FFFFFF?text=${alternative.name.charAt(0)}`,
                    }}
                  />
                ))}
              </div>

              {filteredAlternatives.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-400">No alternatives found matching your criteria.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
