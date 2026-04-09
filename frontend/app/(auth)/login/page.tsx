"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/auth-context";

export default function LoginPage() {
  const router = useRouter();
  const { auth, login } = useAuth();
  const [form, setForm] = useState({
    email: "aarav@alpha.app",
    password: "admin123",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (auth) {
      router.replace("/dashboard");
    }
  }, [auth, router]);

  return (
    <main className="auth-shell flex min-h-screen items-center justify-center px-4 py-8 sm:px-6">
      <div className="auth-frame grid w-full max-w-7xl rounded-[36px] xl:grid-cols-[1.08fr_0.92fr]">
        <section className="auth-side hidden p-10 text-white xl:block">
          <div className="relative z-10 flex h-full flex-col">
            <div className="auth-badge w-fit text-sm font-semibold uppercase tracking-[0.22em]">
              <span className="h-2 w-2 rounded-full bg-cyan-300" />
              Alpha Admin
            </div>

            <div className="mt-10 max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300/90">
                Enterprise Access
              </p>
              <h1 className="section-title mt-5 text-5xl font-bold leading-[1.02] text-white 2xl:text-6xl">
                Control users, access, and activity from one clean workspace.
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">
                A sharper admin experience for modern SaaS teams with secure login, role-aware flows, and high-clarity dashboards.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="auth-stat-card rounded-[26px] p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Modules</p>
                <p className="mt-3 text-3xl font-bold text-white">05</p>
              </div>
              <div className="auth-stat-card rounded-[26px] p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Status</p>
                <p className="mt-3 text-3xl font-bold text-emerald-300">Live</p>
              </div>
              <div className="auth-stat-card rounded-[26px] p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Access</p>
                <p className="mt-3 text-3xl font-bold text-cyan-300">RBAC</p>
              </div>
            </div>

            <div className="auth-stat-card relative z-10 mt-auto rounded-[28px] p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Demo Credentials
              </p>
              <div className="mt-4 space-y-2 text-sm text-slate-300">
                <p>Email: aarav@alpha.app</p>
                <p>Password: admin123</p>
              </div>
            </div>
          </div>
        </section>

        <section className="auth-panel p-6 sm:p-10 lg:p-12">
          <div className="relative z-10 mx-auto flex max-w-lg items-center justify-center">
            <div className="auth-form-card w-full rounded-[32px] p-6 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                Welcome Back
              </p>
              <h2 className="section-title mt-3 text-4xl font-bold text-slate-950 sm:text-5xl">
                Login to your workspace
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
                Use your credentials to access dashboard analytics, user records, and account controls.
              </p>

              <div className="mt-6 rounded-[24px] border border-indigo-100 bg-indigo-50/80 p-4 xl:hidden">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">
                  Demo Credentials
                </p>
                <p className="mt-2 text-sm text-slate-600">aarav@alpha.app / admin123</p>
              </div>

              <div className="auth-divider my-6" />

              <form
                className="grid gap-5"
                onSubmit={async (event) => {
                  event.preventDefault();
                  setError("");
                  setIsSubmitting(true);

                  try {
                    await login(form);
                    router.push("/dashboard");
                  } catch (loginError) {
                    setError(
                      loginError instanceof Error ? loginError.message : "Unable to log in.",
                    );
                  } finally {
                    setIsSubmitting(false);
                  }
                }}
              >
                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-slate-700">Email</span>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, email: event.target.value }))
                    }
                    placeholder="Enter your work email"
                    className="auth-input"
                  />
                </label>

                <label className="grid gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-700">Password</span>
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                      Secure Login
                    </span>
                  </div>
                  <input
                    type="password"
                    required
                    value={form.password}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, password: event.target.value }))
                    }
                    placeholder="Enter your password"
                    className="auth-input"
                  />
                </label>

                {error ? (
                  <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-[var(--color-error)]">
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 rounded-2xl bg-[var(--color-primary)] px-5 py-3.5 font-semibold text-white shadow-[0_18px_35px_rgba(79,70,229,0.28)] transition hover:bg-[var(--color-primary-dark)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Signing in..." : "Login"}
                </button>
              </form>

              <p className="mt-6 text-sm text-slate-500">
                Need an account?{" "}
                <Link href="/signup" className="font-semibold text-[var(--color-primary)]">
                  Create one here
                </Link>
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
