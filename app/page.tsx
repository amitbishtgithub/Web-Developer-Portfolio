"use client";

import Image from "next/image";
import ThemeToggle from "@/components/ThemeToggle";
import Reveal from "@/components/Reveal";

type Project = {
  name: string;
  imageUrl: string;
  clientNeed: string;
  built: string;
  tech: string[];
  outcome: string;
};

const SERVICES = [
  "Custom Website Development",
  "Landing Pages",
  "Business Websites",
  "E-commerce Websites",
  "Website Redesign",
  "Website Speed Optimization",
] as const;

const PROJECTS: Project[] = [
  {
    name: "SaaS Landing — Conversion Refresh",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1600&q=80&auto=format&fit=crop",
    clientNeed: "A high-converting landing page to validate a new product.",
    built: "Hero + social proof + pricing layout with clean component system.",
    tech: ["Next.js", "React", "Tailwind"],
    outcome: "Clearer messaging + faster page = better signups.",
  },
  {
    name: "Local Business Website",
    imageUrl: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1600&q=80&auto=format&fit=crop",
    clientNeed: "Professional website to build trust and drive inquiries.",
    built: "Service pages, gallery layout, CTA sections, contact flow.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    outcome: "More calls & contact form leads after launch.",
  },
  {
    name: "E-commerce Storefront UI",
    imageUrl: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=1600&q=80&auto=format&fit=crop",
    clientNeed: "Modern storefront UI that feels premium and fast.",
    built: "Product grid, filters layout, product page structure.",
    tech: ["React", "Next.js", "UI System"],
    outcome: "Smoother shopping experience and cleaner merchandising.",
  },
  {
    name: "Portfolio for a Creator",
    imageUrl: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=1600&q=80&auto=format&fit=crop",
    clientNeed: "A portfolio that looks premium and loads instantly.",
    built: "Minimal design system, responsive sections, SEO-friendly layout.",
    tech: ["Next.js", "Tailwind"],
    outcome: "Sharper brand perception and easier outreach.",
  },
  {
    name: "Website Speed Optimization",
    imageUrl: "https://images.unsplash.com/photo-1526378722484-bd91ca387e72?w=1600&q=80&auto=format&fit=crop",
    clientNeed: "Fix performance issues and reduce load time.",
    built: "Layout refactor, image optimization patterns, component cleanup.",
    tech: ["Next.js", "Performance"],
    outcome: "Faster load + improved usability on mobile.",
  },
];

