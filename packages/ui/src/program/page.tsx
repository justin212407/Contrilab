"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useOutsideClick } from "../lib/hooks/use-outside-click";
import { HoverBorderGradient } from "../shad/ui/hover-border-gradient";
import { BackgroundGradient } from "../shad/ui/background-gradient";
import { Spotlight } from "../shad/ui/spotlight-new";
import { ArrowRight, Calendar, Users, Trophy, ExternalLink } from "lucide-react";

interface ProgramData {
  title: string;
  description: string;
  duration: string;
  participants: string;
  highlight: string;
  color: "blue" | "green" | "purple" | "orange";
  link: string;
  comingSoon?: boolean;
  src: string;
}

const CloseIcon = () => {
  return (
    <motion.svg
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.05 } }}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-foreground"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M18 6l-12 12" />
      <path d="M6 6l12 12" />
    </motion.svg>
  );
};

function ExpandableProgramCards() {
  const [active, setActive] = useState<ProgramData | null>(null);
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActive(null);
      }
    }

    if (active) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  useOutsideClick(ref, () => setActive(null));

  return (
    <>
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 dark:bg-black/80 h-full w-full z-10 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {active ? (
          <div className="fixed inset-0 grid place-items-center z-[100] p-2 sm:p-4">
            <motion.button
              key={`button-${active.title}-${id}`}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.05 } }}
              className="flex absolute top-2 right-2 sm:top-4 sm:right-4 lg:hidden items-center justify-center bg-background border border-border rounded-full h-8 w-8 sm:h-10 sm:w-10 shadow-sm hover:shadow-md transition-all z-10"
              onClick={() => setActive(null)}
            >
              <CloseIcon />
            </motion.button>

            <BackgroundGradient className="rounded-[22px] w-full max-w-[95vw] sm:max-w-[85vw] md:max-w-[600px] lg:max-w-[700px] h-full max-h-[95vh] sm:max-h-[90vh] md:h-fit md:max-h-[85vh]">
              <motion.div
                layoutId={`card-${active.title}-${id}`}
                ref={ref}
                className="w-full h-full flex flex-col bg-black/80 backdrop-blur-sm border border-border/30 rounded-3xl overflow-hidden shadow-xl"
              >
                <motion.div layoutId={`image-${active.title}-${id}`}>
                  <div className="h-48 sm:h-60 md:h-80 relative overflow-hidden sm:rounded-t-3xl bg-background border-b border-border">
                    <img
                      src={active.src}
                      alt={active.title}
                      className="w-full h-full object-contain object-center p-4 sm:p-6 md:p-8"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <div className="absolute top-2 right-2 sm:top-4 sm:right-4">
                      {active.comingSoon ? (
                        <span className="px-2 py-1 sm:px-3 sm:py-1 bg-muted/80 backdrop-blur-sm text-muted-foreground text-xs font-semibold rounded-full border border-border">
                          Coming Soon
                        </span>
                      ) : (
                        <div className="p-1.5 sm:p-2 bg-background/80 backdrop-blur-sm rounded-full border border-border">
                          <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 text-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-4">
                      <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white drop-shadow-lg">
                        {active.title}
                      </h2>
                    </div>
                  </div>
                </motion.div>

                <div className="flex-1 overflow-y-auto profile-scrollbar">
                  <div className="flex justify-between items-start p-4 sm:p-6">
                    <div className="flex-1">
                      <motion.p
                        layoutId={`description-${active.description}-${id}`}
                        className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed"
                      >
                        {active.description}
                      </motion.p>

                      <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                        <div className="flex items-center space-x-3">
                          <HoverBorderGradient
                            containerClassName="h-auto w-auto"
                            className="!bg-black/40 hover:!bg-black/60 !p-1.5 sm:!p-2"
                          >
                            <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                          </HoverBorderGradient>
                          <div>
                            <p className="text-xs sm:text-sm font-medium text-foreground">Duration</p>
                            <p className="text-xs sm:text-sm text-muted-foreground">{active.duration}</p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3">
                          <HoverBorderGradient
                            containerClassName="h-auto w-auto"
                            className="!bg-black/40 hover:!bg-black/60 !p-1.5 sm:!p-2"
                          >
                            <Users className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                          </HoverBorderGradient>
                          <div>
                            <p className="text-xs sm:text-sm font-medium text-foreground">Participants</p>
                            <p className="text-xs sm:text-sm text-muted-foreground">{active.participants}</p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3">
                          <HoverBorderGradient
                            containerClassName="h-auto w-auto"
                            className="!bg-black/40 hover:!bg-black/60 !p-1.5 sm:!p-2"
                          >
                            <Trophy className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                          </HoverBorderGradient>
                          <div>
                            <p className="text-xs sm:text-sm font-medium text-foreground">Highlight</p>
                            <p className="text-xs sm:text-sm text-muted-foreground">{active.highlight}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-4 pb-4 sm:px-6 sm:pb-6">
                    <HoverBorderGradient
                      onClick={() => !active.comingSoon && (window.location.href = active.link)}
                      containerClassName={`w-full h-auto ${active.comingSoon ? "opacity-50 cursor-not-allowed" : "hover:scale-[1.02]"}`}
                      className="!bg-black/40 hover:!bg-black/60 !rounded-2xl !py-2 sm:!py-3"
                    >
                      <span className="text-white font-semibold flex items-center justify-center text-sm sm:text-base">
                        {active.comingSoon ? "Coming Soon" : "Explore Roadmap"}
                        {!active.comingSoon && <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-2" />}
                      </span>
                    </HoverBorderGradient>
                  </div>
                </div>
              </motion.div>
            </BackgroundGradient>
          </div>
        ) : null}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {programs.map((program) => (
            <BackgroundGradient key={program.title} className="rounded-[22px]" containerClassName="aspect-square">
              <motion.div
                layoutId={`card-${program.title}-${id}`}
                onClick={() => setActive(program)}
                className="aspect-square p-3 sm:p-4 flex flex-col hover:bg-black/20 dark:hover:bg-black/20 rounded-xl cursor-pointer bg-black/80 backdrop-blur-sm shadow-sm transition-all duration-200 hover:shadow-md"
              >
                <div className="flex flex-col h-full w-full">
                  <motion.div layoutId={`image-${program.title}-${id}`} className="flex-1">
                    <div className="h-full rounded-lg relative overflow-hidden bg-background shadow-sm border border-border">
                      <img
                        src={program.src}
                        alt={program.title}
                        className="w-full h-full object-contain object-center p-2 sm:p-3"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                      <div className="absolute top-1 right-1 sm:top-2 sm:right-2">
                        {program.comingSoon ? (
                          <span className="px-1.5 py-0.5 sm:px-2 sm:py-1 bg-muted/80 backdrop-blur-sm text-muted-foreground text-xs font-semibold rounded-full border border-border">
                            Coming Soon
                          </span>
                        ) : (
                          <div className="p-1 sm:p-1.5 bg-background/80 backdrop-blur-sm rounded-full border border-border">
                            <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-foreground" />
                          </div>
                        )}
                      </div>
                      <div className="absolute bottom-1 left-1 right-1 sm:bottom-2 sm:left-2 sm:right-2">
                        <motion.h3
                          layoutId={`title-${program.title}-${id}`}
                          className="text-xs sm:text-sm font-bold text-white drop-shadow-lg leading-tight"
                        >
                          {program.title}
                        </motion.h3>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </BackgroundGradient>
          ))}
        </div>
      </div>
    </>
  );
}

