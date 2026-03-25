import { NextResponse } from "next/server";
import { productAlternativeSchema } from "@repo/schemas";
import { withAPIProtection } from "../../../lib/api-protection";

interface AlternativeItem {
  id: string;
  name: string;
  description: string;
  website?: string;
  github_url: string;
  alternative_to: string[];
  category: string;
  logo_url?: string;
  tags?: string[];
}

async function parseAwesomeAlternatives(): Promise<AlternativeItem[]> {
  const response = await fetch(
    "https://raw.githubusercontent.com/diegoleme/awesome-open-source-alternatives/master/README.md"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch awesome alternatives data");
  }

  const markdown = await response.text();
  const alternatives: AlternativeItem[] = [];

  // Split by ### headers to get each proprietary tool section
  const sections = markdown.split(/### \[([^\]]+)\]\(([^)]+)\)/);

  for (let i = 1; i < sections.length; i += 3) {
    const proprietaryName = sections[i];
    const proprietaryUrl = sections[i + 1];
    const content = sections[i + 2];

    if (!content) continue;

    // Extract GitHub links for alternatives
    const githubMatches = content.match(/- \[([^\]]+)\]\((https:\/\/github\.com\/[^)]+)\)/g);

    if (githubMatches) {
      githubMatches.forEach((match) => {
        const linkMatch = match.match(/- \[([^\]]+)\]\((https:\/\/github\.com\/[^)]+)\)/);
        if (linkMatch && linkMatch[1] && linkMatch[2] && proprietaryName) {
          const altName = linkMatch[1];
          const githubUrl = linkMatch[2];

          // Derive category from proprietary tool name
          const category = getCategory(proprietaryName);

          alternatives.push({
            id: `${proprietaryName.toLowerCase().replace(/\s+/g, "-")}-${altName.toLowerCase().replace(/\s+/g, "-")}`,
            name: altName,
            description: `Open source alternative to ${proprietaryName}`,
            website: proprietaryUrl,
            github_url: githubUrl,
            alternative_to: [proprietaryName],
            category,
            tags: generateTags(altName, proprietaryName, category),
          });
        }
      });
    }
  }

  return alternatives;
}

function getCategory(proprietaryName: string): string {
  const categoryMap: Record<string, string> = {
    "1Password": "Security & Password Management",
    Algolia: "Search & Analytics",
    "Amazon S3": "Cloud Storage",
    Asana: "Project Management",
    Auth0: "Authentication",
    Canny: "Feedback Management",
    cPanel: "Web Hosting & Management",
    Disqus: "Comments & Discussion",
    Evernote: "Note Taking",
    Facebook: "Social Media",
    Github: "Code Repository",
    "Google Analytics": "Analytics",
    "Google Docs": "Document Editing",
    "Google Drive": "Cloud Storage",
    "Google Photos": "Photo Management",
    Heroku: "Platform as a Service",
    Hubspot: "CRM & Marketing",
    Intercom: "Customer Communication",
    Instagram: "Social Media",
    Npm: "Package Management",
    Netlify: "Static Site Hosting",
    Postman: "API Development",
    Salesforce: "CRM",
    SAP: "Enterprise Software",
    Segment: "Customer Data Platform",
    Shopify: "E-commerce",
    Slack: "Team Communication",
    TeamViewer: "Remote Access",
    Trello: "Project Management",
    Typeform: "Forms & Surveys",
    Youtube: "Video Platform",
    Zapier: "Automation",
    Zendesk: "Customer Support",
    Zoom: "Video Conferencing",
  };

  return categoryMap[proprietaryName] || "Other";
}

function generateTags(altName: string, proprietaryName: string, category: string): string[] {
  const tags = [
    category.toLowerCase().replace(/\s+/g, "-"),
    proprietaryName.toLowerCase().replace(/\s+/g, "-"),
    "open-source",
    "alternative",
  ];

  // Add specific tags based on category
  if (category.includes("Security")) tags.push("security", "privacy");
  if (category.includes("Cloud")) tags.push("cloud", "storage");
  if (category.includes("Analytics")) tags.push("analytics", "tracking");
  if (category.includes("Communication")) tags.push("chat", "messaging");
  if (category.includes("Management")) tags.push("productivity", "organization");

  return [...new Set(tags)]; // Remove duplicates
}

// Cache for 1 hour
let cachedData: AlternativeItem[] | null = null;
let cacheTime: number = 0;
const CACHE_DURATION = 60 * 60 * 1000; // 1 hour

export const GET = withAPIProtection(
  async () => {
    try {
      const now = Date.now();

      // Check if we have cached data and it's still fresh
      if (cachedData && now - cacheTime < CACHE_DURATION) {
        return NextResponse.json(cachedData);
      }

      // Fetch fresh data
      const alternatives = await parseAwesomeAlternatives();

      // Validate each item with our schema
      const validatedData = alternatives.map((item) => {
        return productAlternativeSchema.parse(item);
      });

      // Update cache
      cachedData = validatedData;
      cacheTime = now;

      return NextResponse.json(validatedData);
    } catch (error) {
      console.error("Alternatives API error:", error);
      return NextResponse.json({ error: "Failed to load alternatives data" }, { status: 500 });
    }
  },
  {
    checkReferrer: true,
    rateLimitKey: "alternatives",
    requireAuth: false,
  }
);
