import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { ProfileForm } from "@/components/candidate/profile-form";

export const metadata = { title: "My profile" };

export default async function CandidateProfilePage() {
  const user = await requireRole("CANDIDATE");
  const profile = await prisma.candidateProfile.findUnique({ where: { userId: user.id } });

  return (
    <div className="flex max-w-2xl flex-col gap-lg">
      <div>
        <h1 className="text-headline-lg">My profile</h1>
        <p className="text-body-md text-on-surface-variant">
          This information is shared with recruiters when you apply.
        </p>
      </div>
      <ProfileForm user={user} profile={profile} />
    </div>
  );
}
