import { Sparkles } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { JobCard } from "@/components/jobs/job-card";
import { EmptyState } from "@/components/shared/state";

export const metadata = { title: "Recommended jobs" };

export default async function RecommendedJobsPage() {
  const user = await requireRole("CANDIDATE");

  const [profile, appliedJobIds, savedJobIds] = await Promise.all([
    prisma.candidateProfile.findUnique({ where: { userId: user.id } }),
    prisma.application.findMany({ where: { candidateId: user.id }, select: { jobId: true } }),
    prisma.savedJob.findMany({ where: { candidateId: user.id }, select: { jobId: true } }),
  ]);

  const excludeIds = appliedJobIds.map((a) => a.jobId);
  const savedSet = new Set(savedJobIds.map((s) => s.jobId));

  const skillMatches = profile?.skills.length
    ? await prisma.job.findMany({
        where: {
          status: "PUBLISHED",
          id: { notIn: excludeIds },
          OR: profile.skills.map((skill) => ({
            OR: [
              { title: { contains: skill, mode: "insensitive" as const } },
              { description: { contains: skill, mode: "insensitive" as const } },
            ],
          })),
        },
        take: 12,
        orderBy: { createdAt: "desc" },
        include: { company: true },
      })
    : [];

  const fallback =
    skillMatches.length < 6
      ? await prisma.job.findMany({
          where: { status: "PUBLISHED", id: { notIn: [...excludeIds, ...skillMatches.map((j) => j.id)] } },
          take: 12 - skillMatches.length,
          orderBy: { createdAt: "desc" },
          include: { company: true },
        })
      : [];

  const jobs = [...skillMatches, ...fallback];

  return (
    <div className="flex flex-col gap-lg">
      <div>
        <h1 className="text-headline-lg">Recommended for you</h1>
        <p className="text-body-md text-on-surface-variant">
          {profile?.skills.length
            ? "Based on the skills in your profile."
            : "Add skills to your profile for more tailored picks."}
        </p>
      </div>

      {jobs.length === 0 ? (
        <EmptyState icon={Sparkles} title="No recommendations yet" description="Check back once more jobs are posted." />
      ) : (
        <div className="grid grid-cols-1 gap-md md:grid-cols-2">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} saved={savedSet.has(job.id)} showSaveButton />
          ))}
        </div>
      )}
    </div>
  );
}
