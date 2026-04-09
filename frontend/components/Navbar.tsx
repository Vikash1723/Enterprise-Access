"use client";

import { useRouter } from "next/navigation";
import { LogoutIcon, SearchIcon, ShieldIcon } from "@/components/icons";
import { useAuth } from "@/context/auth-context";
import { getInitials } from "@/lib/utils";

export function Navbar() {
  const router = useRouter();
  const { auth, logout } = useAuth();

  return (
    <header className="card fade-up flex flex-col gap-4 rounded-[28px] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-secondary)]">
          Workspace
        </p>
        <h1 className="section-title mt-1 text-2xl font-bold text-[var(--color-text-primary)]">
          Team operations dashboard
        </h1>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-text-secondary)]">
          <SearchIcon className="h-4 w-4" />
          <span>Secure admin workspace</span>
        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-[var(--color-dark)] px-4 py-3 text-white">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 font-display text-sm font-bold">
            {getInitials(auth?.user.name ?? "AA")}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{auth?.user.name ?? "Admin User"}</p>
            <p className="flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-slate-300">
              <ShieldIcon className="h-3.5 w-3.5" />
              {auth?.user.role ?? "admin"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              router.push("/login");
            }}
            className="rounded-xl border border-white/10 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
            aria-label="Logout"
          >
            <LogoutIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
