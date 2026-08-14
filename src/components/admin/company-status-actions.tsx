"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { setCompanyStatusAction } from "@/actions/admin";
import type { CompanyStatus } from "@/generated/prisma";

export function CompanyStatusActions({ companyId, status }: { companyId: string; status: CompanyStatus }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function setStatus(next: CompanyStatus) {
    startTransition(async () => {
      const result = await setCompanyStatusAction(companyId, next);
      if (!result.success) toast.error(result.error);
      else {
        toast.success("Company updated.");
        router.refresh();
      }
    });
  }

  return (
    <div className="flex gap-xs">
      {status !== "APPROVED" && (
        <Button size="sm" variant="secondary" disabled={pending} onClick={() => setStatus("APPROVED")}>
          Approve
        </Button>
      )}
      {status !== "DISABLED" && (
        <Button size="sm" variant="ghost" disabled={pending} className="text-error hover:bg-error-container/40" onClick={() => setStatus("DISABLED")}>
          Disable
        </Button>
      )}
    </div>
  );
}
