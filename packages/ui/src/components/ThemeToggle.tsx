"use client";

import React, { useState, useEffect, useCallback } from "react";

interface ThemeToggleProps {
  /**
   * Custom class name for styling
   */
  className?: string;
  /**
   * Size variant of the toggle button
   * @default "default"
   */
  size?: "sm" | "default" | "lg";
  /**
   * Callback function called when theme changes
   */
  onThemeChange?: (isDark: boolean) => void;
}

export function ThemeToggle({ className = "", size = "default", onThemeChange }: ThemeToggleProps) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Size classes
  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    default: "px-4 py-2",
    lg: "px-6 py-3 text-lg",
  };

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // Theme toggle function
  const toggleTheme = useCallback(() => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);

    if (newTheme) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }

    // Call callback if provided
    onThemeChange?.(newTheme);
  }, [isDarkMode, onThemeChange]);

  return (
    <button
      onClick={toggleTheme}
      className={`
        ${sizeClasses[size]}
        rounded-lg bg-white/10 dark:bg-black/20 backdrop-blur-sm 
        border border-black/10 dark:border-[#01796E]/20 
        text-black dark:text-white 
        hover:bg-white/20 dark:hover:bg-black/30 
        transition-all duration-200 font-medium
        focus:outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-[#01796E]/30
        flex items-center justify-center
        ${className}
      `}
      aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
      type="button"
    >
      {isDarkMode ? (
        // Sun icon
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="5" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
        </svg>
      ) : (
        // Moon icon
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  );
}
