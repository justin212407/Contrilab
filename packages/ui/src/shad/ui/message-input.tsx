"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Paperclip, Square } from "lucide-react";

import { cn } from "../../lib/utils";
import { useAutosizeTextArea } from "../../hooks/use-autosize-textarea";
import { Button } from "./button";
import { FilePreview } from "../../chat/file-preview";

interface MessageInputProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "onSubmit"> {
  value: string;
  submitOnEnter?: boolean;
  stop?: () => void;
  isGenerating?: boolean;
  allowAttachments?: boolean;
  files?: File[] | null;
  setFiles?: (files: File[] | null) => void;
  onSubmit?: (message: string, files?: File[]) => void;
}

const MessageInput = React.forwardRef<HTMLTextAreaElement, MessageInputProps>(
  (
    {
      className,
      value,
      onChange,
      onSubmit,
      submitOnEnter = true,
      placeholder = "Ask AI...",
      stop,
      isGenerating = false,
      allowAttachments = false,
      files,
      setFiles,
      ...props
    },
    ref
  ) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null!);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [showInterruptPrompt, setShowInterruptPrompt] = useState(false);

    useAutosizeTextArea({
      ref: textareaRef,
      dependencies: [value],
      maxHeight: 200,
    });

    useEffect(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
      }
    }, []);

    // Use the forwarded ref if provided
    useEffect(() => {
      if (ref && typeof ref === "object" && ref.current !== textareaRef.current) {
        ref.current = textareaRef.current;
      }
    }, [ref]);

    const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey && submitOnEnter) {
        e.preventDefault();
        handleSubmit();
      }
    };

    const handleSubmit = () => {
      if (value.trim() && !isGenerating) {
        onSubmit?.(value, files || undefined);
      }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFiles = Array.from(e.target.files || []);
      const currentFiles = files || [];
      setFiles?.([...currentFiles, ...selectedFiles]);
    };

    const removeFile = (index: number) => {
      if (files) {
        const newFiles = files.filter((_, i) => i !== index);
        setFiles?.(newFiles.length > 0 ? newFiles : null);
      }
    };

    const handleStop = () => {
      if (stop) {
        setShowInterruptPrompt(true);
        setTimeout(() => {
          stop();
          setShowInterruptPrompt(false);
        }, 500);
      }
    };

    return (
      <div className="relative">
        <AnimatePresence>
          {files && files.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-2">
              {files.map((file, index) => (
                <FilePreview key={index} file={file} onRemove={() => removeFile(index)} />
              ))}
            </div>
          )}
        </AnimatePresence>

        <div className="relative">
          <textarea
            ref={textareaRef}
            className={cn(
              "min-h-[44px] w-full resize-none rounded-xl border border-input bg-background px-4 py-3 pr-16 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
              className
            )}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            onKeyDown={handleKeyPress}
            {...props}
          />

          <div className="absolute bottom-2 right-2 flex gap-1">
            {allowAttachments && (
              <>
                <input type="file" ref={fileInputRef} onChange={handleFileChange} multiple className="hidden" />
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isGenerating}
                >
                  <Paperclip className="h-4 w-4" />
                </Button>
              </>
            )}

            {isGenerating ? (
              <Button type="button" size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={handleStop}>
                <Square className="h-3 w-3 fill-current" />
              </Button>
            ) : (
              <Button
                type="submit"
                size="sm"
                className="h-8 w-8 p-0"
                disabled={!value.trim() || isGenerating}
                onClick={handleSubmit}
              >
                <ArrowUp className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        <AnimatePresence>
          {showInterruptPrompt && (
            <motion.div
              key="interrupt-prompt"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute inset-x-0 top-0 z-50 flex h-full items-center justify-center rounded-xl bg-background/80 backdrop-blur-sm"
            >
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Square className="h-3 w-3 fill-current" />
                Stopping generation...
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

MessageInput.displayName = "MessageInput";

export { MessageInput };
export type { MessageInputProps };
