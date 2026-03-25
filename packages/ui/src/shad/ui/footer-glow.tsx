"use client";

import React from "react";

// Conditional Next.js Image import to make it compatible with non-Next.js environments
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let NextImage: any = "img";
try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  NextImage = require("next/image").default;
} catch {
  // Fallback to regular img tag if Next.js is not available
  NextImage = "img";
}

export default function FooterGlow() {
  const glassStyle = {
    backdropFilter: "blur(16px) saturate(180%)",
    background: "#000000",
    border: "1px solid hsl(var(--border) / 0.3)",
    transition: "all 0.3s ease-in-out",
  };

  return (
    <footer className="relative z-10 mt-8 w-full overflow-hidden pt-16 pb-8 bg-background">
      <div className="pointer-events-none absolute top-0 left-1/2 z-0 h-full w-full -translate-x-1/2 select-none">
        <div
          className="absolute -top-32 left-1/4 h-72 w-72 rounded-full blur-3xl"
          style={{ backgroundColor: "hsl(177, 98%, 24%, 0.1)" }}
        ></div>
        <div
          className="absolute right-1/4 -bottom-24 h-80 w-80 rounded-full blur-3xl"
          style={{ backgroundColor: "hsl(177, 98%, 24%, 0.1)" }}
        ></div>
      </div>
      <div
        className="relative mx-auto flex max-w-6xl flex-col items-center justify-center gap-6 rounded-2xl px-4 py-8 sm:px-6 sm:py-10 md:flex-row md:items-start md:justify-between md:gap-12"
        style={glassStyle}
      >
        <div className="flex flex-col items-center md:items-start">
          <a href="/" className="mb-4 flex items-center gap-2">
            <NextImage src="/logo.png" alt="ContriLab" width={1000} height={600} className="h-14 w-auto " />
            <p className="text-xl ">
              <span className="bg-gradient-to-r from-emerald-100 via-teal-200 to-cyan-600 bg-clip-text text-transparent">
                Contri
              </span>
              <span className="bg-gradient-to-r from-emerald-100 via-teal-200 to-cyan-600 bg-clip-text text-transparent">
                Lab
              </span>
            </p>
          </a>
          <p className="text-muted-foreground mb-4 max-w-xs text-center text-sm sm:mb-6 md:text-left">
            ContriLab is your one-stop destination for all things open source. Discover resources, guides, and programs
            to accelerate your open source journey.
          </p>
          <div className="mt-2 flex gap-3">
            <a
              href="https://twitter.com/contrilab"
              aria-label="Twitter"
              className="text-white hover:text-[#01796E] transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </a>
            {/* <a
              href="https://instagram.com/contrilab"
              aria-label="Instagram"
              className="text-white hover:text-[#01796E] transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C8.396 0 7.989.013 7.041.048 6.094.083 5.486.18 4.955.32a7.68 7.68 0 00-2.573 1.342A7.68 7.68 0 00.32 4.235C.18 4.766.083 5.374.048 6.32.013 7.268 0 7.675 0 11.296c0 3.621.013 4.028.048 4.976.035.946.132 1.554.272 2.085a7.68 7.68 0 001.342 2.573 7.68 7.68 0 002.573 1.342c.531.14 1.139.237 2.085.272.948.035 1.355.048 4.976.048 3.621 0 4.028-.013 4.976-.048.946-.035 1.554-.132 2.085-.272a7.68 7.68 0 002.573-1.342 7.68 7.68 0 001.342-2.573c.14-.531.237-1.139.272-2.085.035-.948.048-1.355.048-4.976 0-3.621-.013-4.028-.048-4.976-.035-.946-.132-1.554-.272-2.085a7.68 7.68 0 00-1.342-2.573A7.68 7.68 0 0019.065.32c-.531-.14-1.139-.237-2.085-.272C16.032.013 15.625 0 12.017 0zm0 5.838a6.162 6.162 0 110 12.324 6.162 6.162 0 010-12.324zM12.017 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 110 2.881 1.44 1.44 0 010-2.881z" />
              </svg>
            </a> */}
            {/* <a
              href="https://youtube.com/@contrilab"
              aria-label="YouTube"
              className="text-white hover:text-[#01796E] transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a> */}
            <a
              href="https://github.com/contri-lab"
              aria-label="GitHub"
              className="text-white hover:text-[#01796E] transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 .29a12 12 0 00-3.797 23.401c.6.11.82-.26.82-.577v-2.17c-3.338.726-4.042-1.415-4.042-1.415-.546-1.387-1.332-1.756-1.332-1.756-1.09-.744.084-.729.084-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.809 1.306 3.495.999.106-.775.418-1.307.76-1.608-2.665-.301-5.466-1.332-5.466-5.933 0-1.31.469-2.381 1.236-3.222-.123-.303-.535-1.523.117-3.176 0 0 1.007-.322 3.301 1.23a11.502 11.502 0 016.002 0c2.292-1.552 3.297-1.23 3.297-1.30.654 1.653.242 2.873.119 3.176.77.841 1.235 1.912 1.235 3.222 0 4.61-2.805 5.629-5.476 5.925.429.369.813 1.096.813 2.211v3.285c0 .32.217.694.825.576A12 12 0 0012 .29"></path>
              </svg>
            </a>
          </div>
        </div>
        <nav className="flex w-full flex-col gap-6 text-center sm:gap-8 md:w-auto md:flex-row md:justify-end md:text-left lg:gap-9">
          <div>
            <div className="mb-3 text-xs font-semibold tracking-widest uppercase" style={{ color: "white" }}>
              Navigation
            </div>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/discover" className="text-muted-foreground hover:text-foreground transition-colors">
                  Discover
                </a>
              </li>
              <li>
                <a href="/search" className="text-muted-foreground hover:text-foreground transition-colors">
                  Search
                </a>
              </li>
              <li>
                <a href="/programs" className="text-muted-foreground hover:text-foreground transition-colors">
                  Programs
                </a>
              </li>
              <li>
                <a href="/resources" className="text-muted-foreground hover:text-foreground transition-colors">
                  Resources
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="mb-3 text-xs font-semibold tracking-widest uppercase" style={{ color: "white" }}>
              Legal
            </div>
            <ul className="space-y-2">
              <li>
                <a href="/privacy-policy" className="text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms-of-service" className="text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="relative z-10 mt-6 text-center text-xs text-muted-foreground sm:mt-8 md:mt-10">
        <span>&copy; 2025 ContriLab. All rights reserved.</span>
      </div>
    </footer>
  );
}
