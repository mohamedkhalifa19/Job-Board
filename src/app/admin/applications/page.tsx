import { FileText } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { EmptyState } from "@/components/shared/state";
import { ApplicationStatusBadge } from "@/components/shared/status-badge";
import { AdminSearchForm } from "@/components/admin/search-form";
import { format } from "date-fns";
import type { Application, User, Job, Company } from "@/generated/prisma";

export const metadata = { title: "Applications" };

type Row = Application & { candidate: User; job: Job & { company: Company } };

export default async function AdminApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  await requireRole("ADMIN");
  const { q, status } = await searchParams;

  const applications = await prisma.application.findMany({
    where: {
      ...(q
        ? {
            OR: [
              { candidate: { name: { contains: q, mode: "insensitive" } } },
              { job: { title: { contains: q, mode: "insensitive" } } },
            ],
          }
        : {}),
      ...(status && status !== "all" ? { status: status as Application["status"] } : {}),
    },
    orderBy: { appliedAt: "desc" },
    include: { candidate: true, job: { include: { company: true } } },
    take: 100,
  });

  const columns: DataTableColumn<Row>[] = [
    { key: "candidate", header: "Candidate", render: (a) => <span className="font-medium">{a.candidate.name}</span>, hideLabelOnMobile: true },
    { key: "job", header: "Job", render: (a) => a.job.title },
    { key: "company", header: "Company", render: (a) => a.job.company.name },
    { key: "status", header: "Status", render: (a) => <ApplicationStatusBadge status={a.status} /> },
    { key: "applied", header: "Applied", render: (a) => format(a.appliedAt, "MMM d, yyyy") },
  ];

  return (
    <div className="flex flex-col gap-lg">
      <div>
        <h1 className="text-headline-lg">Applications</h1>
        <p className="text-body-md text-on-surface-variant">{applications.length} application{applications.length === 1 ? "" : "s"}</p>
      </div>

      <AdminSearchForm
        placeholder="Search by candidate or job"
        selectName="status"
        selectPlaceholder="All statuses"
        selectOptions={{ APPLIED: "Applied", REVIEWING: "Reviewing", SHORTLISTED: "Shortlisted", INTERVIEW: "Interview", REJECTED: "Rejected", HIRED: "Hired" }}
      />

      {applications.length === 0 ? (
        <EmptyState icon={FileText} title="No applications found" description="Try a different search." />
      ) : (
        <DataTable columns={columns} rows={applications} rowKey={(a) => a.id} />
      )}
    </div>
  );
}
