"use client";

import { cn } from "../../lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { useState, memo } from "react";
import { ChevronUp, ChevronDown, Bookmark, BookmarkCheck, ExternalLink, User } from "lucide-react";
import { ShareButton } from "../../components/ShareButton";

const MemoizedCard = memo(
  ({
    item,
    index,
    hoveredIndex,
    onMouseEnter,
    onMouseLeave,
    onTagClick,
    onVote,
    onBookmark,
    onAuthorClick,
    showVoting,
    showBookmark,
    votingStates,
  }: {
    item: {
      title: string;
      description: string;
      link: string;
      id?: string;
      tags?: { id: string; name: string; color: string | null }[];
      createdAt?: Date;
      user?: { id: string; name: string; image?: string | null };
      upvotes?: number;
      downvotes?: number;
      userVote?: "UPVOTE" | "DOWNVOTE" | null;
      isBookmarked?: boolean;
    };
    index: number;
    hoveredIndex: number | null;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
    onTagClick?: (tag: string | null) => void;
    onVote?: (resourceId: string, voteType: "UPVOTE" | "DOWNVOTE") => void;
    onBookmark?: (resourceId: string) => void;
    onAuthorClick?: (authorName: string) => void;
    showVoting: boolean;
    showBookmark: boolean;
    votingStates: Record<string, boolean>;
  }) => {
    const netVotes = (item.upvotes || 0) - (item.downvotes || 0);
    const isVoting = item.id ? votingStates[item.id] : false;

    return (
      <div className="relative group  block p-2 h-full w-full" onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
        <AnimatePresence>
          {hoveredIndex === index && (
            <motion.span
              className="absolute inset-0 h-full w-full bg-neutral-200 dark:bg-slate-800/[0.8] block  rounded-3xl"
              layoutId="hoverBackground"
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition: { duration: 0.15 },
              }}
              exit={{
                opacity: 0,
                transition: { duration: 0.15, delay: 0.2 },
              }}
            />
          )}
        </AnimatePresence>
        <HoverCard>
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex-1 min-w-0">
              <HoverCardTitle>{item.title}</HoverCardTitle>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-zinc-500 hover:text-[#01796E] transition-colors inline-flex items-center gap-1 mt-1"
              >
                {new URL(item.link).hostname}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <ShareButton
                title={item.title}
                description={item.description}
                url={item.link}
                className="text-zinc-400 hover:text-[#01796E] p-1.5 rounded-lg hover:bg-zinc-800 transition-colors"
              />
              {showBookmark && item.id && (
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onBookmark?.(item.id!);
                  }}
                  className="p-1.5 rounded-lg hover:bg-zinc-800 transition-colors"
                  title={item.isBookmarked ? "Remove bookmark" : "Bookmark resource"}
                >
                  {item.isBookmarked ? (
                    <BookmarkCheck className="h-4 w-4 text-[#01796E]" />
                  ) : (
                    <Bookmark className="h-4 w-4 text-zinc-400" />
                  )}
                </button>
              )}
            </div>
          </div>

          <HoverCardDescription>{item.description}</HoverCardDescription>

          {item.createdAt && (
            <p className="text-xs text-zinc-500 mt-2">Added {new Date(item.createdAt).toLocaleDateString()}</p>
          )}

          {item.tags && item.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {item.tags.map((tag) => (
                <button
                  key={tag.id}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onTagClick?.(tag.name);
                  }}
                  className="text-xs px-2 py-1 rounded-full bg-zinc-800 text-zinc-300 hover:bg-zinc-700 transition-colors cursor-pointer"
                  style={{
                    backgroundColor: tag.color ? `${tag.color}40` : undefined,
                    borderColor: tag.color || undefined,
                    border: tag.color ? `1px solid ${tag.color}80` : undefined,
                  }}
                >
                  {tag.name}
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between mt-4">
            {showVoting && item.id ? (
              <div className="flex items-center gap-1">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onVote?.(item.id!, "UPVOTE");
                  }}
                  disabled={isVoting}
                  className={`p-1.5 rounded-lg transition-colors ${
                    isVoting
                      ? "opacity-50 cursor-not-allowed"
                      : item.userVote === "UPVOTE"
                        ? "bg-[#01796E]/20 text-[#01796E]"
                        : "hover:bg-zinc-800 text-zinc-400"
                  }`}
                  title="Upvote"
                >
                  <ChevronUp className="h-4 w-4" />
                </button>
                <span
                  className={`text-sm font-medium min-w-[2rem] text-center ${
                    netVotes > 0 ? "text-green-400" : netVotes < 0 ? "text-red-400" : "text-zinc-400"
                  }`}
                >
                  {netVotes}
                </span>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onVote?.(item.id!, "DOWNVOTE");
                  }}
                  disabled={isVoting}
                  className={`p-1.5 rounded-lg transition-colors ${
                    isVoting
                      ? "opacity-50 cursor-not-allowed"
                      : item.userVote === "DOWNVOTE"
                        ? "bg-red-500/20 text-red-400"
                        : "hover:bg-zinc-800 text-zinc-400"
                  }`}
                  title="Downvote"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div />
            )}

            {item.user && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onAuthorClick?.(item.user!.name);
                }}
                className="text-xs text-zinc-500 hover:text-[#01796E] transition-colors inline-flex items-center gap-1"
              >
                <User className="h-3 w-3" />
                by {item.user.name}
              </button>
            )}
          </div>
        </HoverCard>
      </div>
    );
  }
);

