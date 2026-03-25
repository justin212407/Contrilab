"use client";

import { DiscoverPageTemplate, renderRepoCard, createRepoPageConfig } from "@repo/ui";

export default function TrendingPage() {
  const config = createRepoPageConfig("/api/organizations/trending?period=weekly&limit=50");

  return (
    <DiscoverPageTemplate
      title="Trending Repositories"
      description="Discover the most popular trending open source projects"
      searchPlaceholder="Search trending repositories..."
      config={config}
      renderCard={renderRepoCard}
      emptyStateMessage="No repositories found matching your search."
    />
  );
}
