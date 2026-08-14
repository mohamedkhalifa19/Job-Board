import {
  LayoutDashboard,
  Briefcase,
  Users,
  Building2,
  BarChart3,
  Settings,
} from "lucide-react";
import { requireRole } from "@/lib/auth";
import { DashboardSidebar, type DashboardNavItem } from "@/components/shared/dashboard-sidebar";
import { DashboardTopbar } from "@/components/shared/dashboard-topbar";

const navItems: DashboardNavItem[] = [
  { href: "/recruiter/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/recruiter/jobs", label: "Jobs", icon: Briefcase },
  { href: "/recruiter/applicants", label: "Applicants", icon: Users },
  { href: "/recruiter/company", label: "Company", icon: Building2 },
  { href: "/recruiter/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/recruiter/settings", label: "Settings", icon: Settings },
];

export default async function RecruiterLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole("RECRUITER");

  return (
    <div className="flex min-h-screen">
      <DashboardSidebar items={navItems} roleLabel="Recruiter" />
      <div className="flex min-h-screen flex-1 flex-col bg-surface-container-lowest">
        <DashboardTopbar user={user} />
        <main className="flex-1 p-md md:p-xl">{children}</main>
      </div>
    </div>
  );
}
