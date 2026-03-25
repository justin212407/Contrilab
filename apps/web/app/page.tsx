"use client";

import {
  AnimatedGridPattern,
  BorderBeam,
  Meteors,
  Card,
  CardContent,
  HoverBorderGradient,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@repo/ui";
import { ArrowRight, Github, Rocket, Star, ExternalLink } from "lucide-react";
import Link from "next/link";
import { cn } from "@repo/ui/utils";

const faqs = [
  {
    question: "How do I get started with open source?",
    answer: "Start by exploring our curated list of beginner-friendly repositories and organizations.",
    link: "/discover",
    linkText: "Explore Organizations",
  },
  {
    question: "What resources are available for learning?",
    answer: "We have a comprehensive collection of tutorials, guides, and tools for every skill level.",
    link: "/resources",
    linkText: "Browse Resources",
  },
  {
    question: "How can I prepare for Google Summer of Code?",
    answer: "Access our complete GSoC preparation guide with timelines, tips, and organization insights.",
    link: "/programs/gsoc",
    linkText: "GSoC Guide",
  },
  {
    question: "Can I find mentorship opportunities?",
    answer: "Connect with experienced developers and find mentorship through various programs.",
    link: "/programs",
    linkText: "View Programs",
  },
  {
    question: "How do I contribute my own resources?",
    answer: "Share your knowledge with the community by adding resources, tools, and guides.",
    link: "/auth/signin",
    linkText: "Get Started",
  },
  {
    question: "What makes ContriLab different?",
    answer: "We combine discovery, learning, and community in one platform specifically for open source.",
    link: "/search",
    linkText: "Try Search",
  },
];

// const features = [
//   {
//     icon: <Globe className="h-6 w-6 text-teal-400" />,
//     title: "Discover Organizations",
//     description: "Explore GSoC organizations, YC startups, and trending GitHub repositories all in one place.",
//   },
//   {
//     icon: <BookOpen className="h-6 w-6 text-blue-400" />,
//     title: "Share Resources",
//     description: "Share and discover development resources, tools, and learning materials with the community.",
//   },
//   {
//     icon: <Users className="h-6 w-6 text-purple-400" />,
//     title: "Community Driven",
//     description: "Vote on resources, bookmark favorites, and engage with fellow developers worldwide.",
//   },
//   {
//     icon: <Rocket className="h-6 w-6 text-orange-400" />,
//     title: "GSoC Preparation",
//     description: "Comprehensive guides and resources to help you succeed in Google Summer of Code.",
//   },
//   {
//     icon: <Code className="h-6 w-6 text-green-400" />,
//     title: "Smart Discovery",
//     description: "AI-powered search and recommendations to find exactly what you're looking for.",
//   },
//   {
//     icon: <Trophy className="h-6 w-6 text-yellow-400" />,
//     title: "Achievement System",
//     description: "Track your contributions and build your open source profile with our gamification features.",
//   },
// ];

export default function Home() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
          )}
        />

        <div className="relative z-10 text-center max-w-6xl mx-auto">
          <div className="mb-6">
            {/* <div className="inline-flex items-center space-x-2 bg-black/20 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2">
              <AnimatedShinyText className="text-sm">
                ✨ Welcome to the future of open source collaboration
              </AnimatedShinyText>
            </div> */}
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight mt-24">
            All things
            <h2 className="block bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-600 bg-clip-text text-transparent">
              Open Source
            </h2>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed pt-6 pb-6">
            Discover opportunities, share resources, and connect with the global open source community. From GSoC
            preparation to finding your next contribution, we&apos;ve got everything you need.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <HoverBorderGradient
              containerClassName="rounded-full"
              as="button"
              className="bg-black text-white flex items-center space-x-2 px-8 py-4 text-lg font-semibold"
            >
              <Link href="/auth/signin" className="flex items-center space-x-2">
                <Rocket className="h-5 w-5" />
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </HoverBorderGradient>

            <HoverBorderGradient
              containerClassName="rounded-full"
              as="button"
              className="bg-transparent text-white flex items-center space-x-2 px-8 py-4 text-lg font-semibold border-white/20"
            >
              <Link href="/discover" className="flex items-center space-x-2">
                <Github className="h-5 w-5" />
                <span>Explore Organizations</span>
              </Link>
            </HoverBorderGradient>
          </div>

          {/* Hero Demo */}
          <div className="relative max-w-4xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden border border-white/10">
              <div
                style={{
                  position: "relative",
                  boxSizing: "content-box",
                  maxHeight: "80vh",
                  width: "100%",
                  aspectRatio: "1.9855548260013132",
                  padding: "40px 0 40px 0",
                }}
              >
                <iframe
                  src="https://app.supademo.com/embed/cmg7v614e13922nomf8k17i8q?embed_v=2&utm_source=embed"
                  loading="lazy"
                  title="How to view and sort items by date and stars"
                  allow="clipboard-write"
                  frameBorder="0"
                  allowFullScreen
                  style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                />
              </div>
              <BorderBeam size={250} duration={12} delay={9} />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {/* <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Everything You Need Section - Centered */}
      {/* <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
          )}
        /> */}

      {/* <div className="relative z-10 text-center max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">Everything You Need in One Platform</h2>
          <p className="text-xl text-gray-300 mb-16 max-w-3xl mx-auto">
            Streamline your open source journey with our comprehensive suite of tools and resources
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, i) => (
              <WobbleCard
                key={i}
                containerClassName={`${
                  i === 0
                    ? "bg-gradient-to-br from-teal-900/30 to-teal-700/20 border border-teal-400/30"
                    : i === 1
                      ? "bg-gradient-to-br from-blue-900/30 to-blue-700/20 border border-blue-400/30"
                      : i === 2
                        ? "bg-gradient-to-br from-purple-900/30 to-purple-700/20 border border-purple-400/30"
                        : i === 3
                          ? "bg-gradient-to-br from-teal-800/30 to-blue-800/20 border border-teal-400/30"
                          : i === 4
                            ? "bg-gradient-to-br from-blue-800/30 to-purple-800/20 border border-blue-400/30"
                            : "bg-gradient-to-br from-purple-800/30 to-teal-800/20 border border-purple-400/30"
                } h-80 ${i === 3 || i === 4 ? "md:col-span-2 lg:col-span-1" : ""}`}
                className="h-full"
              >
                <div className="flex flex-col items-center text-center h-full justify-center">
                  <div className="mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold bg-gradient-to-r from-teal-300 to-blue-300 bg-clip-text text-transparent mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                </div>
              </WobbleCard>
            ))}
          </div>
        </div>
      </section> */}

      {/* FAQ Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 bg-clip-text text-transparent mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-300">Everything you need to know to get started</p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`faq-${index}`} className="border-none">
                <Card className="bg-black/80 border border-teal-500/20 hover:border-teal-500/40 shadow-none rounded-xl overflow-hidden transition-colors group">
                  <AccordionTrigger className="text-left px-8 py-6 hover:no-underline border-none outline-none w-full cursor-pointer [&>span]:pointer-events-none">
                    <span className="font-medium text-lg pointer-events-none text-white">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="px-8 pb-8">
                    <p className="text-gray-300 mb-4 leading-relaxed">{faq.answer}</p>
                    <Link
                      href={faq.link}
                      className="inline-flex items-center text-teal-400 hover:text-teal-300 transition-colors group"
                    >
                      <span>{faq.linkText}</span>
                      <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </AccordionContent>
                </Card>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-4xl mx-auto text-center relative">
          <Card className="bg-gradient-to-r from-teal-900/20 to-blue-900/20 border-teal-500/20 relative overflow-hidden">
            <Meteors number={20} />
            <CardContent className="p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Ready to Start Your Open Source Journey?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Join thousands of developers who are already using Contrilab to discover, contribute, and succeed in
                open source.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <HoverBorderGradient
                  containerClassName="rounded-full"
                  as="button"
                  className="bg-gradient-to-r from-teal-600 to-blue-600 text-white flex items-center space-x-2 px-8 py-4 text-lg font-semibold"
                >
                  <Link href="/search" className="flex items-center space-x-2">
                    <Star className="h-5 w-5" />
                    <span>Search Now</span>
                  </Link>
                </HoverBorderGradient>

                <HoverBorderGradient
                  containerClassName="rounded-full"
                  as="button"
                  className="bg-transparent text-white flex items-center space-x-2 px-8 py-4 text-lg font-semibold border-white/20"
                >
                  <Link href="/resources" className="flex items-center space-x-2">
                    <ExternalLink className="h-5 w-5" />
                    <span>Explore Resources</span>
                  </Link>
                </HoverBorderGradient>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
