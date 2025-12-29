import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#05060D] dark:text-slate-50">
      {/* Background glow (same vibe as site) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_0%,rgba(99,102,241,0.22),transparent_60%),radial-gradient(800px_circle_at_80%_20%,rgba(236,72,153,0.16),transparent_55%),radial-gradient(700px_circle_at_50%_95%,rgba(34,211,238,0.12),transparent_55%)] dark:bg-[radial-gradient(1100px_circle_at_20%_0%,rgba(99,102,241,0.28),transparent_60%),radial-gradient(900px_circle_at_80%_20%,rgba(236,72,153,0.18),transparent_55%),radial-gradient(900px_circle_at_50%_95%,rgba(34,211,238,0.14),transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.78),rgba(255,255,255,0.92))] dark:bg-[linear-gradient(to_bottom,rgba(5,6,13,0.55),rgba(5,6,13,0.92))]" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-6 py-6">{children}</div>
    </div>
  );
}
