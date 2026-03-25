"use client";

import React, { useMemo, useState } from "react";
import { HoverBorderGradient } from "./hover-border-gradient";
import { Button } from "./button";
import { Search, X } from "lucide-react";
import { cn } from "../../lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./dialog";

export type GSoCFilterState = {
  query?: string;
  years?: string[];
  categories?: string[];
  technologies?: string[];
  topics?: string[];
  firstTime?: boolean;
};

const CustomCheckbox = ({
  checked,
  onChange,
  label,
  className = "",
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  className?: string;
}) => (
  <label className={cn("flex items-center gap-3 cursor-pointer group py-1.5", className)}>
    <div className="relative">
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
      <div
        className={cn(
          "w-4 h-4 rounded border-2 transition-all duration-200 flex items-center justify-center",
          checked
            ? "bg-[#01796E] border-[#01796E] shadow-sm"
            : "border-gray-600 hover:border-[#01796E]/60 bg-transparent"
        )}
      >
        {checked && (
          <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        )}
      </div>
    </div>
    <span className="text-sm text-gray-300 group-hover:text-white transition-colors duration-200">{label}</span>
  </label>
);

const SearchInput = ({
  placeholder,
  value,
  onChange,
  className = "",
}: {
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) => (
  <div className={cn("relative", className)}>
    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full pl-10 pr-3 py-2.5 bg-black/40 border border-gray-600 rounded-lg text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#01796E] focus:ring-1 focus:ring-[#01796E]/20 transition-all duration-200"
    />
  </div>
);

type ModalType = "years" | "categories" | "technologies" | "topics" | null;

const FilterModal = ({
  isOpen,
  onClose,
  modalType,
  items,
  selectedItems,
  onToggleItem,
  onSelectAll,
  onClearSelected,
  title,
}: {
  isOpen: boolean;
  onClose: () => void;
  modalType: ModalType;
  items: string[];
  selectedItems: string[];
  onToggleItem: (item: string) => void;
  onSelectAll?: (items: string[]) => void;
  onClearSelected?: (items: string[]) => void;
  title: string;
}) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    return items.filter((item) => item.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [items, searchQuery]);

  // Generate all years from 2016 to 2025 for years modal
  const allYears = useMemo(() => {
    if (modalType === "years") {
      return Array.from({ length: 10 }, (_, i) => String(2025 - i));
    }
    return items;
  }, [modalType, items]);

  const displayItems = modalType === "years" ? allYears : filteredItems;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] bg-black/95 border-gray-700">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-[#01796E]">{title}</span>
            <span className="text-sm font-normal text-gray-400">({selectedItems.length} selected)</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <SearchInput placeholder={`Search ${title.toLowerCase()}...`} value={searchQuery} onChange={setSearchQuery} />

          <div className="max-h-96 overflow-y-auto space-y-2 pr-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {displayItems.map((item) => (
                <CustomCheckbox
                  key={item}
                  checked={selectedItems.includes(item)}
                  onChange={() => onToggleItem(item)}
                  label={modalType === "technologies" ? `${item} (${Math.floor(Math.random() * 200) + 50})` : item}
                  className="p-2 rounded-lg hover:bg-gray-800/50 transition-colors"
                />
              ))}
            </div>
          </div>

          {displayItems.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-400">No {title.toLowerCase()} found matching your search.</p>
            </div>
          )}
        </div>

        <div className="flex justify-between items-center pt-4 border-t border-gray-700">
          <span className="text-sm text-gray-400">
            {displayItems.length} total • {selectedItems.length} selected
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const unselectedItems = displayItems.filter((item) => !selectedItems.includes(item));
                if (onSelectAll) {
                  onSelectAll(unselectedItems);
                } else {
                  // Fallback to individual toggles if bulk operation not available
                  unselectedItems.forEach(onToggleItem);
                }
              }}
              className="text-[#01796E] border-[#01796E]/30 hover:bg-[#01796E]/10"
            >
              Select All
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const selectedVisibleItems = selectedItems.filter((item) => displayItems.includes(item));
                if (onClearSelected) {
                  onClearSelected(selectedVisibleItems);
                } else {
                  // Fallback to individual toggles if bulk operation not available
                  selectedVisibleItems.forEach(onToggleItem);
                }
              }}
              className="text-gray-400 border-gray-600 hover:bg-gray-800"
            >
              Clear Selected
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export function Sidebar({
  years = [],
  categories = [],
  technologies = [],
  topics = [],
  value = {},
  onChange,
}: {
  years?: string[];
  categories?: string[];
  technologies?: string[];
  topics?: string[];
  value?: GSoCFilterState;
  onChange?: (s: GSoCFilterState) => void;
}) {
  const [localSearch, setLocalSearch] = useState({ years: "", categories: "", technologies: "", topics: "" });
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const toggleItem = (key: keyof GSoCFilterState, item: string) => {
    const current = new Set((value[key] as string[]) || []);
    if (current.has(item)) current.delete(item);
    else current.add(item);
    onChange?.({ ...value, [key]: Array.from(current) });
  };

  const selectAllItems = (key: keyof GSoCFilterState, items: string[]) => {
    const current = new Set((value[key] as string[]) || []);
    items.forEach((item) => current.add(item));
    onChange?.({ ...value, [key]: Array.from(current) });
  };

  const clearSelectedItems = (key: keyof GSoCFilterState, items: string[]) => {
    const current = new Set((value[key] as string[]) || []);
    items.forEach((item) => current.delete(item));
    onChange?.({ ...value, [key]: Array.from(current) });
  };

  const toggleFirstTime = () => {
    onChange?.({ ...value, firstTime: !value.firstTime });
  };

  const clearAllFilters = () => {
    setLocalSearch({ years: "", categories: "", technologies: "", topics: "" });
    onChange?.({ query: value.query }); // Keep search query, clear everything else
  };

  const hasActiveFilters = !!(
    value.firstTime ||
    (value.years && value.years.length > 0) ||
    (value.categories && value.categories.length > 0) ||
    (value.technologies && value.technologies.length > 0) ||
    (value.topics && value.topics.length > 0)
  );

  const filtered = useMemo(
    () => ({
      years: years.filter((y) => y.includes(localSearch.years)),
      categories: categories.filter((c) => c.toLowerCase().includes(localSearch.categories.toLowerCase())),
      technologies: technologies.filter((t) => t.toLowerCase().includes(localSearch.technologies.toLowerCase())),
      topics: topics.filter((t) => t.toLowerCase().includes(localSearch.topics.toLowerCase())),
    }),
    [years, categories, technologies, topics, localSearch]
  );

  return (
    <aside className="w-full max-w-sm">
      <div className="bg-black/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl overflow-hidden">
        <div className="max-h-[calc(100vh-8rem)] overflow-y-auto p-6 space-y-6 profile-scrollbar">
          {/* Header with Clear Filters */}
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">GSoC Organizations</h3>
            {hasActiveFilters && (
              <HoverBorderGradient
                containerClassName="h-auto"
                className="!bg-black/60 hover:!bg-black/80 !px-3 !py-1.5 !text-xs"
                onClick={clearAllFilters}
              >
                <div className="flex items-center gap-2">
                  <X className="h-3 w-3" />
                  Clear all filters
                </div>
              </HoverBorderGradient>
            )}
          </div>

          {/* Shortcuts Section */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[#01796E] uppercase tracking-wide">Shortcuts</h4>
            <SearchInput
              placeholder="Search shortcuts"
              value=""
              onChange={() => {}}
              className="opacity-50 pointer-events-none"
            />
            <CustomCheckbox
              checked={!!value.firstTime}
              onChange={toggleFirstTime}
              label={`First-time organizations (${value.firstTime ? "active" : "14"})`}
            />
          </div>

          {/* Years Section */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[#01796E] uppercase tracking-wide">Years</h4>
            <SearchInput
              placeholder="Search years"
              value={localSearch.years}
              onChange={(val) => setLocalSearch((s) => ({ ...s, years: val }))}
            />
            <div className="space-y-1">
              {filtered.years.slice(0, 3).map((y) => (
                <CustomCheckbox
                  key={y}
                  checked={(value.years || []).includes(y)}
                  onChange={() => toggleItem("years", y)}
                  label={y}
                />
              ))}
            </div>
            <HoverBorderGradient
              containerClassName="h-auto w-full"
              className="!bg-black/60 hover:!bg-black/80 !px-3 !py-2 !text-xs w-full"
              onClick={() => setActiveModal("years")}
            >
              View all ({years.length} years)
            </HoverBorderGradient>
          </div>

          {/* Categories Section */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[#01796E] uppercase tracking-wide">Categories</h4>
            <SearchInput
              placeholder="Search categories"
              value={localSearch.categories}
              onChange={(val) => setLocalSearch((s) => ({ ...s, categories: val }))}
            />
            <div className="space-y-1">
              {filtered.categories.slice(0, 3).map((c) => (
                <CustomCheckbox
                  key={c}
                  checked={(value.categories || []).includes(c)}
                  onChange={() => toggleItem("categories", c)}
                  label={c}
                />
              ))}
            </div>
            <HoverBorderGradient
              containerClassName="h-auto w-full"
              className="!bg-black/60 hover:!bg-black/80 !px-3 !py-2 !text-xs w-full"
              onClick={() => setActiveModal("categories")}
            >
              View all ({categories.length} categories)
            </HoverBorderGradient>
          </div>

          {/* Technologies Section */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[#01796E] uppercase tracking-wide">Technologies</h4>
            <SearchInput
              placeholder="Search technologies"
              value={localSearch.technologies}
              onChange={(val) => setLocalSearch((s) => ({ ...s, technologies: val }))}
            />
            <div className="space-y-1">
              {filtered.technologies.slice(0, 3).map((t) => (
                <CustomCheckbox
                  key={t}
                  checked={(value.technologies || []).includes(t)}
                  onChange={() => toggleItem("technologies", t)}
                  label={`${t} (${Math.floor(Math.random() * 200) + 50})`}
                />
              ))}
            </div>
            <HoverBorderGradient
              containerClassName="h-auto w-full"
              className="!bg-black/60 hover:!bg-black/80 !px-3 !py-2 !text-xs w-full"
              onClick={() => setActiveModal("technologies")}
            >
              View all ({technologies.length} technologies)
            </HoverBorderGradient>
          </div>

          {/* Topics Section */}
          {topics.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-[#01796E] uppercase tracking-wide">Topics</h4>
              <SearchInput
                placeholder="Search topics"
                value={localSearch.topics}
                onChange={(val) => setLocalSearch((s) => ({ ...s, topics: val }))}
              />
              <div className="space-y-1">
                {filtered.topics.slice(0, 3).map((t) => (
                  <CustomCheckbox
                    key={t}
                    checked={(value.topics || []).includes(t)}
                    onChange={() => toggleItem("topics", t)}
                    label={t}
                  />
                ))}
              </div>
              <HoverBorderGradient
                containerClassName="h-auto w-full"
                className="!bg-black/60 hover:!bg-black/80 !px-3 !py-2 !text-xs w-full"
                onClick={() => setActiveModal("topics")}
              >
                View all ({topics.length} topics)
              </HoverBorderGradient>
            </div>
          )}
        </div>
      </div>

      {/* Filter Modals */}
      <FilterModal
        isOpen={activeModal === "years"}
        onClose={() => setActiveModal(null)}
        modalType="years"
        items={years}
        selectedItems={value.years || []}
        onToggleItem={(item) => toggleItem("years", item)}
        onSelectAll={(items) => selectAllItems("years", items)}
        onClearSelected={(items) => clearSelectedItems("years", items)}
        title="Years"
      />

      <FilterModal
        isOpen={activeModal === "categories"}
        onClose={() => setActiveModal(null)}
        modalType="categories"
        items={categories}
        selectedItems={value.categories || []}
        onToggleItem={(item) => toggleItem("categories", item)}
        onSelectAll={(items) => selectAllItems("categories", items)}
        onClearSelected={(items) => clearSelectedItems("categories", items)}
        title="Categories"
      />

      <FilterModal
        isOpen={activeModal === "technologies"}
        onClose={() => setActiveModal(null)}
        modalType="technologies"
        items={technologies}
        selectedItems={value.technologies || []}
        onToggleItem={(item) => toggleItem("technologies", item)}
        onSelectAll={(items) => selectAllItems("technologies", items)}
        onClearSelected={(items) => clearSelectedItems("technologies", items)}
        title="Technologies"
      />

      {topics.length > 0 && (
        <FilterModal
          isOpen={activeModal === "topics"}
          onClose={() => setActiveModal(null)}
          modalType="topics"
          items={topics}
          selectedItems={value.topics || []}
          onToggleItem={(item) => toggleItem("topics", item)}
          onSelectAll={(items) => selectAllItems("topics", items)}
          onClearSelected={(items) => clearSelectedItems("topics", items)}
          title="Topics"
        />
      )}
    </aside>
  );
}

export default Sidebar;
