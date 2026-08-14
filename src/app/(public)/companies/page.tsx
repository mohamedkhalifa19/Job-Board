import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { CompanyCard } from "@/components/companies/company-card";
import { EmptyState } from "@/components/shared/state";

export const metadata: Metadata = {
  title: "Companies",
  description: "Browse companies hiring on HireFlow.",
};

export default async function CompaniesPage() {
  const companies = await prisma.company.findMany({
    where: { status: "APPROVED" },
    include: { _count: { select: { jobs: { where: { status: "PUBLISHED" } } } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="content-container flex flex-col gap-lg py-xl">
      <div className="flex flex-col gap-xs">
        <h1 className="text-headline-lg">Companies hiring now</h1>
        <p className="text-body-md text-on-surface-variant">
          {companies.length} compan{companies.length === 1 ? "y" : "ies"}
        </p>
      </div>

      {companies.length === 0 ? (
        <EmptyState icon={Building2} title="No companies yet" description="Check back soon." />
      ) : (
        <div className="grid grid-cols-1 gap-md md:grid-cols-2 lg:grid-cols-3">
          {companies.map((company) => (
            <CompanyCard key={company.id} company={company} />
          ))}
        </div>
      )}
    </div>
  );
}
