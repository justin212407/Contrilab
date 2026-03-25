"use client";

import * as React from "react";
import { Search, ArrowRight } from "lucide-react";
import { cn } from "../../lib/utils";
import { Input } from "./input";
import { HoverBorderGradient } from "./hover-border-gradient";

export interface SearchBarProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onSearch?: (query: string) => void;
  showSearchButton?: boolean;
  searchButtonText?: string;
  containerClassName?: string;
}

const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  (
    { className, onSearch, showSearchButton = true, searchButtonText, containerClassName, onKeyDown, ...props },
    ref
  ) => {
    const [query, setQuery] = React.useState(props.value?.toString() || "");

    React.useEffect(() => {
      if (props.value !== undefined) {
        setQuery(props.value.toString());
      }
    }, [props.value]);

    const handleSearch = () => {
      onSearch?.(query);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        handleSearch();
      }
      onKeyDown?.(e);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setQuery(newValue);
      props.onChange?.(e);
    };

    return (
      <div className={cn("relative max-w-4xl mx-auto", containerClassName)}>
        <HoverBorderGradient
          containerClassName="rounded-xl h-14 w-full"
          as="div"
          className="!text-card-foreground relative h-full w-full"
        >
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground z-10" />
          <Input
            ref={ref}
            {...props}
            value={query}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            className={cn(
              "pl-12 h-full text-lg border-0 bg-transparent rounded-xl focus:ring-0 focus:border-0 focus-visible:ring-0 focus-visible:outline-none",
              showSearchButton ? "pr-20" : "pr-4",
              className
            )}
          />
          {showSearchButton && (
            <HoverBorderGradient
              as="button"
              onClick={handleSearch}
              containerClassName="absolute right-2 top-1/2 transform -translate-y-1/2 h-10 w-16"
              className="!bg-black/40 hover:!bg-black/60 h-full w-full flex items-center justify-center"
            >
              {searchButtonText ? (
                <span className="text-white text-sm font-medium">{searchButtonText}</span>
              ) : (
                <ArrowRight className="h-4 w-4 text-white" />
              )}
            </HoverBorderGradient>
          )}
        </HoverBorderGradient>
      </div>
    );
  }
);

SearchBar.displayName = "SearchBar";

export { SearchBar };
