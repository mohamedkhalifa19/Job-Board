"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useState, useTransition } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { workModeLabels, employmentTypeLabels, experienceLevelLabels } from "@/types";

const filterFields = [
  { key: "workMode", label: "Work mode", options: workModeLabels },
  { key: "employmentType", label: "Job type", options: employmentTypeLabels },
  { key: "experienceLevel", label: "Experience", options: experienceLevelLabels },
] as const;

const datePostedOptions = { "24h": "Past 24 hours", "7d": "Past week", "30d": "Past month" };
const sortOptions = { recent: "Most recent", "salary-high": "Salary: high to low", "salary-low": "Salary: low to high" };

export function JobFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();
  const [query, setQuery] = useState(searchParams.get("query") ?? "");
  const [location, setLocation] = useState(searchParams.get("location") ?? "");

  function updateParam(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    params.set("page", "1");
    startTransition(() => router.push(`${pathname}?${params.toString()}`));
  }

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (query) params.set("query", query);
    else params.delete("query");
    if (location) params.set("location", location);
    else params.delete("location");
    params.set("page", "1");
    router.push(`${pathname}?${params.toString()}`);
  }

  const activeFilterCount = filterFields.filter((f) => searchParams.get(f.key)).length +
    (searchParams.get("datePosted") ? 1 : 0);

  return (
    <div className="flex flex-col gap-md">
      <form onSubmit={submitSearch} className="surface-card flex flex-col gap-sm p-md md:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-md top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-variant" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Job title, keyword, or company"
            className="pl-2xl"
          />
        </div>
        <Input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location"
          className="md:max-w-56"
        />
        <Button type="submit" size="md">Search</Button>

        {/* Mobile filter drawer trigger */}
        <Dialog>
          <DialogTrigger asChild>
            <Button type="button" variant="secondary" size="md" className="md:hidden">
              <SlidersHorizontal className="mr-xs h-4 w-4" />
              Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Filters</DialogTitle>
            </DialogHeader>
            <FilterControls searchParams={searchParams} updateParam={updateParam} />
          </DialogContent>
        </Dialog>
      </form>

      {/* Desktop inline filters */}
      <div className="hidden flex-wrap items-center gap-sm md:flex">
        <FilterControls searchParams={searchParams} updateParam={updateParam} inline />
        {activeFilterCount > 0 && (
          <Button variant="ghost" size="sm" onClick={() => router.push(pathname)}>
            <X className="mr-xs h-3.5 w-3.5" />
            Clear filters
          </Button>
        )}
      </div>
    </div>
  );
}

function FilterControls({
  searchParams,
  updateParam,
  inline = false,
}: {
  searchParams: URLSearchParams;
  updateParam: (key: string, value: string | null) => void;
  inline?: boolean;
}) {
  return (
    <div className={inline ? "flex flex-wrap gap-sm" : "mt-md flex flex-col gap-md"}>
      {filterFields.map((field) => (
        <Select
          key={field.key}
          value={searchParams.get(field.key) ?? undefined}
          onValueChange={(v) => updateParam(field.key, v)}
        >
          <SelectTrigger className={inline ? "w-auto min-w-[140px]" : "w-full"}>
            <SelectValue placeholder={field.label} />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(field.options).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ))}

      <Select
        value={searchParams.get("datePosted") ?? undefined}
        onValueChange={(v) => updateParam("datePosted", v)}
      >
        <SelectTrigger className={inline ? "w-auto min-w-[140px]" : "w-full"}>
          <SelectValue placeholder="Date posted" />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(datePostedOptions).map(([value, label]) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={searchParams.get("sort") ?? "recent"}
        onValueChange={(v) => updateParam("sort", v)}
      >
        <SelectTrigger className={inline ? "w-auto min-w-[160px]" : "w-full"}>
          <SelectValue placeholder="Sort" />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(sortOptions).map(([value, label]) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
