"use client";

import React, { useEffect, useRef, useState } from "react";
import { ReactLenis } from "lenis/react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";

interface ContentItem {
  title: string;
  description: string;
  image: string;
}

interface StickyScrollRevealProps {
  content: ContentItem[];
  contentClassName?: string;
}

export function StickyScrollReveal({ content, contentClassName }: StickyScrollRevealProps) {
  const [activeCard, setActiveCard] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function updateCard() {
      if (!ref.current) return;

      const scrolled = window.scrollY;
      const rate = scrolled * -0.5;
      const cardHeight = window.innerHeight;
      const activeIndex = Math.max(0, Math.floor(scrolled / cardHeight));

      if (activeIndex !== activeCard && activeIndex < content.length) {
        setActiveCard(activeIndex);
      }

      // Update background position for parallax effect
      if (backgroundRef.current) {
        backgroundRef.current.style.transform = `translate3d(0, ${rate}px, 0)`;
      }
    }

    const handleScroll = () => updateCard();
    window.addEventListener("scroll", handleScroll);
    updateCard();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [activeCard, content.length]);

  return (
    <ReactLenis root>
      <div className="relative w-full bg-black text-white" ref={ref} style={{ height: `${content.length * 100}vh` }}>
        {/* Grid Pattern Background */}
        <div
          ref={backgroundRef}
          className="fixed inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
        />

        <div className="sticky top-0 h-screen w-full">
          <div className="relative z-10 grid lg:grid-cols-2 h-full">
            {/* Left side - Text content */}
            <div className="flex items-center justify-center px-8 lg:px-16">
              <motion.div
                key={activeCard}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="max-w-lg"
              >
                <h2 className="text-4xl lg:text-6xl font-bold mb-6 tracking-tight leading-[120%]">
                  {content[activeCard]?.title}
                </h2>
                <p className="text-lg lg:text-xl text-gray-300 leading-relaxed">{content[activeCard]?.description}</p>
              </motion.div>
            </div>

            {/* Right side - Images */}
            <div className="hidden lg:flex items-center justify-center p-8">
              <motion.div
                key={activeCard}
                initial={{ opacity: 0, scale: 0.8, rotateY: 25 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className={cn(
                  "w-full max-w-md h-96 rounded-2xl overflow-hidden shadow-2xl border border-gray-800",
                  contentClassName
                )}
              >
                <img
                  src={content[activeCard]?.image}
                  alt={content[activeCard]?.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll indicators */}
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
          {content.map((_, index) => (
            <div
              key={index}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-300",
                activeCard === index ? "bg-teal-400 w-8" : "bg-gray-600"
              )}
            />
          ))}
        </div>
      </div>
    </ReactLenis>
  );
}
