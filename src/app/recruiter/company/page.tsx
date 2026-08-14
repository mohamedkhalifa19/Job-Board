import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { CompanyForm } from "@/components/recruiter/company-form";
import { CompanyLogoUploader } from "@/components/recruiter/company-logo-uploader";
import { CompanyStatusBadge } from "@/components/shared/status-badge";

export const metadata = { title: "Company" };

export default async function RecruiterCompanyPage() {
  const user = await requireRole("RECRUITER");
  const company = await prisma.company.findUnique({ where: { recruiterId: user.id } });

  return (
    <div className="flex max-w-2xl flex-col gap-lg">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-headline-lg">Company profile</h1>
          <p className="text-body-md text-on-surface-variant">
            This is shown publicly on your company page once approved.
          </p>
        </div>
        {company && <CompanyStatusBadge status={company.status} />}
      </div>

      {company && company.status === "PENDING" && (
        <p className="rounded-md border border-amber-200 bg-amber-50 px-md py-sm text-body-sm text-amber-700">
          Your company is pending admin approval. Jobs won&apos;t be visible publicly until it&apos;s approved.
        </p>
      )}

      {company && <CompanyLogoUploader logoUrl={company.logo} />}
      <CompanyForm company={company} />
    </div>
  );
}
