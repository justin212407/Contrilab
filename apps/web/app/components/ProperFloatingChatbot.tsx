"use client";

import React, { useState, useCallback } from "react";
import { MessageCircle, X, Maximize2, Minimize2, ArrowRight } from "lucide-react";
import { HoverBorderGradient } from "@repo/ui";
import { useSession } from "../lib/auth-client";
import Image from "next/image";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

interface ChatSession {
  id: string;
  title: string | null;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(null);
  const [chatHistory, setChatHistory] = useState<
    Array<{
      id: string;
      title: string | null;
      createdAt: string;
      updatedAt: string;
      messageCount: number;
    }>
  >([]);
  const [showHistory, setShowHistory] = useState(false);

  const { data: session } = useSession();

  // Clear history and hide sidebar when user signs out
  React.useEffect(() => {
    if (!session?.user) {
      setChatHistory([]);
      setShowHistory(false);
      setCurrentSession(null);
    }
  }, [session?.user]);

  const fetchChatHistory = useCallback(async () => {
    if (!session?.user) return;

    try {
      const response = await fetch("/api/chat/history");
      if (response.ok) {
        const data = await response.json();
        setChatHistory(data.sessions);
      }
    } catch (error) {
      console.error("Failed to fetch chat history:", error);
    }
  }, [session]);

  const handleSubmit = useCallback(
    async (e?: React.FormEvent) => {
      e?.preventDefault();

      if (!input.trim() || isLoading || !session?.user) return;

      setIsLoading(true);
      const userMessage: ChatMessage = {
        id: `temp_${Date.now()}`,
        role: "user",
        content: input.trim(),
        createdAt: new Date().toISOString(),
      };

      // Add user message to current session
      if (currentSession) {
        setCurrentSession({
          ...currentSession,
          messages: [...currentSession.messages, userMessage],
        });
      } else {
        setCurrentSession({
          id: "temp",
          title: null,
          messages: [userMessage],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: input.trim(),
            sessionId: currentSession?.id !== "temp" ? currentSession?.id : undefined,
          }),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const assistantResponse = await response.json();

        // If this was a new session, fetch the complete session data
        if (!currentSession || currentSession.id === "temp") {
          const sessionResponse = await fetch(`/api/chat/session/${assistantResponse.sessionId}`);
          if (sessionResponse.ok) {
            const sessionData = await sessionResponse.json();
            setCurrentSession(sessionData);
          }
        } else {
          // Add assistant message to existing session
          const assistantMessage: ChatMessage = {
            id: assistantResponse.id,
            role: "assistant",
            content: assistantResponse.content,
            createdAt: assistantResponse.createdAt,
          };

          setCurrentSession({
            ...currentSession,
            messages: [
              ...currentSession.messages.filter((msg) => msg.id !== userMessage.id),
              userMessage,
              assistantMessage,
            ],
          });
        }

        // Refresh chat history
        fetchChatHistory();
        setInput("");
      } catch (error) {
        console.error("Failed to send message:", error);
        // Remove the temporary user message on error
        if (currentSession) {
          setCurrentSession({
            ...currentSession,
            messages: currentSession.messages.filter((msg) => msg.id !== userMessage.id),
          });
        }
      } finally {
        setIsLoading(false);
      }
    },
    [input, isLoading, session, currentSession, fetchChatHistory]
  );

  const loadSession = async (sessionId: string) => {
    try {
      const response = await fetch(`/api/chat/session/${sessionId}`);
      if (response.ok) {
        const sessionData = await response.json();
        setCurrentSession(sessionData);
        setShowHistory(false);
      }
    } catch (error) {
      console.error("Failed to load session:", error);
    }
  };

  const deleteSession = async (sessionId: string) => {
    try {
      const response = await fetch(`/api/chat/session/${sessionId}`, {
        method: "DELETE",
      });
      if (response.ok) {
        fetchChatHistory();
        if (currentSession?.id === sessionId) {
          setCurrentSession(null);
        }
      }
    } catch (error) {
      console.error("Failed to delete session:", error);
    }
  };

