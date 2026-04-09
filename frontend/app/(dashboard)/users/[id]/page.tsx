"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getUser } from "@/lib/api/users";
import { User } from "@/lib/types";
import { formatDate, getInitials } from "@/lib/utils";

export default function UserProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    params.then(({ id }) => {
      getUser(id).then(setUser);
    });
  }, [params]);

  return (
    <div className="grid gap-6">
      <section className="card fade-up rounded-[32px] p-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-[28px] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] font-display text-2xl font-bold text-white">
              {getInitials(user?.name ?? "U")}
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-secondary)]">
                User Profile
              </p>
              <h2 className="section-title mt-2 text-3xl font-bold">{user?.name ?? "Loading..."}</h2>
              <p className="mt-2 text-sm text-[var(--color-text-secondary)]">{user?.email}</p>
            </div>
          </div>

          <Link
            href="/users"
            className="rounded-2xl border border-[var(--color-border)] px-5 py-3 text-center font-semibold text-[var(--color-text-secondary)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            Back to users
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="card fade-up rounded-[28px] p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-secondary)]">
            Role
          </p>
          <p className="section-title mt-4 text-3xl font-bold capitalize">{user?.role ?? "--"}</p>
        </article>
        <article className="card fade-up rounded-[28px] p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-secondary)]">
            Status
          </p>
          <p className="section-title mt-4 text-3xl font-bold capitalize">{user?.status ?? "--"}</p>
        </article>
        <article className="card fade-up rounded-[28px] p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-secondary)]">
            Joined
          </p>
          <p className="section-title mt-4 text-3xl font-bold">
            {user ? formatDate(user.createdAt) : "--"}
          </p>
        </article>
      </section>

      <section className="card fade-up rounded-[32px] p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-secondary)]">
          Profile Info
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-[28px] border border-[var(--color-border)] bg-slate-50 p-5">
            <p className="text-sm text-[var(--color-text-secondary)]">Full Name</p>
            <p className="mt-2 text-lg font-semibold">{user?.name ?? "--"}</p>
          </div>
          <div className="rounded-[28px] border border-[var(--color-border)] bg-slate-50 p-5">
            <p className="text-sm text-[var(--color-text-secondary)]">Email</p>
            <p className="mt-2 text-lg font-semibold">{user?.email ?? "--"}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
