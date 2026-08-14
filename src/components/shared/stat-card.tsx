import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  icon: Icon,
  tone = "primary",
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  tone?: "primary" | "secondary" | "emerald" | "amber";
}) {
  const toneClasses = {
    primary: "bg-primary-fixed text-primary-fixed-on",
    secondary: "bg-secondary-fixed text-secondary-fixed-on",
    emerald: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
  }[tone];

  return (
    <div className="surface-card flex items-center gap-md p-lg">
      <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-md", toneClasses)}>
        <Icon className="h-5 w-5" aria-hidden />
      </div>
      <div className="flex flex-col">
        <span className="text-headline-md font-semibold">{value}</span>
        <span className="text-body-sm text-on-surface-variant">{label}</span>
      </div>
    </div>
  );
}
