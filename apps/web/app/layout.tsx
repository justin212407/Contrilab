"use client";

import "@repo/ui/globals.css";
import "./globals.css";
import Navbar from "./components/auth/Navbar";
import { FloatingChatbot } from "./components/ProperFloatingChatbot";
import { TextHoverEffect, FooterGlow, StickyBanner } from "@repo/ui";
import Head from "next/head";
import { usePathname } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Link from "next/link";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isGSoCPage = pathname?.includes("/programs/gsoc");

  return (
    <html lang="en" className="dark">
      <Head>
        <title>ContriLab</title>
        <meta name="description" content="One stop destination for all things open source" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body>
        <StickyBanner
          className="bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-600"
          storageKey="hacktoberfest-2025-banner"
        >
          <div className="flex items-center justify-center gap-2">
            <span className="text-lg">🎃</span>
            <span className="font-medium">Hacktoberfest 2025 has started!</span>
            <Link
              href="/discover/hacktoberfest"
              className="ml-2 px-3 py-1 bg-white/20 hover:bg-white/30 rounded-full text-sm font-medium transition-colors"
            >
              View participating repos
            </Link>
          </div>
        </StickyBanner>
        <Navbar />
        <main style={{ paddingTop: "120px" }}>{children}</main>

        {!isGSoCPage && (
          <div className="w-full mt-16">
            <div className="w-full px-4 sm:px-6 md:px-8 py-8">
              <div className="flex items-center justify-center w-full">
                <div className="w-full max-w-8xl"></div>
              </div>
            </div>
            <FooterGlow />
            <TextHoverEffect text="CONTRILAB" />
          </div>
        )}

        <FloatingChatbot />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
