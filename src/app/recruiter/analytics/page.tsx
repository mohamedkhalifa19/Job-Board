import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { ApplicationStatusChart } from "@/components/recruiter/dashboard-charts";
import { StatCard } from "@/components/shared/stat-card";
import { Briefcase, TrendingUp, Percent } from "lucide-react";

export const metadata = { title: "Analytics" };

export default async function RecruiterAnalyticsPage() {
  const user = await requireRole("RECRUITER");

  const jobs = await prisma.job.findMany({
    where: { recruiterId: user.id },
    include: { _count: { select: { applications: true, views: true } } },
    orderBy: { createdAt: "desc" },
  });

  const applications = await prisma.application.findMany({
    where: { job: { recruiterId: user.id } },
    select: { status: true },
  });

  const totalViews = jobs.reduce((sum, j) => sum + j._count.views, 0);
  const totalApplications = applications.length;
  const hires = applications.filter((a) => a.status === "HIRED").length;
  const conversionRate = totalViews > 0 ? ((totalApplications / totalViews) * 100).toFixed(1) : "0";

  const statusCounts = ["APPLIED", "REVIEWING", "SHORTLISTED", "INTERVIEW", "HIRED", "REJECTED"].map((status) => ({
    status,
    count: applications.filter((a) => a.status === status).length,
  }));

  return (
    <div className="flex flex-col gap-xl">
      <div>
        <h1 className="text-headline-lg">Analytics</h1>
        <p className="text-body-md text-on-surface-variant">Performance across all of your job listings.</p>
      </div>

      <div className="grid grid-cols-2 gap-md lg:grid-cols-4">
        <StatCard label="Total views" value={totalViews} icon={TrendingUp} tone="secondary" />
        <StatCard label="Applications" value={totalApplications} icon={Briefcase} tone="primary" />
        <StatCard label="View → apply rate" value={`${conversionRate}%`} icon={Percent} tone="emerald" />
        <StatCard label="Hires" value={hires} icon={TrendingUp} tone="amber" />
      </div>

      <div className="surface-card p-lg">
        <h2 className="mb-md text-headline-md">Applicant funnel</h2>
        <ApplicationStatusChart data={statusCounts} />
      </div>

      <div className="surface-card overflow-hidden">
        <table className="w-full text-left">
          <thead className="border-b border-slate-200 bg-surface-container-low">
            <tr>
              <th className="px-lg py-sm text-label-sm uppercase text-on-surface-variant">Job</th>
              <th className="px-lg py-sm text-label-sm uppercase text-on-surface-variant">Views</th>
              <th className="px-lg py-sm text-label-sm uppercase text-on-surface-variant">Applicants</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id} className="border-b border-slate-200 last:border-0">
                <td className="px-lg py-md text-body-sm font-medium">{job.title}</td>
                <td className="px-lg py-md text-body-sm">{job._count.views}</td>
                <td className="px-lg py-md text-body-sm">{job._count.applications}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
