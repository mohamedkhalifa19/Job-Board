"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DynamicListInput } from "@/components/recruiter/dynamic-list-input";
import { createJobAction, updateJobAction } from "@/actions/jobs";
import { workModeLabels, employmentTypeLabels, experienceLevelLabels } from "@/types";
import type { ActionResult } from "@/types";
import type { Job } from "@/generated/prisma";

const initialState: ActionResult<{ id: string }> = { success: true, data: { id: "" } };

export function JobForm({
  job,
  companyId,
}: {
  job?: Job;
  companyId: string;
}) {
  const router = useRouter();

  const action = job ? updateJobAction.bind(null, job.id) : createJobAction;

  const [state, formAction, pending] = useActionState(async (_prev: ActionResult<{ id: string } | undefined>, formData: FormData) => {
    const result = await action(formData);
    if (result.success) {
      toast.success(job ? "Job updated." : "Job created as draft.");
      router.push(job ? `/recruiter/jobs/${job.id}` : "/recruiter/jobs");
    }
    return result;
  }, initialState as ActionResult<{ id: string } | undefined>);

  return (
    <form action={formAction} className="flex flex-col gap-lg">
      {!state.success && (
        <p className="rounded-md border border-error/20 bg-error-container/40 px-md py-sm text-body-sm text-on-error-container">
          {state.error}
        </p>
      )}

      <input type="hidden" name="companyId" value={companyId} />
      <input type="hidden" name="status" value={job?.status ?? "DRAFT"} />

      <div className="surface-card flex flex-col gap-md p-lg">
        <h2 className="text-headline-md">Basics</h2>
        <div className="flex flex-col gap-xs">
          <Label htmlFor="title">Job title</Label>
          <Input id="title" name="title" defaultValue={job?.title} required placeholder="Senior Frontend Engineer" />
        </div>
        <div className="flex flex-col gap-xs">
          <Label htmlFor="description">Description</Label>
          <Textarea id="description" name="description" rows={6} defaultValue={job?.description} required />
        </div>
        <div className="grid grid-cols-1 gap-md md:grid-cols-2">
          <div className="flex flex-col gap-xs">
            <Label htmlFor="location">Location</Label>
            <Input id="location" name="location" defaultValue={job?.location} required placeholder="Remote / New York, NY" />
          </div>
          <div className="flex flex-col gap-xs">
            <Label htmlFor="industry">Industry</Label>
            <Input id="industry" name="industry" defaultValue={job?.industry ?? ""} placeholder="Software" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-md md:grid-cols-3">
          <SelectField name="workMode" label="Work mode" defaultValue={job?.workMode ?? "ONSITE"} options={workModeLabels} />
          <SelectField name="employmentType" label="Employment type" defaultValue={job?.employmentType ?? "FULL_TIME"} options={employmentTypeLabels} />
          <SelectField name="experienceLevel" label="Experience level" defaultValue={job?.experienceLevel ?? "MID"} options={experienceLevelLabels} />
        </div>

        <div className="grid grid-cols-1 gap-md md:grid-cols-3">
          <div className="flex flex-col gap-xs">
            <Label htmlFor="salaryMin">Salary min</Label>
            <Input id="salaryMin" name="salaryMin" type="number" defaultValue={job?.salaryMin ?? ""} placeholder="90000" />
          </div>
          <div className="flex flex-col gap-xs">
            <Label htmlFor="salaryMax">Salary max</Label>
            <Input id="salaryMax" name="salaryMax" type="number" defaultValue={job?.salaryMax ?? ""} placeholder="130000" />
          </div>
          <div className="flex flex-col gap-xs">
            <Label htmlFor="deadline">Application deadline</Label>
            <Input
              id="deadline"
              name="deadline"
              type="date"
              defaultValue={job?.deadline ? new Date(job.deadline).toISOString().slice(0, 10) : ""}
            />
          </div>
        </div>
      </div>

      <div className="surface-card flex flex-col gap-lg p-lg">
        <h2 className="text-headline-md">Details</h2>
        <DynamicListInput name="responsibilities" label="Responsibilities" defaultValues={job?.responsibilities} placeholder="Own the frontend architecture..." />
        <DynamicListInput name="requirements" label="Requirements" defaultValues={job?.requirements} placeholder="5+ years of React experience" />
        <DynamicListInput name="qualifications" label="Qualifications" defaultValues={job?.qualifications} placeholder="BS in Computer Science or equivalent" />
        <DynamicListInput name="benefits" label="Benefits" defaultValues={job?.benefits} placeholder="Health insurance, 401k match" />
      </div>

      <div className="flex gap-sm">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Saving..." : job ? "Save changes" : "Create draft"}
        </Button>
      </div>
    </form>
  );
}

function SelectField<T extends string>({
  name,
  label,
  defaultValue,
  options,
}: {
  name: string;
  label: string;
  defaultValue: T;
  options: Record<string, string>;
}) {
  return (
    <div className="flex flex-col gap-xs">
      <Label>{label}</Label>
      <input type="hidden" name={name} defaultValue={defaultValue} id={`${name}-hidden`} />
      <Select
        defaultValue={defaultValue}
        onValueChange={(v) => {
          const el = document.getElementById(`${name}-hidden`) as HTMLInputElement | null;
          if (el) el.value = v;
        }}
      >
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(options).map(([value, l]) => (
            <SelectItem key={value} value={value}>
              {l}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
