import { prisma } from "@/lib/prisma";
import { dashboardPathForRole } from "@/lib/auth";
import { UserMenu } from "@/components/shared/user-menu";
import { NotificationBell } from "@/components/shared/notification-bell";
import type { User } from "@/generated/prisma";

export async function DashboardTopbar({ user }: { user: User }) {
  const [notifications, unreadCount] = await Promise.all([
    prisma.notification.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 10 }),
    prisma.notification.count({ where: { userId: user.id, isRead: false } }),
  ]);

  return (
    <div className="sticky top-0 z-20 hidden h-16 items-center justify-end gap-sm border-b border-slate-200 bg-white px-lg md:flex">
      <NotificationBell notifications={notifications} unreadCount={unreadCount} />
      <UserMenu name={user.name} email={user.email} dashboardHref={dashboardPathForRole(user.role)} />
    </div>
  );
}
