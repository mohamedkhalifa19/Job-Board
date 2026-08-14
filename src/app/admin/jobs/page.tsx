import { Briefcase } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { EmptyState } from "@/components/shared/state";
import { JobStatusBadge } from "@/components/shared/status-badge";
import { AdminJobActions } from "@/components/admin/admin-job-actions";
import { AdminSearchForm } from "@/components/admin/search-form";
import { format } from "date-fns";
import type { Job, Company } from "@/generated/prisma";

export const metadata = { title: "Jobs" };

type Row = Job & { company: Company; _count: { applications: number } };

export default async function AdminJobsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  await requireRole("ADMIN");
  const { q, status } = await searchParams;

  const jobs = await prisma.job.findMany({
    where: {
      ...(q ? { title: { contains: q, mode: "insensitive" } } : {}),
      ...(status && status !== "all" ? { status: status as Job["status"] } : {}),
    },
    orderBy: { createdAt: "desc" },
    include: { company: true, _count: { select: { applications: true } } },
    take: 100,
  });

  const columns: DataTableColumn<Row>[] = [
    { key: "title", header: "Job", render: (j) => <span className="font-medium">{j.title}</span>, hideLabelOnMobile: true },
    { key: "company", header: "Company", render: (j) => j.company.name },
    { key: "applicants", header: "Applicants", render: (j) => j._count.applications },
    { key: "status", header: "Status", render: (j) => <JobStatusBadge status={j.status} /> },
    { key: "created", header: "Posted", render: (j) => format(j.createdAt, "MMM d, yyyy") },
    { key: "actions", header: "", render: (j) => <AdminJobActions jobId={j.id} status={j.status} /> },
  ];

  return (
    <div className="flex flex-col gap-lg">
      <div>
        <h1 className="text-headline-lg">Jobs</h1>
        <p className="text-body-md text-on-surface-variant">{jobs.length} job{jobs.length === 1 ? "" : "s"}</p>
      </div>

      <AdminSearchForm
        placeholder="Search by job title"
        selectName="status"
        selectPlaceholder="All statuses"
        selectOptions={{ DRAFT: "Draft", PUBLISHED: "Published", PAUSED: "Paused", CLOSED: "Closed", REMOVED: "Removed" }}
      />

      {jobs.length === 0 ? (
        <EmptyState icon={Briefcase} title="No jobs found" description="Try a different search." />
      ) : (
        <DataTable columns={columns} rows={jobs} rowKey={(j) => j.id} />
      )}
    </div>
  );
}
