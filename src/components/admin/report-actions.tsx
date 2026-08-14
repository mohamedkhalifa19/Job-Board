"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { resolveReportAction } from "@/actions/admin";

export function ReportActions({ reportId }: { reportId: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function resolve(status: "RESOLVED" | "REJECTED") {
    startTransition(async () => {
      const result = await resolveReportAction(reportId, status);
      if (!result.success) toast.error(result.error);
      else {
        toast.success("Report updated.");
        router.refresh();
      }
    });
  }

  return (
    <div className="flex gap-xs">
      <Button size="sm" variant="secondary" disabled={pending} onClick={() => resolve("RESOLVED")}>
        Resolve
      </Button>
      <Button size="sm" variant="ghost" disabled={pending} onClick={() => resolve("REJECTED")}>
        Reject
      </Button>
    </div>
  );
}
