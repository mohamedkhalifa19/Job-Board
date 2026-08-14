import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { ResumeUploader } from "@/components/candidate/resume-uploader";

export const metadata = { title: "Resume" };

export default async function ResumePage() {
  const user = await requireRole("CANDIDATE");
  const profile = await prisma.candidateProfile.findUnique({ where: { userId: user.id } });

  return (
    <div className="flex max-w-xl flex-col gap-lg">
      <div>
        <h1 className="text-headline-lg">Resume</h1>
        <p className="text-body-md text-on-surface-variant">
          Keep your resume up to date — it&apos;s attached automatically when you apply.
        </p>
      </div>
      <ResumeUploader resumeUrl={profile?.resumeUrl ?? null} />
    </div>
  );
}
