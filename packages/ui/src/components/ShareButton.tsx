"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";
import { ShareModal } from "./ShareModal";

interface ShareButtonProps {
  title: string;
  description?: string;
  url?: string;
  className?: string;
}

export function ShareButton({ title, description, url, className }: ShareButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const shareUrl = url || (typeof window !== "undefined" ? window.location.href : "");

  return (
    <>
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsOpen(true);
        }}
        className={`p-2 rounded-full hover:bg-gray-100/10 transition-colors ${className}`}
        title="Share"
      >
        <Share2 className="h-4 w-4" />
      </button>
      <ShareModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={title}
        description={description}
        url={shareUrl}
      />
    </>
  );
}
