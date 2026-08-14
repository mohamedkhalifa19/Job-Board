import Link from "next/link";
import { Building2, MapPin, Briefcase } from "lucide-react";
import type { Company } from "@/generated/prisma";

export function CompanyCard({ company }: { company: Company & { _count: { jobs: number } } }) {
  return (
    <Link href={`/companies/${company.slug}`} className="surface-card surface-card-hover flex flex-col gap-md p-lg">
      <div className="flex items-center gap-md">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-surface-container-low">
          <Building2 className="h-7 w-7 text-on-surface-variant" aria-hidden />
        </div>
        <div className="flex flex-col gap-xs">
          <h3 className="text-headline-md leading-tight">{company.name}</h3>
          {company.industry && (
            <p className="text-body-sm text-on-surface-variant">{company.industry}</p>
          )}
        </div>
      </div>
      {company.description && (
        <p className="line-clamp-2 text-body-sm text-on-surface-variant">{company.description}</p>
      )}
      <div className="flex flex-wrap items-center gap-md text-body-sm text-on-surface-variant">
        {company.location && (
          <span className="flex items-center gap-xs">
            <MapPin className="h-4 w-4" aria-hidden />
            {company.location}
          </span>
        )}
        <span className="flex items-center gap-xs">
          <Briefcase className="h-4 w-4" aria-hidden />
          {company._count.jobs} open role{company._count.jobs === 1 ? "" : "s"}
        </span>
      </div>
    </Link>
  );
}
