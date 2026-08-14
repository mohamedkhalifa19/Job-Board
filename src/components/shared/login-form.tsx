"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAction } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { ActionResult } from "@/types";

const initialState: ActionResult = { success: true, data: undefined };

export function LoginForm() {
  const [state, formAction, pending] = useActionState(async (_prev: ActionResult, formData: FormData) => {
    return loginAction(formData);
  }, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-md">
      {!state.success && (
        <p className="rounded-md border border-error/20 bg-error-container/40 px-md py-sm text-body-sm text-on-error-container">
          {state.error}
        </p>
      )}
      <div className="flex flex-col gap-xs">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" placeholder="you@company.com" required autoComplete="email" />
      </div>
      <div className="flex flex-col gap-xs">
        <div className="flex items-center justify-between">
          <Label htmlFor="password">Password</Label>
          <Link href="/forgot-password" className="text-body-sm text-secondary hover:underline">
            Forgot password?
          </Link>
        </div>
        <Input id="password" name="password" type="password" required autoComplete="current-password" />
      </div>
      <Button type="submit" size="lg" disabled={pending} className="mt-sm">
        {pending ? "Signing in..." : "Sign in"}
      </Button>
      <p className="text-center text-body-sm text-on-surface-variant">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-semibold text-primary hover:underline">
          Create one
        </Link>
      </p>
    </form>
  );
}
