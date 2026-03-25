"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "../lib/utils";

interface NotificationProps {
  title?: string;
  description?: string;
  variant?: "default" | "error" | "success";
  onClose?: () => void;
}

export function Notification({ title, description, variant = "default", onClose }: NotificationProps) {
  const variantStyles = {
    default: "bg-white border-gray-200 text-gray-900",
    error: "bg-red-50 border-red-200 text-red-900",
    success: "bg-green-50 border-green-200 text-green-900",
  };

  return (
    <div
      className={cn("fixed top-4 right-4 z-50 w-full max-w-sm rounded-lg border p-4 shadow-lg", variantStyles[variant])}
    >
      <div className="flex items-start gap-3">
        <div className="flex-1">
          {title && <h4 className="text-sm font-semibold">{title}</h4>}
          {description && <p className="text-sm mt-1 opacity-90">{description}</p>}
        </div>
        {onClose && (
          <button onClick={onClose} className="flex-shrink-0 rounded-md p-1 hover:bg-black/5 transition-colors">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
