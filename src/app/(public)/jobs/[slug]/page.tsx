import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, Clock, Briefcase, DollarSign, Building2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { recordJobViewAction } from "@/actions/saved-jobs";
import { ApplyDialog } from "@/components/applications/apply-dialog";
import { SaveJobButton } from "@/components/jobs/job-card";
import { toggleSaveJobFormAction } from "@/actions/saved-jobs";
import { Button } from "@/components/ui/button";
import {
  workModeLabels,
  employmentTypeLabels,
  experienceLevelLabels,
} from "@/types";

async function getJob(slug: string) {
  return prisma.job.findUnique({
    where: { slug },
    include: { company: true },
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJob(slug);
  if (!job) return { title: "Job not found" };

  const description = job.description.slice(0, 155);
  return {
    title: `${job.title} at ${job.company.name}`,
    description,
    openGraph: {
      title: `${job.title} at ${job.company.name}`,
      description,
      type: "website",
    },
  };
}

function formatSalary(min: number | null, max: number | null, currency: string) {
  if (!min && !max) return null;
  const fmt = (n: number) => `${currency === "USD" ? "$" : currency + " "}${n.toLocaleString()}`;
  if (min && max) return `${fmt(min)} – ${fmt(max)} / yr`;
  return `${fmt((min ?? max)!)} / yr`;
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = await getJob(slug);
  if (!job || job.status !== "PUBLISHED") notFound();

  recordJobViewAction(job.id).catch(() => {});

  const user = await getCurrentUser();
  const isCandidate = user?.role === "CANDIDATE";

  const [existingApplication, savedJob] = await Promise.all([
    isCandidate
      ? prisma.application.findUnique({
          where: { candidateId_jobId: { candidateId: user!.id, jobId: job.id } },
        })
      : null,
    isCandidate
      ? prisma.savedJob.findUnique({
          where: { candidateId_jobId: { candidateId: user!.id, jobId: job.id } },
        })
      : null,
  ]);

  const salary = formatSalary(job.salaryMin, job.salaryMax, job.currency);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.createdAt.toISOString(),
    validThrough: job.deadline?.toISOString(),
    employmentType: job.employmentType,
    hiringOrganization: { "@type": "Organization", name: job.company.name },
    jobLocation: { "@type": "Place", address: job.location },
  };

  return (
    <div className="content-container flex flex-col gap-xl py-xl pb-32 md:pb-xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="flex flex-col gap-lg lg:flex-row">
        <div className="flex flex-1 flex-col gap-xl">
          <div className="surface-card flex flex-col gap-md p-lg">
            <div className="flex items-start justify-between gap-md">
              <div className="flex items-start gap-md">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md bg-surface-container-low">
                  <Building2 className="h-8 w-8 text-on-surface-variant" aria-hidden />
                </div>
                <div className="flex flex-col gap-xs">
                  <h1 className="text-headline-lg">{job.title}</h1>
                  <Link href={`/companies/${job.company.slug}`} className="text-body-md font-medium text-secondary hover:underline">
                    {job.company.name}
                  </Link>
                </div>
              </div>
              {isCandidate && (
                <form action={toggleSaveJobFormAction.bind(null, job.id)}>
                  <SaveJobButton saved={!!savedJob} />
                </form>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-md text-body-sm text-on-surface-variant">
              <span className="flex items-center gap-xs">
                <MapPin className="h-4 w-4" aria-hidden /> {job.location} · {workModeLabels[job.workMode]}
              </span>
              <span className="flex items-center gap-xs">
                <Briefcase className="h-4 w-4" aria-hidden /> {employmentTypeLabels[job.employmentType]}
              </span>
              <span className="flex items-center gap-xs">
                <Clock className="h-4 w-4" aria-hidden /> Posted {formatDistanceToNow(job.createdAt, { addSuffix: true })}
              </span>
            </div>

            {salary && (
              <span className="flex w-fit items-center gap-xs rounded-full bg-emerald-50 px-md py-xs text-label-sm font-semibold text-emerald-700">
                <DollarSign className="h-3.5 w-3.5" /> {salary}
              </span>
            )}
          </div>

          <JobSection title="About the role" content={job.description} />
          {job.responsibilities.length > 0 && (
            <JobSection title="Responsibilities" items={job.responsibilities} />
          )}
          {job.requirements.length > 0 && <JobSection title="Requirements" items={job.requirements} />}
          {job.qualifications.length > 0 && (
            <JobSection title="Qualifications" items={job.qualifications} />
          )}
          {job.benefits.length > 0 && <JobSection title="Benefits" items={job.benefits} />}
        </div>

        {/* Desktop apply sidebar */}
        <aside className="hidden w-80 shrink-0 lg:block">
          <div className="surface-card sticky top-24 flex flex-col gap-md p-lg">
            <p className="text-label-sm uppercase text-on-surface-variant">Experience level</p>
            <p className="text-body-md">{experienceLevelLabels[job.experienceLevel]}</p>
            <ApplyCta job={job} user={user} hasApplied={!!existingApplication} />
          </div>
        </aside>
      </div>

      {/* Mobile sticky apply bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white p-md lg:hidden">
        <ApplyCta job={job} user={user} hasApplied={!!existingApplication} />
      </div>
    </div>
  );
}

function JobSection({ title, content, items }: { title: string; content?: string; items?: string[] }) {
  return (
    <div className="surface-card flex flex-col gap-sm p-lg">
      <h2 className="text-headline-md">{title}</h2>
      {content && <p className="whitespace-pre-line text-body-md text-on-surface-variant">{content}</p>}
      {items && (
        <ul className="flex flex-col gap-xs">
          {items.map((item, i) => (
            <li key={i} className="flex gap-sm text-body-md text-on-surface-variant">
              <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ApplyCta({
  job,
  user,
  hasApplied,
}: {
  job: { id: string; title: string };
  user: { role: string } | null;
  hasApplied: boolean;
}) {
  if (!user) {
    return (
      <Button asChild size="lg" className="w-full">
        <Link href={`/login?next=/jobs`}>Sign in to apply</Link>
      </Button>
    );
  }
  if (user.role !== "CANDIDATE") {
    return (
      <Button size="lg" className="w-full" disabled>
        Only candidates can apply
      </Button>
    );
  }
  if (hasApplied) {
    return (
      <Button size="lg" className="w-full" disabled>
        Application submitted
      </Button>
    );
  }
  return (
    <ApplyDialog
      jobId={job.id}
      jobTitle={job.title}
      trigger={
        <Button size="lg" className="w-full">
          Apply now
        </Button>
      }
    />
  );
}
