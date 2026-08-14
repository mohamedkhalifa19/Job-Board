import { Users, Building2, Briefcase, FileText, Flag } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { StatCard } from "@/components/shared/stat-card";

export const metadata = { title: "Admin dashboard" };

export default async function AdminDashboardPage() {
  await requireRole("ADMIN");

  const [userCount, companyCount, jobCount, applicationCount, pendingReports, pendingCompanies] = await Promise.all([
    prisma.user.count(),
    prisma.company.count(),
    prisma.job.count(),
    prisma.application.count(),
    prisma.report.count({ where: { status: "PENDING" } }),
    prisma.company.count({ where: { status: "PENDING" } }),
  ]);

  return (
    <div className="flex flex-col gap-xl">
      <div>
        <h1 className="text-headline-lg">Platform overview</h1>
        <p className="text-body-md text-on-surface-variant">A snapshot of everything happening on HireFlow.</p>
      </div>

      <div className="grid grid-cols-2 gap-md lg:grid-cols-5">
        <StatCard label="Users" value={userCount} icon={Users} tone="primary" />
        <StatCard label="Companies" value={companyCount} icon={Building2} tone="secondary" />
        <StatCard label="Jobs" value={jobCount} icon={Briefcase} tone="emerald" />
        <StatCard label="Applications" value={applicationCount} icon={FileText} tone="amber" />
        <StatCard label="Pending reports" value={pendingReports} icon={Flag} tone="amber" />
      </div>

      {pendingCompanies > 0 && (
        <p className="rounded-md border border-amber-200 bg-amber-50 px-md py-sm text-body-sm text-amber-700">
          {pendingCompanies} compan{pendingCompanies === 1 ? "y needs" : "ies need"} approval.
        </p>
      )}
    </div>
  );
}
