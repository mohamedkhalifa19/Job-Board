import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

const roleRoutePrefixes: Record<string, string> = {
  "/candidate": "candidate",
  "/recruiter": "recruiter",
  "/admin": "admin",
};

export async function middleware(request: NextRequest) {
  const { response, user } = await updateSession(request);
  const { pathname } = request.nextUrl;

  const matchedPrefix = Object.keys(roleRoutePrefixes).find((p) => pathname.startsWith(p));

  if (matchedPrefix) {
    if (!user) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Fine-grained role checks happen server-side in each layout via
    // requireRole(), since role isn't available on the Supabase auth
    // session itself (it lives in our Prisma User table). Middleware only
    // guarantees "signed in" — this keeps auth checks in one trusted place
    // instead of duplicating role logic at the edge.
  }

  if ((pathname === "/login" || pathname === "/register") && user) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
