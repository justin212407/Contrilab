import {
  TrendingRepositories,
  PopularRepositories,
  YCRepositories,
  AlternativeRepositories,
  HoverBorderGradient,
} from "@repo/ui";
import { Spotlight } from "@repo/ui";
import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function RepositoriesPage() {
  return (
    <div className="relative overflow-x-hidden">
      <div className="fixed inset-0 bg-black -z-10" />
      <div className="fixed inset-0 -top-24 overflow-hidden">
        <Spotlight
          gradientFirst="radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(174, 100%, 90%, .05) 0, hsla(174, 80%, 75%, .012) 50%, hsla(174, 60%, 60%, 0) 80%)"
          gradientSecond="radial-gradient(50% 50% at 50% 50%, hsla(174, 90%, 85%, .035) 0, hsla(174, 70%, 70%, .012) 80%, transparent 100%)"
          gradientThird="radial-gradient(50% 50% at 50% 50%, hsla(174, 80%, 80%, .025) 0, hsla(174, 60%, 65%, .008) 80%, transparent 100%)"
          translateY={-350}
          width={560}
          height={1380}
          smallWidth={240}
          duration={7}
          xOffset={100}
        />
      </div>

      <div className="relative min-h-[50vh]">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 flex items-center justify-center min-h-[50vh]">
          <div className="text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-italics text-white leading-tight mb-5">
              Discover &<span className="block">Explore</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Uncover the most innovative and impactful open source projects. From trending repositories to established
              favorites, find your next contribution opportunity.
            </p>
            <div className="pt-8 flex justify-center">
              <Link href="/discover/oss/gsoc">
                <HoverBorderGradient
                  containerClassName="h-auto"
                  className="!bg-black/40 hover:!bg-black/60 !px-6 !py-3 !text-base font-medium"
                >
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    GSoC Orgs
                  </div>
                </HoverBorderGradient>
              </Link>
              <Link href="/discover/hacktoberfest" className="ml-4">
                <HoverBorderGradient
                  containerClassName="h-auto"
                  className="!bg-black/40 hover:!bg-black/60 !px-6 !py-3 !text-base font-medium"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🎃</span>
                    Hacktoberfest 2025 live now!
                  </div>
                </HoverBorderGradient>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <main className="content-container section-spacing relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <TrendingRepositories />
          <PopularRepositories />
          <YCRepositories />
          <AlternativeRepositories />
        </div>
      </main>
    </div>
  );
}
