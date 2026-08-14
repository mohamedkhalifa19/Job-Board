import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { JobForm } from "@/components/recruiter/job-form";

export const metadata = { title: "New job" };

export default async function NewJobPage() {
  const user = await requireRole("RECRUITER");
  const company = await prisma.company.findUnique({ where: { recruiterId: user.id } });

  if (!company) redirect("/recruiter/company?next=/recruiter/jobs/new");

  return (
    <div className="flex max-w-3xl flex-col gap-lg">
      <div>
        <h1 className="text-headline-lg">Create a job</h1>
        <p className="text-body-md text-on-surface-variant">Jobs start as drafts — publish when you&apos;re ready.</p>
      </div>
      <JobForm companyId={company.id} />
    </div>
  );
}
