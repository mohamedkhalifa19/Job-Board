"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { uniqueSlug } from "@/lib/slug";
import { jobFormSchema } from "@/schemas/job";
import type { ActionResult } from "@/types";

async function assertOwnsJob(jobId: string, recruiterId: string) {
  const job = await prisma.job.findUnique({ where: { id: jobId } });
  if (!job || job.recruiterId !== recruiterId) {
    throw new Error("Job not found or you do not have access to it.");
  }
  return job;
}

export async function createJobAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const user = await requireRole("RECRUITER");

  const raw = Object.fromEntries(formData.entries());
  const parsed = jobFormSchema.safeParse({
    ...raw,
    responsibilities: formData.getAll("responsibilities").filter((v) => String(v).trim()),
    requirements: formData.getAll("requirements").filter((v) => String(v).trim()),
    qualifications: formData.getAll("qualifications").filter((v) => String(v).trim()),
    benefits: formData.getAll("benefits").filter((v) => String(v).trim()),
  });

  if (!parsed.success) {
    return { success: false, error: "Please fix the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const company = await prisma.company.findUnique({ where: { id: parsed.data.companyId } });
  if (!company || company.recruiterId !== user.id) {
    return { success: false, error: "Invalid company." };
  }

  const slug = await uniqueSlug("job", parsed.data.title);
  const { deadline, ...rest } = parsed.data;

  const job = await prisma.job.create({
    data: {
      ...rest,
      slug,
      recruiterId: user.id,
      deadline: deadline ? new Date(deadline) : null,
    },
  });

  revalidatePath("/recruiter/jobs");
  return { success: true, data: { id: job.id } };
}

export async function updateJobAction(jobId: string, formData: FormData): Promise<ActionResult> {
  const user = await requireRole("RECRUITER");
  await assertOwnsJob(jobId, user.id);

  const raw = Object.fromEntries(formData.entries());
  const parsed = jobFormSchema.safeParse({
    ...raw,
    responsibilities: formData.getAll("responsibilities").filter((v) => String(v).trim()),
    requirements: formData.getAll("requirements").filter((v) => String(v).trim()),
    qualifications: formData.getAll("qualifications").filter((v) => String(v).trim()),
    benefits: formData.getAll("benefits").filter((v) => String(v).trim()),
  });

  if (!parsed.success) {
    return { success: false, error: "Please fix the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const { deadline, ...rest } = parsed.data;

  await prisma.job.update({
    where: { id: jobId },
    data: { ...rest, deadline: deadline ? new Date(deadline) : null },
  });

  revalidatePath("/recruiter/jobs");
  revalidatePath(`/recruiter/jobs/${jobId}`);
  return { success: true, data: undefined };
}

export async function setJobStatusAction(
  jobId: string,
  status: "PUBLISHED" | "PAUSED" | "CLOSED" | "DRAFT",
): Promise<ActionResult> {
  const user = await requireRole("RECRUITER");
  await assertOwnsJob(jobId, user.id);

  await prisma.job.update({ where: { id: jobId }, data: { status } });
  revalidatePath("/recruiter/jobs");
  return { success: true, data: undefined };
}

export async function deleteJobAction(jobId: string): Promise<ActionResult> {
  const user = await requireRole("RECRUITER");
  await assertOwnsJob(jobId, user.id);

  await prisma.job.delete({ where: { id: jobId } });
  revalidatePath("/recruiter/jobs");
  return { success: true, data: undefined };
}

export async function duplicateJobAction(jobId: string): Promise<ActionResult<{ id: string }>> {
  const user = await requireRole("RECRUITER");
  const job = await assertOwnsJob(jobId, user.id);

  const slug = await uniqueSlug("job", `${job.title} copy`);
  const copy = await prisma.job.create({
    data: {
      title: `${job.title} (Copy)`,
      slug,
      description: job.description,
      responsibilities: job.responsibilities,
      requirements: job.requirements,
      qualifications: job.qualifications,
      benefits: job.benefits,
      salaryMin: job.salaryMin,
      salaryMax: job.salaryMax,
      currency: job.currency,
      location: job.location,
      workMode: job.workMode,
      employmentType: job.employmentType,
      experienceLevel: job.experienceLevel,
      industry: job.industry,
      status: "DRAFT",
      companyId: job.companyId,
      recruiterId: user.id,
    },
  });

  revalidatePath("/recruiter/jobs");
  return { success: true, data: { id: copy.id } };
}

export async function createJobAndRedirect(formData: FormData) {
  const result = await createJobAction(formData);
  if (result.success) redirect(`/recruiter/jobs/${result.data.id}`);
}
