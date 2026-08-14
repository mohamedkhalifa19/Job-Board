"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { setJobStatusAdminAction } from "@/actions/admin";
import type { JobStatus } from "@/generated/prisma";

export function AdminJobActions({ jobId, status }: { jobId: string; status: JobStatus }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function setStatus(next: "PUBLISHED" | "REMOVED" | "CLOSED") {
    startTransition(async () => {
      const result = await setJobStatusAdminAction(jobId, next);
      if (!result.success) toast.error(result.error);
      else {
        toast.success("Job updated.");
        router.refresh();
      }
    });
  }

  return (
    <div className="flex gap-xs">
      {status !== "PUBLISHED" && status !== "REMOVED" && (
        <Button size="sm" variant="secondary" disabled={pending} onClick={() => setStatus("PUBLISHED")}>
          Approve
        </Button>
      )}
      {status !== "REMOVED" && (
        <Button size="sm" variant="ghost" disabled={pending} className="text-error hover:bg-error-container/40" onClick={() => setStatus("REMOVED")}>
          Remove
        </Button>
      )}
    </div>
  );
}
