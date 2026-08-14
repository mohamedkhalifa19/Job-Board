"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DashboardNavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export function DashboardSidebar({
  items,
  roleLabel,
}: {
  items: DashboardNavItem[];
  roleLabel: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav = (
    <nav className="flex flex-col gap-xs p-md">
      {items.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={cn(
              "relative flex items-center gap-sm rounded-md px-md py-sm text-body-sm font-medium transition-colors",
              active
                ? "bg-primary-fixed text-primary-fixed-on"
                : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface",
            )}
          >
            {active && <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-full bg-primary" aria-hidden />}
            <Icon className="h-4 w-4 shrink-0" aria-hidden />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-sidebar shrink-0 border-r border-slate-200 bg-surface-container-low md:block">
        <div className="sticky top-0 flex h-screen flex-col">
          <div className="flex h-16 items-center gap-sm border-b border-slate-200 px-md">
            <Link href="/" className="font-heading text-headline-md font-semibold text-primary">
              HireFlow
            </Link>
          </div>
          <p className="px-md pt-md text-label-sm uppercase tracking-wide text-on-surface-variant">{roleLabel}</p>
          {nav}
        </div>
      </aside>

      {/* Mobile top bar + drawer */}
      <div className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-md md:hidden">
        <Link href="/" className="font-heading text-headline-md font-semibold text-primary">
          HireFlow
        </Link>
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-surface-container-low"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85vw] bg-white shadow-level2">
            <div className="flex h-14 items-center justify-between border-b border-slate-200 px-md">
              <span className="font-heading text-headline-md font-semibold text-primary">HireFlow</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-surface-container-low">
                <X className="h-5 w-5" />
              </button>
            </div>
            {nav}
          </div>
        </div>
      )}
    </>
  );
}
