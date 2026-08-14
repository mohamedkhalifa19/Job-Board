"use client";

import { useActionState } from "react";
import { updateCandidateProfileAction } from "@/actions/profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ActionResult } from "@/types";
import type { CandidateProfile, User } from "@/generated/prisma";

const initialState: ActionResult = { success: true, data: undefined };

export function ProfileForm({
  user,
  profile,
}: {
  user: User;
  profile: CandidateProfile | null;
}) {
  const [state, formAction, pending] = useActionState(async (_prev: ActionResult, formData: FormData) => {
    return updateCandidateProfileAction(formData);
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
          Profile updated.
        </p>
      )}

      <div className="grid grid-cols-1 gap-md md:grid-cols-2">
        <div className="flex flex-col gap-xs">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" defaultValue={user.name} required />
        </div>
        <div className="flex flex-col gap-xs">
          <Label htmlFor="headline">Headline</Label>
          <Input id="headline" name="headline" defaultValue={profile?.headline ?? ""} placeholder="Senior Frontend Engineer" />
        </div>
      </div>

      <div className="flex flex-col gap-xs">
        <Label htmlFor="bio">Bio</Label>
        <Textarea id="bio" name="bio" rows={4} defaultValue={profile?.bio ?? ""} placeholder="A short summary about you..." />
      </div>

      <div className="grid grid-cols-1 gap-md md:grid-cols-2">
        <div className="flex flex-col gap-xs">
          <Label htmlFor="location">Location</Label>
          <Input id="location" name="location" defaultValue={profile?.location ?? ""} placeholder="San Francisco, CA" />
        </div>
        <div className="flex flex-col gap-xs">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" defaultValue={profile?.phone ?? ""} placeholder="+1 555 000 0000" />
        </div>
      </div>

      <div className="flex flex-col gap-xs">
        <Label htmlFor="skills">Skills (comma separated)</Label>
        <Input id="skills" name="skills" defaultValue={profile?.skills.join(", ") ?? ""} placeholder="React, TypeScript, Node.js" />
      </div>

      <div className="grid grid-cols-1 gap-md md:grid-cols-2">
        <div className="flex flex-col gap-xs">
          <Label htmlFor="portfolio">Portfolio URL</Label>
          <Input id="portfolio" name="portfolio" type="url" defaultValue={profile?.portfolio ?? ""} placeholder="https://" />
        </div>
        <div className="flex flex-col gap-xs">
          <Label htmlFor="linkedin">LinkedIn URL</Label>
          <Input id="linkedin" name="linkedin" type="url" defaultValue={profile?.linkedin ?? ""} placeholder="https://linkedin.com/in/..." />
        </div>
      </div>

      <Button type="submit" size="lg" disabled={pending} className="w-fit">
        {pending ? "Saving..." : "Save profile"}
      </Button>
    </form>
  );
}
