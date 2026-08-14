"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import { applicationStatusLabels } from "@/types";
import type { ApplicationStatus } from "@/generated/prisma";

const statusColors: Record<string, string> = {
  APPLIED: "#0058be",
  REVIEWING: "#777587",
  SHORTLISTED: "#3525cd",
  INTERVIEW: "#f59e0b",
  HIRED: "#10b981",
  REJECTED: "#f43f5e",
};

export function ApplicationsOverTimeChart({ data }: { data: { date: string; applications: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ left: -20, right: 8, top: 8, bottom: 0 }}>
        <defs>
          <linearGradient id="applicationsFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3525cd" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#3525cd" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
        <XAxis dataKey="date" tick={{ fontSize: 12, fill: "#464555" }} axisLine={false} tickLine={false} />
        <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#464555" }} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={{ borderRadius: 8, borderColor: "#e2e8f0", fontSize: 13 }} />
        <Area type="monotone" dataKey="applications" stroke="#3525cd" strokeWidth={2} fill="url(#applicationsFill)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function ApplicationStatusChart({ data }: { data: { status: string; count: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ left: -20, right: 8, top: 8, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
        <XAxis
          dataKey="status"
          tickFormatter={(s: ApplicationStatus) => applicationStatusLabels[s]}
          tick={{ fontSize: 11, fill: "#464555" }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#464555" }} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={{ borderRadius: 8, borderColor: "#e2e8f0", fontSize: 13 }}
          formatter={(value: number) => [value, "Applications"]}
          labelFormatter={(label: ApplicationStatus) => applicationStatusLabels[label]}
        />
        <Bar dataKey="count" radius={[6, 6, 0, 0]}>
          {data.map((entry) => (
            <Cell key={entry.status} fill={statusColors[entry.status]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
