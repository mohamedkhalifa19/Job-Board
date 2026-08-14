import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { JobCard } from "@/components/jobs/job-card";
import { CompanyCard } from "@/components/companies/company-card";

export default async function HomePage() {
  const [featuredJobs, featuredCompanies, jobCount, companyCount] = await Promise.all([
    prisma.job.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { createdAt: "desc" },
      take: 6,
      include: { company: true },
    }),
    prisma.company.findMany({
      where: { status: "APPROVED" },
      orderBy: { createdAt: "desc" },
      take: 3,
      include: { _count: { select: { jobs: { where: { status: "PUBLISHED" } } } } },
    }),
    prisma.job.count({ where: { status: "PUBLISHED" } }),
    prisma.company.count({ where: { status: "APPROVED" } }),
  ]);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="border-b border-slate-200 bg-surface-container-low">
        <div className="content-container flex flex-col items-center gap-lg py-3xl text-center">
          <span className="rounded-full bg-primary-fixed px-md py-xs text-label-sm uppercase tracking-wide text-primary-fixed-on-variant">
            {jobCount}+ open roles
          </span>
          <h1 className="max-w-3xl text-display-lg-mobile md:text-display-lg">
            Hiring, built for clarity.
          </h1>
          <p className="max-w-xl text-body-lg text-on-surface-variant">
            HireFlow connects candidates, recruiters, and companies with a modern,
            focused hiring workflow.
          </p>

          <form action="/jobs" className="flex w-full max-w-xl flex-col gap-sm rounded-xl border border-slate-200 bg-white p-sm shadow-level1 md:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-md top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-variant" />
              <input
                name="query"
                placeholder="Job title, keyword, or company"
                className="h-11 w-full rounded-md border-0 pl-2xl text-body-md outline-none placeholder:text-on-surface-variant/60"
              />
            </div>
            <Button type="submit" size="lg">Search jobs</Button>
          </form>

          <div className="flex gap-lg text-body-sm text-on-surface-variant">
            <span>{jobCount} open roles</span>
            <span>{companyCount} companies</span>
          </div>
        </div>
      </section>

      {/* Featured jobs */}
      <section className="content-container flex flex-col gap-lg py-3xl">
        <div className="flex items-center justify-between">
          <h2 className="text-headline-lg">Latest roles</h2>
          <Link href="/jobs" className="flex items-center gap-xs text-body-sm font-medium text-secondary hover:underline">
            View all jobs <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {featuredJobs.length === 0 ? (
          <p className="text-body-md text-on-surface-variant">No jobs posted yet — check back soon.</p>
        ) : (
          <div className="grid grid-cols-1 gap-md md:grid-cols-2 lg:grid-cols-3">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </section>

      {/* Featured companies */}
      {featuredCompanies.length > 0 && (
        <section className="border-t border-slate-200 bg-surface-container-low">
          <div className="content-container flex flex-col gap-lg py-3xl">
            <div className="flex items-center justify-between">
              <h2 className="text-headline-lg">Companies hiring now</h2>
              <Link href="/companies" className="flex items-center gap-xs text-body-sm font-medium text-secondary hover:underline">
                View all companies <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-md md:grid-cols-3">
              {featuredCompanies.map((company) => (
                <CompanyCard key={company.id} company={company} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="content-container flex flex-col items-center gap-md py-3xl text-center">
        <h2 className="text-headline-lg">Hiring for your team?</h2>
        <p className="max-w-md text-body-md text-on-surface-variant">
          Post a job and start reviewing applicants in minutes.
        </p>
        <Button asChild size="lg">
          <Link href="/register">Post a job</Link>
        </Button>
      </section>
    </div>
  );
}
