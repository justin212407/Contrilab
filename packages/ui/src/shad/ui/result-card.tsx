"use client";

import React from "react";
import { Star, ExternalLink } from "lucide-react";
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

export function ResultCard({
  name,
  full_name, // eslint-disable-line @typescript-eslint/no-unused-vars
  description,
  html_url,
  stargazers_count,
  language,
  topics,
  owner,
  className,
  buttonText = "View Project",
  buttonUrl,
  showButton = true,
}: ResultCardProps) {
  const limitedDescription = limitToSentences(description, 2);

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
            src={owner.avatar_url}
            alt={`${owner.login} avatar`}
            className="w-10 h-10 rounded-full object-cover flex-shrink-0 ring-2 ring-border/20"
          />

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white hover:text-[#01796E] transition-colors truncate">
                <a href={html_url} target="_blank" rel="noopener noreferrer">
                  {name}
                </a>
              </h3>

              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Star className="h-4 w-4 fill-[#01796E] text-[#01796E]" />
                <span className="font-medium">{stargazers_count.toLocaleString()}</span>
              </div>
            </div>

            <p className="text-sm text-gray-400 mt-1">{owner.login}</p>
          </div>
        </div>

        <div className="mb-4">
          {limitedDescription ? (
            <p className="text-gray-300 leading-relaxed text-sm line-clamp-2">{limitedDescription}</p>
          ) : description ? (
            <p className="text-gray-300 leading-relaxed text-sm line-clamp-2">{description}</p>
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
          <div className="flex flex-wrap gap-2">
            {topics?.slice(0, 2).map((topic) => (
              <Badge
                key={topic}
                variant="outline"
                className="text-white text-xs"
                style={{ backgroundColor: "#121617", borderColor: "#121617" }}
              >
                {topic}
              </Badge>
            ))}
            {topics && topics.length > 2 && (
              <TagTooltip
                tags={topics.slice(2).map((topic, index) => ({
                  id: `${index}`,
                  name: topic,
                  color: null,
                }))}
                side="top"
                align="center"
              >
                <Badge
                  variant="outline"
                  className="text-white text-xs cursor-help hover:bg-[#01796E]/20 transition-colors"
                  style={{ backgroundColor: "#121617", borderColor: "#121617" }}
                >
                  +{topics.length - 2}
                </Badge>
              </TagTooltip>
            )}
          </div>
        </div>

        {showButton && (
          <div className="flex justify-end mt-auto pt-2">
            <a href={buttonUrl || html_url} target="_blank" rel="noopener noreferrer">
              <HoverBorderGradient className="!bg-black/40 hover:!bg-black/60 !px-3 !py-1.5 !rounded-lg group/btn">
                <span className="flex items-center gap-1.5 text-white font-medium">
                  <span className="text-xs">{buttonText}</span>
                  <ExternalLink className="h-3 w-3 transition-transform group-hover/btn:translate-x-0.5" />
                </span>
              </HoverBorderGradient>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
