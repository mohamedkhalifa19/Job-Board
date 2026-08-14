import Link from "next/link";
import { Building2 } from "lucide-react";
import { format } from "date-fns";
import { ApplicationStatusBadge } from "@/components/shared/status-badge";
import { applicationTimelineOrder, applicationStatusLabels } from "@/types";
import type { Application, Job, Company } from "@/generated/prisma";

export function ApplicationCard({
  application,
}: {
  application: Application & { job: Job & { company: Company } };
}) {
  return (
    <div className="surface-card flex flex-col gap-md p-lg">
      <div className="flex flex-wrap items-start justify-between gap-md">
        <div className="flex items-start gap-md">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-surface-container-low">
            <Building2 className="h-5 w-5 text-on-surface-variant" aria-hidden />
          </div>
          <div className="flex flex-col gap-xs">
            <Link href={`/jobs/${application.job.slug}`} className="text-body-lg font-semibold hover:text-primary">
              {application.job.title}
            </Link>
            <p className="text-body-sm text-on-surface-variant">{application.job.company.name}</p>
          </div>
        </div>
        <ApplicationStatusBadge status={application.status} />
      </div>

      <div className="flex flex-wrap gap-lg text-body-sm text-on-surface-variant">
        <span>Applied {format(application.appliedAt, "MMM d, yyyy")}</span>
        <span>Updated {format(application.updatedAt, "MMM d, yyyy")}</span>
      </div>

      <ApplicationTimeline status={application.status} />
    </div>
  );
}

export function ApplicationTimeline({ status }: { status: Application["status"] }) {
  if (status === "REJECTED") {
    return (
      <div className="flex items-center gap-sm text-body-sm text-rose-700">
        <span className="h-2 w-2 rounded-full bg-rose-500" />
        Not moving forward
      </div>
    );
  }

  const currentIndex = applicationTimelineOrder.indexOf(status);

  return (
    <div className="flex items-center gap-xs overflow-x-auto pt-xs">
      {applicationTimelineOrder.map((step, i) => {
        const reached = i <= currentIndex;
        return (
          <div key={step} className="flex items-center gap-xs">
            <div className="flex flex-col items-center gap-xs">
              <span
                className={
                  reached
                    ? "flex h-2.5 w-2.5 shrink-0 rounded-full bg-primary"
                    : "flex h-2.5 w-2.5 shrink-0 rounded-full bg-slate-200"
                }
              />
              <span className={reached ? "whitespace-nowrap text-label-sm text-on-surface" : "whitespace-nowrap text-label-sm text-on-surface-variant/60"}>
                {applicationStatusLabels[step]}
              </span>
            </div>
            {i < applicationTimelineOrder.length - 1 && (
              <span className={reached && i < currentIndex ? "h-px w-6 bg-primary" : "h-px w-6 bg-slate-200"} />
            )}
          </div>
        );
      })}
    </div>
  );
}
