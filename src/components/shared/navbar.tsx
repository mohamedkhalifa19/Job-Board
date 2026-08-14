import Link from "next/link";
import { getCurrentUser, dashboardPathForRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { UserMenu } from "@/components/shared/user-menu";
import { NotificationBell } from "@/components/shared/notification-bell";

const navLinks = [
  { href: "/jobs", label: "Find jobs" },
  { href: "/companies", label: "Companies" },
];

export async function Navbar() {
  const user = await getCurrentUser();
  const [notifications, unreadCount] = user
    ? await Promise.all([
        prisma.notification.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 10 }),
        prisma.notification.count({ where: { userId: user.id, isRead: false } }),
      ])
    : [[], 0];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="content-container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2xl">
          <Link href="/" className="font-heading text-headline-md font-semibold text-primary">
            HireFlow
          </Link>
          <nav className="hidden items-center gap-lg md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-body-sm font-medium text-on-surface-variant hover:text-on-surface"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {user ? (
          <div className="flex items-center gap-sm">
            <NotificationBell notifications={notifications} unreadCount={unreadCount} />
            <UserMenu name={user.name} email={user.email} dashboardHref={dashboardPathForRole(user.role)} />
          </div>
        ) : (
          <div className="flex items-center gap-sm">
            <Button asChild variant="ghost" size="sm">
              <Link href="/login">Sign in</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/register">Get started</Link>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
