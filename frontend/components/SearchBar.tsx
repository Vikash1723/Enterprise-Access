"use client";

import { SearchIcon } from "@/components/icons";
import { UserFilters, UserRole, UserStatus } from "@/lib/types";

type SearchBarProps = {
  filters: UserFilters;
  onChange: (filters: UserFilters) => void;
};

export function SearchBar({ filters, onChange }: SearchBarProps) {
  function update<K extends keyof UserFilters>(key: K, value: UserFilters[K]) {
    onChange({
      ...filters,
      [key]: value,
    });
  }

  return (
    <div className="fade-up grid gap-3 md:grid-cols-[1.6fr_0.7fr_0.7fr]">
      <label className="flex items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3">
        <SearchIcon className="h-4 w-4 text-[var(--color-text-secondary)]" />
        <input
          value={filters.query}
          onChange={(event) => update("query", event.target.value)}
          placeholder="Search by name or email"
          className="w-full border-none bg-transparent text-sm text-[var(--color-text-primary)] outline-none placeholder:text-[var(--color-text-secondary)]"
        />
      </label>

      <select
        value={filters.role}
        onChange={(event) => update("role", event.target.value as "all" | UserRole)}
        className="rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-text-primary)] outline-none"
      >
        <option value="all">All Roles</option>
        <option value="admin">Admin</option>
        <option value="user">User</option>
      </select>

      <select
        value={filters.status}
        onChange={(event) => update("status", event.target.value as "all" | UserStatus)}
        className="rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-text-primary)] outline-none"
      >
        <option value="all">All Status</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
    </div>
  );
}
