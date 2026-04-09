"use client";

import Link from "next/link";
import { DeleteIcon, EditIcon, ViewIcon } from "@/components/icons";
import { User } from "@/lib/types";
import { formatDate } from "@/lib/utils";

type UserTableProps = {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
};

export function UserTable({ users, onEdit, onDelete }: UserTableProps) {
  return (
    <div className="fade-up overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-white">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-slate-50">
            <tr className="text-sm text-[var(--color-text-secondary)]">
              <th className="px-6 py-4 font-semibold">Name</th>
              <th className="px-6 py-4 font-semibold">Email</th>
              <th className="px-6 py-4 font-semibold">Role</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold">Created</th>
              <th className="px-6 py-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t border-[var(--color-border)] text-sm">
                <td className="px-6 py-4">
                  <p className="font-semibold text-[var(--color-text-primary)]">{user.name}</p>
                </td>
                <td className="px-6 py-4 text-[var(--color-text-secondary)]">{user.email}</td>
                <td className="px-6 py-4">
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-primary)]">
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] ${
                      user.status === "active"
                        ? "bg-emerald-50 text-[var(--color-success)]"
                        : "bg-amber-50 text-[var(--color-warning)]"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-[var(--color-text-secondary)]">
                  {formatDate(user.createdAt)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/users/${user.id}`}
                      className="rounded-xl border border-[var(--color-border)] p-2 text-[var(--color-text-secondary)] transition hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)]"
                      aria-label={`View ${user.name}`}
                    >
                      <ViewIcon className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onEdit(user)}
                      className="rounded-xl border border-[var(--color-border)] p-2 text-[var(--color-text-secondary)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                      aria-label={`Edit ${user.name}`}
                    >
                      <EditIcon className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(user)}
                      className="rounded-xl border border-[var(--color-border)] p-2 text-[var(--color-text-secondary)] transition hover:border-[var(--color-error)] hover:text-[var(--color-error)]"
                      aria-label={`Delete ${user.name}`}
                    >
                      <DeleteIcon className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!users.length ? (
        <div className="px-6 py-12 text-center text-sm text-[var(--color-text-secondary)]">
          No users found for the current search and filter combination.
        </div>
      ) : null}
    </div>
  );
}
