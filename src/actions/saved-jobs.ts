"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireRole, getCurrentUser } from "@/lib/auth";
import type { ActionResult } from "@/types";

export async function toggleSaveJobAction(jobId: string): Promise<ActionResult<{ saved: boolean }>> {
  const user = await requireRole("CANDIDATE");

  const existing = await prisma.savedJob.findUnique({
    where: { candidateId_jobId: { candidateId: user.id, jobId } },
  });

  if (existing) {
    await prisma.savedJob.delete({ where: { id: existing.id } });
    revalidatePath("/candidate/saved-jobs");
    return { success: true, data: { saved: false } };
  }

  await prisma.savedJob.create({ data: { candidateId: user.id, jobId } });
  revalidatePath("/candidate/saved-jobs");
  return { success: true, data: { saved: true } };
}

/** Void-returning wrapper so this can be passed directly as a <form action>. */
export async function toggleSaveJobFormAction(jobId: string): Promise<void> {
  await toggleSaveJobAction(jobId);
}

export async function recordJobViewAction(jobId: string) {
  const user = await getCurrentUser();
  await prisma.jobView.create({ data: { jobId, userId: user?.id } });
}
