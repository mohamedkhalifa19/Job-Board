"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { markAllNotificationsReadAction, markNotificationReadAction } from "@/actions/notifications";
import type { Notification } from "@/generated/prisma";

export function NotificationBell({
  notifications,
  unreadCount,
}: {
  notifications: Notification[];
  unreadCount: number;
}) {
  const router = useRouter();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="relative" aria-label="Notifications">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-error px-[3px] text-[10px] font-semibold text-error-foreground">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <div className="flex items-center justify-between px-md py-xs">
          <DropdownMenuLabel className="p-0">Notifications</DropdownMenuLabel>
          {unreadCount > 0 && (
            <button
              className="text-label-sm font-medium text-secondary hover:underline"
              onClick={async () => {
                await markAllNotificationsReadAction();
                router.refresh();
              }}
            >
              Mark all read
            </button>
          )}
        </div>
        <DropdownMenuSeparator />
        {notifications.length === 0 ? (
          <p className="px-md py-lg text-center text-body-sm text-on-surface-variant">You&apos;re all caught up.</p>
        ) : (
          <div className="flex max-h-96 flex-col overflow-y-auto">
            {notifications.map((n) => (
              <Link
                key={n.id}
                href={n.link ?? "#"}
                onClick={async () => {
                  if (!n.isRead) await markNotificationReadAction(n.id);
                }}
                className={`flex flex-col gap-xs border-b border-slate-100 px-md py-sm last:border-0 hover:bg-surface-container-low ${!n.isRead ? "bg-primary-fixed/30" : ""}`}
              >
                <p className="text-body-sm font-medium">{n.title}</p>
                <p className="line-clamp-2 text-body-sm text-on-surface-variant">{n.message}</p>
                <p className="text-label-sm text-on-surface-variant">{formatDistanceToNow(n.createdAt, { addSuffix: true })}</p>
              </Link>
            ))}
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
