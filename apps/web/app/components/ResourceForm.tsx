"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  HoverBorderGradient,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Textarea,
  Badge,
} from "@repo/ui";
import { createResourceSchema, type CreateResourceSchema } from "@repo/schemas";
import { X } from "lucide-react";

interface ResourceFormProps {
  onSubmit: (data: CreateResourceSchema) => Promise<void>;
  isLoading?: boolean;
}

export function ResourceForm({ onSubmit, isLoading = false }: ResourceFormProps) {
  const [tags, setTags] = useState<string[]>([]);
  const [currentTag, setCurrentTag] = useState("");

  const form = useForm<CreateResourceSchema>({
    resolver: zodResolver(createResourceSchema),
    defaultValues: {
      url: "",
      title: "",
      description: "",
      tags: [],
    },
  });

  const handleAddTag = () => {
    if (currentTag.trim() && !tags.includes(currentTag.trim())) {
      const newTags = [...tags, currentTag.trim()];
      setTags(newTags);
      form.setValue("tags", newTags);
      setCurrentTag("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    const newTags = tags.filter((tag) => tag !== tagToRemove);
    setTags(newTags);
    form.setValue("tags", newTags);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleTagInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.includes(",")) {
      const newTagsFromInput = value
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag);
      if (newTagsFromInput.length > 0) {
        const uniqueNewTags = newTagsFromInput.filter((tag) => !tags.includes(tag));
        if (uniqueNewTags.length > 0) {
          const updatedTags = [...tags, ...uniqueNewTags];
          setTags(updatedTags);
          form.setValue("tags", updatedTags);
        }
      }
      setCurrentTag("");
    } else {
      setCurrentTag(value);
    }
  };

  const handleSubmit = async (data: CreateResourceSchema) => {
    await onSubmit({ ...data, tags });
    form.reset();
    setTags([]);
    setCurrentTag("");
  };

  return (
    <HoverBorderGradient containerClassName="w-full max-w-md mx-auto" className="!text-card-foreground p-0 rounded-xl">
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-6">Add New Resource</h3>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://example.com" className="input-enhanced" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Resource title" className="input-enhanced" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Brief description of the resource"
                      className="input-enhanced min-h-[80px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-3">
              <FormLabel>Tags</FormLabel>
              <div className="flex gap-3">
                <Input
                  placeholder="Add a tag (press Enter or comma to add)"
                  value={currentTag}
                  onChange={handleTagInputChange}
                  onKeyDown={handleKeyDown}
                  className="input-enhanced"
                />
                <HoverBorderGradient
                  onClick={handleAddTag}
                  containerClassName={`h-auto ${!currentTag.trim() ? "opacity-50 cursor-not-allowed" : ""}`}
                  className="!bg-black/40 hover:!bg-black/60"
                >
                  <span className="text-white">Add</span>
                </HoverBorderGradient>
              </div>
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="flex items-center gap-2 py-1 px-3 rounded-full">
                      {tag}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="ml-1 text-xs hover:text-destructive transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            <button type="submit" className="w-full" disabled={isLoading}>
              <HoverBorderGradient
                containerClassName={`h-auto ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
                className="!bg-black/40 hover:!bg-black/60"
              >
                <span className="text-white">{isLoading ? "Adding Resource..." : "Add Resource"}</span>
              </HoverBorderGradient>
            </button>
          </form>
        </Form>
      </div>
    </HoverBorderGradient>
  );
}
