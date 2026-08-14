import { prisma } from "@/lib/prisma";
import type { Prisma } from "@/generated/prisma";
import type { JobSearchInput } from "@/schemas/job";

const PAGE_SIZE = 12;

export async function searchJobs(params: JobSearchInput) {
  const where: Prisma.JobWhereInput = {
    status: "PUBLISHED",
  };

  if (params.query) {
    where.OR = [
      { title: { contains: params.query, mode: "insensitive" } },
      { description: { contains: params.query, mode: "insensitive" } },
      { company: { name: { contains: params.query, mode: "insensitive" } } },
    ];
  }
  if (params.location) {
    where.location = { contains: params.location, mode: "insensitive" };
  }
  if (params.workMode) {
    where.workMode = params.workMode as never;
  }
  if (params.employmentType) {
    where.employmentType = params.employmentType as never;
  }
  if (params.experienceLevel) {
    where.experienceLevel = params.experienceLevel as never;
  }
  if (params.industry) {
    where.industry = { contains: params.industry, mode: "insensitive" };
  }
  if (params.salaryMin) {
    where.salaryMax = { gte: params.salaryMin };
  }
  if (params.datePosted) {
    const dayMap: Record<string, number> = { "24h": 1, "7d": 7, "30d": 30 };
    const days = dayMap[params.datePosted];
    if (days) {
      where.createdAt = { gte: new Date(Date.now() - days * 24 * 60 * 60 * 1000) };
    }
  }

  const orderBy: Prisma.JobOrderByWithRelationInput =
    params.sort === "salary-high"
      ? { salaryMax: "desc" }
      : params.sort === "salary-low"
        ? { salaryMin: "asc" }
        : { createdAt: "desc" };

  const [jobs, total] = await Promise.all([
    prisma.job.findMany({
      where,
      orderBy,
      skip: (params.page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      include: { company: true },
    }),
    prisma.job.count({ where }),
  ]);

  return { jobs, total, pageSize: PAGE_SIZE, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}
