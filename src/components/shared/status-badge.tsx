import { Badge, type BadgeProps } from "@/components/ui/badge";
import type { ApplicationStatus, JobStatus, CompanyStatus, ReportStatus } from "@/generated/prisma";

type Variant = NonNullable<BadgeProps["variant"]>;

const applicationStatusMap: Record<ApplicationStatus, { label: string; variant: Variant }> = {
  APPLIED: { label: "Applied", variant: "blue" },
  REVIEWING: { label: "Reviewing", variant: "neutral" },
  SHORTLISTED: { label: "Shortlisted", variant: "primary" },
  INTERVIEW: { label: "Interview", variant: "amber" },
  REJECTED: { label: "Rejected", variant: "rose" },
  HIRED: { label: "Hired", variant: "emerald" },
};

const jobStatusMap: Record<JobStatus, { label: string; variant: Variant }> = {
  DRAFT: { label: "Draft", variant: "neutral" },
  PUBLISHED: { label: "Published", variant: "emerald" },
  PAUSED: { label: "Paused", variant: "amber" },
  CLOSED: { label: "Closed", variant: "neutral" },
  REMOVED: { label: "Removed", variant: "rose" },
};

const companyStatusMap: Record<CompanyStatus, { label: string; variant: Variant }> = {
  PENDING: { label: "Pending", variant: "amber" },
  APPROVED: { label: "Approved", variant: "emerald" },
  DISABLED: { label: "Disabled", variant: "rose" },
};

const reportStatusMap: Record<ReportStatus, { label: string; variant: Variant }> = {
  PENDING: { label: "Pending", variant: "amber" },
  RESOLVED: { label: "Resolved", variant: "emerald" },
  REJECTED: { label: "Rejected", variant: "rose" },
};

export function ApplicationStatusBadge({ status }: { status: ApplicationStatus }) {
  const { label, variant } = applicationStatusMap[status];
  return <Badge variant={variant}>{label}</Badge>;
}

export function JobStatusBadge({ status }: { status: JobStatus }) {
  const { label, variant } = jobStatusMap[status];
  return <Badge variant={variant}>{label}</Badge>;
}

export function CompanyStatusBadge({ status }: { status: CompanyStatus }) {
  const { label, variant } = companyStatusMap[status];
  return <Badge variant={variant}>{label}</Badge>;
}

export function ReportStatusBadge({ status }: { status: ReportStatus }) {
  const { label, variant } = reportStatusMap[status];
  return <Badge variant={variant}>{label}</Badge>;
}
