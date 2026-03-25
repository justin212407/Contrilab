"use client";

import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
  DropdownMenuTrigger,
} from "../shad/ui/dropdown-menu";
import { GlowingEffect } from "../shad/ui/glowing-effect";
import { Button } from "../shad/ui/button";
import { ChevronDown, Code, Filter, Package, Clock } from "lucide-react";
import { DISCOVER_LANGUAGES, DISCOVER_CATEGORIES, LAST_UPDATED_OPTIONS } from "@repo/schemas";

interface FilterOption {
  label: string;
  value: string;
  icon?: React.ReactNode;
}

interface FilterGroup {
  label: string;
  options: FilterOption[];
  hasSubmenu?: boolean;
}

interface FilterDropdownProps {
  label: string;
  groups: FilterGroup[];
  selectedValue?: string;
  selectedLanguage?: string;
  selectedCategory?: string;
  selectedLastUpdated?: string;
  onSelect: (value: string) => void;
  onLanguageSelect?: (language: string) => void;
  onCategorySelect?: (category: string) => void;
  onLastUpdatedSelect?: (lastUpdated: string) => void;
  icon?: React.ReactNode;
  className?: string;
  enableNested?: boolean;
}

const LANGUAGES = DISCOVER_LANGUAGES;
const CATEGORIES = DISCOVER_CATEGORIES;

