import { FileText } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { ApplicationCard } from "@/components/applications/application-card";
import { EmptyState } from "@/components/shared/state";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import type { ApplicationStatus } from "@/generated/prisma";

export const metadata = { title: "My applications" };

const tabs: { value: string; label: string; statuses?: ApplicationStatus[] }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active", statuses: ["APPLIED", "REVIEWING", "SHORTLISTED", "INTERVIEW"] },
  { value: "hired", label: "Hired", statuses: ["HIRED"] },
  { value: "rejected", label: "Rejected", statuses: ["REJECTED"] },
];

export default async function CandidateApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ applied?: string }>;
}) {
  const user = await requireRole("CANDIDATE");
  const { applied } = await searchParams;

  const applications = await prisma.application.findMany({
    where: { candidateId: user.id },
    orderBy: { appliedAt: "desc" },
    include: { job: { include: { company: true } } },
  });

  return (
    <div className="flex flex-col gap-lg">
      <div>
        <h1 className="text-headline-lg">My applications</h1>
        <p className="text-body-md text-on-surface-variant">Track the status of every job you&apos;ve applied to.</p>
      </div>

      {applied === "1" && (
        <p className="rounded-md border border-emerald-200 bg-emerald-50 px-md py-sm text-body-sm text-emerald-700">
          Your application was submitted successfully.
        </p>
      )}

      <Tabs defaultValue="all">
        <TabsList>
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => {
          const filtered = tab.statuses
            ? applications.filter((a) => tab.statuses!.includes(a.status))
            : applications;

          return (
            <TabsContent key={tab.value} value={tab.value} className="flex flex-col gap-md pt-md">
              {filtered.length === 0 ? (
                <EmptyState icon={FileText} title="No applications here" description="Nothing to show in this view yet." />
              ) : (
                filtered.map((app) => <ApplicationCard key={app.id} application={app} />)
              )}
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
