"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { notify } from "@/lib/notify";
import { applicationSchema } from "@/schemas/application";
import type { ActionResult } from "@/types";

export async function applyToJobAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const user = await requireRole("CANDIDATE");

  const parsed = applicationSchema.safeParse({
    jobId: formData.get("jobId"),
    resumeUrl: formData.get("resumeUrl"),
    coverLetter: formData.get("coverLetter"),
    portfolio: formData.get("portfolio"),
    linkedin: formData.get("linkedin"),
  });

  if (!parsed.success) {
    return { success: false, error: "Please fix the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const job = await prisma.job.findUnique({ where: { id: parsed.data.jobId } });
  if (!job || job.status !== "PUBLISHED") {
    return { success: false, error: "This job is no longer accepting applications." };
  }

  const existing = await prisma.application.findUnique({
    where: { candidateId_jobId: { candidateId: user.id, jobId: parsed.data.jobId } },
  });
  if (existing) {
    return { success: false, error: "You've already applied to this job." };
  }

  const application = await prisma.application.create({
    data: {
      candidateId: user.id,
      jobId: parsed.data.jobId,
      resumeUrl: parsed.data.resumeUrl,
      coverLetter: parsed.data.coverLetter || null,
      portfolio: parsed.data.portfolio || null,
      linkedin: parsed.data.linkedin || null,
    },
  });

  await notify({
    userId: user.id,
    type: "APPLICATION_SUBMITTED",
    title: "Application submitted",
    message: `Your application for ${job.title} was submitted successfully.`,
    link: "/candidate/applications",
  });

  await notify({
    userId: job.recruiterId,
    type: "NEW_APPLICATION",
    title: "New applicant",
    message: `${user.name} applied to ${job.title}.`,
    link: `/recruiter/applicants?job=${job.id}`,
  });

  revalidatePath("/candidate/applications");
  revalidatePath("/recruiter/applicants");
  return { success: true, data: { id: application.id } };
}

export async function applyToJobAndRedirect(formData: FormData) {
  const result = await applyToJobAction(formData);
  if (result.success) redirect("/candidate/applications?applied=1");
}
