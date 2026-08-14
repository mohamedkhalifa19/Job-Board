"use client";

import { useTransition, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { CalendarPlus } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { updateApplicationStatusAction, scheduleInterviewAction } from "@/actions/interviews";
import { applicationStatusLabels } from "@/types";
import type { ApplicationStatus } from "@/generated/prisma";

export function ApplicantStatusSelect({
  applicationId,
  status,
}: {
  applicationId: string;
  status: ApplicationStatus;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function handleChange(next: string) {
    const fd = new FormData();
    fd.set("applicationId", applicationId);
    fd.set("status", next);
    startTransition(async () => {
      const result = await updateApplicationStatusAction(fd);
      if (!result.success) toast.error(result.error);
      else {
        toast.success("Status updated.");
        router.refresh();
      }
    });
  }

  return (
    <Select value={status} onValueChange={handleChange} disabled={pending}>
      <SelectTrigger className="w-40">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(applicationStatusLabels).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function ScheduleInterviewDialog({ applicationId }: { applicationId: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(formData: FormData) {
    setError(null);
    formData.set("applicationId", applicationId);
    startTransition(async () => {
      const result = await scheduleInterviewAction(formData);
      if (!result.success) {
        setError(result.error);
        return;
      }
      toast.success("Interview scheduled.");
      setOpen(false);
      router.refresh();
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary" size="sm">
          <CalendarPlus className="mr-xs h-4 w-4" /> Schedule interview
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Schedule interview</DialogTitle>
        </DialogHeader>
        <form action={handleSubmit} className="flex flex-col gap-md">
          {error && (
            <p className="rounded-md border border-error/20 bg-error-container/40 px-md py-sm text-body-sm text-on-error-container">
              {error}
            </p>
          )}
          <div className="flex flex-col gap-xs">
            <Label htmlFor="scheduledAt">Date & time</Label>
            <Input id="scheduledAt" name="scheduledAt" type="datetime-local" required />
          </div>
          <div className="flex flex-col gap-xs">
            <Label htmlFor="type">Interview type</Label>
            <Select name="type" defaultValue="VIDEO">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="PHONE">Phone</SelectItem>
                <SelectItem value="VIDEO">Video</SelectItem>
                <SelectItem value="ONSITE">Onsite</SelectItem>
                <SelectItem value="TECHNICAL">Technical</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-xs">
            <Label htmlFor="meetingUrl">Meeting URL (optional)</Label>
            <Input id="meetingUrl" name="meetingUrl" type="url" placeholder="https://" />
          </div>
          <div className="flex flex-col gap-xs">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea id="notes" name="notes" rows={3} />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={pending} className="w-full">
              {pending ? "Scheduling..." : "Schedule"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
