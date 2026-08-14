import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AvatarUploader } from "@/components/shared/avatar-uploader";
import { logoutAction } from "@/actions/auth";

export const metadata = { title: "Settings" };

export default async function RecruiterSettingsPage() {
  const user = await requireRole("RECRUITER");

  return (
    <div className="flex max-w-xl flex-col gap-lg">
      <div>
        <h1 className="text-headline-lg">Settings</h1>
        <p className="text-body-md text-on-surface-variant">Manage your account details.</p>
      </div>

      <div className="surface-card flex items-center gap-md p-lg">
        <Avatar className="h-16 w-16">
          <AvatarImage src={user.avatar ?? undefined} alt={user.name} />
          <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <AvatarUploader />
      </div>

      <div className="surface-card flex flex-col gap-md p-lg">
        <div className="flex flex-col gap-xs">
          <Label>Email</Label>
          <Input value={user.email} disabled />
        </div>
        <div className="flex flex-col gap-xs">
          <Label>Role</Label>
          <Input value="Recruiter" disabled />
        </div>
      </div>

      <div className="surface-card flex flex-col gap-md p-lg">
        <div>
          <p className="text-body-md font-medium">Password</p>
          <p className="text-body-sm text-on-surface-variant">Reset your password via email.</p>
        </div>
        <Button asChild variant="secondary" className="w-fit">
          <Link href="/forgot-password">Reset password</Link>
        </Button>
      </div>

      <form action={logoutAction}>
        <Button type="submit" variant="ghost" className="w-fit text-error hover:bg-error-container/40">
          Log out
        </Button>
      </form>
    </div>
  );
}
