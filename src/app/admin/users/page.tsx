import { Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { EmptyState } from "@/components/shared/state";
import { Badge } from "@/components/ui/badge";
import { UserActiveToggle } from "@/components/admin/user-active-toggle";
import { AdminSearchForm } from "@/components/admin/search-form";
import { format } from "date-fns";
import type { User } from "@/generated/prisma";

export const metadata = { title: "Users" };

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; role?: string }>;
}) {
  await requireRole("ADMIN");
  const { q, role } = await searchParams;

  const users = await prisma.user.findMany({
    where: {
      ...(q ? { OR: [{ name: { contains: q, mode: "insensitive" } }, { email: { contains: q, mode: "insensitive" } }] } : {}),
      ...(role && role !== "all" ? { role: role as User["role"] } : {}),
    },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  const columns: DataTableColumn<User>[] = [
    { key: "name", header: "Name", render: (u) => <span className="font-medium">{u.name}</span>, hideLabelOnMobile: true },
    { key: "email", header: "Email", render: (u) => u.email },
    { key: "role", header: "Role", render: (u) => <Badge variant="neutral">{u.role}</Badge> },
    { key: "status", header: "Status", render: (u) => <Badge variant={u.isActive ? "emerald" : "rose"}>{u.isActive ? "Active" : "Disabled"}</Badge> },
    { key: "joined", header: "Joined", render: (u) => format(u.createdAt, "MMM d, yyyy") },
    { key: "actions", header: "", render: (u) => <UserActiveToggle userId={u.id} isActive={u.isActive} /> },
  ];

  return (
    <div className="flex flex-col gap-lg">
      <div>
        <h1 className="text-headline-lg">Users</h1>
        <p className="text-body-md text-on-surface-variant">{users.length} user{users.length === 1 ? "" : "s"}</p>
      </div>

      <AdminSearchForm
        placeholder="Search by name or email"
        selectName="role"
        selectPlaceholder="All roles"
        selectOptions={{ CANDIDATE: "Candidate", RECRUITER: "Recruiter", ADMIN: "Admin" }}
      />

      {users.length === 0 ? (
        <EmptyState icon={Users} title="No users found" description="Try a different search." />
      ) : (
        <DataTable columns={columns} rows={users} rowKey={(u) => u.id} />
      )}
    </div>
  );
}
