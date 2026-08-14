import {
  LayoutDashboard,
  FileText,
  Bookmark,
  Sparkles,
  User,
  FileUp,
  Settings,
} from "lucide-react";
import { requireRole } from "@/lib/auth";
import { DashboardSidebar, type DashboardNavItem } from "@/components/shared/dashboard-sidebar";
import { DashboardTopbar } from "@/components/shared/dashboard-topbar";

const navItems: DashboardNavItem[] = [
  { href: "/candidate/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/candidate/applications", label: "Applications", icon: FileText },
  { href: "/candidate/saved-jobs", label: "Saved jobs", icon: Bookmark },
  { href: "/candidate/recommended", label: "Recommended", icon: Sparkles },
  { href: "/candidate/profile", label: "Profile", icon: User },
  { href: "/candidate/resume", label: "Resume", icon: FileUp },
  { href: "/candidate/settings", label: "Settings", icon: Settings },
];

export default async function CandidateLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole("CANDIDATE");

  return (
    <div className="flex min-h-screen">
      <DashboardSidebar items={navItems} roleLabel="Candidate" />
      <div className="flex min-h-screen flex-1 flex-col bg-surface-container-lowest">
        <DashboardTopbar user={user} />
        <main className="flex-1 p-md md:p-xl">{children}</main>
      </div>
    </div>
  );
}
