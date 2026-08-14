"use client";

import { useActionState } from "react";
import { upsertCompanyAction } from "@/actions/companies";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DynamicListInput } from "@/components/recruiter/dynamic-list-input";
import type { ActionResult } from "@/types";
import type { Company } from "@/generated/prisma";

const initialState: ActionResult<{ id: string }> = { success: true, data: { id: "" } };

export function CompanyForm({ company }: { company: Company | null }) {
  const [state, formAction, pending] = useActionState(async (_prev: typeof initialState, formData: FormData) => {
    return upsertCompanyAction(formData);
  }, initialState);

  return (
    <form action={formAction} className="surface-card flex flex-col gap-md p-lg">
      {!state.success && (
        <p className="rounded-md border border-error/20 bg-error-container/40 px-md py-sm text-body-sm text-on-error-container">
          {state.error}
        </p>
      )}
      {state.success && state !== initialState && (
        <p className="rounded-md border border-emerald-200 bg-emerald-50 px-md py-sm text-body-sm text-emerald-700">
          Company profile saved.
        </p>
      )}

      <div className="flex flex-col gap-xs">
        <Label htmlFor="name">Company name</Label>
        <Input id="name" name="name" defaultValue={company?.name} required />
      </div>

      <div className="flex flex-col gap-xs">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" rows={4} defaultValue={company?.description ?? ""} />
      </div>

      <div className="grid grid-cols-1 gap-md md:grid-cols-2">
        <div className="flex flex-col gap-xs">
          <Label htmlFor="industry">Industry</Label>
          <Input id="industry" name="industry" defaultValue={company?.industry ?? ""} placeholder="Software" />
        </div>
        <div className="flex flex-col gap-xs">
          <Label htmlFor="location">Location</Label>
          <Input id="location" name="location" defaultValue={company?.location ?? ""} placeholder="San Francisco, CA" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-md md:grid-cols-2">
        <div className="flex flex-col gap-xs">
          <Label htmlFor="website">Website</Label>
          <Input id="website" name="website" type="url" defaultValue={company?.website ?? ""} placeholder="https://" />
        </div>
        <div className="flex flex-col gap-xs">
          <Label htmlFor="size">Company size</Label>
          <Input id="size" name="size" defaultValue={company?.size ?? ""} placeholder="51-200 employees" />
        </div>
      </div>

      <DynamicListInput name="benefits" label="Benefits" defaultValues={company?.benefits} placeholder="Health insurance" />

      <div className="flex flex-col gap-xs">
        <Label htmlFor="culture">Culture</Label>
        <Textarea id="culture" name="culture" rows={3} defaultValue={company?.culture ?? ""} />
      </div>

      <Button type="submit" size="lg" disabled={pending} className="w-fit">
        {pending ? "Saving..." : "Save company"}
      </Button>
    </form>
  );
}
