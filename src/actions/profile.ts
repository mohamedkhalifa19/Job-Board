"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireRole, requireUser } from "@/lib/auth";
import { candidateProfileSchema } from "@/schemas/application";
import type { ActionResult } from "@/types";

export async function updateCandidateProfileAction(formData: FormData): Promise<ActionResult> {
  const user = await requireRole("CANDIDATE");

  const parsed = candidateProfileSchema.safeParse({
    name: formData.get("name"),
    headline: formData.get("headline"),
    bio: formData.get("bio"),
    location: formData.get("location"),
    phone: formData.get("phone"),
    skills: (formData.get("skills") as string)?.split(",").map((s) => s.trim()).filter(Boolean) ?? [],
    portfolio: formData.get("portfolio"),
    linkedin: formData.get("linkedin"),
  });

  if (!parsed.success) {
    return { success: false, error: "Please fix the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const { name, ...profileData } = parsed.data;

  await prisma.$transaction([
    prisma.user.update({ where: { id: user.id }, data: { name } }),
    prisma.candidateProfile.upsert({
      where: { userId: user.id },
      create: { userId: user.id, ...profileData },
      update: profileData,
    }),
  ]);

  revalidatePath("/candidate/profile");
  return { success: true, data: undefined };
}

export async function updateCandidateResumeAction(resumeUrl: string): Promise<ActionResult> {
  const user = await requireRole("CANDIDATE");
  await prisma.candidateProfile.upsert({
    where: { userId: user.id },
    create: { userId: user.id, resumeUrl },
    update: { resumeUrl },
  });
  revalidatePath("/candidate/resume");
  revalidatePath("/candidate/profile");
  return { success: true, data: undefined };
}

export async function updateAvatarAction(avatarUrl: string): Promise<ActionResult> {
  const user = await requireUser();
  await prisma.user.update({ where: { id: user.id }, data: { avatar: avatarUrl } });
  revalidatePath("/", "layout");
  return { success: true, data: undefined };
}
