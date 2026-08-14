"use client";

import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ApplicantJobFilter({
  jobs,
  value,
}: {
  jobs: { id: string; title: string }[];
  value?: string;
}) {
  const router = useRouter();

  return (
    <Select
      value={value ?? "all"}
      onValueChange={(v) => router.push(v === "all" ? "/recruiter/applicants" : `/recruiter/applicants?job=${v}`)}
    >
      <SelectTrigger className="w-56">
        <SelectValue placeholder="All jobs" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All jobs</SelectItem>
        {jobs.map((job) => (
          <SelectItem key={job.id} value={job.id}>
            {job.title}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
