"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export function DynamicListInput({
  name,
  label,
  placeholder,
  defaultValues = [],
}: {
  name: string;
  label: string;
  placeholder?: string;
  defaultValues?: string[];
}) {
  const [items, setItems] = useState<string[]>(defaultValues.length ? defaultValues : [""]);

  return (
    <div className="flex flex-col gap-xs">
      <Label>{label}</Label>
      <div className="flex flex-col gap-xs">
        {items.map((item, i) => (
          <div key={i} className="flex gap-xs">
            <Input
              name={name}
              defaultValue={item}
              placeholder={placeholder}
              onBlur={(e) => {
                const next = [...items];
                next[i] = e.target.value;
                setItems(next);
              }}
            />
            {items.length > 1 && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setItems(items.filter((_, idx) => idx !== i))}
                aria-label="Remove"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        ))}
      </div>
      <Button type="button" variant="ghost" size="sm" className="w-fit" onClick={() => setItems([...items, ""])}>
        <Plus className="mr-xs h-3.5 w-3.5" /> Add another
      </Button>
    </div>
  );
}
