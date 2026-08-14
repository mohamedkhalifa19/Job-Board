import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import type { UserRole } from "@/generated/prisma";

/** Returns the authenticated app user (Prisma record) or null. Safe to call
 * from any Server Component / action — does not redirect. */
export async function getCurrentUser() {
  const supabase = await createClient();
  const {
    data: { user: authUser },
  } = await supabase.auth.getUser();

  if (!authUser?.email) return null;

  const user = await prisma.user.findUnique({
    where: { email: authUser.email },
    include: { candidateProfile: true },
  });

  return user;
}

/** Requires a signed-in, active user. Redirects to /login otherwise. */
export async function requireUser() {
  const user = await getCurrentUser();
  if (!user || !user.isActive) redirect("/login");
  return user;
}

/** Requires a signed-in user with one of the given roles. Redirects to the
 * user's own dashboard (or /login) if the check fails — never silently
 * renders privileged content. */
export async function requireRole(roles: UserRole | UserRole[]) {
  const user = await requireUser();
  const allowed = Array.isArray(roles) ? roles : [roles];
  if (!allowed.includes(user.role)) {
    redirect(dashboardPathForRole(user.role));
  }
  return user;
}

export function dashboardPathForRole(role: UserRole) {
  switch (role) {
    case "ADMIN":
      return "/admin/dashboard";
    case "RECRUITER":
      return "/recruiter/dashboard";
    default:
      return "/candidate/dashboard";
  }
}