const SKILLS = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "UI Engineering",
  "Performance",
  "SEO Basics",
  "Responsive Design",
] as const;

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#05060D] dark:text-slate-50">
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 opacity-100 dark:opacity-100"
      >
        <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_0%,rgba(99,102,241,0.22),transparent_60%),radial-gradient(800px_circle_at_80%_20%,rgba(236,72,153,0.16),transparent_55%),radial-gradient(700px_circle_at_50%_95%,rgba(34,211,238,0.12),transparent_55%)] dark:bg-[radial-gradient(1100px_circle_at_20%_0%,rgba(99,102,241,0.28),transparent_60%),radial-gradient(900px_circle_at_80%_20%,rgba(236,72,153,0.18),transparent_55%),radial-gradient(900px_circle_at_50%_95%,rgba(34,211,238,0.14),transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.78),rgba(255,255,255,0.92))] dark:bg-[linear-gradient(to_bottom,rgba(5,6,13,0.55),rgba(5,6,13,0.92))]" />
      </div>

      {/* Sticky Header */}
      <header className="sticky top-3 z-50 mx-auto w-full max-w-6xl px-6 pt-3">
        <nav className="flex items-center justify-between rounded-2xl border border-black/10 bg-white/70 px-4 py-3 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)] dark:border-white/10 dark:bg-white/5">
          <a href="#" className="group flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white shadow-sm">
              {"</>"}
            </span>
            <span className="text-sm font-semibold tracking-wide">
              Dev Portfolio
            </span>
          </a>

          <div className="hidden items-center gap-6 md:flex">
            <a
              href="#services"
              className="text-sm text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white"
            >
              Services
            </a>
            <a
              href="#projects"
              className="text-sm text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="text-sm text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white"
            >
              Contact
            </a>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="#contact"
              className="cta-animated rounded-xl bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/60"
            >
              Get a Quote
            </a>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <main className="mx-auto w-full max-w-6xl px-6">
        <section className="grid gap-10 pb-14 pt-10 md:grid-cols-2 md:gap-12 md:pb-20 md:pt-14">
          <div className="flex flex-col justify-center">
            <Reveal>
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-black/10 bg-white/60 px-3 py-1 text-xs text-slate-700 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Available for freelance work
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <h1 className="mt-5 text-balance text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                Crafting{" "}
                <span className="bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400 bg-clip-text text-transparent">
                  modern web experiences
                </span>{" "}
                that convert and scale.
              </h1>
            </Reveal>

            <Reveal delayMs={140}>
              <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-slate-700 dark:text-slate-200">
                I design and develop websites that help businesses grow online.
                From landing pages to full-scale websites, I turn ideas into
                reality.
              </p>
            </Reveal>

            <Reveal delayMs={200}>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#projects"
                  className="rounded-2xl bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="rounded-2xl border border-black/10 bg-white/70 px-5 py-3 text-sm font-semibold text-slate-900 backdrop-blur transition-all hover:bg-white hover:shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                >
                  Contact Me
                </a>
              </div>
            </Reveal>

            <Reveal delayMs={260}>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  { k: "What I do", v: "Design + build websites" },
                  { k: "Proof", v: "Real projects, clear outcomes" },
                  { k: "Contact", v: "Scroll to form → send" },
                ].map((x) => (
                  <div
                    key={x.k}
                    className="rounded-2xl border border-black/10 bg-white/60 p-4 backdrop-blur transition-transform duration-300 hover:-translate-y-0.5 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                  >
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                      {x.k}
                    </div>
                    <div className="mt-1 text-sm font-semibold">{x.v}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal className="relative" delayMs={120}>
            <div className="absolute -inset-2 -z-10 rounded-3xl bg-gradient-to-br from-indigo-500/25 via-fuchsia-500/20 to-cyan-500/20 blur-2xl" />
            <div className="rounded-3xl border border-black/10 bg-white/60 p-6 backdrop-blur transition-transform duration-300 hover:-translate-y-1 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                    Professional snapshot
                  </div>
                  <div className="mt-1 text-lg font-semibold">
                    Web Developer • UI Engineer
                  </div>
                  <div className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                    I help startups & small businesses launch fast, look premium,
                    and convert visitors into customers.
                  </div>
                </div>
                <div className="rounded-2xl border border-black/10 bg-white/60 px-3 py-2 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                  5+ Projects
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-black/10 bg-white/60 p-4 dark:border-white/10 dark:bg-white/5">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                    Skills
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {SKILLS.slice(0, 6).map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-black/10 bg-white/70 px-2.5 py-1 text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-black/10 bg-white/60 p-4 dark:border-white/10 dark:bg-white/5">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                    How I work
                  </div>
                  <ol className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                    <li>
                      <span className="font-semibold">1.</span> Quick discovery
                      call
                    </li>
                    <li>
                      <span className="font-semibold">2.</span> Design + build in
                      iterations
                    </li>
                    <li>
                      <span className="font-semibold">3.</span> Launch + polish
                      & handoff
                    </li>
                  </ol>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-black/10 bg-white/60 p-4 dark:border-white/10 dark:bg-white/5">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                    Social proof
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-300">
                    (sample)
                  </div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                  "Clean, fast, and premium. Communication was perfect and the
                  final site was exactly what we needed."
                </p>
                <div className="mt-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  — Client, Product Launch
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* SERVICES */}
        <section id="services" className="pb-14 md:pb-20">
          <div className="services-wrap overflow-hidden rounded-3xl border border-black/10 bg-white/40 p-6 backdrop-blur dark:border-white/10 dark:bg-white/5 md:p-8">
            <div aria-hidden="true" className="services-carousel" />
            <div className="relative z-10">
              <Reveal>
                <div className="flex items-end justify-between gap-6">
                  <div>
                    <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                      What I offer
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      Modern, responsive builds with a premium look—focused on clarity,
                      speed, and conversions.
                    </p>
                    <p className="mt-2 text-xs font-semibold text-slate-500 dark:text-slate-300">
                      Hover this section to pause the background motion.
                    </p>
                  </div>
                </div>
              </Reveal>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {SERVICES.map((service, i) => (
                  <Reveal key={service} delayMs={60 + i * 40}>
                    <div className="group rounded-3xl border border-black/10 bg-white/60 p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_60px_rgba(99,102,241,0.10)] dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-indigo-500/25 via-fuchsia-500/20 to-cyan-500/20 ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-[1.06] dark:ring-white/10" />
                        <div className="text-base font-semibold">{service}</div>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                        Clean UI, strong layout, and performance-minded implementation
                        that's easy to evolve.
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="pb-14 md:pb-20">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  Selected projects
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  Each project shows what the client needed, what I built, the tech
                  stack, and the result.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.name} delayMs={80 + i * 60}>
                <article className="group overflow-hidden rounded-3xl border border-black/10 bg-white/60 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_70px_rgba(236,72,153,0.10)] dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10">
                  <div className="relative h-52 w-full overflow-hidden">
                    <Image
                      src={p.imageUrl}
                      alt={`${p.name} mockup`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      priority={false}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent" />
                    <div className="absolute bottom-3 left-3 rounded-2xl bg-white/80 px-3 py-1 text-xs font-semibold text-slate-900 backdrop-blur dark:bg-black/40 dark:text-white">
                      Project
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-semibold tracking-tight">
                      {p.name}
                    </h3>

                    <div className="mt-4 grid gap-3 text-sm">
                      <div>
                        <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                          What the client needed
                        </div>
                        <div className="mt-1 text-slate-800 dark:text-slate-100">
                          {p.clientNeed}
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                          What I built
                        </div>
                        <div className="mt-1 text-slate-800 dark:text-slate-100">
                          {p.built}
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                          Tech stack
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {p.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-black/10 bg-white/70 px-2.5 py-1 text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                          Outcome
                        </div>
                        <div className="mt-1 text-slate-800 dark:text-slate-100">
                          {p.outcome}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href="#contact"
                        className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5 hover:bg-slate-800 active:translate-y-0 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                      >
                        Build something like this
                      </a>
                      <a
                        href="#contact"
                        className="text-sm font-semibold text-slate-700 transition-colors hover:text-slate-950 dark:text-slate-200 dark:hover:text-white"
                      >
                        Ask about details →
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="pb-16 md:pb-24">
          <Reveal>
            <div className="rounded-3xl border border-black/10 bg-white/60 p-6 backdrop-blur dark:border-white/10 dark:bg-white/5 md:p-10">
              <div className="grid gap-10 md:grid-cols-2">
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                    Let's build your next website
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    Tell me what you're building, your deadline, and any examples
                    you like. I'll reply with next steps and a clear plan.
                  </p>

                  <div className="mt-6 space-y-3 text-sm">
                    <div className="rounded-2xl border border-black/10 bg-white/70 px-4 py-3 dark:border-white/10 dark:bg-white/5">
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                        Email
                      </div>
                      <a
                        href="mailto:you@example.com"
                        className="mt-1 inline-block font-semibold text-slate-900 dark:text-white"
                      >
                        you@example.com
                      </a>
                    </div>

                    <div className="rounded-2xl border border-black/10 bg-white/70 px-4 py-3 dark:border-white/10 dark:bg-white/5">
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                        Typical response time
                      </div>
                      <div className="mt-1 font-semibold">Within 24 hours</div>
                    </div>
                  </div>
                </div>

                {/* Static form (ready for API wiring later) */}
                <form
                  className="grid gap-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                  }}
                >
                  <div className="grid gap-2">
                    <label
                      htmlFor="name"
                      className="text-xs font-semibold text-slate-600 dark:text-slate-300"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Your name"
                      className="h-11 rounded-2xl border border-black/10 bg-white/80 px-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-400 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-white/30"
                    />
                  </div>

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
                      placeholder="you@company.com"
                      className="h-11 rounded-2xl border border-black/10 bg-white/80 px-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-400 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-white/30"
                    />
                  </div>

                  <div className="grid gap-2">
                    <label
                      htmlFor="message"
                      className="text-xs font-semibold text-slate-600 dark:text-slate-300"
                    >
                      What do you need?
                    </label>
                    <textarea
                      id="message"
                      placeholder="Landing page, business website, redesign, speed optimization…"
                      rows={5}
                      className="rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-400 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-white/30"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 rounded-2xl bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-sm"
                  >
                    Send message
                  </button>

                  <p className="text-xs text-slate-500 dark:text-slate-300">
                    (Static for now — API integration comes later.)
                  </p>
                </form>
              </div>
            </div>
          </Reveal>
        </section>

        <footer className="pb-10">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-3 border-t border-black/10 pt-6 text-sm text-slate-600 dark:border-white/10 dark:text-slate-300 md:flex-row md:items-center">
              <div>© {new Date().getFullYear()} Dev Portfolio</div>
              <div className="flex items-center gap-4">
                <a
                  className="hover:text-slate-950 dark:hover:text-white"
                  href="#projects"
                >
                  Projects
                </a>
                <a
                  className="hover:text-slate-950 dark:hover:text-white"
                  href="#contact"
                >
                  Contact
                </a>
              </div>
            </div>
          </Reveal>
        </footer>
      </main>
    </div>
  );
}
