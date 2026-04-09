"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DashboardIcon, ProfileIcon, UsersIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: DashboardIcon },
  { href: "/users", label: "User Management", icon: UsersIcon },
  { href: "/profile", label: "Profile", icon: ProfileIcon },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="panel-grid hidden min-h-screen w-72 shrink-0 border-r border-white/70 bg-[var(--color-dark)] px-6 py-8 text-white lg:flex lg:flex-col">
      <div className="fade-up flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] font-display text-lg font-bold">
          A
        </div>
        <div>
          <p className="font-display text-lg font-semibold">Alpha Admin</p>
          <p className="text-sm text-slate-300">Enterprise control center</p>
        </div>
      </div>

      <nav className="mt-10 flex flex-col gap-2">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-200",
                active
                  ? "bg-white text-[var(--color-dark)] shadow-[var(--shadow-soft)]"
                  : "text-slate-300 hover:bg-white/10 hover:text-white",
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-10">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <p className="font-display text-base font-semibold">Role-based access</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Admins get full control, while users see a focused workspace.
          </p>
        </div>
      </div>
    </aside>
  );
}
