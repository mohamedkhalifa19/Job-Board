import { prisma } from "@/lib/prisma";

function baseSlugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

/** Generates a unique slug for the given model by appending -2, -3, ... on collision. */
export async function uniqueSlug(
  model: "job" | "company",
  input: string,
  excludeId?: string,
): Promise<string> {
  const base = baseSlugify(input) || "item";
  let slug = base;
  let counter = 2;

  while (true) {
    const existing =
      model === "job"
        ? await prisma.job.findUnique({ where: { slug } })
        : await prisma.company.findUnique({ where: { slug } });

    if (!existing || existing.id === excludeId) return slug;
    slug = `${base}-${counter}`;
    counter += 1;
  }
}
