import { Briefcase, Users, CalendarCheck, UserCheck } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { StatCard } from "@/components/shared/stat-card";
import { ApplicationsOverTimeChart, ApplicationStatusChart } from "@/components/recruiter/dashboard-charts";
import { subDays, format } from "date-fns";

export const metadata = { title: "Dashboard" };

export default async function RecruiterDashboardPage() {
  const user = await requireRole("RECRUITER");

  const [activeJobs, applications, interviews, hires] = await Promise.all([
    prisma.job.count({ where: { recruiterId: user.id, status: "PUBLISHED" } }),
    prisma.application.findMany({
      where: { job: { recruiterId: user.id } },
      select: { status: true, appliedAt: true },
    }),
    prisma.interview.count({ where: { job: { recruiterId: user.id }, status: "SCHEDULED" } }),
    prisma.application.count({ where: { job: { recruiterId: user.id }, status: "HIRED" } }),
  ]);

  const days = Array.from({ length: 14 }).map((_, i) => subDays(new Date(), 13 - i));
  const overTime = days.map((day) => ({
    date: format(day, "MMM d"),
    applications: applications.filter((a) => format(a.appliedAt, "yyyy-MM-dd") === format(day, "yyyy-MM-dd")).length,
  }));

  const statusCounts = ["APPLIED", "REVIEWING", "SHORTLISTED", "INTERVIEW", "HIRED", "REJECTED"].map((status) => ({
    status,
    count: applications.filter((a) => a.status === status).length,
  }));

  return (
    <div className="flex flex-col gap-xl">
      <div>
        <h1 className="text-headline-lg">Welcome back, {user.name.split(" ")[0]}</h1>
        <p className="text-body-md text-on-surface-variant">Here&apos;s how your hiring pipeline is doing.</p>
      </div>

      <div className="grid grid-cols-2 gap-md lg:grid-cols-4">
        <StatCard label="Active jobs" value={activeJobs} icon={Briefcase} tone="primary" />
        <StatCard label="Applications" value={applications.length} icon={Users} tone="secondary" />
        <StatCard label="Interviews" value={interviews} icon={CalendarCheck} tone="amber" />
        <StatCard label="Hires" value={hires} icon={UserCheck} tone="emerald" />
      </div>

      <div className="grid grid-cols-1 gap-md lg:grid-cols-2">
        <div className="surface-card p-lg">
          <h2 className="mb-md text-headline-md">Applications over time</h2>
          <ApplicationsOverTimeChart data={overTime} />
        </div>
        <div className="surface-card p-lg">
          <h2 className="mb-md text-headline-md">Application status</h2>
          <ApplicationStatusChart data={statusCounts} />
        </div>
      </div>
    </div>
  );
}
