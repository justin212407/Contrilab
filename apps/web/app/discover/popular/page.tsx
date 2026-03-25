"use client";

import { DiscoverPageTemplate, renderRepoCard, createRepoPageConfig } from "@repo/ui";

export default function PopularPage() {
  const config = createRepoPageConfig("/api/organizations/popular?limit=50");

  return (
    <DiscoverPageTemplate
      title="Popular Repositories"
      description="Discover the most popular open source repositories"
      searchPlaceholder="Search popular repositories..."
      config={config}
      renderCard={renderRepoCard}
      emptyStateMessage="No repositories found matching your search."
    />
  );
}
