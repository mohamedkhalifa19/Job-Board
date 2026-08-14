# HireFlow

A production job marketplace (candidates, recruiters, admins) built with Next.js App Router, TypeScript, Prisma, and Supabase.

## Status

All 9 phases from the original brief are implemented: project setup, database schema + seed data, auth/authorization, public site, candidate area, recruiter area, admin area, states/responsive/SEO/accessibility, and a lint/typecheck pass (see "Validation notes" below for one caveat).

## Stack

- Next.js 15.5 (App Router, Server Components/Actions)
- TypeScript (strict)
- Tailwind CSS + shadcn/ui primitives
- Prisma ORM + PostgreSQL (Supabase)
- Supabase Auth + Storage
- React Hook Form-free native forms + Zod validation
- Recharts, Lucide React

## Getting started

1. Create a Supabase project.
2. In the Supabase SQL editor, run `supabase/storage-setup.sql` to create the `avatars`, `company-logos`, and `resumes` storage buckets with the right policies.
3. Copy `.env.example` to `.env` and fill in:
   - `DATABASE_URL` / `DIRECT_URL` — from Supabase's Database settings (use the pooled connection for `DATABASE_URL`, the direct connection for `DIRECT_URL`)
   - `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` — from Supabase's API settings
   - `SUPABASE_SERVICE_ROLE_KEY` — same page (keep this secret, server-only)
4. Install and generate:
   ```bash
   npm install
   npm run db:generate
   npm run db:push
   npm run db:seed
   npm run dev
   ```
5. The seed script prints demo accounts. If `SUPABASE_SERVICE_ROLE_KEY` is set, it also creates matching Supabase Auth users automatically — log in with any seeded email and password `Password123!`.

## Demo accounts (after seeding)

| Role      | Email                    | Password       |
|-----------|---------------------------|----------------|
| Admin     | admin@hireflow.dev        | Password123!   |
| Recruiter | recruiter1@hireflow.dev   | Password123!   |
| Candidate | (see seed script output)  | Password123!   |

## Design system

`design.md` (provided) is the single source of truth for color, type, spacing, radius, elevation, and component styling. It's encoded directly in `tailwind.config.ts`.

- Headings: Geist (`font-heading`) · Body/UI: Inter (`font-body`)
- Semantic type scale: `text-display-lg`, `text-headline-lg`, `text-body-md`, `text-label-sm`, etc.
- Elevation: `.surface-card`, `shadow-level1`, `shadow-level2`
- Content max-width: `max-w-content` (1280px) · Dashboard sidebar: `w-sidebar` (280px)

## Project structure

```
src/
├── app/            # (public), (auth), candidate/, recruiter/, admin/ route groups
├── components/     # ui primitives + feature components by domain
├── actions/        # server actions (all mutations; authorization enforced here)
├── lib/            # supabase clients, prisma client, auth helpers, utils
├── schemas/        # zod validation (client + re-validated server-side)
├── types/          # shared TS types + label maps
└── generated/      # prisma client output (gitignored, created by `db:generate`)
prisma/
├── schema.prisma   # full data model
└── seed.ts         # realistic seed data + matching Supabase Auth users
supabase/
└── storage-setup.sql  # storage bucket + RLS policy setup (run once)
```

## What's implemented

- **Auth**: Supabase-backed sign up (candidate/recruiter), login, logout, forgot/reset password, middleware-enforced route protection, server-side role checks in every layout (`requireRole`).
- **Public site**: homepage, `/jobs` search with URL-synced filters (keyword, location, work mode, type, experience, date posted, sort) + pagination, job detail with SEO metadata + JobPosting JSON-LD + sticky mobile apply bar, `/companies` listing + detail.
- **Candidate**: dashboard (stats, recent applications, recommendations), application tracker with status timeline and tabs, saved jobs, recommended jobs (skill-matched), profile editor, resume upload (Supabase Storage, signed URLs), settings, avatar upload.
- **Recruiter**: dashboard with Recharts (applications over time, status breakdown), full job CRUD (create/edit/publish/pause/close/duplicate/delete with confirm dialogs), applicant management (status updates, interview scheduling), company profile + logo upload, analytics (views, conversion rate, per-job funnel).
- **Admin**: platform dashboard, user management (search/filter/disable), company approval workflow, job moderation, read-only applications overview, report moderation (resolve/reject).
- **Cross-cutting**: notifications (created on application submit, status change, interview scheduled, admin actions; bell dropdown with mark-as-read), file uploads with type/size validation, loading skeletons, empty/error states, 404 + global error boundary, responsive layouts (mobile drawer nav, sticky apply bar, stacked table→card `DataTable`), duplicate-application prevention (DB unique constraint + action check).

## Validation notes

- `npx next lint` passes clean (0 warnings/errors) across all ~125 source files.
- Full `tsc --noEmit` and `next build` could **not** be run in the sandbox this was built in, because `prisma generate` needs to download engine binaries from `binaries.prisma.sh`, which that sandbox's network allowlist blocks. I typechecked everything against a hand-written stub of the generated Prisma types instead and fixed every real error that surfaced (form-action typing, a `URLSearchParams` type mismatch, a couple of seed-script typing issues). The stub itself is **not** included in this delivery.
- Before deploying, run this yourself as the final check (this is Phase 9 from the original brief):
  ```bash
  npm install
  npm run db:generate
  npm run build
  ```
  This will produce the real Prisma types and may surface a small number of additional errors my stub couldn't model exactly (e.g. precise `WhereInput` shapes) — they should be quick fixes given the codebase already passes lint and my manual type review.
