import { z } from "zod";

export const jobFormSchema = z.object({
  title: z.string().min(3, "Title is required").max(150),
  description: z.string().min(50, "Description should be at least 50 characters"),
  responsibilities: z.array(z.string().min(1)).min(1, "Add at least one responsibility"),
  requirements: z.array(z.string().min(1)).min(1, "Add at least one requirement"),
  qualifications: z.array(z.string().min(1)).default([]),
  benefits: z.array(z.string().min(1)).default([]),
  salaryMin: z.coerce.number().int().nonnegative().optional(),
  salaryMax: z.coerce.number().int().nonnegative().optional(),
  currency: z.string().default("USD"),
  location: z.string().min(2, "Location is required"),
  workMode: z.enum(["REMOTE", "HYBRID", "ONSITE"]),
  employmentType: z.enum(["FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP", "TEMPORARY"]),
  experienceLevel: z.enum(["ENTRY", "MID", "SENIOR", "LEAD", "EXECUTIVE"]),
  industry: z.string().optional(),
  deadline: z.string().optional(),
  companyId: z.string().min(1, "Select a company"),
  status: z.enum(["DRAFT", "PUBLISHED", "PAUSED", "CLOSED"]).default("DRAFT"),
}).refine(
  (data) => !data.salaryMin || !data.salaryMax || data.salaryMin <= data.salaryMax,
  { message: "Minimum salary must be less than maximum", path: ["salaryMax"] },
);

export type JobFormInput = z.infer<typeof jobFormSchema>;

export const jobSearchSchema = z.object({
  query: z.string().optional(),
  location: z.string().optional(),
  workMode: z.string().optional(),
  employmentType: z.string().optional(),
  experienceLevel: z.string().optional(),
  industry: z.string().optional(),
  salaryMin: z.coerce.number().optional(),
  datePosted: z.string().optional(),
  sort: z.enum(["recent", "salary-high", "salary-low"]).default("recent"),
  page: z.coerce.number().int().positive().default(1),
});

export type JobSearchInput = z.infer<typeof jobSearchSchema>;