export function FilterDropdown({
  label,
  groups,
  selectedValue,
  selectedLanguage,
  selectedCategory,
  selectedLastUpdated,
  onSelect,
  onLanguageSelect,
  onCategorySelect,
  onLastUpdatedSelect,
  icon,
  className = "",
  enableNested = false,
}: FilterDropdownProps) {
  const selectedOption = groups.flatMap((group) => group.options).find((option) => option.value === selectedValue);

  const getDisplayLabel = () => {
    if (enableNested) {
      if (selectedLanguage && selectedLanguage !== "all") {
        const lang = LANGUAGES.find((l) => l.value === selectedLanguage);
        return lang ? `Language: ${lang.label}` : label;
      }
      if (selectedCategory && selectedCategory !== "all") {
        const cat = CATEGORIES.find((c) => c.value === selectedCategory);
        return cat ? `Category: ${cat.label}` : label;
      }
      if (selectedLastUpdated && selectedLastUpdated !== "all") {
        const lastUpdated = LAST_UPDATED_OPTIONS.find((l) => l.value === selectedLastUpdated);
        return lastUpdated ? `Updated: ${lastUpdated.label}` : label;
      }
      return label;
    }
    return selectedOption?.label || label;
  };

  if (enableNested) {
    return (
      <div className={`relative ${className}`}>
        <GlowingEffect />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-between bg-black/40 border-border/50 text-white hover:bg-black/60 hover:border-border/70 transition-all duration-300"
            >
              <div className="flex items-center gap-2">
                {icon}
                <span className="text-sm">{getDisplayLabel()}</span>
              </div>
              <ChevronDown className="h-4 w-4 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 bg-black/95 border-border/50 backdrop-blur-sm" align="start">
            <DropdownMenuItem
              onClick={() => {
                onLanguageSelect?.("all");
                onCategorySelect?.("all");
                onLastUpdatedSelect?.("all");
              }}
              className="flex items-center gap-2 cursor-pointer text-white hover:bg-[#01796E]/20 focus:bg-[#01796E]/20"
            >
              <Filter className="h-4 w-4" />
              <span className="text-sm">Clear all filters</span>
            </DropdownMenuItem>

            <DropdownMenuSeparator className="bg-border/30" />

            <DropdownMenuSub>
              <DropdownMenuSubTrigger className="text-white hover:bg-[#01796E]/20 focus:bg-[#01796E]/20 data-[state=open]:bg-[#01796E]/20">
                <Code className="h-4 w-4 mr-2" />
                <span>Languages</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent className="w-48 bg-black/95 border-border/50 backdrop-blur-sm">
                  <DropdownMenuLabel className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                    Programming Languages
                  </DropdownMenuLabel>
                  <DropdownMenuItem
                    onClick={() => onLanguageSelect?.("all")}
                    className={`flex items-center gap-2 cursor-pointer text-white hover:bg-[#01796E]/20 focus:bg-[#01796E]/20 ${
                      !selectedLanguage || selectedLanguage === "all" ? "bg-[#01796E]/30 text-[#01796E]" : ""
                    }`}
                  >
                    <Filter className="h-4 w-4" />
                    <span className="text-sm">All Languages</span>
                  </DropdownMenuItem>
                  {LANGUAGES.map((language) => (
                    <DropdownMenuItem
                      key={language.value}
                      onClick={() => {
                        onLanguageSelect?.(language.value);
                      }}
                      className={`flex items-center gap-2 cursor-pointer text-white hover:bg-[#01796E]/20 focus:bg-[#01796E]/20 ${
                        selectedLanguage === language.value ? "bg-[#01796E]/30 text-[#01796E]" : ""
                      }`}
                    >
                      <Code className="h-4 w-4" />
                      <span className="text-sm">{language.label}</span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>

            {/* Categories Submenu */}
            <DropdownMenuSub>
              <DropdownMenuSubTrigger className="text-white hover:bg-[#01796E]/20 focus:bg-[#01796E]/20 data-[state=open]:bg-[#01796E]/20">
                <Package className="h-4 w-4 mr-2" />
                <span>Categories</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent className="w-48 bg-black/95 border-border/50 backdrop-blur-sm">
                  <DropdownMenuLabel className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                    Project Categories
                  </DropdownMenuLabel>
                  <DropdownMenuItem
                    onClick={() => onCategorySelect?.("all")}
                    className={`flex items-center gap-2 cursor-pointer text-white hover:bg-[#01796E]/20 focus:bg-[#01796E]/20 ${
                      !selectedCategory || selectedCategory === "all" ? "bg-[#01796E]/30 text-[#01796E]" : ""
                    }`}
                  >
                    <Filter className="h-4 w-4" />
                    <span className="text-sm">All Categories</span>
                  </DropdownMenuItem>
                  {CATEGORIES.map((category) => (
                    <DropdownMenuItem
                      key={category.value}
                      onClick={() => {
                        onCategorySelect?.(category.value);
                      }}
                      className={`flex items-center gap-2 cursor-pointer text-white hover:bg-[#01796E]/20 focus:bg-[#01796E]/20 ${
                        selectedCategory === category.value ? "bg-[#01796E]/30 text-[#01796E]" : ""
                      }`}
                    >
                      <Package className="h-4 w-4" />
                      <span className="text-sm">{category.label}</span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>

            {/* Last Updated Submenu */}
            <DropdownMenuSub>
              <DropdownMenuSubTrigger className="text-white hover:bg-[#01796E]/20 focus:bg-[#01796E]/20 data-[state=open]:bg-[#01796E]/20">
                <Clock className="h-4 w-4 mr-2" />
                <span>Last Updated</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent className="w-48 bg-black/95 border-border/50 backdrop-blur-sm">
                  <DropdownMenuLabel className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                    Updated Within
                  </DropdownMenuLabel>
                  {LAST_UPDATED_OPTIONS.map((option) => (
                    <DropdownMenuItem
                      key={option.value}
                      onClick={() => {
                        onLastUpdatedSelect?.(option.value);
                      }}
                      className={`flex items-center gap-2 cursor-pointer text-white hover:bg-[#01796E]/20 focus:bg-[#01796E]/20 ${
                        selectedLastUpdated === option.value ? "bg-[#01796E]/30 text-[#01796E]" : ""
                      }`}
                    >
                      <Clock className="h-4 w-4" />
                      <span className="text-sm">{option.label}</span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  }

  // Original implementation for backward compatibility
  return (
    <div className={`relative ${className}`}>
      <GlowingEffect />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="w-full justify-between bg-black/40 border-border/50 text-white hover:bg-black/60 hover:border-border/70 transition-all duration-300"
          >
            <div className="flex items-center gap-2">
              {icon}
              <span className="text-sm">{selectedOption?.label || label}</span>
            </div>
            <ChevronDown className="h-4 w-4 opacity-50" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56 bg-black/95 border-border/50 backdrop-blur-sm" align="start">
          {groups.map((group, groupIndex) => (
            <div key={group.label}>
              <DropdownMenuLabel className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                {group.label}
              </DropdownMenuLabel>
              {group.options.map((option) => (
                <DropdownMenuItem
                  key={option.value}
                  onClick={() => onSelect(option.value)}
                  className={`flex items-center gap-2 cursor-pointer text-white hover:bg-[#01796E]/20 focus:bg-[#01796E]/20 ${
                    selectedValue === option.value ? "bg-[#01796E]/30 text-[#01796E]" : ""
                  }`}
                >
                  {option.icon}
                  <span className="text-sm">{option.label}</span>
                </DropdownMenuItem>
              ))}
              {groupIndex < groups.length - 1 && <DropdownMenuSeparator className="bg-border/30" />}
            </div>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
