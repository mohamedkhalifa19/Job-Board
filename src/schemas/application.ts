import { z } from "zod";

export const applicationSchema = z.object({
  jobId: z.string().min(1),
  resumeUrl: z.string().min(1, "Upload a resume to apply"),
  coverLetter: z.string().max(4000).optional(),
  portfolio: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  linkedin: z.string().url("Enter a valid URL").optional().or(z.literal("")),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;

export const applicationStatusSchema = z.object({
  applicationId: z.string().min(1),
  status: z.enum(["APPLIED", "REVIEWING", "SHORTLISTED", "INTERVIEW", "REJECTED", "HIRED"]),
});

export const candidateProfileSchema = z.object({
  name: z.string().min(2).max(100),
  headline: z.string().max(150).optional(),
  bio: z.string().max(2000).optional(),
  location: z.string().max(150).optional(),
  phone: z.string().max(30).optional(),
  skills: z.array(z.string()).default([]),
  portfolio: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  linkedin: z.string().url("Enter a valid URL").optional().or(z.literal("")),
});

export type CandidateProfileInput = z.infer<typeof candidateProfileSchema>;

export const companySchema = z.object({
  name: z.string().min(2, "Company name is required").max(150),
  description: z.string().max(4000).optional(),
  industry: z.string().max(100).optional(),
  location: z.string().max(150).optional(),
  website: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  size: z.string().max(50).optional(),
  benefits: z.array(z.string()).default([]),
  culture: z.string().max(2000).optional(),
});

export type CompanyInput = z.infer<typeof companySchema>;

export const interviewSchema = z.object({
  applicationId: z.string().min(1),
  scheduledAt: z.string().min(1, "Choose a date and time"),
  type: z.enum(["PHONE", "VIDEO", "ONSITE", "TECHNICAL"]),
  meetingUrl: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  notes: z.string().max(2000).optional(),
});

export type InterviewInput = z.infer<typeof interviewSchema>;

export const reportSchema = z.object({
  targetType: z.enum(["JOB", "COMPANY"]),
  jobId: z.string().optional(),
  companyId: z.string().optional(),
  reason: z.string().min(3, "Select a reason"),
  details: z.string().max(2000).optional(),
});

export type ReportInput = z.infer<typeof reportSchema>;
