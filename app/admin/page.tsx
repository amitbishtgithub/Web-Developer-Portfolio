"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";
import Reveal from "@/components/Reveal";

type AdminSession = {
  email: string;
  createdAt: number;
};

const SESSION_KEY = "admin_session_v1";

function setSession(session: AdminSession) {
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const canSubmit = useMemo(() => {
    return email.trim().length > 3 && password.trim().length > 3;
  }, [email, password]);

  return (
    <div className="mx-auto grid max-w-xl gap-6">
      <header className="flex items-center justify-between rounded-2xl border border-black/10 bg-white/70 px-4 py-3 backdrop-blur-md dark:border-white/10 dark:bg-white/5">
        <a href="/" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white shadow-sm">
            {"</>"}
          </span>
          <span className="text-sm font-semibold tracking-wide">Admin</span>
        </a>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="/"
            className="rounded-xl border border-black/10 bg-white/70 px-3 py-2 text-sm font-semibold text-slate-900 backdrop-blur hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
          >
            Back to site
          </a>
        </div>
      </header>

      <Reveal>
        <div className="rounded-3xl border border-black/10 bg-white/60 p-6 backdrop-blur dark:border-white/10 dark:bg-white/5 md:p-8">
          <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
          <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
            Static admin login for now. Hook this up to Supabase Auth later.
          </p>

          <form
            className="mt-6 grid gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              setError(null);

              if (!canSubmit) {
                setError("Enter a valid email and password (min 4 chars).");
                return;
              }

              setSession({ email: email.trim(), createdAt: Date.now() });
              router.push("/admin");
            }}
          >
            <div className="grid gap-2">
              <label
                htmlFor="email"
                className="text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@yourdomain.com"
                className="h-11 rounded-2xl border border-black/10 bg-white/80 px-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-400 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-white/30"
              />
            </div>

            <div className="grid gap-2">
              <label
                htmlFor="password"
                className="text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="h-11 rounded-2xl border border-black/10 bg-white/80 px-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-400 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-white/30"
              />
            </div>

            {error ? (
              <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-200">
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              className="cta-animated mt-1 rounded-2xl bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={!canSubmit}
            >
              Sign in
            </button>

            <p className="text-xs text-slate-500 dark:text-slate-300">
              Tip: any credentials work (static demo).
            </p>
          </form>
        </div>
      </Reveal>
    </div>
  );
}
