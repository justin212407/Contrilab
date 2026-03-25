"use client";

import { GitHubIssue } from "@repo/schemas";
import { Calendar, ExternalLink, MessageSquare } from "lucide-react";
import { Badge } from "../shad/ui/badge";
import { GlowingEffect } from "../shad/ui/glowing-effect";
import { cn } from "../lib/utils";

interface IssueCardProps {
  issue: GitHubIssue;
  repoName?: string;
  repoOwner?: string;
  className?: string;
}

const limitToSentences = (text: string | null, maxSentences: number = 2): string => {
  if (!text) return "";

  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);

  if (sentences.length > 1) {
    const limitedSentences = sentences.slice(0, maxSentences);
    const result = limitedSentences.join(". ");
    const needsEnding = sentences.length > maxSentences;
    return result + (needsEnding ? "..." : "");
  }

  if (text.length <= 120) {
    return text;
  }

  const truncated = text.substring(0, 120);
  const lastSpace = truncated.lastIndexOf(" ");

  return (lastSpace > 0 ? truncated.substring(0, lastSpace) : truncated) + "...";
};

export function IssueCard({ issue, repoName, repoOwner, className }: IssueCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getRelativeTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return "just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} min ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    return formatDate(dateString);
  };

  const getLanguageFromLabels = () => {
    const languageLabels = issue.labels.filter((label) =>
      ["javascript", "typescript", "python", "java", "go", "rust", "c++", "c#", "html", "css"].includes(
        label.name.toLowerCase()
      )
    );

    if (languageLabels.length > 0 && languageLabels[0]) {
      return languageLabels[0].name;
    }

    return "TypeScript";
  };

  const language = getLanguageFromLabels();
  const repositoryName = repoName || issue.html_url.split("/")[4] || "repository";
  const limitedDescription = limitToSentences(issue.body, 2);

  return (
    <div
      className={cn(
        "relative border border-border/40 rounded-xl p-6 bg-black/20 backdrop-blur-sm hover:bg-black/30 transition-all duration-300 overflow-hidden group h-60 flex flex-col",
        className
      )}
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

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-start gap-3 mb-3">
          <img
            src={issue.user.avatar_url}
            alt={`${issue.user.login} avatar`}
            className="w-10 h-10 rounded-full object-cover flex-shrink-0 ring-2 ring-border/20"
          />

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-white hover:text-[#01796E] transition-colors truncate">
                  <a href={issue.html_url} target="_blank" rel="noopener noreferrer">
                    #{issue.number} {issue.title}
                  </a>
                </h3>
                <p className="text-sm text-gray-400 mt-1">
                  {repoOwner ? `${repoOwner}/${repositoryName}` : repositoryName} • by {issue.user.login}
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-300 ml-2">
                <MessageSquare className="h-4 w-4 text-[#01796E]" />
                <span className="font-medium">{issue.comments}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-4">
          {limitedDescription ? (
            <p className="text-gray-300 leading-relaxed text-sm line-clamp-2">{limitedDescription}</p>
          ) : issue.body ? (
            <p className="text-gray-300 leading-relaxed text-sm line-clamp-2">{issue.body}</p>
          ) : (
            <p className="text-gray-400 leading-relaxed text-sm italic">No description available</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-4">
          {language && (
            <Badge
              variant="secondary"
              className="text-white transition-all duration-300 hover:bg-[#01796E] hover:border-[#01796E] hover:scale-105"
              style={{ backgroundColor: "#121617", borderColor: "#121617" }}
            >
              {language}
            </Badge>
          )}
          <Badge
            variant="outline"
            className={cn(
              "text-white text-xs",
              issue.state === "open"
                ? "bg-green-900/30 border-green-500/50 text-green-300"
                : "bg-red-900/30 border-red-500/50 text-red-300"
            )}
          >
            {issue.state === "open" ? "Open" : "Closed"}
          </Badge>

          <div className="flex flex-wrap gap-2">
            {issue.labels?.slice(0, 2).map((label) => (
              <Badge
                key={label.id}
                variant="outline"
                className="text-white text-xs"
                style={{
                  backgroundColor: `#${label.color}20`,
                  borderColor: `#${label.color}40`,
                  color: `#${label.color}`,
                }}
              >
                {label.name}
              </Badge>
            ))}
            {issue.labels && issue.labels.length > 2 && (
              <Badge
                variant="outline"
                className="text-white text-xs cursor-help hover:bg-[#01796E]/20 transition-colors"
                style={{ backgroundColor: "#121617", borderColor: "#121617" }}
              >
                +{issue.labels.length - 2}
              </Badge>
            )}
          </div>
        </div>

        <div className="flex justify-between items-center mt-auto pt-2">
          <div className="flex items-center gap-1 text-sm text-gray-400">
            <Calendar className="h-3 w-3" />
            <span>Created {getRelativeTime(issue.created_at)}</span>
          </div>

          <a href={issue.html_url} target="_blank" rel="noopener noreferrer">
            <div className="flex items-center gap-1.5 text-[#01796E] hover:text-[#01796E]/80 transition-colors">
              <span className="text-xs font-medium">View Issue</span>
              <ExternalLink className="h-3 w-3" />
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
