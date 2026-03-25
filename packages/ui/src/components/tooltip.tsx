"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "../lib/utils";

interface TooltipProps {
  children: React.ReactNode;
  content: React.ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  delayDuration?: number;
  className?: string;
  contentClassName?: string;
}

export function Tooltip({
  children,
  content,
  side = "top",
  align = "center",
  delayDuration = 500,
  className,
  contentClassName,
}: TooltipProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [shouldRender, setShouldRender] = React.useState(false);
  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const showTooltip = React.useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setShouldRender(true);
      setIsOpen(true);
    }, delayDuration);
  }, [delayDuration]);

  const hideTooltip = React.useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsOpen(false);
  }, []);

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const getTooltipPosition = () => {
    const positions = {
      top: {
        bottom: "100%",
        left: align === "start" ? "0%" : align === "end" ? "auto" : "50%",
        right: align === "end" ? "0%" : "auto",
        transform: align === "center" ? "translateX(-50%)" : undefined,
        marginBottom: "8px",
      },
      bottom: {
        top: "100%",
        left: align === "start" ? "0%" : align === "end" ? "auto" : "50%",
        right: align === "end" ? "0%" : "auto",
        transform: align === "center" ? "translateX(-50%)" : undefined,
        marginTop: "8px",
      },
      left: {
        right: "100%",
        top: align === "start" ? "0%" : align === "end" ? "auto" : "50%",
        bottom: align === "end" ? "0%" : "auto",
        transform: align === "center" ? "translateY(-50%)" : undefined,
        marginRight: "8px",
      },
      right: {
        left: "100%",
        top: align === "start" ? "0%" : align === "end" ? "auto" : "50%",
        bottom: align === "end" ? "0%" : "auto",
        transform: align === "center" ? "translateY(-50%)" : undefined,
        marginLeft: "8px",
      },
    };
    return positions[side];
  };

  const getArrowPosition = () => {
    const arrowPositions = {
      top: {
        top: "100%",
        left: align === "start" ? "12px" : align === "end" ? "auto" : "50%",
        right: align === "end" ? "12px" : "auto",
        transform: align === "center" ? "translateX(-50%)" : undefined,
        borderLeft: "6px solid transparent",
        borderRight: "6px solid transparent",
        borderTop: "6px solid rgb(15 15 15)",
      },
      bottom: {
        bottom: "100%",
        left: align === "start" ? "12px" : align === "end" ? "auto" : "50%",
        right: align === "end" ? "12px" : "auto",
        transform: align === "center" ? "translateX(-50%)" : undefined,
        borderLeft: "6px solid transparent",
        borderRight: "6px solid transparent",
        borderBottom: "6px solid rgb(15 15 15)",
      },
      left: {
        left: "100%",
        top: align === "start" ? "12px" : align === "end" ? "auto" : "50%",
        bottom: align === "end" ? "12px" : "auto",
        transform: align === "center" ? "translateY(-50%)" : undefined,
        borderTop: "6px solid transparent",
        borderBottom: "6px solid transparent",
        borderLeft: "6px solid rgb(15 15 15)",
      },
      right: {
        right: "100%",
        top: align === "start" ? "12px" : align === "end" ? "auto" : "50%",
        bottom: align === "end" ? "12px" : "auto",
        transform: align === "center" ? "translateY(-50%)" : undefined,
        borderTop: "6px solid transparent",
        borderBottom: "6px solid transparent",
        borderRight: "6px solid rgb(15 15 15)",
      },
    };
    return arrowPositions[side];
  };

  return (
    <div
      ref={containerRef}
      className={cn("relative inline-block", className)}
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
    >
      {children}
      <AnimatePresence onExitComplete={() => setShouldRender(false)}>
        {shouldRender && isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className={cn(
              "absolute z-50 rounded-lg bg-neutral-900 dark:bg-neutral-900 px-3 py-2 text-sm text-white shadow-lg border border-neutral-800",
              "min-w-max max-w-xs whitespace-nowrap",
              contentClassName
            )}
            style={getTooltipPosition()}
          >
            {content}
            <div className="absolute w-0 h-0" style={getArrowPosition()} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Specialized tooltip for showing tags
interface TagTooltipProps {
  children: React.ReactNode;
  tags: Array<{ id: string; name: string; color?: string | null }>;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  className?: string;
}

export function TagTooltip({ children, tags, side = "top", align = "center", className }: TagTooltipProps) {
  const content = (
    <div className="space-y-2">
      <div className="text-xs font-medium text-neutral-300 mb-2">
        {tags.length} tag{tags.length !== 1 ? "s" : ""}
      </div>
      <div className="flex flex-wrap gap-1.5 max-w-[200px]">
        {tags.map((tag) => (
          <span
            key={tag.id}
            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-neutral-800 text-neutral-200 border border-neutral-700"
            style={{
              backgroundColor: tag.color ? `${tag.color}20` : undefined,
              borderColor: tag.color ? `${tag.color}60` : undefined,
              color: tag.color ? tag.color : undefined,
            }}
          >
            {tag.name}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <Tooltip content={content} side={side} align={align} className={className} contentClassName="whitespace-normal">
      {children}
    </Tooltip>
  );
}
