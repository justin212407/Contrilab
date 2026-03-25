"use client";

import React from "react";
import { Star, ExternalLink, Clock } from "lucide-react";
import { Badge } from "./badge";
import { HoverBorderGradient } from "./hover-border-gradient";
import { GlowingEffect } from "./glowing-effect";
import { TagTooltip } from "../../components/tooltip";
import { cn } from "../../lib/utils";

interface ResultCardProps {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  topics: string[];
  updated_at?: string;
  owner: {
    login: string;
    avatar_url: string;
  };
  className?: string;
  buttonText?: string;
  buttonUrl?: string;
  showButton?: boolean;
}

const limitToSentences = (text: string | null, maxSentences: number = 2): string => {
  if (!text) return "";

  // First try to split by sentence-ending punctuation
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);

  if (sentences.length > 1) {
    const limitedSentences = sentences.slice(0, maxSentences);
    const result = limitedSentences.join(". ");
    const needsEnding = sentences.length > maxSentences;
    return result + (needsEnding ? "..." : "");
  }

  // If no sentence-ending punctuation found, just limit by character count
  if (text.length <= 120) {
    return text;
  }

  // Find the last space before 120 characters to avoid cutting words
  const truncated = text.substring(0, 120);
  const lastSpace = truncated.lastIndexOf(" ");

  return (lastSpace > 0 ? truncated.substring(0, lastSpace) : truncated) + "...";
};

const getRelativeTime = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return "just now";
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  if (diffInSeconds < 31536000) return `${Math.floor(diffInSeconds / 2592000)}mo ago`;
  return `${Math.floor(diffInSeconds / 31536000)}y ago`;
};

export function RepoCard({
  name,
  full_name, // eslint-disable-line @typescript-eslint/no-unused-vars
  description,
  html_url,
  stargazers_count,
  language,
  topics,
  updated_at,
  owner,
  className,
  buttonText = "View Project",
  buttonUrl,
  showButton = true,
}: ResultCardProps) {
  const limitedDescription = limitToSentences(description, 1);

  return (
    <div
      className={cn(
        "relative border border-border/40 rounded-lg p-5 bg-black/20 backdrop-blur-sm hover:bg-black/30 transition-all duration-300 overflow-visible group min-h-[146px] flex flex-col",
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

      <div className="relative z-10 flex w-full gap-3">
        <div className="flex-shrink-0">
          <img
            src={owner.avatar_url}
            alt={`${owner.login} avatar`}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-border/20"
          />
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-semibold text-white hover:text-[#01796E] transition-colors truncate leading-tight">
                <a href={html_url} target="_blank" rel="noopener noreferrer">
                  {name}
                </a>
              </h3>
              <p className="text-sm text-gray-400 leading-tight">{owner.login}</p>
            </div>

            <div className="flex flex-col items-end gap-1 flex-shrink-0">
              <div className="flex items-center gap-1 text-xs text-gray-300">
                <Star className="h-3 w-3 fill-[#01796E] text-[#01796E]" />
                <span className="font-medium">
                  {stargazers_count > 999
                    ? `${(stargazers_count / 1000).toFixed(1)}k`
                    : stargazers_count.toLocaleString()}
                </span>
              </div>
              {updated_at && (
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <Clock className="h-3 w-3" />
                  <span>{getRelativeTime(updated_at)}</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 min-h-0 flex items-center">
            {limitedDescription ? (
              <p className="text-gray-300 text-sm line-clamp-1 leading-tight">{limitedDescription}</p>
            ) : description ? (
              <p className="text-gray-300 text-sm line-clamp-1 leading-tight">{description}</p>
            ) : (
              <p className="text-gray-400 text-sm italic leading-tight">No description available</p>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 min-w-0 flex-1">
              {language && (
                <Badge
                  variant="secondary"
                  className="text-white text-xs px-1.5 py-0.5 transition-all duration-300 hover:bg-[#01796E] hover:border-[#01796E] flex-shrink-0"
                  style={{ backgroundColor: "#1f2937", borderColor: "#1f2937" }}
                >
                  {language}
                </Badge>
              )}

              {topics && topics.length > 0 && (
                <TagTooltip
                  tags={topics.map((topic, index) => ({
                    id: `${index}`,
                    name: topic,
                    color: null,
                  }))}
                  side="top"
                  align="center"
                >
                  <Badge
                    variant="outline"
                    className="text-white text-xs px-1.5 py-0.5 cursor-help hover:bg-[#01796E]/20 transition-colors flex-shrink-0"
                    style={{ backgroundColor: "#1f2937", borderColor: "#1f2937" }}
                  >
                    +{topics.length}
                  </Badge>
                </TagTooltip>
              )}
            </div>

            {showButton && (
              <div className="flex-shrink-0">
                <a href={buttonUrl || html_url} target="_blank" rel="noopener noreferrer">
                  <HoverBorderGradient className="!bg-black/40 hover:!bg-black/60 !px-3 !py-2 !rounded-md group/btn">
                    <span className="flex items-center gap-1 text-white font-medium">
                      <span className="text-sm">{buttonText}</span>
                      <ExternalLink className="h-2.5 w-2.5 transition-transform group-hover/btn:translate-x-0.5" />
                    </span>
                  </HoverBorderGradient>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
