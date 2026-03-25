"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ReactFlow,
  Controls,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
  Handle,
  Position,
} from "@xyflow/react";
import { HoverBorderGradient } from "../../shad/ui/hover-border-gradient";
import { TracingBeam } from "../../shad/ui/tracing-beam";
import { Button } from "../../shad/ui/button";
import { ArrowLeft, X, BookOpen, ExternalLink } from "lucide-react";
import FooterGlow from "../../shad/ui/footer-glow";
import "@xyflow/react/dist/style.css";

interface NodeData {
  category: string;
  duration?: string;
  label?: string;
  description?: string;
  skills?: string[];
  onClick?: (nodeData: NodeData) => void;
}

interface Resource {
  id: string;
  title: string;
  description: string;
  url: string;
  upvotes: number;
  downvotes: number;
  tags: Array<{ name: string }>;
  user: {
    name: string;
    image?: string;
  };
}

const GSoCResourcesSection = () => {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchGSoCResources = async () => {
      if (loading || hasLoaded) return;

      setLoading(true);
      try {
        const response = await fetch("/api/resources/global?tags=gsoc&sortBy=votes&limit=2");
        if (response.ok) {
          const data = await response.json();
          setResources(data.resources || []);
        }
      } catch (error) {
        console.error("Failed to fetch GSoC resources:", error);
      } finally {
        setLoading(false);
        setHasLoaded(true);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasLoaded) {
          fetchGSoCResources();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasLoaded, loading]);

  const netVotes = (resource: Resource) => resource.upvotes - resource.downvotes;

  return (
    <div ref={sectionRef} className="p-4 sm:p-6 md:p-8 lg:p-10 border-t border-border/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-6 text-center">Top GSoC Resources</h2>

        {loading ? (
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {[1, 2].map((i) => (
              <div key={i} className="bg-muted/20 border border-border/50 rounded-lg p-6 animate-pulse">
                <div className="h-5 bg-muted/40 rounded mb-2"></div>
                <div className="h-4 bg-muted/30 rounded mb-1"></div>
                <div className="h-4 bg-muted/30 rounded mb-3 w-3/4"></div>
                <div className="flex items-center justify-between">
                  <div className="h-6 bg-muted/40 rounded w-12"></div>
                  <div className="h-4 bg-muted/30 rounded w-16"></div>
                </div>
              </div>
            ))}
          </div>
        ) : resources.length > 0 ? (
          <>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {resources.map((resource) => (
                <a
                  key={resource.id}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-muted/20 border border-border/50 rounded-lg p-6 hover:bg-muted/30 transition-colors block"
                >
                  <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{resource.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{resource.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {resource.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag.name}
                          className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-2 py-1 rounded"
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">{netVotes(resource)} votes</span>
                  </div>
                </a>
              ))}
            </div>

            <div className="text-center">
              <Link href="/resources?tag=gsoc">
                <Button variant="outline" className="inline-flex items-center gap-2">
                  Show More GSoC Resources
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </>
        ) : hasLoaded ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No GSoC resources found.</p>
            <Link href="/resources" className="mt-4 inline-block">
              <Button variant="outline">Explore All Resources</Button>
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
};

const CustomRoadmapNode = ({ data }: { data: NodeData }) => {
  const getNodeColor = (category: string) => {
    switch (category) {
      case "preparation":
        return "bg-blue-100 border-blue-300 dark:bg-blue-900/20 dark:border-blue-600";
      case "contribution":
        return "bg-green-100 border-green-300 dark:bg-green-900/20 dark:border-green-600";
      case "application":
        return "bg-purple-100 border-purple-300 dark:bg-purple-900/20 dark:border-purple-600";
      case "execution":
        return "bg-orange-100 border-orange-300 dark:bg-orange-900/20 dark:border-orange-600";
      default:
        return "bg-gray-100 border-gray-300 dark:bg-gray-900/20 dark:border-gray-600";
    }
  };

  const getBadgeColor = (category: string) => {
    switch (category) {
      case "preparation":
        return "bg-blue-500 text-white";
      case "contribution":
        return "bg-green-500 text-white";
      case "application":
        return "bg-purple-500 text-white";
      case "execution":
        return "bg-orange-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  return (
    <div
      className={`rounded-lg border p-5 min-w-[425px] max-w-[320px] relative ${getNodeColor(data.category)} shadow-lg hover:shadow-xl transition-shadow cursor-pointer`}
      onClick={() => data.onClick?.(data)}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-gray-400 border-2"
        style={{ borderColor: "#01796E" }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-gray-400 border-2"
        style={{ borderColor: "#01796E" }}
      />

      <div className={`px-3 py-1.5 rounded-full text-sm font-medium mb-3 ${getBadgeColor(data.category)}`}>
        {data.category}
      </div>
      {data.duration && <span className="text-sm text-muted-foreground block mb-2">{data.duration}</span>}
      {data.label && <h3 className="font-semibold text-base leading-tight mb-3">{data.label}</h3>}
      {data.description && <p className="text-sm text-muted-foreground leading-relaxed mb-3">{data.description}</p>}
      {data.skills && (
        <div className="flex flex-wrap gap-1.5">
          {data.skills.map((skill, index) => (
            <span key={index} className="px-2 py-1 text-xs bg-background/50 rounded border text-foreground">
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

const nodeTypes = {
  customRoadmap: CustomRoadmapNode,
};

const Sidebar = ({
  isOpen,
  onClose,
  nodeData,
}: {
  isOpen: boolean;
  onClose: () => void;
  nodeData: NodeData | null;
}) => {
  if (!isOpen || !nodeData) return null;

  const getBadgeColor = (category: string) => {
    switch (category) {
      case "preparation":
        return "bg-blue-500 text-white";
      case "contribution":
        return "bg-green-500 text-white";
      case "application":
        return "bg-purple-500 text-white";
      case "execution":
        return "bg-orange-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative ml-auto h-full w-full max-w-md bg-background border-l border-border shadow-xl">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2 className="text-lg font-semibold">Step Details</h2>
            <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-6">
              <div className={`px-3 py-1.5 rounded-full text-sm font-medium w-fit ${getBadgeColor(nodeData.category)}`}>
                {nodeData.category}
              </div>

              <div>
                <h3 className="text-xl font-bold mb-2">{nodeData.label}</h3>
                {nodeData.duration && (
                  <p className="text-sm text-muted-foreground mb-4">Duration: {nodeData.duration}</p>
                )}
              </div>

              {nodeData.description && (
                <div>
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{nodeData.description}</p>
                </div>
              )}

              {nodeData.skills && nodeData.skills.length > 0 && (
                <div>
                  <h4 className="font-medium mb-3">Skills & Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {nodeData.skills.map((skill: string, index: number) => (
                      <span key={index} className="px-3 py-1.5 text-sm bg-muted rounded-md border text-foreground">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="font-medium mb-3">Tips & Resources</h4>
                <div className="space-y-3 text-sm text-muted-foreground">
                  {nodeData.category === "preparation" && (
                    <>
                      <p>• Focus on one programming language initially to build strong fundamentals</p>
                      <p>• Practice with small projects and contribute to documentation or small issues first</p>
                      <p>
                        • Join developer communities on Discord/Reddit or other platforms for guidance and networking
                      </p>
                      <p>• Set up your GitHub profile with meaningful repositories and README files</p>
                    </>
                  )}
                  {nodeData.category === "contribution" && (
                    <>
                      <p>• Start with documentation fixes and beginner-friendly issues</p>
                      <p>• Read project contribution guidelines and coding standards thoroughly</p>
                      <p>• Attend organization meetings and join their communication channels</p>
                      <p>• Ask questions but also research before asking - show initiative</p>
                    </>
                  )}
                  {nodeData.category === "application" && (
                    <>
                      <p>• Include mockups, diagrams, and technical specifications in your proposal</p>
                      <p>• Break down your project into weekly milestones with clear deliverables</p>
                      <p>• Mention your past contributions and how they relate to the project</p>
                      <p>• Have backup project ideas in case your first choice gets filled</p>
                    </>
                  )}
                  {nodeData.category === "execution" && (
                    <>
                      <p>• Set up regular weekly meetings with your mentor for progress updates</p>
                      <p>• Create detailed blog posts or documentation about your work</p>
                      <p>• Write comprehensive tests for your code before submitting PRs</p>
                      <p>• Prepare for evaluations by keeping track of completed milestones</p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const getInitialNodes = (handleNodeClick: (nodeData: NodeData) => void): Node[] => [
  {
    id: "1",
    type: "customRoadmap",
    position: { x: 400, y: 50 },
    data: {
      label: "Build Programming Foundation",
      category: "preparation",
      duration: "2-4 months",
      description:
        "Master programming fundamentals in your chosen language. Check our programming guides at contrilab.in/resources to find structured learning paths for different technologies.",
      skills: ["Programming Logic", "Data Structures", "Version Control", "Problem Solving"],
      onClick: handleNodeClick,
    },
  },
  {
    id: "2",
    type: "customRoadmap",
    position: { x: 0, y: 400 },
    data: {
      label: "Learn Open Source Basics",
      category: "preparation",
      duration: "2-3 weeks",
      description:
        "Master Git workflows, understand OSS licenses, and learn collaboration etiquette. Practice with pull requests, issues, and code reviews. Visit contrilab.in/resources for comprehensive Git guides.",
      skills: ["Git Workflows", "Pull Requests", "Code Review", "OSS Licenses"],
      onClick: handleNodeClick,
    },
  },
  {
    id: "3",
    type: "customRoadmap",
    position: { x: 850, y: 400 },
    data: {
      label: "Explore During Hacktoberfest",
      category: "preparation",
      duration: "October",
      description:
        "Make your first meaningful contributions during Hacktoberfest. Focus on documentation, bug fixes, and feature additions. Find beginner-friendly projects at contrilab.in/discover/hacktoberfest.",
      skills: ["Documentation", "Bug Fixes", "Community Engagement", "Project Discovery"],
      onClick: handleNodeClick,
    },
  },
  {
    id: "4",
    type: "customRoadmap",
    position: { x: 400, y: 750 },
    data: {
      label: "Research & Shortlist Organizations",
      category: "contribution",
      duration: "November-December",
      description:
        "Analyze past GSoC organizations and their project types. Use contrilab.in/discover/oss/gsoc to explore organizations by technology stack, project complexity, and community size.",
      skills: ["Organization Analysis", "Project Evaluation", "Tech Stack Matching", "Community Assessment"],
      onClick: handleNodeClick,
    },
  },
  {
    id: "5",
    type: "customRoadmap",
    position: { x: -150, y: 900 },
    data: {
      label: "Setup Projects Locally",
      category: "contribution",
      duration: "December-January",
      description:
        "Clone repositories, understand project architecture, and set up development environments. Start with good first issues and gradually take on more complex tasks. Document your setup process.",
      skills: ["Environment Setup", "Project Architecture", "Development Workflow", "Issue Resolution"],
      onClick: handleNodeClick,
    },
  },
  {
    id: "6",
    type: "customRoadmap",
    position: { x: 900, y: 900 },
    data: {
      label: "Build Community Presence",
      category: "contribution",
      duration: "Ongoing",
      description:
        "Engage in discussions, help other contributors, attend virtual meetups, and participate in code reviews. Build meaningful relationships beyond just code contributions.",
      skills: ["Community Leadership", "Mentoring Others", "Technical Discussions", "Code Reviews"],
      onClick: handleNodeClick,
    },
  },
  {
    id: "7",
    type: "customRoadmap",
    position: { x: 400, y: 1250 },
    data: {
      label: "Organizations Announced",
      category: "application",
      duration: "February-March",
      description:
        "Review the selected organizations and their project ideas. Quickly assess which projects align with your skills and interests. Use contrilab.in/discover/oss/gsoc to compare organizations efficiently.",
      skills: ["Project Analysis", "Strategic Planning", "Quick Adaptation", "Priority Setting"],
      onClick: handleNodeClick,
    },
  },
  {
    id: "8",
    type: "customRoadmap",
    position: { x: -150, y: 1400 },
    data: {
      label: "Write & Review Proposal",
      category: "application",
      duration: "March-April",
      description:
        "Craft a compelling technical proposal with clear objectives, methodology, timeline, and risk mitigation. Include prototypes, mockups, and demonstrate deep project understanding.",
      skills: ["Technical Documentation", "Project Planning", "Risk Assessment", "Prototype Development"],
      onClick: handleNodeClick,
    },
  },
  {
    id: "9",
    type: "customRoadmap",
    position: { x: 900, y: 1400 },
    data: {
      label: "Application Period",
      category: "application",
      duration: "April",
      description:
        "Submit polished applications, participate in selection interviews, and maintain active contribution during the evaluation period. Showcase your commitment through continued involvement.",
      skills: ["Application Submission", "Interview Skills", "Continued Contribution", "Communication"],
      onClick: handleNodeClick,
    },
  },
  {
    id: "10",
    type: "customRoadmap",
    position: { x: 0, y: 1750 },
    data: {
      label: "Coding Period",
      category: "execution",
      duration: "May-August",
      description:
        "Execute your project plan with regular mentor check-ins, maintain development blogs, write comprehensive tests, and prepare for mid-term and final evaluations.",
      skills: ["Agile Development", "Testing", "Blog Writing", "Evaluation Preparation"],
      onClick: handleNodeClick,
    },
  },
  {
    id: "11",
    type: "customRoadmap",
    position: { x: 750, y: 1750 },
    data: {
      label: "Final Evaluation",
      category: "execution",
      duration: "August",
      description:
        "Submit final work product, complete comprehensive project documentation, present your achievements, and transition to long-term contributor role within the organization.",
      skills: ["Project Delivery", "Knowledge Transfer", "Community Transition", "Future Planning"],
      onClick: handleNodeClick,
    },
  },
];

const initialEdges: Edge[] = [
  // Preparation phase connections
  { id: "e1-2", source: "1", target: "2", type: "smoothstep", animated: true },
  { id: "e1-3", source: "1", target: "3", type: "smoothstep", animated: true },

  // Preparation to Contribution
  { id: "e2-4", source: "2", target: "4", type: "smoothstep" },
  { id: "e3-4", source: "3", target: "4", type: "smoothstep" },

  // Contribution phase connections
  { id: "e4-5", source: "4", target: "5", type: "smoothstep" },
  { id: "e4-6", source: "4", target: "6", type: "smoothstep" },

  // Contribution to Application
  { id: "e5-7", source: "5", target: "7", type: "smoothstep" },
  { id: "e6-7", source: "6", target: "7", type: "smoothstep" },

  // Application phase connections
  { id: "e7-8", source: "7", target: "8", type: "smoothstep", animated: true },
  { id: "e7-9", source: "7", target: "9", type: "smoothstep", animated: true },

  // Execution phase
  { id: "e8-10", source: "8", target: "10", type: "smoothstep" },
  { id: "e9-10", source: "9", target: "10", type: "smoothstep" },
  { id: "e8-11", source: "8", target: "11", type: "smoothstep" },
  { id: "e9-11", source: "9", target: "11", type: "smoothstep" },
  { id: "e10-11", source: "10", target: "11", type: "smoothstep" },
];

export default function GSoCRoadmapPage() {
  const [selectedNode, setSelectedNode] = useState<NodeData | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleNodeClick = (nodeData: NodeData) => {
    setSelectedNode(nodeData);
    setIsSidebarOpen(true);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
    setSelectedNode(null);
  };

  const [nodes, , onNodesChange] = useNodesState(getInitialNodes(handleNodeClick));
  const [edges, , onEdgesChangeHandler] = useEdgesState(initialEdges);
  const [isFullScreen, setIsFullScreen] = useState(false);

  const handleBackToSplit = () => {
    setIsFullScreen(false);
  };

  if (isFullScreen) {
    return (
      <>
        <div className={`w-full h-screen ${isSidebarOpen ? "blur-sm" : ""}`} style={{ backgroundColor: "#000000" }}>
          <div className="p-4 border-b relative" style={{ backgroundColor: "#000000" }}>
            <HoverBorderGradient
              onClick={handleBackToSplit}
              containerClassName="absolute top-4 left-4 z-10 h-auto"
              className="!bg-black/40 hover:!bg-black/60 !px-3 !py-1.5"
            >
              <span className="text-white text-sm flex items-center">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </span>
            </HoverBorderGradient>
            <div className="text-center">
              <h1 className="text-2xl font-bold text-foreground">GSoC Interactive Roadmap</h1>
              <p className="text-muted-foreground">Step-by-step journey from beginner to GSoC selection</p>
            </div>
          </div>

          <div className="w-full h-[calc(100vh-80px)]">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChangeHandler}
              nodeTypes={nodeTypes}
              fitView={false}
              defaultViewport={{ x: 100, y: 30, zoom: 0.65 }}
              minZoom={0.2}
              maxZoom={2.0}
              defaultEdgeOptions={{
                type: "smoothstep",
                style: {
                  strokeWidth: 2,
                  stroke: "hsl(var(--foreground))",
                  strokeOpacity: 0.6,
                  strokeDasharray: "5,5",
                },
                markerEnd: {
                  type: "arrow",
                  width: 15,
                  height: 15,
                  color: "hsl(var(--foreground))",
                },
              }}
              translateExtent={[
                [-200, -100],
                [1400, 2100],
              ]}
            >
              <Controls
                position="top-left"
                showZoom={true}
                showFitView={true}
                showInteractive={true}
                style={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
                }}
                className="[&>button]:!bg-background [&>button]:!border-border [&>button]:!text-foreground [&>button:hover]:!bg-muted"
              />
            </ReactFlow>
          </div>
        </div>
        <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} nodeData={selectedNode} />
      </>
    );
  }

  return (
    <>
      <div className={`w-full min-h-screen ${isSidebarOpen ? "blur-sm" : ""}`} style={{ backgroundColor: "#000000" }}>
        <div className="container mx-auto px-4 py-6 sm:py-12">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-6 sm:mb-8 lg:mb-12">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4 px-2">
                GSoC Journey: From Zero to Selection
              </h1>
              <p className="text-muted-foreground text-sm sm:text-base lg:text-lg px-3 sm:px-4">
                A complete guide based on real experience - how to get selected for Google Summer of Code
              </p>
              <div className="mt-6 flex justify-center">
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
              </div>
            </div>
            <div
              className="border border-border/50 rounded-xl sm:rounded-2xl overflow-hidden mx-auto max-w-6xl"
              style={{ backgroundColor: "#000000" }}
            >
              <div className="hidden lg:block p-2 sm:p-4 h-[1200px] sm:h-hidden md:h-[1000px] lg:h-[1300px] xl:h-[1400px]">
                <ReactFlow
                  nodes={nodes}
                  edges={edges}
                  onNodesChange={onNodesChange}
                  onEdgesChange={onEdgesChangeHandler}
                  nodeTypes={nodeTypes}
                  fitView={false}
                  defaultViewport={{ x: 150, y: 20, zoom: 0.6 }}
                  minZoom={0.2}
                  maxZoom={2.0}
                  defaultEdgeOptions={{
                    type: "smoothstep",
                    style: {
                      strokeWidth: 2,
                      stroke: "hsl(var(--foreground))",
                      strokeOpacity: 0.6,
                      strokeDasharray: "5,5",
                    },
                    markerEnd: {
                      type: "arrow",
                      width: 15,
                      height: 15,
                      color: "hsl(var(--foreground))",
                    },
                  }}
                  panOnDrag={[1, 2]}
                  selectionOnDrag
                  panOnScroll
                  translateExtent={[
                    [-50, 0],
                    [1400, 2200],
                  ]}
                >
                  <Controls
                    position="top-left"
                    showZoom={true}
                    showFitView={true}
                    showInteractive={true}
                    style={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
                    }}
                    className="[&>button]:!bg-background [&>button]:!border-border [&>button]:!text-foreground [&>button:hover]:!bg-muted"
                  />
                </ReactFlow>
              </div>

              <div className="p-4 sm:p-6 md:p-8 lg:p-10 border-t border-border/30 lg:border-t-0">
                <div className="pl-8 sm:pl-12 md:pl-16 lg:pl-20 max-w-4xl mx-auto">
                  <TracingBeam>
                    <div className="space-y-8 sm:space-y-10 lg:space-y-12">
                      <div>
                        <h2 className="bg-black text-white rounded-full text-sm sm:text-base w-fit px-4 py-2 mb-4 sm:mb-6">
                          Understanding Open Source
                        </h2>
                        <div className="space-y-4 text-sm sm:text-base prose prose-sm dark:prose-invert text-muted-foreground leading-relaxed">
                          <p>
                            Open source refers to software projects where the source code is made publicly available.
                            Anyone can view, use, modify, and distribute the code, provided they follow the licensing
                            terms.
                          </p>
                          <p>
                            Popular examples include Linux, Firefox, and VLC Media Player. These projects are driven by
                            contributions from individuals, companies, and communities worldwide.
                          </p>
                          <div className="bg-muted/50 p-4 rounded-lg">
                            <h4 className="font-medium mb-3">Key Benefits of Open Source:</h4>
                            <ul className="space-y-2">
                              <li>
                                <strong>Collaboration:</strong> Contribute regardless of background or location
                              </li>
                              <li>
                                <strong>Learning:</strong> Real-world experience in coding and problem-solving
                              </li>
                              <li>
                                <strong>Community:</strong> Strong support network of contributors
                              </li>
                              <li>
                                <strong>Quality & Innovation:</strong> Multiple contributors constantly improving code
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h2 className="bg-black text-white rounded-full text-sm sm:text-base w-fit px-4 py-2 mb-4 sm:mb-6">
                          Open Source Contribution Basics
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base">
                          <div className="bg-muted/30 p-4 rounded-lg">
                            <h4 className="font-semibold mb-2">Issues</h4>
                            <p className="text-muted-foreground text-sm">
                              Represent problems or enhancement requests. Include title, description, and labels like
                              &quot;bug&quot; or &quot;enhancement&quot;.
                            </p>
                          </div>
                          <div className="bg-muted/30 p-4 rounded-lg">
                            <h4 className="font-semibold mb-2">Pull Requests (PR)</h4>
                            <p className="text-muted-foreground text-sm">
                              Submit your changes by forking, making changes, and creating a PR for review by
                              maintainers.
                            </p>
                          </div>
                          <div className="bg-muted/30 p-4 rounded-lg">
                            <h4 className="font-semibold mb-2">Forks & Branches</h4>
                            <p className="text-muted-foreground text-sm">
                              Create personal copies and work on features without affecting the main codebase.
                            </p>
                          </div>
                          <div className="bg-muted/30 p-4 rounded-lg">
                            <h4 className="font-semibold mb-2">Code Reviews</h4>
                            <p className="text-muted-foreground text-sm">
                              PRs go through review for quality, style, and functionality before being merged.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h2 className="bg-black text-white rounded-full text-sm sm:text-base w-fit px-4 py-2 mb-4 sm:mb-6">
                          What is GSoC?
                        </h2>
                        <p className="text-sm sm:text-base prose prose-sm dark:prose-invert text-muted-foreground leading-relaxed mb-4">
                          Google Summer of Code is a global program that connects students and developers with
                          open-source organizations. It provides mentorship, real-world coding experience, and a chance
                          to make impactful contributions to open source.
                        </p>
                        <div className="space-y-5 sm:space-y-6">
                          <div className="flex items-start space-x-4">
                            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-500 text-white text-xs sm:text-sm flex items-center justify-center font-semibold flex-shrink-0">
                              1
                            </div>
                            <div>
                              <p className="font-medium text-sm sm:text-base">Organizations Apply</p>
                              <p className="text-xs sm:text-sm text-muted-foreground">
                                Open-source organizations submit project ideas that students can choose from
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start space-x-4">
                            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-green-500 text-white text-xs sm:text-sm flex items-center justify-center font-semibold flex-shrink-0">
                              2
                            </div>
                            <div>
                              <p className="font-medium text-sm sm:text-base">Students Apply</p>
                              <p className="text-xs sm:text-sm text-muted-foreground">
                                Developers submit detailed proposals outlining their approach and timeline
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start space-x-4">
                            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-purple-500 text-white text-xs sm:text-sm flex items-center justify-center font-semibold flex-shrink-0">
                              3
                            </div>
                            <div>
                              <p className="font-medium text-sm sm:text-base">Mentorship Period</p>
                              <p className="text-xs sm:text-sm text-muted-foreground">
                                Selected contributors work closely with experienced mentors from organizations
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start space-x-4">
                            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-orange-500 text-white text-xs sm:text-sm flex items-center justify-center font-semibold flex-shrink-0">
                              4
                            </div>
                            <div>
                              <p className="font-medium text-sm sm:text-base">Coding & Evaluation</p>
                              <p className="text-xs sm:text-sm text-muted-foreground">
                                12+ weeks of development with regular evaluations and final project submission
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h2 className="bg-black text-white rounded-full text-sm sm:text-base w-fit px-4 py-2 mb-4 sm:mb-6">
                          How to Choose Organizations
                        </h2>
                        <div className="bg-muted/50 p-4 sm:p-6 rounded-lg">
                          <p className="text-sm sm:text-base text-muted-foreground mb-4">
                            Use{" "}
                            <a
                              href="http://contrilab.in/discover/oss/gsoc"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-500 hover:underline font-medium"
                            >
                              Contrilab GSoC directory
                            </a>{" "}
                            to find organizations. Before organizations are announced, check these 3 things:
                          </p>
                          <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base">
                            <li className="flex items-start space-x-3">
                              <div className="w-6 h-6 bg-blue-500 text-white text-xs flex items-center justify-center rounded-full flex-shrink-0 font-semibold">
                                1
                              </div>
                              <div>
                                <span className="font-medium">Active Organization:</span>
                                <span className="text-muted-foreground ml-2">
                                  Make sure the org is active year-round, not just during GSoC period. Check their past
                                  GSoC participation.
                                </span>
                              </div>
                            </li>
                            <li className="flex items-start space-x-3">
                              <div className="w-6 h-6 bg-green-500 text-white text-xs flex items-center justify-center rounded-full flex-shrink-0 font-semibold">
                                2
                              </div>
                              <div>
                                <span className="font-medium">Personal Interest:</span>
                                <span className="text-muted-foreground ml-2">
                                  You should be genuinely interested in contributing to that organization, not just for
                                  GSoC selection.
                                </span>
                              </div>
                            </li>
                            <li className="flex items-start space-x-3">
                              <div className="w-6 h-6 bg-purple-500 text-white text-xs flex items-center justify-center rounded-full flex-shrink-0 font-semibold">
                                3
                              </div>
                              <div>
                                <span className="font-medium">Tech Stack Match:</span>
                                <span className="text-muted-foreground ml-2">
                                  The project should match &gt;30% of your tech stack to make contributing easier.
                                </span>
                              </div>
                            </li>
                          </ul>
                          <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded border-l-4 border-blue-500">
                            <p className="text-sm font-medium">💡 Pro Tip:</p>
                            <p className="text-sm text-muted-foreground">
                              Always check every project of every organization! An org with 90% Scala codebase might
                              have a Vue.js project for GSoC. Don&apos;t miss opportunities!
                            </p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h2 className="bg-black text-white rounded-full text-sm sm:text-base w-fit px-4 py-2 mb-4 sm:mb-6">
                          Creating Your Proposal
                        </h2>
                        <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                          <p>
                            Proposal requirements vary by project. Some have predefined templates, others don&apos;t.
                            Some need detailed explanations, others are more straightforward.
                          </p>
                          <div className="bg-muted/50 p-4 rounded-lg">
                            <h4 className="font-medium mb-3 text-foreground">Key Elements of a Strong Proposal:</h4>
                            <ul className="space-y-2">
                              <li>• Clear problem statement and proposed solution</li>
                              <li>• Detailed timeline with weekly milestones</li>
                              <li>• Demonstration of your understanding through past contributions</li>
                              <li>• Technical approach and implementation details</li>
                              <li>• Expected deliverables and success metrics</li>
                            </ul>
                          </div>
                          <p>
                            <strong>Remember:</strong> Get your proposal reviewed multiple times by community members
                            and mentors before submission.
                          </p>
                        </div>
                      </div>

                      <div>
                        <h2 className="bg-black text-white rounded-full text-sm sm:text-base w-fit px-4 py-2 mb-4 sm:mb-6">
                          Key Success Tips
                        </h2>
                        <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-4 sm:p-6 rounded-lg border">
                          <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base">
                            <li className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                              <span>
                                <strong>Start early:</strong> Begin contributing 3-6 months before applications open
                              </span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                              <span>
                                <strong>Quality over quantity:</strong> Make meaningful contributions that show
                                understanding
                              </span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-purple-500 rounded-full flex-shrink-0"></div>
                              <span>
                                <strong>Be adaptable:</strong> If your org doesn&apos;t get selected, pivot quickly to
                                another
                              </span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0"></div>
                              <span>
                                <strong>Engage actively:</strong> Participate in community discussions and build
                                relationships
                              </span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0"></div>
                              <span>
                                <strong>Document everything:</strong> Keep track of your contributions and learnings
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>

                      <div>
                        <h2 className="bg-black text-white rounded-full text-sm sm:text-base w-fit px-4 py-2 mb-4 sm:mb-6">
                          Timeline & Next Steps
                        </h2>
                        <p className="text-muted-foreground text-sm sm:text-base mb-4">
                          The entire preparation process typically takes 3-6 months of dedicated effort. Follow the
                          interactive roadmap above to prepare systematically, starting with building your programming
                          foundation and gradually building your community presence.
                        </p>
                        <div className="bg-muted/50 p-4 rounded-lg">
                          <p className="text-sm font-medium mb-2">Remember:</p>
                          <p className="text-sm text-muted-foreground">
                            Everyone&apos;s journey is unique. This serves as a blueprint, but you&apos;ll need to
                            figure out many things on your own - like choosing the right tech stack or deciding when to
                            start contributing. Part of the process is finding what works best for you.
                          </p>
                        </div>
                      </div>
                    </div>
                  </TracingBeam>
                </div>
              </div>

              {/* GSoC Resources Section */}
              <GSoCResourcesSection />
            </div>
          </div>
        </div>

        <FooterGlow />
      </div>
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} nodeData={selectedNode} />
    </>
  );
}
