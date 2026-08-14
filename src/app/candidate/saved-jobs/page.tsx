import { Bookmark } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { JobCard } from "@/components/jobs/job-card";
import { EmptyState } from "@/components/shared/state";

export const metadata = { title: "Saved jobs" };

export default async function SavedJobsPage() {
  const user = await requireRole("CANDIDATE");

  const savedJobs = await prisma.savedJob.findMany({
    where: { candidateId: user.id },
    orderBy: { createdAt: "desc" },
    include: { job: { include: { company: true } } },
  });

  return (
    <div className="flex flex-col gap-lg">
      <div>
        <h1 className="text-headline-lg">Saved jobs</h1>
        <p className="text-body-md text-on-surface-variant">Jobs you&apos;ve bookmarked to review later.</p>
      </div>

      {savedJobs.length === 0 ? (
        <EmptyState icon={Bookmark} title="No saved jobs yet" description="Tap the bookmark icon on any job to save it here." />
      ) : (
        <div className="grid grid-cols-1 gap-md md:grid-cols-2">
          {savedJobs.map((saved) => (
            <JobCard key={saved.id} job={saved.job} saved showSaveButton />
          ))}
        </div>
      )}
    </div>
  );
}