  const startNewChat = () => {
    setCurrentSession(null);
    setShowHistory(false);
    setInput("");
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  if (isFullscreen) {
    return (
      <div className="fixed inset-0 z-50 bg-background flex flex-col">
        <div className="border-b border-border/20 bg-background/95 backdrop-blur">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center space-x-2 md:space-x-4">
              {session?.user && (
                <button
                  onClick={() => setShowHistory(!showHistory)}
                  className="px-3 md:px-4 py-2 text-sm font-medium text-foreground hover:bg-muted/50 rounded-md transition-colors"
                >
                  <span className="hidden sm:inline">Chat History</span>
                  <span className="sm:hidden">History</span>
                </button>
              )}
              {session?.user && (
                <button
                  onClick={startNewChat}
                  className="px-3 md:px-4 py-2 text-sm font-medium text-foreground hover:bg-muted/50 rounded-md transition-colors"
                >
                  <span className="hidden sm:inline">New Chat</span>
                  <span className="sm:hidden">New</span>
                </button>
              )}
            </div>
            <button
              onClick={toggleFullscreen}
              className="p-2 text-foreground hover:bg-muted/50 rounded-md transition-colors relative z-10 cursor-pointer"
              type="button"
            >
              <Minimize2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {showHistory && session?.user && (
            <div className="w-full md:w-80 bg-muted/20 backdrop-blur p-4 h-full overflow-y-auto border-r border-border/20">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-foreground">Chat History</h4>
                <button
                  onClick={() => setShowHistory(false)}
                  className="md:hidden p-1 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {chatHistory.length === 0 ? (
                <p className="text-sm text-muted-foreground">No previous chats</p>
              ) : (
                <div className="space-y-2">
                  {chatHistory.map((session) => (
                    <div
                      key={session.id}
                      className="p-3 bg-background/50 hover:bg-background/80 rounded-lg cursor-pointer transition-colors border border-border/20"
                      onClick={() => loadSession(session.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate text-foreground">{session.title || "Untitled Chat"}</p>
                          <p className="text-sm text-muted-foreground">{session.messageCount} messages</p>
                        </div>
                        <button
                          className="px-2 py-1 text-xs text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded transition-colors"
                          onClick={(e: React.MouseEvent) => {
                            e.stopPropagation();
                            deleteSession(session.id);
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className={`flex-1 flex-col ${showHistory ? "hidden md:flex" : "flex"}`}>
            <ChatArea
              currentSession={currentSession}
              isLoading={isLoading}
              input={input}
              onInputChange={handleInputChange}
              onSubmit={handleSubmit}
              onKeyPress={handleKeyPress}
              session={session}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {!isOpen && (
        <HoverBorderGradient
          as="button"
          onClick={() => {
            setIsOpen(true);
            if (session?.user) {
              fetchChatHistory();
            }
          }}
          containerClassName="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-40"
          className="h-full w-full !bg-black/40 hover:!bg-black/60 flex items-center justify-center"
        >
          <MessageCircle className="h-6 w-6 text-white" />
        </HoverBorderGradient>
      )}

      {isOpen && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 md:left-auto md:right-6 md:transform-none w-[calc(100vw-2rem)] max-w-md md:w-96 h-[calc(100vh-8rem)] md:h-[600px] z-40 bg-background/95 backdrop-blur rounded-lg shadow-xl border border-border/20 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-border/20 relative z-10">
            <h3 className="font-medium text-foreground">ContriLab Assistant</h3>
            <div className="flex items-center space-x-2">
              <button
                onClick={toggleFullscreen}
                className="p-2 text-foreground hover:bg-muted/50 rounded-md transition-colors relative z-10 cursor-pointer"
                type="button"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-foreground hover:bg-muted/50 rounded-md transition-colors relative z-10 cursor-pointer"
                type="button"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 flex flex-col overflow-hidden">
            {session?.user && (
              <div className="md:hidden flex items-center justify-between p-3 border-b border-border/20 bg-background/95">
                <button
                  onClick={() => setShowHistory(!showHistory)}
                  className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted/50 rounded-md transition-colors"
                  type="button"
                >
                  History
                </button>
                <button
                  onClick={startNewChat}
                  className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted/50 rounded-md transition-colors"
                  type="button"
                >
                  New Chat
                </button>
              </div>
            )}

            <ChatArea
              currentSession={currentSession}
              isLoading={isLoading}
              input={input}
              onInputChange={handleInputChange}
              onSubmit={handleSubmit}
              onKeyPress={handleKeyPress}
              session={session}
            />
          </div>
        </div>
      )}

      {isOpen && showHistory && session?.user && (
        <div className="md:hidden fixed inset-0 z-50 bg-background/95 backdrop-blur">
          <div className="flex items-center justify-between p-4 border-b border-border/20">
            <h3 className="font-medium text-foreground">Chat History</h3>
            <button
              onClick={() => setShowHistory(false)}
              className="p-2 text-foreground hover:bg-muted/50 rounded-md transition-colors"
              type="button"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="p-4 h-full overflow-y-auto">
            {chatHistory.length === 0 ? (
              <p className="text-sm text-muted-foreground">No previous chats</p>
            ) : (
              <div className="space-y-2">
                {chatHistory.map((session) => (
                  <div
                    key={session.id}
                    className="p-3 bg-background/50 hover:bg-background/80 rounded-lg cursor-pointer transition-colors border border-border/20"
                    onClick={() => {
                      loadSession(session.id);
                      setShowHistory(false);
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate text-foreground">{session.title || "Untitled Chat"}</p>
                        <p className="text-sm text-muted-foreground">{session.messageCount} messages</p>
                      </div>
                      <button
                        className="px-2 py-1 text-xs text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded transition-colors"
                        onClick={(e: React.MouseEvent) => {
                          e.stopPropagation();
                          deleteSession(session.id);
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function ChatArea({
  currentSession,
  isLoading,
  input,
  onInputChange,
  onSubmit,
  onKeyPress,
  session,
}: {
  currentSession: ChatSession | null;
  isLoading: boolean;
  input: string;
  onInputChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSubmit: (e?: React.FormEvent) => void;
  onKeyPress: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  session: { user?: { id: string } } | null;
}) {
  const suggestions = [
    "How do I find React components on ContriLab?",
    "What are the trending repositories this week?",
    "Help me find Python machine learning libraries",
    "Show me GSoC organizations for 2024",
    "How do I bookmark repositories?",
  ];

  if (!session?.user) {
    return (
      <div className="h-full flex items-center justify-center p-8">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <span className="text-3xl">🔒</span>
          </div>
          <div>
            <h3 className="font-medium text-foreground mb-2">Sign in to use ContriLab Assistant</h3>
            <p className="text-sm text-muted-foreground">
              You need to be signed in to chat with our AI assistant and save your conversation history.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 p-4 overflow-hidden">
        <div className="h-full overflow-y-auto scrollbar-hide">
          {!currentSession || currentSession.messages.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center space-y-6 max-w-md">
                <div className="flex justify-center mb-4">
                  <Image src="/logo.png" alt="ContriLab" width={64} height={64} className="rounded-lg" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-2">Hi! I&apos;m your ContriLab assistant</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    I can help you discover open source projects, understand technologies, and navigate the platform.
                  </p>
                </div>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground mb-4">Try these suggestions ✨</p>
                  <div className="grid grid-cols-1 gap-3">
                    {suggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() =>
                          onInputChange({ target: { value: suggestion } } as React.ChangeEvent<HTMLTextAreaElement>)
                        }
                        className="p-4 text-left bg-background/50 hover:bg-background/80 rounded-lg border border-border/20 transition-colors group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-card-foreground">{suggestion}</span>
                          <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-[#01796E] transition-colors" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {currentSession &&
                currentSession.messages.map((message) => (
                  <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[80%] p-3 rounded-lg border ${
                        message.role === "user"
                          ? "bg-black/40 text-white border-black/20"
                          : "bg-muted/50 text-foreground border-border/20"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      <p className="text-xs opacity-70 mt-1">{new Date(message.createdAt).toLocaleTimeString()}</p>
                    </div>
                  </div>
                ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-muted/50 text-foreground p-3 rounded-lg border border-border/20">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-current rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-current rounded-full animate-bounce delay-150" />
                      <div className="w-2 h-2 bg-current rounded-full animate-bounce delay-300" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="p-4 border-t border-border/20">
        <div className="flex space-x-2">
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={onInputChange}
              onKeyPress={onKeyPress}
              placeholder="Ask me anything about ContriLab..."
              className="w-full min-h-[40px] max-h-32 resize-none rounded-lg border border-border/20 bg-background/50 px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
              disabled={isLoading}
            />
          </div>
          <button
            onClick={(e: React.MouseEvent) => {
              e.preventDefault();
              onSubmit();
            }}
            className="px-6 py-2 bg-black/40 hover:bg-black/60 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
            disabled={isLoading || !input.trim()}
          >
            {isLoading ? "..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}
