"use client";

import { useEffect, useState } from "react";
import { getDashboardStats } from "@/lib/api/dashboard";
import { DashboardStats } from "@/lib/types";
import { formatDate } from "@/lib/utils";

const statCards = [
  {
    key: "totalUsers",
    title: "Total Users",
    accent: "from-[var(--color-primary)] to-indigo-400",
  },
  {
    key: "activeUsers",
    title: "Active Users",
    accent: "from-[var(--color-success)] to-emerald-300",
  },
  {
    key: "inactiveUsers",
    title: "Inactive Users",
    accent: "from-[var(--color-warning)] to-amber-300",
  },
] as const;

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    getDashboardStats().then(setStats);
  }, []);

  return (
    <div className="grid gap-6">
      <section className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="card fade-up rounded-[32px] p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-secondary)]">
                Dashboard
              </p>
              <h2 className="section-title mt-3 text-3xl font-bold">
                Monitor user growth, access health, and recent onboarding activity.
              </h2>
            </div>
            <div className="rounded-[28px] bg-[var(--color-dark)] px-5 py-4 text-white">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">System state</p>
              <p className="mt-2 text-lg font-semibold">All services ready</p>
              <p className="mt-1 text-sm text-slate-300">Authentication and CRUD UI active</p>
            </div>
          </div>
        </div>

        <div className="card fade-up rounded-[32px] p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-secondary)]">
            Role Access
          </p>
          <div className="mt-5 grid gap-4">
            {stats?.roleBreakdown.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-semibold">{item.label}</span>
                  <span className="text-[var(--color-text-secondary)]">{item.value}</span>
                </div>
                <div className="h-3 rounded-full bg-slate-100">
                  <div
                    className={`h-3 rounded-full ${item.color}`}
                    style={{
                      width: `${stats.totalUsers ? (item.value / stats.totalUsers) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {statCards.map((card) => (
          <article key={card.key} className="card fade-up rounded-[28px] p-5">
            <div
              className={`mb-5 inline-flex rounded-2xl bg-gradient-to-br px-4 py-2 text-sm font-semibold text-white ${card.accent}`}
            >
              {card.title}
            </div>
            <p className="section-title text-4xl font-bold">
              {stats ? stats[card.key].toLocaleString() : "--"}
            </p>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              Live insights based on the current user records.
            </p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_0.95fr]">
        <div className="card fade-up rounded-[32px] p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-secondary)]">
            Activity
          </p>
          <h3 className="section-title mt-2 text-2xl font-bold">Recent registrations</h3>
          <div className="mt-6 grid gap-4">
            {stats?.recentRegistrations.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between rounded-3xl border border-[var(--color-border)] bg-slate-50 px-4 py-4"
              >
                <div>
                  <p className="font-semibold">{user.name}</p>
                  <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{user.email}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold capitalize text-[var(--color-primary)]">
                    {user.role}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[var(--color-text-secondary)]">
                    {formatDate(user.createdAt)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card fade-up rounded-[32px] p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-secondary)]">
            Highlights
          </p>
          <div className="mt-6 grid gap-4">
            <div className="rounded-[28px] bg-[var(--color-dark)] p-5 text-white">
              <p className="text-sm font-semibold text-slate-300">Authentication module</p>
              <p className="mt-2 text-2xl font-bold">JWT-ready flow</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Login, signup, logout, and profile fetch paths are structured for your backend APIs.
              </p>
            </div>
            <div className="rounded-[28px] border border-[var(--color-border)] bg-white p-5">
              <p className="text-sm font-semibold text-[var(--color-text-secondary)]">
                User management module
              </p>
              <p className="mt-2 text-2xl font-bold">Full CRUD interface</p>
              <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">
                Search, filters, create, edit, profile view, and delete are all included in the UI layer.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
