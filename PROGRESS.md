# HireFlow build progress

Tracking against the phased plan in the original brief.

## ✅ Phase 1 — Project setup
- Next.js 16 (App Router) + TypeScript + Tailwind v4 scaffolded
- Full design token system in `src/app/globals.css`, derived directly from
  `design.md` (colors, typography scale, spacing, radius, elevation)
- Geist (headings) + Inter (body) wired via `next/font/google`
- Core UI primitives started: `Button`, `Badge`, `Input`, `Card`, `Toaster`
- Full route/folder architecture created per the brief (public, auth,
  candidate, recruiter, admin route groups + component/lib folders)

## ✅ Phase 2 — Database
- Complete Prisma schema (`prisma/schema.prisma`): User, CandidateProfile,
  Company, Job, Application, SavedJob, JobView, Notification, Interview,
  Report — with enums, indexes, unique constraints (incl. one-application-
  per-candidate-per-job), and cascade rules
- Seed script (`prisma/seed.ts`) with 1 admin, 6 recruiters/companies, 10
  candidates, 22 jobs, applications, saved jobs, interviews, notifications
- `.env.example` with DB + Supabase variables

**Note:** This sandbox's network is restricted to package registries, so
`prisma generate`/`db push` could not be executed here to verify against a
live database. Schema was hand-reviewed for correctness. Run
`npm run db:generate` and `npm run db:push` in your own environment against
a real Supabase Postgres instance.

## 🔜 Phase 3 — Authentication & authorization
Supabase client helpers are scaffolded (`src/lib/supabase/{client,server,middleware}.ts`)
and `src/middleware.ts` already protects `/candidate`, `/recruiter`,
`/admin` by role using `user.app_metadata.role`. Still needed: login/
register/forgot-password/reset-password pages + Server Actions, role
selection at signup, session-aware nav.

## 🔜 Phase 4 — Public site
Homepage, job listing + search/filter, job detail, company directory,
company profile pages.

## 🔜 Phase 5 — Candidate experience
Dashboard, applications tracker + timeline, saved jobs, recommended jobs,
profile editor, resume upload, settings.

## 🔜 Phase 6 — Recruiter experience
Dashboard + charts, job CRUD (draft/publish/pause/close/duplicate),
applicant management, company profile management.

## 🔜 Phase 7 — Interviews, notifications, admin
Interview scheduling, notification center, admin dashboard (users,
companies, jobs, applications, reports).

## 🔜 Phase 8 — Polish
Loading/error/empty states across the app, responsive pass, accessibility
audit, SEO metadata, performance pass.

## 🔜 Phase 9 — Verification
`npm run lint` / `npm run build` clean; manual QA against the brief's
final checklist.
