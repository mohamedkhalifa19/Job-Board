import Link from "next/link";
import { Building2, MapPin, Clock, Bookmark } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";
import { toggleSaveJobFormAction } from "@/actions/saved-jobs";
import {
  workModeLabels,
  employmentTypeLabels,
} from "@/types";
import type { Job, Company } from "@/generated/prisma";

function formatSalary(min: number | null, max: number | null, currency: string) {
  if (!min && !max) return null;
  const fmt = (n: number) => `${currency === "USD" ? "$" : currency + " "}${(n / 1000).toFixed(0)}k`;
  if (min && max) return `${fmt(min)} – ${fmt(max)}`;
  return fmt((min ?? max)!);
}

export function JobCard({
  job,
  saved,
  showSaveButton = false,
}: {
  job: Job & { company: Company };
  saved?: boolean;
  showSaveButton?: boolean;
}) {
  const salary = formatSalary(job.salaryMin, job.salaryMax, job.currency);

  return (
    <div className="surface-card surface-card-hover group relative flex flex-col gap-md p-lg">
      {showSaveButton && (
        <form action={toggleSaveJobFormAction.bind(null, job.id)} className="absolute right-lg top-lg">
          <SaveJobButton saved={!!saved} />
        </form>
      )}
      <Link href={`/jobs/${job.slug}`} className="flex flex-col gap-md">
        <div className="flex items-start gap-md pr-2xl">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-surface-container-low">
            <Building2 className="h-6 w-6 text-on-surface-variant" aria-hidden />
          </div>
          <div className="flex flex-col gap-xs">
            <h3 className="text-headline-md leading-tight group-hover:text-primary">{job.title}</h3>
            <p className="text-body-sm text-on-surface-variant">{job.company.name}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-md text-body-sm text-on-surface-variant">
          <span className="flex items-center gap-xs">
            <MapPin className="h-4 w-4" aria-hidden />
            {job.location} · {workModeLabels[job.workMode]}
          </span>
          <span className="flex items-center gap-xs">
            <Clock className="h-4 w-4" aria-hidden />
            {formatDistanceToNow(job.createdAt, { addSuffix: true })}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-sm">
          <span className="rounded-full bg-surface-container px-md py-xs text-label-sm text-on-surface-variant">
            {employmentTypeLabels[job.employmentType]}
          </span>
          {salary && (
            <span className="rounded-full bg-emerald-50 px-md py-xs text-label-sm font-semibold text-emerald-700">
              {salary}
            </span>
          )}
        </div>
      </Link>
    </div>
  );
}

export function SaveJobButton({ saved, className }: { saved: boolean; className?: string }) {
  return (
    <button
      type="submit"
      aria-label={saved ? "Unsave job" : "Save job"}
      aria-pressed={saved}
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white transition-colors hover:bg-surface-container-low",
        className,
      )}
    >
      <Bookmark className={cn("h-4 w-4", saved ? "fill-primary text-primary" : "text-on-surface-variant")} aria-hidden />
    </button>
  );
}
