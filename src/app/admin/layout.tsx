import {
  LayoutDashboard,
  Users,
  Building2,
  Briefcase,
  FileText,
  Flag,
  Settings,
} from "lucide-react";
import { requireRole } from "@/lib/auth";
import { DashboardSidebar, type DashboardNavItem } from "@/components/shared/dashboard-sidebar";
import { DashboardTopbar } from "@/components/shared/dashboard-topbar";

const navItems: DashboardNavItem[] = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/companies", label: "Companies", icon: Building2 },
  { href: "/admin/jobs", label: "Jobs", icon: Briefcase },
  { href: "/admin/applications", label: "Applications", icon: FileText },
  { href: "/admin/reports", label: "Reports", icon: Flag },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole("ADMIN");

  return (
    <div className="flex min-h-screen">
      <DashboardSidebar items={navItems} roleLabel="Admin" />
      <div className="flex min-h-screen flex-1 flex-col bg-surface-container-lowest">
        <DashboardTopbar user={user} />
        <main className="flex-1 p-md md:p-xl">{children}</main>
      </div>
    </div>
  );
}
