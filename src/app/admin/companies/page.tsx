import { Building2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { EmptyState } from "@/components/shared/state";
import { CompanyStatusBadge } from "@/components/shared/status-badge";
import { CompanyStatusActions } from "@/components/admin/company-status-actions";
import { AdminSearchForm } from "@/components/admin/search-form";
import { format } from "date-fns";
import type { Company } from "@/generated/prisma";

export const metadata = { title: "Companies" };

type Row = Company & { recruiter: { name: string; email: string }; _count: { jobs: number } };

export default async function AdminCompaniesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  await requireRole("ADMIN");
  const { q, status } = await searchParams;

  const companies = await prisma.company.findMany({
    where: {
      ...(q ? { name: { contains: q, mode: "insensitive" } } : {}),
      ...(status && status !== "all" ? { status: status as Company["status"] } : {}),
    },
    orderBy: { createdAt: "desc" },
    include: { recruiter: { select: { name: true, email: true } }, _count: { select: { jobs: true } } },
  });

  const columns: DataTableColumn<Row>[] = [
    { key: "name", header: "Company", render: (c) => <span className="font-medium">{c.name}</span>, hideLabelOnMobile: true },
    { key: "recruiter", header: "Recruiter", render: (c) => c.recruiter.name },
    { key: "jobs", header: "Jobs", render: (c) => c._count.jobs },
    { key: "status", header: "Status", render: (c) => <CompanyStatusBadge status={c.status} /> },
    { key: "created", header: "Created", render: (c) => format(c.createdAt, "MMM d, yyyy") },
    { key: "actions", header: "", render: (c) => <CompanyStatusActions companyId={c.id} status={c.status} /> },
  ];

  return (
    <div className="flex flex-col gap-lg">
      <div>
        <h1 className="text-headline-lg">Companies</h1>
        <p className="text-body-md text-on-surface-variant">{companies.length} compan{companies.length === 1 ? "y" : "ies"}</p>
      </div>

      <AdminSearchForm
        placeholder="Search by company name"
        selectName="status"
        selectPlaceholder="All statuses"
        selectOptions={{ PENDING: "Pending", APPROVED: "Approved", DISABLED: "Disabled" }}
      />

      {companies.length === 0 ? (
        <EmptyState icon={Building2} title="No companies found" description="Try a different search." />
      ) : (
        <DataTable columns={columns} rows={companies} rowKey={(c) => c.id} />
      )}
    </div>
  );
}
