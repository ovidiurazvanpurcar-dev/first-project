import Link from "next/link";

// ─── Sidebar ───────────────────────────────────────────────────────────────

const navItems = [
  {
    label: "Overview",
    active: true,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect
          x="1"
          y="1"
          width="6"
          height="6"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          x="9"
          y="1"
          width="6"
          height="6"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          x="1"
          y="9"
          width="6"
          height="6"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          x="9"
          y="9"
          width="6"
          height="6"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    label: "Analytics",
    active: false,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M1 12 L4 8 L7 10 L10 5 L13 7 L15 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Reports",
    active: false,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect
          x="2"
          y="1"
          width="12"
          height="14"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M5 5h6M5 8h6M5 11h4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "Funnels",
    active: false,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M2 3h12l-4 5v5l-4-2V8L2 3z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Users",
    active: false,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle
          cx="8"
          cy="5"
          r="3"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M2 14c0-3.314 2.686-5 6-5s6 1.686 6 5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "Settings",
    active: false,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M8 1v2M8 13v2M1 8h2M13 8h2M3.05 3.05l1.41 1.41M11.54 11.54l1.41 1.41M3.05 12.95l1.41-1.41M11.54 4.46l1.41-1.41"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

function Sidebar() {
  return (
    <aside
      className="hidden lg:flex flex-col w-60 shrink-0 border-r border-white/[0.07] h-screen sticky top-0"
      style={{ background: "rgba(255,255,255,0.02)" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 h-16 border-b border-white/[0.07]">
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
        <span className="font-semibold text-white">Metric</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="text-[10px] font-semibold text-zinc-600 uppercase tracking-widest px-3 mb-3">
          Main
        </p>
        {navItems.map((item) => (
          <a
            key={item.label}
            href="#"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all"
            style={
              item.active
                ? {
                    background: "rgba(6,182,212,0.1)",
                    color: "#67e8f9",
                    border: "1px solid rgba(6,182,212,0.15)",
                  }
                : {
                    color: "#71717a",
                    border: "1px solid transparent",
                  }
            }
          >
            {item.icon}
            {item.label}
          </a>
        ))}

        <p className="text-[10px] font-semibold text-zinc-600 uppercase tracking-widest px-3 mt-6 mb-3">
          Workspaces
        </p>
        {["Acme Corp", "Side Project"].map((ws, i) => (
          <a
            key={ws}
            href="#"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            <span
              className="size-5 rounded-md text-[10px] font-bold flex items-center justify-center text-white"
              style={{
                background: i === 0 ? "#06b6d4" : "#8b5cf6",
              }}
            >
              {ws[0]}
            </span>
            {ws}
          </a>
        ))}
      </nav>

      {/* User */}
      <div className="px-3 py-4 border-t border-white/[0.07]">
        <div
          className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer hover:bg-white/[0.03] transition-colors"
        >
          <div
            className="size-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
            style={{ background: "linear-gradient(135deg, #06b6d4, #8b5cf6)" }}
          >
            R
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-zinc-200 truncate">
              Razvan
            </p>
            <p className="text-xs text-zinc-500 truncate">Pro plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

// ─── Top Bar ───────────────────────────────────────────────────────────────

function TopBar() {
  return (
    <header className="h-16 border-b border-white/[0.07] flex items-center justify-between px-6 shrink-0">
      <div>
        <h1 className="text-lg font-semibold text-white">Overview</h1>
        <p className="text-xs text-zinc-500">June 2026 · Last updated 2 min ago</p>
      </div>

      <div className="flex items-center gap-3">
        {/* Date range */}
        <div
          className="hidden sm:flex items-center gap-2 text-sm text-zinc-400 border border-white/[0.08] rounded-lg px-3 py-1.5 cursor-pointer hover:border-white/[0.15] transition-colors"
          style={{ background: "rgba(255,255,255,0.03)" }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect
              x="1"
              y="2"
              width="12"
              height="11"
              rx="1.5"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M1 5h12M4 1v2M10 1v2"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
          Last 30 days
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path
              d="M2 4l3 3 3-3"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Notifications */}
        <button
          className="relative size-9 rounded-lg border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-zinc-200 transition-colors"
          style={{ background: "rgba(255,255,255,0.03)" }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 1a5 5 0 0 0-5 5v2l-1.5 3h13L13 8V6a5 5 0 0 0-5-5zM6.5 13a1.5 1.5 0 0 0 3 0"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
          </svg>
          <span
            className="absolute top-1.5 right-1.5 size-2 rounded-full border border-zinc-950"
            style={{ background: "#06b6d4" }}
          />
        </button>

        {/* Back to home */}
        <Link
          href="/"
          className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors hidden md:block"
        >
          ← Home
        </Link>
      </div>
    </header>
  );
}

// ─── KPI Cards ─────────────────────────────────────────────────────────────

function KPICards() {
  const kpis = [
    {
      label: "Total Revenue",
      value: "$127,430",
      change: "+14.2%",
      up: true,
      sub: "vs last month",
      color: "#06b6d4",
      icon: (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M8 1v14M5 4h4.5a2.5 2.5 0 0 1 0 5H5m0 0h5a2.5 2.5 0 0 1 0 5H5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      label: "Active Users",
      value: "48,291",
      change: "+8.7%",
      up: true,
      sub: "vs last month",
      color: "#8b5cf6",
      icon: (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="6" cy="4.5" r="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M1 13c0-2.761 2.239-4 5-4s5 1.239 5 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="12" cy="5" r="2" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M14 13c0-2-1-3-2-3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      label: "Total Orders",
      value: "3,842",
      change: "+5.1%",
      up: true,
      sub: "vs last month",
      color: "#22c55e",
      icon: (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M2 2h2l2.5 8h7l1.5-5H5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="7" cy="13.5" r="1" fill="currentColor" />
          <circle cx="12" cy="13.5" r="1" fill="currentColor" />
        </svg>
      ),
    },
    {
      label: "Conversion Rate",
      value: "3.68%",
      change: "-0.3%",
      up: false,
      sub: "vs last month",
      color: "#f59e0b",
      icon: (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M5.5 8l2 2 3-3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      {kpis.map((kpi) => (
        <div
          key={kpi.label}
          className="rounded-2xl border border-white/[0.08] p-5"
          style={{ background: "rgba(255,255,255,0.03)" }}
        >
          <div className="flex items-start justify-between mb-4">
            <p className="text-sm text-zinc-400">{kpi.label}</p>
            <div
              className="size-8 rounded-lg flex items-center justify-center"
              style={{
                background: `${kpi.color}15`,
                color: kpi.color,
                border: `1px solid ${kpi.color}25`,
              }}
            >
              {kpi.icon}
            </div>
          </div>
          <p className="text-2xl font-bold text-white mb-1.5">{kpi.value}</p>
          <div className="flex items-center gap-1.5">
            <span
              className="text-xs font-semibold"
              style={{ color: kpi.up ? "#22c55e" : "#ef4444" }}
            >
              {kpi.up ? "↑" : "↓"} {kpi.change}
            </span>
            <span className="text-xs text-zinc-600">{kpi.sub}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Revenue Chart ─────────────────────────────────────────────────────────

function RevenueChart() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return (
    <div
      className="rounded-2xl border border-white/[0.08] p-6"
      style={{ background: "rgba(255,255,255,0.03)" }}
    >
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="font-semibold text-white">Revenue</h3>
          <p className="text-sm text-zinc-500 mt-0.5">Monthly revenue over the past year</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs text-zinc-500">
            <span className="size-2 rounded-full inline-block" style={{ background: "#06b6d4" }} />
            2026
          </span>
          <span className="flex items-center gap-1.5 text-xs text-zinc-500">
            <span className="size-2 rounded-full inline-block" style={{ background: "rgba(255,255,255,0.15)" }} />
            2025
          </span>
        </div>
      </div>

      <svg viewBox="0 0 600 200" className="w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="revFill26" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="revFill25" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        {[40, 80, 120, 160].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="600"
            y2={y}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
          />
        ))}

        {/* 2025 line (dimmer) */}
        <path
          d="M0,140 L54,130 L109,125 L163,140 L218,120 L272,132 L327,115 L381,105 L436,120 L491,100 L545,90 L600,85"
          fill="none"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* 2026 fill */}
        <path
          d="M0,160 L54,145 L109,148 L163,165 L218,118 L272,135 L327,100 L381,82 L436,112 L491,65 L545,42 L600,18 L600,200 L0,200 Z"
          fill="url(#revFill26)"
        />

        {/* 2026 line */}
        <path
          d="M0,160 L54,145 L109,148 L163,165 L218,118 L272,135 L327,100 L381,82 L436,112 L491,65 L545,42 L600,18"
          fill="none"
          stroke="#06b6d4"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {[
          [0, 160], [54, 145], [109, 148], [163, 165], [218, 118],
          [272, 135], [327, 100], [381, 82], [436, 112], [491, 65],
          [545, 42], [600, 18],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" fill="#06b6d4" />
        ))}
      </svg>

      {/* X-axis labels */}
      <div className="flex justify-between mt-2">
        {months.map((m) => (
          <span key={m} className="text-[10px] text-zinc-600">
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Traffic Sources ────────────────────────────────────────────────────────

function TrafficSources() {
  const sources = [
    { label: "Organic Search", pct: 45, value: "21,731", color: "#06b6d4" },
    { label: "Paid Ads", pct: 28, value: "13,521", color: "#8b5cf6" },
    { label: "Social Media", pct: 18, value: "8,692", color: "#22c55e" },
    { label: "Direct", pct: 9, value: "4,346", color: "#f59e0b" },
  ];

  return (
    <div
      className="rounded-2xl border border-white/[0.08] p-6"
      style={{ background: "rgba(255,255,255,0.03)" }}
    >
      <h3 className="font-semibold text-white mb-1">Traffic Sources</h3>
      <p className="text-sm text-zinc-500 mb-6">Where your users come from</p>

      {/* Stacked bar */}
      <div className="flex h-2.5 rounded-full overflow-hidden mb-6">
        {sources.map((s) => (
          <div
            key={s.label}
            style={{ width: `${s.pct}%`, background: s.color }}
          />
        ))}
      </div>

      <div className="space-y-3">
        {sources.map((s) => (
          <div key={s.label} className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div
                className="size-2.5 rounded-full shrink-0"
                style={{ background: s.color }}
              />
              <span className="text-sm text-zinc-300">{s.label}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-zinc-400">{s.value}</span>
              <span
                className="text-xs font-medium w-8 text-right"
                style={{ color: s.color }}
              >
                {s.pct}%
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Donut chart */}
      <div className="mt-6 flex justify-center">
        <svg width="120" height="120" viewBox="0 0 120 120">
          {(() => {
            const cx = 60, cy = 60, r = 46, strokeW = 14;
            const circumference = 2 * Math.PI * r;
            let offset = 0;
            return sources.map((s) => {
              const dash = (s.pct / 100) * circumference;
              const gap = circumference - dash;
              const el = (
                <circle
                  key={s.label}
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={strokeW}
                  strokeDasharray={`${dash} ${gap}`}
                  strokeDashoffset={-offset}
                  transform={`rotate(-90 ${cx} ${cy})`}
                />
              );
              offset += dash;
              return el;
            });
          })()}
          <text
            x="60"
            y="56"
            textAnchor="middle"
            className="text-lg font-bold"
            fill="white"
            fontSize="14"
            fontWeight="700"
          >
            48.3K
          </text>
          <text
            x="60"
            y="70"
            textAnchor="middle"
            fill="#71717a"
            fontSize="9"
          >
            total users
          </text>
        </svg>
      </div>
    </div>
  );
}

// ─── Recent Orders ─────────────────────────────────────────────────────────

function RecentOrders() {
  const orders = [
    {
      id: "#ORD-8821",
      customer: "Sarah Chen",
      email: "s.chen@mail.com",
      amount: "$240.00",
      status: "Completed",
      date: "Jun 2, 2026",
    },
    {
      id: "#ORD-8820",
      customer: "Marcus Webb",
      email: "m.webb@mail.com",
      amount: "$89.00",
      status: "Processing",
      date: "Jun 2, 2026",
    },
    {
      id: "#ORD-8819",
      customer: "Elena Rossi",
      email: "e.rossi@mail.com",
      amount: "$415.50",
      status: "Completed",
      date: "Jun 1, 2026",
    },
    {
      id: "#ORD-8818",
      customer: "James Park",
      email: "j.park@mail.com",
      amount: "$32.00",
      status: "Failed",
      date: "Jun 1, 2026",
    },
    {
      id: "#ORD-8817",
      customer: "Aisha Diallo",
      email: "a.diallo@mail.com",
      amount: "$198.00",
      status: "Completed",
      date: "May 31, 2026",
    },
    {
      id: "#ORD-8816",
      customer: "Tom Fischer",
      email: "t.fischer@mail.com",
      amount: "$760.00",
      status: "Processing",
      date: "May 31, 2026",
    },
  ];

  const statusStyle = (s: string) => {
    if (s === "Completed")
      return { color: "#22c55e", background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)" };
    if (s === "Processing")
      return { color: "#f59e0b", background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)" };
    return { color: "#ef4444", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)" };
  };

  return (
    <div
      className="rounded-2xl border border-white/[0.08] overflow-hidden"
      style={{ background: "rgba(255,255,255,0.03)" }}
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
        <div>
          <h3 className="font-semibold text-white">Recent Orders</h3>
          <p className="text-sm text-zinc-500 mt-0.5">Latest transactions</p>
        </div>
        <a
          href="#"
          className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          View all →
        </a>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.05]">
              {["Order", "Customer", "Amount", "Status", "Date"].map((h) => (
                <th
                  key={h}
                  className="text-left text-xs font-medium text-zinc-500 px-6 py-3 uppercase tracking-wider"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order, i) => (
              <tr
                key={order.id}
                className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors"
              >
                <td className="px-6 py-3.5 text-sm font-mono text-zinc-400">
                  {order.id}
                </td>
                <td className="px-6 py-3.5">
                  <p className="text-sm font-medium text-zinc-200">
                    {order.customer}
                  </p>
                  <p className="text-xs text-zinc-500">{order.email}</p>
                </td>
                <td className="px-6 py-3.5 text-sm font-semibold text-white">
                  {order.amount}
                </td>
                <td className="px-6 py-3.5">
                  <span
                    className="text-xs font-medium px-2.5 py-1 rounded-full"
                    style={statusStyle(order.status)}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-3.5 text-sm text-zinc-500">
                  {order.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-zinc-950 flex">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar />

        <main className="flex-1 px-6 py-6 overflow-auto">
          <KPICards />

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
            <div className="xl:col-span-2">
              <RevenueChart />
            </div>
            <div>
              <TrafficSources />
            </div>
          </div>

          <RecentOrders />
        </main>
      </div>
    </div>
  );
}
