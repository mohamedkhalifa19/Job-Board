import Link from "next/link";
import { Briefcase, Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/state";
import { JobStatusBadge } from "@/components/shared/status-badge";
import { JobRowActions } from "@/components/recruiter/job-row-actions";

export const metadata = { title: "My jobs" };

export default async function RecruiterJobsPage() {
  const user = await requireRole("RECRUITER");

  const jobs = await prisma.job.findMany({
    where: { recruiterId: user.id },
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { applications: true } } },
  });

  return (
    <div className="flex flex-col gap-lg">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-headline-lg">My jobs</h1>
          <p className="text-body-md text-on-surface-variant">Create, publish, and manage your job listings.</p>
        </div>
        <Button asChild>
          <Link href="/recruiter/jobs/new">
            <Plus className="mr-xs h-4 w-4" /> New job
          </Link>
        </Button>
      </div>

      {jobs.length === 0 ? (
        <EmptyState icon={Briefcase} title="No jobs yet" description="Create your first job listing to start receiving applicants." />
      ) : (
        <div className="flex flex-col gap-md">
          {jobs.map((job) => (
            <div key={job.id} className="surface-card flex flex-wrap items-center justify-between gap-md p-lg">
              <div className="flex flex-col gap-xs">
                <Link href={`/recruiter/jobs/${job.id}`} className="text-body-lg font-semibold hover:text-primary">
                  {job.title}
                </Link>
                <p className="text-body-sm text-on-surface-variant">
                  {job.location} · {job._count.applications} applicant{job._count.applications === 1 ? "" : "s"}
                </p>
              </div>
              <div className="flex items-center gap-sm">
                <JobStatusBadge status={job.status} />
                <JobRowActions jobId={job.id} status={job.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
