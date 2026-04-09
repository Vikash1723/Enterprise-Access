"use client";

import { getUsers } from "@/lib/api/users";
import { DashboardStats } from "@/lib/types";

export async function getDashboardStats(): Promise<DashboardStats> {
  const users = await getUsers();
  const activeUsers = users.filter((user) => user.status === "active").length;
  const inactiveUsers = users.filter((user) => user.status === "inactive").length;
  const admins = users.filter((user) => user.role === "admin").length;
  const members = users.filter((user) => user.role === "user").length;

  return {
    totalUsers: users.length,
    activeUsers,
    inactiveUsers,
    recentRegistrations: [...users]
      .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
      .slice(0, 5),
    roleBreakdown: [
      { label: "Admins", value: admins, color: "bg-[var(--color-primary)]" },
      { label: "Users", value: members, color: "bg-[var(--color-secondary)]" },
      { label: "Inactive", value: inactiveUsers, color: "bg-amber-400" },
    ],
  };
}
