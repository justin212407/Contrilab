import { NextRequest, NextResponse } from "next/server";
import { type GSoCOrganizationSingleYear, type GSoCYearData, gsocQuerySchema, validateQuery } from "@repo/schemas";
import { withAPIProtection } from "../../../lib/api-protection";

export const GET = withAPIProtection(
  async (request: NextRequest) => {
    try {
      const { searchParams } = new URL(request.url);
      const query = validateQuery(gsocQuerySchema, searchParams);
      const year = query.year ?? 2025;
      const limit = query.limit ?? 50;

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);

      const gsocResponse = await fetch(`https://api.gsocorganizations.dev/${year}.json`, {
        headers: {
          Accept: "application/json",
          "User-Agent": "Contrilab",
        },
        signal: controller.signal,
        next: { revalidate: 3600 },
      });

      clearTimeout(timeoutId);

      if (!gsocResponse.ok) {
        throw new Error(`GSoC API error: ${gsocResponse.status}`);
      }

      const data = await gsocResponse.json();
      const rawOrganizations = data.organizations || [];

      const validatedOrganizations: GSoCOrganizationSingleYear[] = [];
      for (const org of rawOrganizations) {
        try {
          const cleanedOrg = {
            name: org.name || "Unknown Organization",
            image_url: org.image_url || "",
            image_background_color: org.image_background_color,
            description: org.description || "",
            url: org.url || "",
            num_projects: org.num_projects || 0,
            category: org.category || "Other",
            projects_url: org.projects_url || "",
            irc_channel: org.irc_channel,
            contact_email: org.contact_email,
            mailing_list: org.mailing_list,
            twitter_url: org.twitter_url,
            blog_url: org.blog_url,
            topics: org.topics || [],
            technologies: org.technologies || [],
            projects: (org.projects || []).map(
              (p: {
                title: string;
                description: string;
                short_description: string;
                student_name: string;
                project_url: string;
                code_url?: string | null;
              }) => ({
                title: p.title || "",
                short_description: p.short_description || "",
                description: p.description || "",
                student_name: p.student_name || "",
                code_url: p.code_url,
                project_url: p.project_url || "",
              })
            ),
          };
          validatedOrganizations.push(cleanedOrg);
        } catch (err) {
          console.warn(`Skipping invalid organization: ${org.name}`, err);
        }

        if (validatedOrganizations.length >= limit) break;
      }

      const response = {
        year: year,
        archive_url: data.archive_url || `https://summerofcode.withgoogle.com/programs/${year}/organizations`,
        organizations: validatedOrganizations,
      };

      return NextResponse.json(response);
    } catch (error) {
      console.error("GSoC organizations error:", error);
      const status = 500;

      const fallbackYear = 2025;
      const fallbackOrgs: GSoCOrganizationSingleYear[] = [];

      const response: GSoCYearData = {
        year: fallbackYear,
        archive_url: `https://summerofcode.withgoogle.com/programs/${fallbackYear}/organizations`,
        organizations: fallbackOrgs,
      };

      return NextResponse.json(response, { status });
    }
  },
  {
    checkReferrer: true,
    rateLimitKey: "gsoc",
    requireAuth: false,
  }
);
