"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/auth-context";

export default function SignupPage() {
  const router = useRouter();
  const { auth, register } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user" as const,
    status: "active" as const,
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
      <div className="auth-frame grid w-full max-w-7xl rounded-[36px] xl:grid-cols-[0.92fr_1.08fr]">
        <section className="auth-panel p-6 sm:p-10 lg:p-12">
          <div className="relative z-10 mx-auto flex max-w-lg items-center justify-center">
            <div className="auth-form-card w-full rounded-[32px] p-6 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                Create Account
              </p>
              <h1 className="section-title mt-3 text-4xl font-bold text-slate-950 sm:text-5xl">
                Sign up for Alpha Admin
              </h1>
              <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
                Register a new account and jump directly into the dashboard with a cleaner onboarding experience.
              </p>

              <div className="auth-divider my-6" />

              <form
                className="grid gap-5"
                onSubmit={async (event) => {
                  event.preventDefault();
                  setError("");
                  setIsSubmitting(true);

                  try {
                    await register(form);
                    router.push("/dashboard");
                  } catch (registerError) {
                    setError(
                      registerError instanceof Error ? registerError.message : "Unable to sign up.",
                    );
                  } finally {
                    setIsSubmitting(false);
                  }
                }}
              >
                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-slate-700">Name</span>
                  <input
                    required
                    value={form.name}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, name: event.target.value }))
                    }
                    placeholder="Enter your full name"
                    className="auth-input"
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-slate-700">Email</span>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, email: event.target.value }))
                    }
                    placeholder="name@company.com"
                    className="auth-input"
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-slate-700">Password</span>
                  <input
                    type="password"
                    required
                    value={form.password}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, password: event.target.value }))
                    }
                    placeholder="Create a secure password"
                    className="auth-input"
                  />
                </label>

                <div className="grid gap-4 md:grid-cols-2">
                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-slate-700">Role</span>
                    <select
                      value={form.role}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          role: event.target.value as "admin" | "user",
                        }))
                      }
                      className="auth-select"
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  </label>

                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-slate-700">Status</span>
                    <select
                      value={form.status}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          status: event.target.value as "active" | "inactive",
                        }))
                      }
                      className="auth-select"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </label>
                </div>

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
                  {isSubmitting ? "Creating account..." : "Signup"}
                </button>
              </form>

              <p className="mt-6 text-sm text-slate-500">
                Already have an account?{" "}
                <Link href="/login" className="font-semibold text-[var(--color-primary)]">
                  Login here
                </Link>
              </p>
            </div>
          </div>
        </section>

        <section className="auth-side hidden p-10 text-white xl:block">
          <div className="relative z-10 flex h-full flex-col">
            <div className="auth-badge w-fit text-sm font-semibold uppercase tracking-[0.22em]">
              <span className="h-2 w-2 rounded-full bg-cyan-300" />
              Alpha Modules
            </div>

            <div className="mt-10 max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300/90">
                Onboarding
              </p>
              <h2 className="section-title mt-5 text-5xl font-bold leading-[1.02] text-white 2xl:text-6xl">
                Bring new admins and users into a workspace built for clarity.
              </h2>
              <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">
                Every account starts with a structured role, a clear status, and immediate access to the main dashboard flow.
              </p>
            </div>

            <div className="mt-10 grid gap-4">
              <div className="auth-stat-card rounded-[26px] p-5">
                <p className="text-sm font-semibold text-white">Authentication</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  Signup, login, logout, and JWT-ready profile flows.
                </p>
              </div>
              <div className="auth-stat-card rounded-[26px] p-5">
                <p className="text-sm font-semibold text-white">User Management</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  Create, search, filter, update, and delete users with a clean admin surface.
                </p>
              </div>
              <div className="auth-stat-card rounded-[26px] p-5">
                <p className="text-sm font-semibold text-white">Dashboard Analytics</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  Totals, recent activity, and role visibility for faster decisions.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
