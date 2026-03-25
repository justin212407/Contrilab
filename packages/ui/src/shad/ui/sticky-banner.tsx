"use client";

import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "../../lib/utils";

interface StickyBannerProps {
  className?: string;
  children: React.ReactNode;
  hideOnScroll?: boolean;
  storageKey?: string;
}

export function StickyBanner({ className, children, hideOnScroll = false, storageKey }: StickyBannerProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    // Check if banner was previously closed
    if (storageKey && typeof window !== "undefined") {
      const wasClosed = localStorage.getItem(storageKey);
      if (wasClosed === "true") {
        setIsVisible(false);
        return;
      }
    }

    if (!hideOnScroll) return;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 40 && currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hideOnScroll, lastScrollY, storageKey]);

  const handleClose = () => {
    setIsVisible(false);
    if (storageKey && typeof window !== "undefined") {
      localStorage.setItem(storageKey, "true");
    }
  };

  if (!isVisible) return null;

  return (
    <div
      className={cn(
        "fixed top-0 left-0 right-0 z-[9999] bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-600 text-white shadow-lg transform transition-transform duration-300",
        isVisible ? "translate-y-0" : "-translate-y-full",
        className
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3">
          <div className="flex-1 flex items-center justify-center">{children}</div>
          <button
            onClick={handleClose}
            className="ml-4 p-1 rounded-full hover:bg-white/20 transition-colors"
            aria-label="Close banner"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
