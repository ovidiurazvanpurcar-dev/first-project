import Link from "next/link";

// ─── Nav ───────────────────────────────────────────────────────────────────

function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-zinc-950/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6 flex h-16 items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div
            className="size-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #06b6d4, #8b5cf6)" }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M2 11 L5 7 L8 9 L11 4 L14 6"
                stroke="white"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="text-base font-semibold text-white tracking-tight">
            Metric
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
          <a href="#features" className="hover:text-white transition-colors">
            Features
          </a>
          <a href="#pricing" className="hover:text-white transition-colors">
            Pricing
          </a>
          <Link
            href="/dashboard"
            className="hover:text-white transition-colors"
          >
            Dashboard
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="hidden sm:block text-sm text-zinc-400 hover:text-white transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/dashboard"
            className="text-sm font-medium px-4 py-2 rounded-lg transition-colors text-black"
            style={{ background: "#06b6d4" }}
          >
            Get started →
          </Link>
        </div>
      </div>
    </nav>
  );
}

// ─── Dashboard Mockup ──────────────────────────────────────────────────────

function DashboardMockup() {
  return (
    <div
      className="relative rounded-2xl border border-white/[0.1] bg-zinc-900/60 backdrop-blur-sm p-5 select-none"
      style={{
        boxShadow:
          "0 0 0 1px rgba(6,182,212,0.15), 0 0 80px rgba(6,182,212,0.12), 0 30px 60px rgba(0,0,0,0.6)",
      }}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 mb-5">
        <div className="size-2.5 rounded-full bg-zinc-700" />
        <div className="size-2.5 rounded-full bg-zinc-700" />
        <div className="size-2.5 rounded-full bg-zinc-700" />
        <div className="ml-3 flex-1 h-5 rounded-md bg-zinc-800/80 flex items-center px-2">
          <span className="text-[9px] text-zinc-600">
            app.metric.io/dashboard
          </span>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-3 gap-2.5 mb-3">
        {[
          { label: "Revenue", value: "$48.2K", change: "+12.4%" },
          { label: "Users", value: "24,891", change: "+8.1%" },
          { label: "Conv. Rate", value: "3.4%", change: "+0.5%" },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-white/[0.07] p-2.5"
            style={{ background: "rgba(255,255,255,0.03)" }}
          >
            <p className="text-[9px] text-zinc-500 mb-0.5">{kpi.label}</p>
            <p className="text-sm font-bold text-white leading-none mb-1">
              {kpi.value}
            </p>
            <p className="text-[9px] text-green-400">{kpi.change} ↑</p>
          </div>
        ))}
      </div>

      {/* Revenue chart */}
      <div
        className="rounded-xl border border-white/[0.06] p-3 mb-2.5"
        style={{ background: "rgba(255,255,255,0.02)" }}
      >
        <p className="text-[9px] text-zinc-500 mb-2">Revenue Overview</p>
        <svg viewBox="0 0 300 70" className="w-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="heroFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,55 C20,50 30,40 55,44 C80,48 85,58 110,36 C130,18 140,38 164,28 C188,18 193,25 219,15 C242,6 268,12 300,3"
            fill="none"
            stroke="#06b6d4"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M0,55 C20,50 30,40 55,44 C80,48 85,58 110,36 C130,18 140,38 164,28 C188,18 193,25 219,15 C242,6 268,12 300,3 L300,70 L0,70 Z"
            fill="url(#heroFill)"
          />
        </svg>
      </div>

      {/* Bottom two panels */}
      <div className="grid grid-cols-2 gap-2.5">
        <div
          className="rounded-xl border border-white/[0.06] p-3"
          style={{ background: "rgba(255,255,255,0.02)" }}
        >
          <p className="text-[9px] text-zinc-500 mb-2">Traffic Sources</p>
          <div className="space-y-1.5">
            {[
              { label: "Organic", pct: 45, color: "#06b6d4" },
              { label: "Paid", pct: 28, color: "#8b5cf6" },
              { label: "Social", pct: 18, color: "#22c55e" },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-2">
                <div
                  className="h-1 rounded-full shrink-0"
                  style={{
                    width: `${s.pct}%`,
                    backgroundColor: s.color,
                    minWidth: "8px",
                  }}
                />
                <span className="text-[8px] text-zinc-500 whitespace-nowrap">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div
          className="rounded-xl border border-white/[0.06] p-3"
          style={{ background: "rgba(255,255,255,0.02)" }}
        >
          <p className="text-[9px] text-zinc-500 mb-2">Weekly Active</p>
          <div className="flex items-end gap-1 h-10">
            {[38, 62, 48, 75, 68, 90, 58].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm"
                style={{
                  height: `${h}%`,
                  background: i === 5 ? "#06b6d4" : "rgba(255,255,255,0.08)",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Gradient overlay */}
      <div
        className="absolute -inset-px rounded-2xl pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, rgba(6,182,212,0.04) 0%, transparent 50%, rgba(139,92,246,0.04) 100%)",
        }}
      />
    </div>
  );
}

// ─── Hero ──────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative pt-36 pb-24 px-6 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(6,182,212,0.08) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm mb-6"
            style={{
              borderColor: "rgba(6,182,212,0.3)",
              background: "rgba(6,182,212,0.08)",
              color: "#67e8f9",
            }}
          >
            <span
              className="size-1.5 rounded-full animate-pulse"
              style={{ background: "#06b6d4" }}
            />
            v2.0 — Now with AI insights
          </div>

          <h1 className="text-5xl md:text-[3.5rem] font-bold leading-[1.1] text-white mb-6 tracking-tight">
            Analytics for{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #67e8f9, #a78bfa)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              modern teams
            </span>
          </h1>

          <p className="text-lg text-zinc-400 max-w-md mb-8 leading-relaxed">
            Track every metric that matters. Beautiful dashboards, real-time
            alerts, and AI-powered insights — all in one platform.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-6">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-xl transition-all text-black"
              style={{ background: "#06b6d4" }}
            >
              Start free trial
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 text-zinc-300 hover:text-white font-medium transition-colors"
            >
              <span
                className="size-8 rounded-full border border-white/10 flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.04)" }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M3 2l7 4-7 4V2z" fill="currentColor" />
                </svg>
              </span>
              Watch demo
            </Link>
          </div>

          <p className="text-sm text-zinc-600">
            No credit card required · Cancel anytime
          </p>
        </div>

        <div className="relative">
          <div
            className="absolute -inset-8 rounded-3xl pointer-events-none"
            style={{
              background: "rgba(6,182,212,0.06)",
              filter: "blur(40px)",
            }}
          />
          <DashboardMockup />
        </div>
      </div>
    </section>
  );
}

