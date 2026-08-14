import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Building2, MapPin, Globe, Users, Briefcase } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { JobCard } from "@/components/jobs/job-card";
import { EmptyState } from "@/components/shared/state";

async function getCompany(slug: string) {
  return prisma.company.findUnique({
    where: { slug },
    include: {
      jobs: { where: { status: "PUBLISHED" }, orderBy: { createdAt: "desc" }, include: { company: true } },
    },
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const company = await getCompany(slug);
  if (!company) return { title: "Company not found" };
  return {
    title: company.name,
    description: company.description?.slice(0, 155) ?? `${company.name} on HireFlow`,
  };
}

export default async function CompanyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const company = await getCompany(slug);
  if (!company || company.status !== "APPROVED") notFound();

  return (
    <div className="content-container flex flex-col gap-xl py-xl">
      <div className="surface-card flex flex-col gap-md p-lg">
        <div className="flex items-center gap-md">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md bg-surface-container-low">
            <Building2 className="h-8 w-8 text-on-surface-variant" aria-hidden />
          </div>
          <div className="flex flex-col gap-xs">
            <h1 className="text-headline-lg">{company.name}</h1>
            {company.industry && <p className="text-body-sm text-on-surface-variant">{company.industry}</p>}
          </div>
        </div>

        {company.description && <p className="text-body-md text-on-surface-variant">{company.description}</p>}

        <div className="flex flex-wrap gap-lg text-body-sm text-on-surface-variant">
          {company.location && (
            <span className="flex items-center gap-xs">
              <MapPin className="h-4 w-4" /> {company.location}
            </span>
          )}
          {company.website && (
            <a href={company.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-xs text-secondary hover:underline">
              <Globe className="h-4 w-4" /> Website
            </a>
          )}
          {company.size && (
            <span className="flex items-center gap-xs">
              <Users className="h-4 w-4" /> {company.size} employees
            </span>
          )}
          <span className="flex items-center gap-xs">
            <Briefcase className="h-4 w-4" /> {company.jobs.length} open role{company.jobs.length === 1 ? "" : "s"}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-md">
        <h2 className="text-headline-md">Open roles</h2>
        {company.jobs.length === 0 ? (
          <EmptyState icon={Briefcase} title="No open roles right now" description="Check back later for new openings." />
        ) : (
          <div className="grid grid-cols-1 gap-md md:grid-cols-2">
            {company.jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
