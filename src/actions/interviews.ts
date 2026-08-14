"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { notify } from "@/lib/notify";
import { applicationStatusSchema, interviewSchema } from "@/schemas/application";
import { applicationStatusLabels } from "@/types";
import type { ActionResult } from "@/types";

export async function updateApplicationStatusAction(formData: FormData): Promise<ActionResult> {
  const user = await requireRole("RECRUITER");

  const parsed = applicationStatusSchema.safeParse({
    applicationId: formData.get("applicationId"),
    status: formData.get("status"),
  });
  if (!parsed.success) return { success: false, error: "Invalid status update." };

  const application = await prisma.application.findUnique({
    where: { id: parsed.data.applicationId },
    include: { job: true },
  });
  if (!application || application.job.recruiterId !== user.id) {
    return { success: false, error: "Application not found." };
  }

  await prisma.application.update({
    where: { id: application.id },
    data: { status: parsed.data.status },
  });

  await notify({
    userId: application.candidateId,
    type: "APPLICATION_STATUS_CHANGED",
    title: "Application status updated",
    message: `Your application for ${application.job.title} is now "${applicationStatusLabels[parsed.data.status]}".`,
    link: "/candidate/applications",
  });

  revalidatePath("/recruiter/applicants");
  revalidatePath("/candidate/applications");
  return { success: true, data: undefined };
}

export async function scheduleInterviewAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const user = await requireRole("RECRUITER");

  const parsed = interviewSchema.safeParse({
    applicationId: formData.get("applicationId"),
    scheduledAt: formData.get("scheduledAt"),
    type: formData.get("type"),
    meetingUrl: formData.get("meetingUrl"),
    notes: formData.get("notes"),
  });
  if (!parsed.success) {
    return { success: false, error: "Please fix the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const application = await prisma.application.findUnique({
    where: { id: parsed.data.applicationId },
    include: { job: true },
  });
  if (!application || application.job.recruiterId !== user.id) {
    return { success: false, error: "Application not found." };
  }

  const interview = await prisma.interview.create({
    data: {
      applicationId: application.id,
      candidateId: application.candidateId,
      jobId: application.jobId,
      scheduledAt: new Date(parsed.data.scheduledAt),
      type: parsed.data.type,
      meetingUrl: parsed.data.meetingUrl || null,
      notes: parsed.data.notes || null,
    },
  });

  await prisma.application.update({
    where: { id: application.id },
    data: { status: "INTERVIEW" },
  });

  await notify({
    userId: application.candidateId,
    type: "INTERVIEW_SCHEDULED",
    title: "Interview scheduled",
    message: `An interview for ${application.job.title} has been scheduled.`,
    link: "/candidate/applications",
  });

  revalidatePath("/recruiter/applicants");
  revalidatePath("/candidate/applications");
  return { success: true, data: { id: interview.id } };
}
