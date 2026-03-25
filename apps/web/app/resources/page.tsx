"use client";

import {
  Card,
  HoverBorderGradient,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Badge,
  EvervaultCard,
  Spotlight,
  BentoGrid,
  BentoGridItem,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@repo/ui";
import {
  BookOpen,
  Clock,
  Terminal,
  GitBranch,
  Lightbulb,
  AlertTriangle,
  HelpCircle,
  FolderOpen,
  Globe,
  X,
} from "lucide-react";
import { useState } from "react";
import { gitCommands } from "../lib/data/git-commands";
import { quickTips, guides, faqs } from "../lib/data/resources-data";
import { UserResourcesSection } from "../components/UserResourcesSection";
import { AllResourcesSection } from "../components/AllResourcesSection";
import { MarkdownContent } from "../components/MarkdownContent";
import { CopyableCommand } from "../components/CopyableCommand";

export default function ResourcesPage() {
  const [activeTab, setActiveTab] = useState<string>("my-resources");
  const [selectedGuide, setSelectedGuide] = useState<(typeof guides)[0] | null>(null);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
  };

  const openGuideModal = (guide: (typeof guides)[0]) => {
    setSelectedGuide(guide);
  };

  const closeGuideModal = () => {
    setSelectedGuide(null);
  };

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
              Resources &<span className="block ">Guides</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Everything you need to succeed in open source. From communication tips to technical references, we&apos;ve
              got you covered.
            </p>
          </div>
        </div>
      </div>

      <main className="content-container section-spacing relative">
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Contribute. Connect. Create.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickTips.map((tip, index) => (
              <div key={index} className="relative h-64 w-full">
                <EvervaultCard className="h-full w-full" />
                <div className="absolute inset-0 flex flex-col items-center justify-center z-30 p-6 text-center pointer-events-none bg-black/80 backdrop-blur-sm rounded-3xl">
                  <div className="flex justify-center mb-4" style={{ color: "#01796E" }}>
                    {tip.icon}
                  </div>
                  <h3 className="font-semibold text-white mb-3 text-lg drop-shadow-lg">{tip.title}</h3>
                  <p className="text-sm text-white/90 leading-relaxed drop-shadow-md">{tip.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
          <div className="flex justify-center mb-8 px-4">
            <HoverBorderGradient containerClassName="h-auto w-full sm:w-auto max-w-4xl">
              <TabsList className="grid w-full grid-cols-3 bg-black/80 border border-teal-500/20 max-w-4xl min-h-[44px] sm:min-h-[48px]">
                <TabsTrigger
                  value="my-resources"
                  className="flex items-center justify-center space-x-1 sm:space-x-2 data-[state=active]:bg-teal-500/20 data-[state=active]:text-teal-300 text-xs sm:text-sm px-2 sm:px-4"
                >
                  <FolderOpen className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                  <span className="hidden sm:inline whitespace-nowrap">My Resources</span>
                  <span className="sm:hidden">My</span>
                </TabsTrigger>
                <TabsTrigger
                  value="all-resources"
                  className="flex items-center justify-center space-x-1 sm:space-x-2 data-[state=active]:bg-teal-500/20 data-[state=active]:text-teal-300 text-xs sm:text-sm px-2 sm:px-4"
                >
                  <Globe className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                  <span className="hidden sm:inline whitespace-nowrap">All Resources</span>
                  <span className="sm:hidden">All</span>
                </TabsTrigger>
                <TabsTrigger
                  value="guides-references"
                  className="flex items-center justify-center space-x-1 sm:space-x-2 data-[state=active]:bg-teal-500/20 data-[state=active]:text-teal-300 text-xs sm:text-sm px-2 sm:px-4"
                >
                  <BookOpen className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                  <span className="hidden sm:inline whitespace-nowrap">Guides & References</span>
                  <span className="sm:hidden">Guides</span>
                </TabsTrigger>
              </TabsList>
            </HoverBorderGradient>
          </div>
          <TabsContent value="my-resources" className="mt-8">
            <UserResourcesSection />
          </TabsContent>

          <TabsContent value="all-resources" className="mt-8">
            <AllResourcesSection />
          </TabsContent>

          <TabsContent value="guides-references" className="mt-8">
            <div className="content-spacing">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-12 text-center">Comprehensive Guides</h2>
                <div className="max-w-5xl mx-auto px-6">
                  <BentoGrid className="grid-cols-1 md:grid-cols-2 gap-8 justify-center">
                    {guides.map((guide, index) => (
                      <div key={index} onClick={() => openGuideModal(guide)} className="cursor-pointer">
                        <HoverBorderGradient containerClassName="w-full h-full" className="!bg-black/80 !rounded-xl">
                          <BentoGridItem
                            className="bg-transparent border-none shadow-none group hover:bg-black/90 transition-colors p-6"
                            title={
                              <div className="flex items-center space-x-3">
                                <BookOpen className="h-5 w-5" style={{ color: "#01796E" }} />
                                <span className="text-foreground font-semibold">{guide.title}</span>
                              </div>
                            }
                            description={
                              <div className="space-y-3">
                                <p className="text-sm text-muted-foreground leading-relaxed">{guide.description}</p>
                                <div className="flex items-center space-x-3 pt-2">
                                  <Badge
                                    variant={
                                      guide.difficulty === "Beginner"
                                        ? "default"
                                        : guide.difficulty === "Intermediate"
                                          ? "secondary"
                                          : "secondary"
                                    }
                                    className="rounded-full text-xs"
                                    style={
                                      guide.difficulty === "Beginner"
                                        ? { backgroundColor: "#121617", borderColor: "#121617", color: "#ffffff" }
                                        : {}
                                    }
                                  >
                                    {guide.difficulty}
                                  </Badge>
                                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                                    <Clock className="h-3 w-3" />
                                  </div>
                                </div>
                              </div>
                            }
                            header={
                              <div className="w-full h-20 bg-gradient-to-br from-teal-600/20 to-teal-800/20 rounded-t-lg flex items-center justify-center">
                                <BookOpen className="h-8 w-8 text-teal-400" />
                              </div>
                            }
                          />
                        </HoverBorderGradient>
                      </div>
                    ))}
                  </BentoGrid>
                </div>
              </div>

              <div>
                <div className="text-center mb-10">
                  <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center justify-center">
                    <Terminal className="h-6 w-6 mr-3" style={{ color: "#01796E" }} />
                    Git & GitHub Cheatsheet
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Essential Git commands every open source contributor should know
                  </p>
                </div>

                <div className="max-w-6xl mx-auto">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <Accordion type="single" collapsible className="w-full space-y-4">
                        {gitCommands.slice(0, Math.ceil(gitCommands.length / 2)).map((category, index) => (
                          <AccordionItem key={index} value={`cheat-${index}`} className="border-none">
                            <Card className="bg-black/80 border border-teal-500/20 hover:border-teal-500/40 shadow-none rounded-xl overflow-hidden transition-colors group">
                              <AccordionTrigger className="hover:no-underline px-6 py-4 border-none outline-none w-full cursor-pointer [&>div]:pointer-events-none">
                                <div className="flex items-center space-x-3 pointer-events-none">
                                  <GitBranch className="h-4 w-4 pointer-events-none" style={{ color: "#01796E" }} />
                                  <span className="font-semibold text-base pointer-events-none">
                                    {category.category}
                                  </span>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="px-6 pb-6">
                                <div className="space-y-4">
                                  {category.commands.map((cmd, cmdIndex) => (
                                    <CopyableCommand
                                      key={cmdIndex}
                                      command={cmd.command}
                                      description={cmd.description}
                                    />
                                  ))}
                                </div>
                              </AccordionContent>
                            </Card>
                          </AccordionItem>
                        ))}

                        <AccordionItem value="pro-tips" className="border-none">
                          <Card className="bg-black/80 border border-teal-500/20 hover:border-teal-500/40 shadow-none rounded-xl overflow-hidden transition-colors group">
                            <AccordionTrigger className="hover:no-underline px-6 py-4 border-none outline-none w-full cursor-pointer [&>div]:pointer-events-none">
                              <div className="flex items-center space-x-3 pointer-events-none">
                                <Lightbulb className="h-4 w-4 pointer-events-none" style={{ color: "#01796E" }} />
                                <span className="font-semibold text-base pointer-events-none">Pro Tips</span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-6">
                              <div className="space-y-4">
                                <div className="space-y-3">
                                  <h4 className="font-medium text-foreground text-sm">Commit Message Format</h4>
                                  <code className="text-xs font-mono bg-muted px-3 py-2 rounded-lg block">
                                    type(scope): description
                                  </code>
                                  <p className="text-xs text-muted-foreground leading-relaxed">
                                    Example:{" "}
                                    <code className="bg-muted px-2 py-1 rounded-md" style={{ color: "#01796E" }}>
                                      feat(auth): add login validation
                                    </code>
                                  </p>
                                </div>
                                <div className="space-y-3">
                                  <h4 className="font-medium text-foreground text-sm">Useful Aliases</h4>
                                  <div className="space-y-2 text-sm">
                                    <CopyableCommand
                                      command="git config --global alias.st status"
                                      description="Short alias for git status"
                                    />
                                    <CopyableCommand
                                      command="git config --global alias.co checkout"
                                      description="Short alias for git checkout"
                                    />
                                    <CopyableCommand
                                      command="git config --global alias.br branch"
                                      description="Short alias for git branch"
                                    />
                                  </div>
                                </div>
                              </div>
                            </AccordionContent>
                          </Card>
                        </AccordionItem>
                      </Accordion>
                    </div>
                    <div className="space-y-4">
                      <Accordion type="single" collapsible className="w-full space-y-4">
                        {gitCommands.slice(Math.ceil(gitCommands.length / 2)).map((category, index) => (
                          <AccordionItem
                            key={index + Math.ceil(gitCommands.length / 2)}
                            value={`cheat-${index + Math.ceil(gitCommands.length / 2)}`}
                            className="border-none"
                          >
                            <Card className="bg-black/80 border border-teal-500/20 hover:border-teal-500/40 shadow-none rounded-xl overflow-hidden transition-colors group">
                              <AccordionTrigger className="hover:no-underline px-6 py-4 border-none outline-none w-full cursor-pointer [&>div]:pointer-events-none">
                                <div className="flex items-center space-x-3 pointer-events-none">
                                  <GitBranch className="h-4 w-4 pointer-events-none" style={{ color: "#01796E" }} />
                                  <span className="font-semibold text-base pointer-events-none">
                                    {category.category}
                                  </span>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="px-6 pb-6">
                                <div className="space-y-4">
                                  {category.commands.map((cmd, cmdIndex) => (
                                    <CopyableCommand
                                      key={cmdIndex}
                                      command={cmd.command}
                                      description={cmd.description}
                                    />
                                  ))}
                                </div>
                              </AccordionContent>
                            </Card>
                          </AccordionItem>
                        ))}

                        <AccordionItem value="common-pitfalls" className="border-none">
                          <Card className="bg-black/80 border border-teal-500/20 hover:border-teal-500/40 shadow-none rounded-xl overflow-hidden transition-colors group">
                            <AccordionTrigger className="hover:no-underline px-6 py-4 border-none outline-none w-full cursor-pointer [&>div]:pointer-events-none">
                              <div className="flex items-center space-x-3 pointer-events-none">
                                <AlertTriangle className="h-4 w-4 pointer-events-none" style={{ color: "#01796E" }} />
                                <span className="font-semibold text-base pointer-events-none">Common Pitfalls</span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-6">
                              <div className="space-y-3">
                                <div className="flex items-start space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                                  <AlertTriangle
                                    className="h-4 w-4 mt-0.5 flex-shrink-0"
                                    style={{ color: "#01796E" }}
                                  />
                                  <div>
                                    <p className="text-xs font-medium text-foreground">Working on main branch</p>
                                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                      Always create feature branches for new work
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-start space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                                  <AlertTriangle
                                    className="h-4 w-4 mt-0.5 flex-shrink-0"
                                    style={{ color: "#01796E" }}
                                  />
                                  <div>
                                    <p className="text-xs font-medium text-foreground">
                                      Force pushing to shared branches
                                    </p>
                                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                      Can overwrite others&apos; work and cause data loss
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-start space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                                  <AlertTriangle
                                    className="h-4 w-4 mt-0.5 flex-shrink-0"
                                    style={{ color: "#01796E" }}
                                  />
                                  <div>
                                    <p className="text-xs font-medium text-foreground">Committing sensitive data</p>
                                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                      Use .gitignore to exclude secrets and private files
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </AccordionContent>
                          </Card>
                        </AccordionItem>
                      </Accordion>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-center mb-10">
                  <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center justify-center">
                    <HelpCircle className="h-6 w-6 mr-3" style={{ color: "#01796E" }} />
                    Frequently Asked Questions
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Common questions from new open source contributors
                  </p>
                </div>

                <div className="max-w-4xl mx-auto">
                  <Accordion type="single" collapsible className="w-full space-y-4">
                    {faqs.map((faq, index) => (
                      <AccordionItem key={index} value={`faq-${index}`} className="border-none">
                        <Card className="bg-black/80 border border-teal-500/20 hover:border-teal-500/40 shadow-none rounded-xl overflow-hidden transition-colors group">
                          <AccordionTrigger className="text-left px-8 py-6 hover:no-underline border-none outline-none w-full cursor-pointer [&>span]:pointer-events-none">
                            <span className="font-medium text-lg pointer-events-none">{faq.question}</span>
                          </AccordionTrigger>
                          <AccordionContent className="px-8 pb-8">
                            <MarkdownContent content={faq.answer} />
                          </AccordionContent>
                        </Card>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Guide Modal */}
      {selectedGuide && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={closeGuideModal}>
          <div
            className="bg-gradient-to-br from-gray-900 via-black to-gray-900 border-2 border-teal-500/30 rounded-2xl max-w-5xl max-h-[90vh] overflow-auto shadow-2xl backdrop-blur-sm relative modal-scrollbar"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-teal-900 to-teal-800 border-b border-teal-500/20 px-8 py-4 rounded-t-2xl">
              <button
                className="absolute top-4 right-6 text-white/70 hover:text-teal-400 transition-colors duration-200 hover:scale-110"
                onClick={(e) => {
                  e.stopPropagation();
                  closeGuideModal();
                }}
              >
                <X className="h-6 w-6" />
              </button>
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-teal-500/20 rounded-xl">
                  <BookOpen className="h-8 w-8 text-teal-400" />
                </div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-white mb-2">{selectedGuide.title}</h2>
                  <div className="flex items-center space-x-4">
                    <Badge
                      variant={selectedGuide.difficulty === "Beginner" ? "default" : "secondary"}
                      className="px-4 py-2 text-sm font-medium rounded-full border"
                      style={
                        selectedGuide.difficulty === "Beginner"
                          ? { backgroundColor: "#121617", borderColor: "#121617", color: "#ffffff" }
                          : {
                              backgroundColor: "rgb(234 88 12 / 0.2)",
                              borderColor: "rgb(251 146 60 / 0.3)",
                              color: "rgb(253 186 116)",
                            }
                      }
                    >
                      {selectedGuide.difficulty}
                    </Badge>
                    <div className="flex items-center space-x-2 text-teal-300">
                      <Clock className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-8">
              <MarkdownContent
                content={selectedGuide.content}
                className="prose-lg prose-invert max-w-none text-gray-200"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