MemoizedCard.displayName = "MemoizedCard";

export const HoverEffect = memo(
  ({
    items,
    className,
    onTagClick,
    onVote,
    onBookmark,
    onAuthorClick,
    showVoting = false,
    showBookmark = false,
    votingStates = {},
  }: {
    items: {
      title: string;
      description: string;
      link: string;
      id?: string;
      tags?: { id: string; name: string; color: string | null }[];
      createdAt?: Date;
      user?: { id: string; name: string; image?: string | null };
      upvotes?: number;
      downvotes?: number;
      userVote?: "UPVOTE" | "DOWNVOTE" | null;
      isBookmarked?: boolean;
    }[];
    className?: string;
    onTagClick?: (tag: string | null) => void;
    onVote?: (resourceId: string, voteType: "UPVOTE" | "DOWNVOTE") => void;
    onBookmark?: (resourceId: string) => void;
    onAuthorClick?: (authorName: string) => void;
    showVoting?: boolean;
    showBookmark?: boolean;
    votingStates?: Record<string, boolean>;
  }) => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
      <div className={cn("grid grid-cols-1 md:grid-cols-2  lg:grid-cols-3  py-10", className)}>
        {items.map((item, idx) => (
          <MemoizedCard
            key={item?.id || item?.link}
            item={item}
            index={idx}
            hoveredIndex={hoveredIndex}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            onTagClick={onTagClick}
            onVote={onVote}
            onBookmark={onBookmark}
            onAuthorClick={onAuthorClick}
            showVoting={showVoting}
            showBookmark={showBookmark}
            votingStates={votingStates}
          />
        ))}
      </div>
    );
  }
);

HoverEffect.displayName = "HoverEffect";

export const HoverCard = ({ className, children }: { className?: string; children: React.ReactNode }) => {
  return (
    <div
      className={cn(
        "rounded-2xl h-full w-full p-4 overflow-hidden bg-black border border-transparent dark:border-[#01796E]/[0.3] group-hover:border-slate-700 relative z-20",
        className
      )}
    >
      <div className="relative z-50">
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
};
export const HoverCardTitle = ({ className, children }: { className?: string; children: React.ReactNode }) => {
  return <h4 className={cn("text-zinc-100 font-bold tracking-wide mt-4", className)}>{children}</h4>;
};
export const HoverCardDescription = ({ className, children }: { className?: string; children: React.ReactNode }) => {
  return <p className={cn("mt-8 text-zinc-400 tracking-wide leading-relaxed text-sm", className)}>{children}</p>;
};
