import Link from "next/link";
import { notFound } from "next/navigation";
import { Pencil, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { JobStatusBadge } from "@/components/shared/status-badge";
import { JobRowActions } from "@/components/recruiter/job-row-actions";
import { workModeLabels, employmentTypeLabels, experienceLevelLabels } from "@/types";

export default async function RecruiterJobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireRole("RECRUITER");
  const { id } = await params;

  const job = await prisma.job.findUnique({
    where: { id },
    include: { _count: { select: { applications: true } } },
  });

  if (!job || job.recruiterId !== user.id) notFound();

  return (
    <div className="flex max-w-3xl flex-col gap-lg">
      <div className="flex flex-wrap items-start justify-between gap-md">
        <div>
          <div className="flex items-center gap-sm">
            <h1 className="text-headline-lg">{job.title}</h1>
            <JobStatusBadge status={job.status} />
          </div>
          <p className="text-body-md text-on-surface-variant">{job.location}</p>
        </div>
        <div className="flex gap-sm">
          <Button asChild variant="secondary">
            <Link href={`/recruiter/jobs/${job.id}/edit`}>
              <Pencil className="mr-xs h-4 w-4" /> Edit
            </Link>
          </Button>
          <JobRowActions jobId={job.id} status={job.status} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-md md:grid-cols-4">
        <InfoStat label="Applicants" value={job._count.applications} />
        <InfoStat label="Work mode" value={workModeLabels[job.workMode]} />
        <InfoStat label="Type" value={employmentTypeLabels[job.employmentType]} />
        <InfoStat label="Level" value={experienceLevelLabels[job.experienceLevel]} />
      </div>

      <Button asChild size="lg" className="w-fit">
        <Link href={`/recruiter/applicants?job=${job.id}`}>
          <Users className="mr-xs h-4 w-4" /> View applicants
        </Link>
      </Button>

      <div className="surface-card flex flex-col gap-sm p-lg">
        <h2 className="text-headline-md">Description</h2>
        <p className="whitespace-pre-line text-body-md text-on-surface-variant">{job.description}</p>
      </div>

      {job.responsibilities.length > 0 && <ListSection title="Responsibilities" items={job.responsibilities} />}
      {job.requirements.length > 0 && <ListSection title="Requirements" items={job.requirements} />}
      {job.qualifications.length > 0 && <ListSection title="Qualifications" items={job.qualifications} />}
      {job.benefits.length > 0 && <ListSection title="Benefits" items={job.benefits} />}
    </div>
  );
}

function InfoStat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="surface-card flex flex-col gap-xs p-md">
      <span className="text-headline-md font-semibold">{value}</span>
      <span className="text-body-sm text-on-surface-variant">{label}</span>
    </div>
  );
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="surface-card flex flex-col gap-sm p-lg">
      <h2 className="text-headline-md">{title}</h2>
      <ul className="flex flex-col gap-xs">
        {items.map((item, i) => (
          <li key={i} className="flex gap-sm text-body-md text-on-surface-variant">
            <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
