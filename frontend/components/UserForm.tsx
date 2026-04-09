"use client";

import { useState } from "react";
import { User, UserFormValues } from "@/lib/types";

type UserFormProps = {
  mode: "create" | "edit";
  initialValues?: User | null;
  onSubmit: (values: UserFormValues) => Promise<void>;
  onCancel?: () => void;
};

export function UserForm({ mode, initialValues, onSubmit, onCancel }: UserFormProps) {
  const [values, setValues] = useState<UserFormValues>({
    name: initialValues?.name ?? "",
    email: initialValues?.email ?? "",
    password: initialValues?.password ?? "",
    role: initialValues?.role ?? "user",
    status: initialValues?.status ?? "active",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  function update<K extends keyof UserFormValues>(key: K, value: UserFormValues[K]) {
    setValues((current) => ({
      ...current,
      [key]: value,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await onSubmit(values);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Failed to save user.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-sm font-semibold text-[var(--color-text-secondary)]">Name</span>
          <input
            required
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder="Enter full name"
            className="rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-semibold text-[var(--color-text-secondary)]">Email</span>
          <input
            required
            type="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder="name@company.com"
            className="rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
          />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <label className="grid gap-2">
          <span className="text-sm font-semibold text-[var(--color-text-secondary)]">
            Password
          </span>
          <input
            required={mode === "create"}
            type="password"
            value={values.password}
            onChange={(event) => update("password", event.target.value)}
            placeholder={mode === "edit" ? "Leave blank to keep current" : "Create password"}
            className="rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-semibold text-[var(--color-text-secondary)]">Role</span>
          <select
            value={values.role}
            onChange={(event) => update("role", event.target.value as UserFormValues["role"])}
            className="rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
          >
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-semibold text-[var(--color-text-secondary)]">Status</span>
          <select
            value={values.status}
            onChange={(event) => update("status", event.target.value as UserFormValues["status"])}
            className="rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </label>
      </div>

      {error ? (
        <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-[var(--color-error)]">{error}</p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-2xl border border-[var(--color-border)] px-5 py-3 font-semibold text-[var(--color-text-secondary)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            Cancel
          </button>
        ) : null}
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-2xl bg-[var(--color-primary)] px-5 py-3 font-semibold text-white transition hover:bg-[var(--color-primary-dark)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Saving..." : mode === "create" ? "Create User" : "Update User"}
        </button>
      </div>
    </form>
  );
}
