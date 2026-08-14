import { Flag } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { EmptyState } from "@/components/shared/state";
import { ReportStatusBadge } from "@/components/shared/status-badge";
import { ReportActions } from "@/components/admin/report-actions";
import { format } from "date-fns";

export const metadata = { title: "Reports" };

export default async function AdminReportsPage() {
  await requireRole("ADMIN");

  const reports = await prisma.report.findMany({
    orderBy: { createdAt: "desc" },
    include: { reporter: true, job: true, company: true },
  });

  return (
    <div className="flex flex-col gap-lg">
      <div>
        <h1 className="text-headline-lg">Reports</h1>
        <p className="text-body-md text-on-surface-variant">Review content flagged by users.</p>
      </div>

      {reports.length === 0 ? (
        <EmptyState icon={Flag} title="No reports" description="Nothing has been reported." />
      ) : (
        <div className="flex flex-col gap-md">
          {reports.map((report) => (
            <div key={report.id} className="surface-card flex flex-col gap-sm p-lg">
              <div className="flex flex-wrap items-start justify-between gap-md">
                <div className="flex flex-col gap-xs">
                  <p className="text-body-md font-semibold">
                    {report.targetType === "JOB" ? report.job?.title : report.company?.name}
                  </p>
                  <p className="text-body-sm text-on-surface-variant">
                    Reported by {report.reporter.name} · {format(report.createdAt, "MMM d, yyyy")}
                  </p>
                </div>
                <ReportStatusBadge status={report.status} />
              </div>
              <p className="text-body-sm text-on-surface-variant">
                <span className="font-medium text-on-surface">Reason:</span> {report.reason}
              </p>
              {report.details && <p className="text-body-sm text-on-surface-variant">{report.details}</p>}
              {report.status === "PENDING" && <ReportActions reportId={report.id} />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
