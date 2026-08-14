import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { JobForm } from "@/components/recruiter/job-form";

export default async function EditJobPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireRole("RECRUITER");
  const { id } = await params;

  const job = await prisma.job.findUnique({ where: { id } });
  if (!job || job.recruiterId !== user.id) notFound();

  return (
    <div className="flex max-w-3xl flex-col gap-lg">
      <div>
        <h1 className="text-headline-lg">Edit job</h1>
        <p className="text-body-md text-on-surface-variant">{job.title}</p>
      </div>
      <JobForm job={job} companyId={job.companyId} />
    </div>
  );
}
