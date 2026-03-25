"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { HoverBorderGradient } from "@repo/ui";

interface CopyableCommandProps {
  command: string;
  description: string;
}

export function CopyableCommand({ command, description }: CopyableCommandProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy command:", err);
    }
  };

  return (
    <div className="group border-l-2 border-primary/20 pl-4 hover:border-primary/40 transition-colors">
      <div className="flex items-center justify-between gap-3">
        <div className="flex-1">
          <code className="text-sm font-mono bg-muted px-3 py-2 rounded-xl block" style={{ color: "#01796E" }}>
            {command}
          </code>
          <p className="text-sm text-muted-foreground mt-2">{description}</p>
        </div>
        <HoverBorderGradient
          onClick={handleCopy}
          containerClassName="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
          className="!p-1 !bg-black/40 hover:!bg-black/60"
          title="Copy command"
        >
          {copied ? (
            <Check className="h-4 w-4" style={{ color: "#01796E" }} />
          ) : (
            <Copy className="h-4 w-4" style={{ color: "#01796E" }} />
          )}
        </HoverBorderGradient>
      </div>
    </div>
  );
}
