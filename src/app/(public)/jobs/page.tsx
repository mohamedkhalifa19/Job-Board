import type { Metadata } from "next";
import { Briefcase } from "lucide-react";
import { searchJobs } from "@/lib/jobs-query";
import { jobSearchSchema } from "@/schemas/job";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { JobCard } from "@/components/jobs/job-card";
import { JobFilters } from "@/components/jobs/job-filters";
import { Pagination } from "@/components/shared/pagination";
import { EmptyState } from "@/components/shared/state";

export const metadata: Metadata = {
  title: "Find jobs",
  description: "Search thousands of open roles across engineering, design, product, and more.",
};

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = jobSearchSchema.parse(await searchParams);
  const { jobs, total, totalPages } = await searchJobs(params);

  const user = await getCurrentUser();
  const savedJobIds =
    user?.role === "CANDIDATE"
      ? new Set(
          (await prisma.savedJob.findMany({ where: { candidateId: user.id }, select: { jobId: true } })).map(
            (s) => s.jobId,
          ),
        )
      : new Set<string>();

  function buildHref(page: number) {
    const p = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null && key !== "page") p.set(key, String(value));
    }
    p.set("page", String(page));
    return `/jobs?${p.toString()}`;
  }

  return (
    <div className="content-container flex flex-col gap-lg py-xl">
      <div className="flex flex-col gap-xs">
        <h1 className="text-headline-lg">Find your next role</h1>
        <p className="text-body-md text-on-surface-variant">
          {total} open position{total === 1 ? "" : "s"}
        </p>
      </div>

      <JobFilters />

      {jobs.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No jobs match your search"
          description="Try adjusting your filters or searching a broader keyword."
        />
      ) : (
        <div className="grid grid-cols-1 gap-md md:grid-cols-2">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              saved={savedJobIds.has(job.id)}
              showSaveButton={user?.role === "CANDIDATE"}
            />
          ))}
        </div>
      )}

      <Pagination currentPage={params.page} totalPages={totalPages} buildHref={buildHref} />
    </div>
  );
}
