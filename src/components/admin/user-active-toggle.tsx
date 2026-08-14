"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { setUserActiveAction } from "@/actions/admin";

export function UserActiveToggle({ userId, isActive }: { userId: string; isActive: boolean }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <Button
      size="sm"
      variant={isActive ? "ghost" : "secondary"}
      disabled={pending}
      onClick={(e) => {
        e.stopPropagation();
        startTransition(async () => {
          const result = await setUserActiveAction(userId, !isActive);
          if (!result.success) toast.error(result.error);
          else {
            toast.success(isActive ? "User disabled." : "User enabled.");
            router.refresh();
          }
        });
      }}
      className={isActive ? "text-error hover:bg-error-container/40" : ""}
    >
      {isActive ? "Disable" : "Enable"}
    </Button>
  );
}
