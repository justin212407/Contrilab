import { NextResponse, NextRequest } from "next/server";
import { ycStartupSchema } from "@repo/schemas";
import { withAPIProtection } from "../../../lib/api-protection";

const YC_OSS_API_URL = "https://yc-oss.github.io/api/tags/open-source.json";

interface YCCompany {
  id: number;
  name: string;
  slug: string;
  one_liner?: string;
  long_description?: string;
  website?: string;
  batch: string;
  team_size?: number;
  industry?: string;
  subindustry?: string;
  tags?: string[];
  status?: string;
  launched_at?: number;
  regions?: string[];
  url?: string;
}

interface TransformedYCCompany {
  id: string;
  name: string;
  slug?: string;
  description?: string;
  one_liner?: string;
  long_description?: string;
  website?: string;
  batch: string;
  team_size?: number;
  industry?: string;
  subindustry?: string;
  tags?: string[];
  status?: string;
  launched_at?: number;
  regions?: string[];
  url?: string;
  github_url?: string;
  logo_url?: string;
  category?: string;
  founded_year?: number;
  employee_count?: string;
}

let cachedData: TransformedYCCompany[] | null = null;
let cacheTimestamp = 0;
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

function extractGitHubUrl(company: YCCompany): string | undefined {
  const githubRegex = /https?:\/\/github\.com\/[^\s)]+/i;

  if (company.long_description) {
    const match = company.long_description.match(githubRegex);
    if (match) return match[0];
  }

  if (company.website && company.website.includes("github.com")) {
    return company.website;
  }

  return undefined;
}

function getGitHubOwner(githubUrl: string): string | null {
  const match = githubUrl.match(/github\.com\/([^/]+)/);
  return match?.[1] ?? null;
}

function getGitHubAvatarUrl(githubUrl: string): string {
  const owner = getGitHubOwner(githubUrl);
  return owner ? `https://avatars.githubusercontent.com/${owner}?s=200&v=4` : "";
}

// Transform YC API data to our schema
function transformYCData(companies: YCCompany[]): TransformedYCCompany[] {
  return companies.map((company) => {
    const githubUrl = extractGitHubUrl(company);
    const foundedYear = company.launched_at ? new Date(company.launched_at * 1000).getFullYear() : undefined;

    return {
      id: String(company.id),
      name: company.name,
      slug: company.slug,
      description: company.one_liner || company.long_description?.slice(0, 200) + "..." || "",
      one_liner: company.one_liner,
      long_description: company.long_description,
      website: company.website,
      batch: company.batch,
      team_size: company.team_size,
      industry: company.industry,
      subindustry: company.subindustry,
      tags: company.tags || [],
      status: company.status,
      launched_at: company.launched_at,
      regions: company.regions || [],
      url: company.url,
      // Computed fields
      github_url: githubUrl,
      logo_url: githubUrl ? getGitHubAvatarUrl(githubUrl) : "",
      category: company.industry || company.subindustry || "Other",
      founded_year: foundedYear,
      employee_count: company.team_size ? String(company.team_size) : undefined,
    };
  });
}

export const GET = withAPIProtection(
  async (request: NextRequest) => {
    try {
      const { searchParams } = new URL(request.url);
      const limit = parseInt(searchParams.get("limit") || "50");
      const search = searchParams.get("search")?.toLowerCase();
      const industry = searchParams.get("industry");
      const batch = searchParams.get("batch");
      const status = searchParams.get("status");

      const now = Date.now();
      if (!cachedData || now - cacheTimestamp > CACHE_DURATION) {
        console.log("Fetching fresh data from YC OSS API...");

        const response = await fetch(YC_OSS_API_URL, {
          next: { revalidate: 86400 }, // 24 hours
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch YC data: ${response.status}`);
        }

        const rawData = await response.json();
        cachedData = transformYCData(rawData);
        cacheTimestamp = now;
      }

      let filteredData = cachedData ? [...cachedData] : [];

      if (search) {
        filteredData = filteredData.filter(
          (company) =>
            company.name.toLowerCase().includes(search) ||
            company.description?.toLowerCase().includes(search) ||
            company.tags?.some((tag: string) => tag.toLowerCase().includes(search))
        );
      }

      if (industry && industry !== "all") {
        filteredData = filteredData.filter(
          (company) => company.industry === industry || company.subindustry === industry
        );
      }

      if (batch && batch !== "all") {
        filteredData = filteredData.filter((company) => company.batch === batch);
      }

      if (status && status !== "all") {
        filteredData = filteredData.filter((company) => company.status === status);
      }

      const limitedData = filteredData.slice(0, limit);

      const validatedData = limitedData
        .map((item) => {
          try {
            return ycStartupSchema.parse(item);
          } catch (error) {
            console.warn("Validation error for item:", item.name, error);
            return null;
          }
        })
        .filter(Boolean);

      return NextResponse.json(validatedData);
    } catch (error) {
      console.error("Error fetching YC startups:", error);
      return NextResponse.json({ error: "Failed to fetch YC startup data" }, { status: 500 });
    }
  },
  {
    checkReferrer: true, // Require valid origin/referrer
    rateLimitKey: "yc-startups", // Rate limit this endpoint
    requireAuth: false, // Set to true if you want to require authentication
  }
);
