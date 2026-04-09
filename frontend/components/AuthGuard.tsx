"use client";

import type { ReactNode } from "react";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/context/auth-context";

export function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { auth, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !auth) {
      router.replace("/login");
    }
  }, [auth, isLoading, router]);

  if (isLoading || !auth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--color-background)]">
        <div className="card rounded-[28px] px-6 py-5 text-sm font-semibold text-[var(--color-text-secondary)]">
          Loading secure workspace...
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
