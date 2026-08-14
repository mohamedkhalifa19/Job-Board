"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { registerAction } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { ActionResult } from "@/types";

const initialState: ActionResult = { success: true, data: undefined };

export function RegisterForm() {
  const [role, setRole] = useState<"CANDIDATE" | "RECRUITER">("CANDIDATE");
  const [state, formAction, pending] = useActionState(async (_prev: ActionResult, formData: FormData) => {
    return registerAction(formData);
  }, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-md">
      {!state.success && (
        <p className="rounded-md border border-error/20 bg-error-container/40 px-md py-sm text-body-sm text-on-error-container">
          {state.error}
        </p>
      )}

      <div className="flex flex-col gap-xs">
        <Label>I am a...</Label>
        <input type="hidden" name="role" value={role} />
        <div className="grid grid-cols-2 gap-sm">
          {(["CANDIDATE", "RECRUITER"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={cn(
                "rounded-md border px-md py-sm text-body-sm font-medium transition-colors",
                role === r
                  ? "border-primary bg-primary-fixed text-primary-fixed-on"
                  : "border-slate-200 bg-white text-on-surface-variant hover:bg-slate-50",
              )}
            >
              {r === "CANDIDATE" ? "Candidate" : "Recruiter"}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-xs">
        <Label htmlFor="name">Full name</Label>
        <Input id="name" name="name" placeholder="Jane Doe" required
          aria-invalid={!state.success && !!state.fieldErrors?.name}
        />
        {!state.success && state.fieldErrors?.name && (
          <p className="text-body-sm text-error">{state.fieldErrors.name[0]}</p>
        )}
      </div>

      <div className="flex flex-col gap-xs">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" placeholder="you@company.com" required autoComplete="email" />
        {!state.success && state.fieldErrors?.email && (
          <p className="text-body-sm text-error">{state.fieldErrors.email[0]}</p>
        )}
      </div>

      <div className="flex flex-col gap-xs">
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" required autoComplete="new-password" />
        {!state.success && state.fieldErrors?.password && (
          <p className="text-body-sm text-error">{state.fieldErrors.password[0]}</p>
        )}
      </div>

      <div className="flex flex-col gap-xs">
        <Label htmlFor="confirmPassword">Confirm password</Label>
        <Input id="confirmPassword" name="confirmPassword" type="password" required autoComplete="new-password" />
        {!state.success && state.fieldErrors?.confirmPassword && (
          <p className="text-body-sm text-error">{state.fieldErrors.confirmPassword[0]}</p>
        )}
      </div>

      <Button type="submit" size="lg" disabled={pending} className="mt-sm">
        {pending ? "Creating account..." : "Create account"}
      </Button>

      <p className="text-center text-body-sm text-on-surface-variant">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
