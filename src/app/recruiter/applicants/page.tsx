import { Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { EmptyState } from "@/components/shared/state";
import { ApplicantStatusSelect, ScheduleInterviewDialog } from "@/components/recruiter/applicant-controls";
import { ApplicantJobFilter } from "@/components/recruiter/applicant-job-filter";
import { format } from "date-fns";

export const metadata = { title: "Applicants" };

export default async function ApplicantsPage({
  searchParams,
}: {
  searchParams: Promise<{ job?: string }>;
}) {
  const user = await requireRole("RECRUITER");
  const { job: jobFilter } = await searchParams;

  const jobs = await prisma.job.findMany({
    where: { recruiterId: user.id },
    select: { id: true, title: true },
    orderBy: { createdAt: "desc" },
  });

  const applications = await prisma.application.findMany({
    where: {
      job: { recruiterId: user.id },
      ...(jobFilter ? { jobId: jobFilter } : {}),
    },
    orderBy: { appliedAt: "desc" },
    include: {
      candidate: { include: { candidateProfile: true } },
      job: true,
    },
  });

  return (
    <div className="flex flex-col gap-lg">
      <div className="flex flex-wrap items-center justify-between gap-md">
        <div>
          <h1 className="text-headline-lg">Applicants</h1>
          <p className="text-body-md text-on-surface-variant">{applications.length} applicant{applications.length === 1 ? "" : "s"}</p>
        </div>

        <ApplicantJobFilter jobs={jobs} value={jobFilter} />
      </div>

      {applications.length === 0 ? (
        <EmptyState icon={Users} title="No applicants yet" description="Applicants will appear here once candidates apply to your jobs." />
      ) : (
        <div className="flex flex-col gap-md">
          {applications.map((app) => (
            <div key={app.id} className="surface-card flex flex-col gap-md p-lg">
              <div className="flex flex-wrap items-start justify-between gap-md">
                <div className="flex flex-col gap-xs">
                  <p className="text-body-lg font-semibold">{app.candidate.name}</p>
                  <p className="text-body-sm text-on-surface-variant">
                    Applied to <span className="font-medium text-on-surface">{app.job.title}</span> · {format(app.appliedAt, "MMM d, yyyy")}
                  </p>
                  {app.candidate.candidateProfile?.headline && (
                    <p className="text-body-sm text-on-surface-variant">{app.candidate.candidateProfile.headline}</p>
                  )}
                </div>
                <ApplicantStatusSelect applicationId={app.id} status={app.status} />
              </div>

              {app.coverLetter && (
                <p className="line-clamp-3 rounded-md bg-surface-container-low p-md text-body-sm text-on-surface-variant">
                  {app.coverLetter}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-md">
                <a href={app.resumeUrl} target="_blank" rel="noopener noreferrer" className="text-body-sm font-medium text-secondary hover:underline">
                  View resume
                </a>
                {app.portfolio && (
                  <a href={app.portfolio} target="_blank" rel="noopener noreferrer" className="text-body-sm font-medium text-secondary hover:underline">
                    Portfolio
                  </a>
                )}
                {app.linkedin && (
                  <a href={app.linkedin} target="_blank" rel="noopener noreferrer" className="text-body-sm font-medium text-secondary hover:underline">
                    LinkedIn
                  </a>
                )}
                <ScheduleInterviewDialog applicationId={app.id} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
