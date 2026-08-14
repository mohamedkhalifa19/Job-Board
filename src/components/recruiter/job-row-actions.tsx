"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { setJobStatusAction, deleteJobAction, duplicateJobAction } from "@/actions/jobs";
import type { JobStatus } from "@/generated/prisma";

export function JobRowActions({ jobId, status }: { jobId: string; status: JobStatus }) {
  const router = useRouter();

  async function handleStatus(next: "PUBLISHED" | "PAUSED" | "CLOSED" | "DRAFT") {
    const result = await setJobStatusAction(jobId, next);
    if (!result.success) toast.error(result.error);
    else {
      toast.success("Job updated.");
      router.refresh();
    }
  }

  async function handleDuplicate() {
    const result = await duplicateJobAction(jobId);
    if (!result.success) toast.error(result.error);
    else {
      toast.success("Job duplicated as a draft.");
      router.refresh();
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" aria-label="Job actions">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {status === "DRAFT" && <DropdownMenuItem onClick={() => handleStatus("PUBLISHED")}>Publish</DropdownMenuItem>}
        {status === "PUBLISHED" && <DropdownMenuItem onClick={() => handleStatus("PAUSED")}>Pause</DropdownMenuItem>}
        {status === "PAUSED" && <DropdownMenuItem onClick={() => handleStatus("PUBLISHED")}>Resume</DropdownMenuItem>}
        {(status === "PUBLISHED" || status === "PAUSED") && (
          <DropdownMenuItem onClick={() => handleStatus("CLOSED")}>Close</DropdownMenuItem>
        )}
        <DropdownMenuItem onClick={handleDuplicate}>Duplicate</DropdownMenuItem>
        <DropdownMenuSeparator />
        <ConfirmDialog
          trigger={
            <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-error focus:text-error">
              Delete
            </DropdownMenuItem>
          }
          title="Delete this job?"
          description="This permanently removes the job and all of its applications. This cannot be undone."
          confirmLabel="Delete job"
          onConfirm={async () => {
            const result = await deleteJobAction(jobId);
            if (!result.success) toast.error(result.error);
            else {
              toast.success("Job deleted.");
              router.refresh();
            }
          }}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
