"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { notify } from "@/lib/notify";
import type { ActionResult } from "@/types";

export async function setUserActiveAction(userId: string, isActive: boolean): Promise<ActionResult> {
  await requireRole("ADMIN");
  await prisma.user.update({ where: { id: userId }, data: { isActive } });
  revalidatePath("/admin/users");
  return { success: true, data: undefined };
}

export async function setCompanyStatusAction(
  companyId: string,
  status: "APPROVED" | "DISABLED" | "PENDING",
): Promise<ActionResult> {
  await requireRole("ADMIN");
  const company = await prisma.company.update({ where: { id: companyId }, data: { status } });

  await notify({
    userId: company.recruiterId,
    type: "GENERAL",
    title: `Company ${status === "APPROVED" ? "approved" : status === "DISABLED" ? "disabled" : "pending review"}`,
    message: `${company.name} is now ${status.toLowerCase()}.`,
    link: "/recruiter/company",
  });

  revalidatePath("/admin/companies");
  return { success: true, data: undefined };
}

export async function setJobStatusAdminAction(
  jobId: string,
  status: "PUBLISHED" | "REMOVED" | "CLOSED",
): Promise<ActionResult> {
  await requireRole("ADMIN");
  const job = await prisma.job.update({ where: { id: jobId }, data: { status } });

  await notify({
    userId: job.recruiterId,
    type: status === "REMOVED" ? "JOB_REMOVED" : "JOB_APPROVED",
    title: status === "REMOVED" ? "Job removed" : "Job updated",
    message: `"${job.title}" was set to ${status.toLowerCase()} by an administrator.`,
    link: "/recruiter/jobs",
  });

  revalidatePath("/admin/jobs");
  return { success: true, data: undefined };
}

export async function resolveReportAction(
  reportId: string,
  status: "RESOLVED" | "REJECTED",
): Promise<ActionResult> {
  const admin = await requireRole("ADMIN");
  const report = await prisma.report.update({
    where: { id: reportId },
    data: { status, resolverId: admin.id, resolvedAt: new Date() },
  });

  await notify({
    userId: report.reporterId,
    type: "REPORT_RESOLVED",
    title: "Your report was reviewed",
    message: `Your report has been ${status.toLowerCase()}.`,
  });

  revalidatePath("/admin/reports");
  return { success: true, data: undefined };
}
