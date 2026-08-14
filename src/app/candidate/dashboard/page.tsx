import Link from "next/link";
import { FileText, CalendarCheck, Bookmark, Eye, ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { StatCard } from "@/components/shared/stat-card";
import { ApplicationCard } from "@/components/applications/application-card";
import { JobCard } from "@/components/jobs/job-card";
import { EmptyState } from "@/components/shared/state";

export const metadata = { title: "Dashboard" };

export default async function CandidateDashboardPage() {
  const user = await requireRole("CANDIDATE");

  const [applicationCount, interviewCount, savedCount, profile, recentApplications, recommendedJobs] =
    await Promise.all([
      prisma.application.count({ where: { candidateId: user.id } }),
      prisma.interview.count({ where: { candidateId: user.id, status: "SCHEDULED" } }),
      prisma.savedJob.count({ where: { candidateId: user.id } }),
      prisma.candidateProfile.findUnique({ where: { userId: user.id } }),
      prisma.application.findMany({
        where: { candidateId: user.id },
        orderBy: { appliedAt: "desc" },
        take: 3,
        include: { job: { include: { company: true } } },
      }),
      prisma.job.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { createdAt: "desc" },
        take: 4,
        include: { company: true },
      }),
    ]);

  return (
    <div className="flex flex-col gap-xl">
      <div>
        <h1 className="text-headline-lg">Welcome back, {user.name.split(" ")[0]}</h1>
        <p className="text-body-md text-on-surface-variant">Here&apos;s what&apos;s happening with your job search.</p>
      </div>

      <div className="grid grid-cols-2 gap-md lg:grid-cols-4">
        <StatCard label="Applications" value={applicationCount} icon={FileText} tone="primary" />
        <StatCard label="Interviews" value={interviewCount} icon={CalendarCheck} tone="amber" />
        <StatCard label="Saved jobs" value={savedCount} icon={Bookmark} tone="secondary" />
        <StatCard label="Profile views" value={profile?.profileViews ?? 0} icon={Eye} tone="emerald" />
      </div>

      <div className="flex flex-col gap-md">
        <div className="flex items-center justify-between">
          <h2 className="text-headline-md">Recent applications</h2>
          <Link href="/candidate/applications" className="flex items-center gap-xs text-body-sm font-medium text-secondary hover:underline">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {recentApplications.length === 0 ? (
          <EmptyState icon={FileText} title="No applications yet" description="Jobs you apply to will show up here." />
        ) : (
          <div className="flex flex-col gap-md">
            {recentApplications.map((app) => (
              <ApplicationCard key={app.id} application={app} />
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-md">
        <div className="flex items-center justify-between">
          <h2 className="text-headline-md">Recommended for you</h2>
          <Link href="/candidate/recommended" className="flex items-center gap-xs text-body-sm font-medium text-secondary hover:underline">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-md md:grid-cols-2">
          {recommendedJobs.map((job) => (
            <JobCard key={job.id} job={job} showSaveButton />
          ))}
        </div>
      </div>
    </div>
  );
}