// ─── Stats ─────────────────────────────────────────────────────────────────

function Stats() {
  const items = [
    { value: "50K+", label: "Teams worldwide" },
    { value: "$2.3B", label: "Revenue tracked" },
    { value: "99.9%", label: "Uptime SLA" },
    { value: "150+", label: "Integrations" },
  ];

  return (
    <section className="py-12 px-6 border-y border-white/[0.06]">
      <div className="mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-8">
        {items.map((item) => (
          <div key={item.label} className="text-center">
            <p
              className="text-3xl font-bold mb-1"
              style={{
                background: "linear-gradient(135deg, #f4f4f5, #a1a1aa)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {item.value}
            </p>
            <p className="text-sm text-zinc-500">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Features ──────────────────────────────────────────────────────────────

function Features() {
  const features = [
    {
      color: "#06b6d4",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <circle cx="10" cy="10" r="3" fill="#06b6d4" />
          <circle
            cx="10"
            cy="10"
            r="7"
            stroke="#06b6d4"
            strokeWidth="1.5"
            strokeDasharray="3 2"
          />
        </svg>
      ),
      title: "Real-time Analytics",
      desc: "Events stream in as they happen. Sub-second dashboards with live counters, sparklines, and instant anomaly alerts.",
    },
    {
      color: "#8b5cf6",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect
            x="3"
            y="3"
            width="6"
            height="6"
            rx="1"
            fill="rgba(139,92,246,0.3)"
            stroke="#8b5cf6"
            strokeWidth="1.5"
          />
          <rect
            x="11"
            y="3"
            width="6"
            height="6"
            rx="1"
            fill="rgba(139,92,246,0.1)"
            stroke="#8b5cf6"
            strokeWidth="1.5"
            strokeDasharray="2 1.5"
          />
          <rect
            x="3"
            y="11"
            width="6"
            height="6"
            rx="1"
            fill="rgba(139,92,246,0.1)"
            stroke="#8b5cf6"
            strokeWidth="1.5"
            strokeDasharray="2 1.5"
          />
          <rect
            x="11"
            y="11"
            width="6"
            height="6"
            rx="1"
            fill="rgba(139,92,246,0.3)"
            stroke="#8b5cf6"
            strokeWidth="1.5"
          />
        </svg>
      ),
      title: "Custom Dashboards",
      desc: "Drag-and-drop widgets, 50+ chart types, shared views, and pixel-perfect exports for every stakeholder.",
    },
    {
      color: "#f59e0b",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path
            d="M10 3 L12.5 7.5 L17 8.5 L13.5 12 L14.3 17 L10 14.8 L5.7 17 L6.5 12 L3 8.5 L7.5 7.5 Z"
            stroke="#f59e0b"
            strokeWidth="1.5"
            strokeLinejoin="round"
            fill="rgba(245,158,11,0.15)"
          />
        </svg>
      ),
      title: "AI Insights",
      desc: "Automatic anomaly detection, forecasting, and weekly digests that surface what changed and tell you why.",
    },
  ];

  return (
    <section id="features" className="py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-cyan-400 mb-3 uppercase tracking-widest">
            Features
          </p>
          <h2 className="text-4xl font-bold text-white mb-4">
            Everything you need to grow
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
            From raw events to actionable decisions — Metric covers the full
            analytics lifecycle without the engineering overhead.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-white/[0.08] p-6 hover:border-white/[0.15] transition-colors"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              <div
                className="size-10 rounded-xl border flex items-center justify-center mb-5"
                style={{
                  borderColor: `${f.color}30`,
                  background: `${f.color}10`,
                }}
              >
                {f.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {f.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ───────────────────────────────────────────────────────────────

function Pricing() {
  const tiers = [
    {
      name: "Starter",
      price: "Free",
      sub: "forever",
      desc: "For individuals and small side projects.",
      features: [
        "Up to 5 projects",
        "10K events / month",
        "7-day data retention",
        "2 team members",
        "Email support",
      ],
      cta: "Get started",
      featured: false,
    },
    {
      name: "Pro",
      price: "$29",
      sub: "per month",
      desc: "For growing teams that need more power.",
      features: [
        "Unlimited projects",
        "1M events / month",
        "1-year data retention",
        "Unlimited members",
        "AI insights",
        "Priority support",
        "Custom domains",
      ],
      cta: "Start free trial",
      featured: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      sub: "talk to us",
      desc: "For large orgs with advanced requirements.",
      features: [
        "Unlimited everything",
        "SSO / SAML",
        "99.99% uptime SLA",
        "Dedicated support",
        "On-premise option",
        "Custom contracts",
      ],
      cta: "Contact sales",
      featured: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-cyan-400 mb-3 uppercase tracking-widest">
            Pricing
          </p>
          <h2 className="text-4xl font-bold text-white mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-zinc-400">
            No hidden fees. No surprise bills. Start free and scale as you grow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className="rounded-2xl border p-6 flex flex-col"
              style={
                tier.featured
                  ? {
                      background:
                        "linear-gradient(135deg, rgba(6,182,212,0.07) 0%, rgba(139,92,246,0.07) 100%)",
                      borderColor: "rgba(6,182,212,0.4)",
                      boxShadow: "0 0 40px rgba(6,182,212,0.08)",
                    }
                  : {
                      background: "rgba(255,255,255,0.03)",
                      borderColor: "rgba(255,255,255,0.08)",
                    }
              }
            >
              {tier.featured && (
                <div className="mb-4">
                  <span
                    className="text-xs font-semibold px-3 py-1 rounded-full"
                    style={{
                      background: "rgba(6,182,212,0.15)",
                      color: "#67e8f9",
                      border: "1px solid rgba(6,182,212,0.3)",
                    }}
                  >
                    Most popular
                  </span>
                </div>
              )}

              <h3 className="text-lg font-semibold text-white mb-1">
                {tier.name}
              </h3>
              <p className="text-zinc-500 text-sm mb-4">{tier.desc}</p>

              <div className="flex items-baseline gap-1.5 mb-6">
                <span className="text-4xl font-bold text-white">
                  {tier.price}
                </span>
                <span className="text-zinc-500 text-sm">{tier.sub}</span>
              </div>

              <ul className="space-y-2.5 mb-8 flex-1">
                {tier.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2.5 text-sm"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      className="shrink-0"
                    >
                      <circle
                        cx="7"
                        cy="7"
                        r="7"
                        fill="rgba(34,197,94,0.15)"
                      />
                      <path
                        d="M4 7l2 2 4-4"
                        stroke="#22c55e"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-zinc-300">{feat}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/dashboard"
                className="block text-center py-2.5 px-4 rounded-xl font-medium text-sm transition-all"
                style={
                  tier.featured
                    ? { background: "#06b6d4", color: "#000" }
                    : {
                        background: "rgba(255,255,255,0.06)",
                        color: "#e4e4e7",
                        border: "1px solid rgba(255,255,255,0.1)",
                      }
                }
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA Banner ────────────────────────────────────────────────────────────

function CTABanner() {
  return (
    <section className="py-20 px-6">
      <div className="mx-auto max-w-3xl text-center">
        <div
          className="rounded-3xl border border-white/[0.08] p-12 relative overflow-hidden"
          style={{ background: "rgba(255,255,255,0.02)" }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 60% at 50% 100%, rgba(6,182,212,0.1) 0%, transparent 70%)",
            }}
          />
          <h2 className="text-4xl font-bold text-white mb-4 relative">
            Ready to see the data?
          </h2>
          <p className="text-zinc-400 mb-8 relative">
            Join 50,000+ teams already using Metric to make faster, smarter
            decisions.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 relative">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-xl text-black transition-all w-full sm:w-auto justify-center"
              style={{ background: "#06b6d4" }}
            >
              Start for free — no card needed
            </Link>
            <Link
              href="/dashboard"
              className="text-sm text-zinc-400 hover:text-white transition-colors"
            >
              Or view live demo →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-16 px-6">
      <div className="mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <div className="flex items-center gap-2.5 mb-4">
            <div
              className="size-7 rounded-lg flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #06b6d4, #8b5cf6)",
              }}
            >
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                <path
                  d="M2 11 L5 7 L8 9 L11 4 L14 6"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="font-semibold text-white">Metric</span>
          </div>
          <p className="text-sm text-zinc-500 max-w-xs leading-relaxed">
            The analytics platform built for modern teams. Track, analyse, and
            act on your data — beautifully.
          </p>
        </div>

        {[
          {
            heading: "Product",
            links: ["Features", "Pricing", "Changelog", "Roadmap"],
          },
          {
            heading: "Company",
            links: ["About", "Blog", "Careers", "Press"],
          },
          {
            heading: "Legal",
            links: ["Privacy", "Terms", "Security", "Cookies"],
          },
        ].map((col) => (
          <div key={col.heading}>
            <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-4">
              {col.heading}
            </p>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-7xl mt-12 pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-zinc-600">
          © 2026 Metric Inc. All rights reserved.
        </p>
        <p className="text-xs text-zinc-600">
          Made with care for data-driven teams
        </p>
      </div>
    </footer>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Nav />
      <Hero />
      <Stats />
      <Features />
      <Pricing />
      <CTABanner />
      <Footer />
    </div>
  );
}
