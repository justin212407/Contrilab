"use client";

import { X, Copy, MessageCircle } from "lucide-react";
import { HoverBorderGradient } from "../shad/ui/hover-border-gradient";
import { useState, useEffect } from "react";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  url: string;
}

export function ShareModal({ isOpen, onClose, title, description, url }: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  const shareToTwitter = () => {
    const text = `${title}${description ? ` - ${description}` : ""}`;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    window.open(twitterUrl, "_blank");
  };

  const shareToLinkedIn = () => {
    const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
    window.open(linkedinUrl, "_blank");
  };

  const shareToWhatsApp = () => {
    const text = `${title}${description ? ` - ${description}` : ""} ${url}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()}>
        <HoverBorderGradient containerClassName="max-w-md w-full mx-4" className="!text-white p-0 rounded-xl bg-black">
          <div className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Share this</h3>
              <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100/10 transition-colors">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mb-4">
              <h4 className="font-medium text-sm">{title}</h4>
              {description && <p className="text-xs text-gray-400 mt-1">{description}</p>}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={shareToTwitter}
                className="p-4 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors flex items-center justify-center"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </button>

              <button
                onClick={shareToLinkedIn}
                className="p-4 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors flex items-center justify-center"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </button>

              <button
                onClick={shareToWhatsApp}
                className="p-4 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors flex items-center justify-center"
              >
                <MessageCircle className="h-5 w-5" />
              </button>

              <button
                onClick={handleCopyLink}
                className="p-4 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors flex items-center justify-center"
              >
                <Copy className="h-5 w-5" />
              </button>
            </div>

            {copied && <p className="text-xs text-green-400 mt-2 text-center">Link copied to clipboard!</p>}
          </div>
        </HoverBorderGradient>
      </div>
    </div>
  );
}
