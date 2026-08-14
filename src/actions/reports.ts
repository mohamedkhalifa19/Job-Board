"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { reportSchema } from "@/schemas/application";
import type { ActionResult } from "@/types";

export async function fileReportAction(formData: FormData): Promise<ActionResult> {
  const user = await requireUser();

  const parsed = reportSchema.safeParse({
    targetType: formData.get("targetType"),
    jobId: formData.get("jobId") || undefined,
    companyId: formData.get("companyId") || undefined,
    reason: formData.get("reason"),
    details: formData.get("details"),
  });

  if (!parsed.success) {
    return { success: false, error: "Please fix the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors };
  }

  await prisma.report.create({
    data: {
      reporterId: user.id,
      targetType: parsed.data.targetType,
      jobId: parsed.data.jobId || null,
      companyId: parsed.data.companyId || null,
      reason: parsed.data.reason,
      details: parsed.data.details || null,
    },
  });

  revalidatePath("/admin/reports");
  return { success: true, data: undefined };
}
