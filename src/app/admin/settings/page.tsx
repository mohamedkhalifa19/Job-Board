import { requireRole } from "@/lib/auth";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/actions/auth";

export const metadata = { title: "Settings" };

export default async function AdminSettingsPage() {
  const user = await requireRole("ADMIN");

  return (
    <div className="flex max-w-xl flex-col gap-lg">
      <div>
        <h1 className="text-headline-lg">Settings</h1>
        <p className="text-body-md text-on-surface-variant">Manage your administrator account.</p>
      </div>

      <div className="surface-card flex flex-col gap-md p-lg">
        <div className="flex flex-col gap-xs">
          <Label>Name</Label>
          <Input value={user.name} disabled />
        </div>
        <div className="flex flex-col gap-xs">
          <Label>Email</Label>
          <Input value={user.email} disabled />
        </div>
        <div className="flex flex-col gap-xs">
          <Label>Role</Label>
          <Input value="Administrator" disabled />
        </div>
      </div>

      <form action={logoutAction}>
        <Button type="submit" variant="ghost" className="w-fit text-error hover:bg-error-container/40">
          Log out
        </Button>
      </form>
    </div>
  );
}
