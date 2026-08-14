"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { uniqueSlug } from "@/lib/slug";
import { companySchema } from "@/schemas/application";
import type { ActionResult } from "@/types";

export async function upsertCompanyAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const user = await requireRole("RECRUITER");

  const parsed = companySchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    industry: formData.get("industry"),
    location: formData.get("location"),
    website: formData.get("website"),
    size: formData.get("size"),
    benefits: formData.getAll("benefits"),
    culture: formData.get("culture"),
  });

  if (!parsed.success) {
    return { success: false, error: "Please fix the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const existing = await prisma.company.findUnique({ where: { recruiterId: user.id } });

  if (existing) {
    await prisma.company.update({ where: { id: existing.id }, data: parsed.data });
    revalidatePath("/recruiter/company");
    return { success: true, data: { id: existing.id } };
  }

  const slug = await uniqueSlug("company", parsed.data.name);
  const company = await prisma.company.create({
    data: { ...parsed.data, slug, recruiterId: user.id, status: "PENDING" },
  });

  revalidatePath("/recruiter/company");
  return { success: true, data: { id: company.id } };
}

export async function updateCompanyLogoAction(logoUrl: string): Promise<ActionResult> {
  const user = await requireRole("RECRUITER");
  const company = await prisma.company.findUnique({ where: { recruiterId: user.id } });
  if (!company) return { success: false, error: "Create your company profile first." };

  await prisma.company.update({ where: { id: company.id }, data: { logo: logoUrl } });
  revalidatePath("/recruiter/company");
  return { success: true, data: undefined };
}
