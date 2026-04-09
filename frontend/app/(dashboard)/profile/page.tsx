"use client";

import { useState } from "react";
import { useAuth } from "@/context/auth-context";

export default function ProfilePage() {
  const { auth } = useAuth();
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
  });
  const [message, setMessage] = useState("");

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <section className="card fade-up rounded-[32px] p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-secondary)]">
          Profile
        </p>
        <h2 className="section-title mt-3 text-3xl font-bold">Personal account overview</h2>

        <div className="mt-6 grid gap-4">
          <div className="rounded-[28px] bg-[var(--color-dark)] p-5 text-white">
            <p className="text-sm text-slate-300">Signed in as</p>
            <p className="mt-2 text-xl font-bold">{auth?.user.name}</p>
            <p className="mt-1 text-sm text-slate-300">{auth?.user.email}</p>
          </div>
          <div className="rounded-[28px] border border-[var(--color-border)] bg-slate-50 p-5">
            <p className="text-sm text-[var(--color-text-secondary)]">Role</p>
            <p className="mt-2 text-lg font-semibold capitalize">{auth?.user.role}</p>
          </div>
          <div className="rounded-[28px] border border-[var(--color-border)] bg-slate-50 p-5">
            <p className="text-sm text-[var(--color-text-secondary)]">Status</p>
            <p className="mt-2 text-lg font-semibold capitalize">{auth?.user.status}</p>
          </div>
        </div>
      </section>

      <section className="card fade-up rounded-[32px] p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-secondary)]">
          Security
        </p>
        <h3 className="section-title mt-3 text-2xl font-bold">Change password</h3>
        <form
          className="mt-6 grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            setMessage("Password change UI is ready. Connect this form to your backend update endpoint.");
            setPasswords({
              currentPassword: "",
              newPassword: "",
            });
          }}
        >
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-[var(--color-text-secondary)]">
              Current Password
            </span>
            <input
              type="password"
              value={passwords.currentPassword}
              onChange={(event) =>
                setPasswords((current) => ({ ...current, currentPassword: event.target.value }))
              }
              className="rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
            />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-[var(--color-text-secondary)]">
              New Password
            </span>
            <input
              type="password"
              value={passwords.newPassword}
              onChange={(event) =>
                setPasswords((current) => ({ ...current, newPassword: event.target.value }))
              }
              className="rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
            />
          </label>

          {message ? (
            <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-[var(--color-success)]">
              {message}
            </p>
          ) : null}

          <button
            type="submit"
            className="mt-2 rounded-2xl bg-[var(--color-primary)] px-5 py-3 font-semibold text-white transition hover:bg-[var(--color-primary-dark)]"
          >
            Update password
          </button>
        </form>
      </section>
    </div>
  );
}
