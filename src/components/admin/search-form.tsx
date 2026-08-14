"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function AdminSearchForm({
  placeholder,
  selectName,
  selectPlaceholder,
  selectOptions,
}: {
  placeholder: string;
  selectName?: string;
  selectPlaceholder?: string;
  selectOptions?: Record<string, string>;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [q, setQ] = useState(searchParams.get("q") ?? "");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (q) params.set("q", q);
    else params.delete("q");
    router.push(`${pathname}?${params.toString()}`);
  }

  function updateSelect(value: string) {
    if (!selectName) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set(selectName, value);
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-sm md:flex-row">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-md top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-variant" />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} className="pl-2xl" />
      </div>
      {selectName && selectOptions && (
        <Select defaultValue={searchParams.get(selectName) ?? "all"} onValueChange={updateSelect}>
          <SelectTrigger className="md:w-48">
            <SelectValue placeholder={selectPlaceholder} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{selectPlaceholder}</SelectItem>
            {Object.entries(selectOptions).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
      <Button type="submit">Search</Button>
    </form>
  );
}
