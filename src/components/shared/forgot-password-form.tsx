"use client";

import { useActionState } from "react";
import Link from "next/link";
import { forgotPasswordAction } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { ActionResult } from "@/types";

const initialState: ActionResult = { success: true, data: undefined };

export function ForgotPasswordForm() {
  const [state, formAction, pending] = useActionState(async (_prev: ActionResult, formData: FormData) => {
    return forgotPasswordAction(formData);
  }, initialState);

  if (state.success && state !== initialState) {
    return (
      <div className="flex flex-col gap-md text-center">
        <p className="text-body-md">
          If an account exists for that email, we&apos;ve sent a password reset link.
        </p>
        <Link href="/login" className="text-body-sm font-semibold text-primary hover:underline">
          Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-md">
      <div className="flex flex-col gap-xs">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" placeholder="you@company.com" required autoComplete="email" />
      </div>
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Sending..." : "Send reset link"}
      </Button>
      <Link href="/login" className="text-center text-body-sm text-secondary hover:underline">
        Back to sign in
      </Link>
    </form>
  );
}