const programs: ProgramData[] = [
  {
    title: "Google Summer of Code",
    description:
      "A global program by Google that connects students and developers with open-source organizations. Gain mentorship, real-world coding experience, and contribute to impactful open source projects.",
    duration: "6 - 12 weeks",
    participants: "$900 - $3000",
    highlight: "Paid mentorship program",
    color: "blue" as const,
    link: "/programs/gsoc",
    src: "/orgs/gsoc.webp",
  },
  {
    title: "Linux Foundation Mentorship",
    description:
      "The Linux Foundation Mentorship Program matches skilled open source contributors with experienced mentors to expand knowledge, learn new skills, and give back to the community.",
    duration: "6 - 12 weeks",
    participants: "$0 - $3000",
    highlight: "Flexible program duration",
    color: "green" as const,
    link: "/programs/lfx",
    comingSoon: true,
    src: "/orgs/LFX.webp",
  },
  {
    title: "Outreachy",
    description:
      "Outreachy provides paid, remote internships in open source and open science. Outreachy supports people subject to systemic bias and impacted by underrepresentation in the technical industry where they are living.",
    duration: "3 months",
    participants: "$7,000 stipend",
    highlight: "Diversity & inclusion focus",
    color: "purple" as const,
    link: "/programs/outreachy",
    comingSoon: true,
    src: "/orgs/outreachy.webp",
  },
  {
    title: "MLH Fellowship",
    description:
      "Major League Hacking Fellowship is a 12-week remote internship alternative for aspiring software engineers. Fellows contribute to Open Source projects that are used by millions of developers worldwide.",
    duration: "12 weeks",
    participants: "$5,000 stipend",
    highlight: "Remote internship alternative",
    color: "orange" as const,
    link: "/programs/mlh",
    comingSoon: true,
    src: "/orgs/mlh.webp",
  },
];
export default function ProgramsPage() {
  return (
    <div className="relative overflow-x-hidden">
      <div className="fixed inset-0 bg-black -z-10" />
      <div className="fixed inset-0 -top-24 overflow-hidden">
        <Spotlight
          translateY={-200}
          width={800}
          height={1600}
          smallWidth={300}
          duration={8}
          xOffset={120}
          gradientFirst="radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(174, 100%, 70%, .05) 0, hsla(174, 80%, 55%, .012) 50%, hsla(174, 60%, 40%, 0) 80%)"
          gradientSecond="radial-gradient(50% 50% at 50% 50%, hsla(174, 90%, 65%, .035) 0, hsla(174, 70%, 50%, .012) 80%, transparent 100%)"
          gradientThird="radial-gradient(50% 50% at 50% 50%, hsla(174, 80%, 60%, .025) 0, hsla(174, 60%, 45%, .008) 80%, transparent 100%)"
        />
      </div>

      <div className="relative min-h-[60vh]">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 flex items-center justify-center min-h-[60vh]">
          <div className="text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-italics text-white leading-tight mb-5">
              Open Source
              <span className="block ">Programs</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Discover and prepare for top open source programs. From Google Summer of Code to Linux Foundation
              Mentorship, find the perfect opportunity to advance your career in open source development.
            </p>
          </div>
        </div>
      </div>

      <ExpandableProgramCards />
    </div>
  );
}
