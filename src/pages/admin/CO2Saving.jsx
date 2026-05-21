import { useMemo, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import {
  ArrowUpRight,
  Bell,
  BatteryCharging,
  Calendar,
  Car,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Download,
  Eye,
  Fuel,
  Leaf,
  MapPin,
  Menu,
  Sprout,
  Wind,
} from "lucide-react"

import AdminSidebar from "../../components/admin/AdminSidebar"

/* ============================================================================
 * Dummy data
 * ========================================================================== */

const userAvatar = "https://api.dicebear.com/9.x/adventurer/svg?seed=Akash"

const KPIS = [
  { id: "saved",  icon: Cloud,        tone: "success", label: "Total CO₂ Saved",        value: "12,456 kg", delta: "14.8%" },
  { id: "trees",  icon: Leaf,         tone: "violet",  label: "Equivalent Trees Planted", value: "893",      delta: "12.3%" },
  { id: "cars",   icon: Car,          tone: "info",    label: "Cars Taken Off Road",    value: "52",        delta: "10.6%" },
  { id: "fuel",   icon: Fuel,         tone: "warning", label: "Fuel Saved (L)",         value: "5,678 L",   delta: "13.2%" },
  { id: "swaps",  icon: BatteryCharging, tone: "teal", label: "Swaps Contributed",      value: "8,742",     delta: "11.7%" },
]

const TONES = {
  success: { bg: "bg-[#DCFCE7]", fg: "text-[#15803D]" },
  violet:  { bg: "bg-[#EDE9FE]", fg: "text-[#6D28D9]" },
  info:    { bg: "bg-[#DBEAFE]", fg: "text-[#1D4ED8]" },
  warning: { bg: "bg-[#FEF3C7]", fg: "text-[#B45309]" },
  teal:    { bg: "bg-[#CFFAFE]", fg: "text-[#0E7490]" },
}

const TIME_SERIES = [
  { day: "15 May", value: 1650 },
  { day: "16 May", value: 1820 },
  { day: "17 May", value: 2150 },
  { day: "18 May", value: 2050 },
  { day: "19 May", value: 2300 },
  { day: "20 May", value: 2486 },
]

const SOURCE_DATA = [
  { name: "Battery Swapping",        value: 9876, color: "#22C55E", pct: "79.3%" },
  { name: "Renewable Energy Usage",  value: 1256, color: "#8B5CF6", pct: "10.1%" },
  { name: "Reduced Generator Use",   value:  892, color: "#F59E0B", pct: "7.2%" },
  { name: "Others",                  value:  432, color: "#3B82F6", pct: "3.4%" },
]

const ZONE_DATA = [
  { name: "Connaught Place", value: 4256 },
  { name: "Karol Bagh",      value: 2980 },
  { name: "Janakpuri",       value: 1985 },
  { name: "Raja Garden",     value: 1450 },
  { name: "Pitampura",       value:  985 },
  { name: "Others",          value:  800 },
]

const TABLE_ROWS = [
  { date: "20 May 2024", zone: "Connaught Place", swaps: 1245, co2: 2486, fuel: 1132, trees: 178, cars: 11, source: "Solar + Grid" },
  { date: "19 May 2024", zone: "Karol Bagh",      swaps: 1180, co2: 2300, fuel: 1045, trees: 165, cars: 10, source: "Solar + Grid" },
  { date: "18 May 2024", zone: "Janakpuri",       swaps: 1102, co2: 2050, fuel:  932, trees: 147, cars:  9, source: "Solar + Grid" },
  { date: "17 May 2024", zone: "Raja Garden",     swaps: 1056, co2: 2150, fuel:  978, trees: 154, cars:  9, source: "Solar + Grid" },
  { date: "16 May 2024", zone: "Pitampura",       swaps: 1020, co2: 1820, fuel:  829, trees: 130, cars:  7, source: "Grid" },
  { date: "15 May 2024", zone: "Connaught Place", swaps: 1139, co2: 1650, fuel:  762, trees: 119, cars:  6, source: "Grid" },
]

const IMPACT = [
  { icon: CheckCircle2, label: "CO₂ Saved",           value: "12,456 kg" },
  { icon: Leaf,         label: "Trees Equivalent",   value: "893" },
  { icon: Wind,         label: "Air Quality Improved", value: "Better" },
  { icon: Sprout,       label: "Sustainable Future", value: "Yes" },
]

/* ============================================================================
 * Primitives
 * ========================================================================== */

function KpiCard ({ item }) {
  const t = TONES[item.tone] || TONES.success
  const Icon = item.icon
  return (
    <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] px-5 py-4 flex items-center gap-3">
      <div className={`w-12 h-12 rounded-2xl grid place-items-center shrink-0 ${t.bg}`}>
        <Icon className={`w-6 h-6 ${t.fg}`} />
      </div>
      <div className="min-w-0">
        <p className="text-[12px] text-[#69718C]">{item.label}</p>
        <p className="text-[22px] font-bold text-[#1E2340] leading-7">{item.value}</p>
        <p className="text-[11px] inline-flex items-center gap-1 text-emerald-600 font-semibold mt-0.5">
          <ArrowUpRight size={11} /> {item.delta}
          <span className="text-[#8D93AD] font-normal">vs last 7 days</span>
        </p>
      </div>
    </div>
  )
}

function SectionCard ({ title, action, padding = "p-5", className = "", children }) {
  return (
    <div className={`bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] ${padding} ${className}`}>
      {title ? (
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[14px] font-semibold text-[#1E2340]">{title}</h3>
          {action}
        </div>
      ) : null}
      {children}
    </div>
  )
}

function formatK (n) {
  if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}K`
  return String(n)
}

/* ============================================================================
 * Page
 * ========================================================================== */

export default function CO2Saving () {
  const navigate = useNavigate()
  const [page, setPage] = useState(1)

  const sourceTotal = useMemo(
    () => SOURCE_DATA.reduce((s, d) => s + Number(d.value || 0), 0),
    []
  )
  const zoneMax = useMemo(
    () => Math.max(...ZONE_DATA.map((d) => d.value)),
    []
  )

  return (
    <div className="min-h-screen w-full flex bg-[#F5F7FB]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <AdminSidebar />

      <main className="flex-1 min-w-0 sm:ml-[var(--admin-sidebar-width,16rem)]">
        {/* TOP HEADER */}
        <header className="sticky top-0 z-20 bg-white border-b border-[#ECEEF6] px-6 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button type="button" className="w-9 h-9 rounded-xl border border-[#E1E5F4] grid place-items-center text-[#596080]">
                <Menu size={17} />
              </button>
              <div className="flex items-center gap-3">
                <img src={userAvatar} alt="User" className="w-9 h-9 rounded-full object-cover border border-[#E1E5F4]" />
                <div>
                  <div className="text-[15px] font-semibold text-[#1E2340] leading-5">Hello, Akash <span aria-hidden>👋</span></div>
                  <div className="text-[11px] text-[#69718C]">Zone Employee</div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button type="button" className="flex items-center gap-2 border border-[#D9DDF0] rounded-xl px-4 py-2 text-[13px] bg-white text-[#1E2340] font-medium">
                <MapPin size={14} className="text-[#69718C]" />
                Connaught Place Zone
                <ChevronDown size={13} className="text-[#69718C]" />
              </button>
              <button type="button" className="relative w-9 h-9 rounded-xl border border-[#D9DDF0] grid place-items-center text-[#69718C] bg-white">
                <Bell size={16} />
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#6A5ACD] text-white text-[10px] font-semibold grid place-items-center">3</span>
              </button>
            </div>
          </div>
        </header>

        <div className="px-6 py-5">
          {/* BREADCRUMB */}
          <nav className="flex items-center gap-2 text-[12px] text-[#69718C] mb-3">
            <button type="button" onClick={() => navigate(-1)} className="w-7 h-7 rounded-lg border border-[#ECEEF6] grid place-items-center text-[#4C5577] hover:bg-white" aria-label="Back">
              <ChevronLeft size={14} />
            </button>
            <Link to="/admin/analytics" className="hover:text-[#1E2340]">Reports</Link>
            <ChevronRight size={12} className="text-[#B0B6CE]" />
            <span className="font-semibold text-[#1E2340]">CO₂ Saving</span>
          </nav>

          {/* TITLE + ACTIONS */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
            <div>
              <h1 className="text-[22px] font-bold text-[#1E2340] leading-tight">CO₂ Saving</h1>
              <p className="text-[12px] text-[#69718C] mt-0.5">Track and analyze the CO₂ emissions saved through battery swapping</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#D9DDF0] rounded-xl text-[13px] text-[#1E2340] font-medium">
                <Calendar size={13} className="text-[#69718C]" />
                15 May 2024 - 20 May 2024
                <ChevronDown size={12} className="text-[#8D93AD]" />
              </button>
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-semibold">
                <Download size={13} /> Export Report
              </button>
            </div>
          </div>

          {/* KPI ROW */}
          <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-5">
            {KPIS.map((k) => <KpiCard key={k.id} item={k} />)}
          </section>

          {/* ROW 2: Line / Source donut / Zone list */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-5">
            {/* Line chart */}
            <div className="lg:col-span-5">
              <SectionCard
                title="CO₂ Saved Over Time (kg)"
                action={
                  <button type="button" className="inline-flex items-center gap-1 text-[12px] font-medium text-[#4C5577] bg-[#F5F7FB] border border-[#ECEEF6] rounded-lg px-2.5 py-1.5 hover:bg-white">
                    Daily <ChevronDown size={11} />
                  </button>
                }
              >
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={TIME_SERIES} margin={{ top: 16, right: 16, left: -8, bottom: 0 }}>
                      <defs>
                        <linearGradient id="co2Area" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%"  stopColor="#22C55E" stopOpacity={0.30} />
                          <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="#ECEEF6" vertical={false} />
                      <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#8D93AD" }} tickLine={false} axisLine={false} />
                      <YAxis
                        tick={{ fontSize: 12, fill: "#8D93AD" }}
                        tickLine={false}
                        axisLine={false}
                        width={42}
                        tickFormatter={formatK}
                      />
                      <Tooltip
                        contentStyle={{
                          borderRadius: 12,
                          border: "1px solid #ECEEF6",
                          boxShadow: "0 8px 24px rgba(16,24,40,0.08)",
                        }}
                        formatter={(v) => [`${v.toLocaleString("en-IN")} kg`, "CO₂ Saved"]}
                      />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#22C55E"
                        strokeWidth={2.5}
                        fill="url(#co2Area)"
                        dot={{ r: 4, fill: "#22C55E", stroke: "#fff", strokeWidth: 2 }}
                        activeDot={{ r: 5 }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </SectionCard>
            </div>

            {/* Source donut */}
            <div className="lg:col-span-4">
              <SectionCard title="CO₂ Saved by Source">
                <div className="flex items-center gap-4">
                  <div className="relative w-[160px] h-[160px] shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={SOURCE_DATA} dataKey="value" innerRadius={56} outerRadius={74} paddingAngle={2} stroke="none">
                          {SOURCE_DATA.map((d) => <Cell key={d.name} fill={d.color} />)}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 grid place-items-center pointer-events-none text-center">
                      <div>
                        <p className="text-[22px] font-bold text-[#1E2340] leading-7">{sourceTotal.toLocaleString("en-IN")} kg</p>
                        <p className="text-[10px] text-[#69718C]">Total</p>
                      </div>
                    </div>
                  </div>
                  <ul className="flex-1 space-y-2 text-[12px]">
                    {SOURCE_DATA.map((d) => (
                      <li key={d.name} className="flex items-start gap-2">
                        <span className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: d.color }} />
                        <div className="flex-1 min-w-0">
                          <p className="text-[#4C5577]">{d.name}</p>
                          <p className="text-[12px] font-semibold text-[#1E2340] tabular-nums">
                            {d.value.toLocaleString("en-IN")} kg <span className="text-[#8D93AD] font-normal">({d.pct})</span>
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </SectionCard>
            </div>

            {/* Zone bars */}
            <div className="lg:col-span-3">
              <SectionCard
                title="CO₂ Saved by Zone"
                action={<button type="button" className="text-[12px] font-medium text-[#6A5ACD] hover:underline">View All</button>}
              >
                <ul className="space-y-3">
                  {ZONE_DATA.map((z) => {
                    const pct = Math.max(2, Math.round((z.value / zoneMax) * 100))
                    return (
                      <li key={z.name}>
                        <div className="flex items-center justify-between text-[12px] mb-1">
                          <span className="text-[#4C5577] truncate">{z.name}</span>
                          <span className="font-semibold text-[#1E2340] tabular-nums">{z.value.toLocaleString("en-IN")} kg</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#EEF1F8] overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${pct}%` }} />
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </SectionCard>
            </div>
          </section>

          {/* ROW 3: Big table + Environmental Impact */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-5">
            <div className="lg:col-span-9">
              <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] overflow-hidden">
                <div className="px-5 py-4 border-b border-[#ECEEF6] flex items-center justify-between">
                  <h3 className="text-[14px] font-semibold text-[#1E2340]">CO₂ Saving Details</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-[#FAFBFE]">
                      <tr className="text-left text-[12px] uppercase tracking-wide text-[#69718C]">
                        <th className="px-5 py-3 font-semibold">Date</th>
                        <th className="px-5 py-3 font-semibold">Zone</th>
                        <th className="px-5 py-3 font-semibold">Total Swaps</th>
                        <th className="px-5 py-3 font-semibold">CO₂ Saved (kg)</th>
                        <th className="px-5 py-3 font-semibold">Fuel Saved (L)</th>
                        <th className="px-5 py-3 font-semibold">Equivalent Trees</th>
                        <th className="px-5 py-3 font-semibold">Cars Off Road</th>
                        <th className="px-5 py-3 font-semibold">Energy Source</th>
                        <th className="px-5 py-3 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {TABLE_ROWS.map((r, idx) => (
                        <tr key={`${r.date}-${idx}`} className="border-t border-[#ECEEF6] hover:bg-[#FAFBFE]">
                          <td className="px-5 py-3 whitespace-nowrap">
                            <span className="inline-flex items-center gap-2 text-[#4C5577]">
                              <Calendar size={12} className="text-[#8D93AD]" />
                              {r.date}
                            </span>
                          </td>
                          <td className="px-5 py-3 whitespace-nowrap text-[13px] text-[#1E2340] font-semibold">{r.zone}</td>
                          <td className="px-5 py-3 whitespace-nowrap text-[13px] text-[#4C5577] tabular-nums">{r.swaps.toLocaleString("en-IN")}</td>
                          <td className="px-5 py-3 whitespace-nowrap text-[13px] text-emerald-600 font-bold tabular-nums">{r.co2.toLocaleString("en-IN")}</td>
                          <td className="px-5 py-3 whitespace-nowrap text-[13px] text-[#4C5577] tabular-nums">{r.fuel.toLocaleString("en-IN")}</td>
                          <td className="px-5 py-3 whitespace-nowrap text-[13px] text-[#4C5577] tabular-nums">{r.trees}</td>
                          <td className="px-5 py-3 whitespace-nowrap text-[13px] text-[#4C5577] tabular-nums">{r.cars}</td>
                          <td className="px-5 py-3 whitespace-nowrap text-[13px] text-[#4C5577]">{r.source}</td>
                          <td className="px-5 py-3">
                            <div className="flex items-center justify-end gap-1">
                              <button type="button" title="View" className="w-8 h-8 rounded-lg grid place-items-center text-[#6A5ACD] hover:bg-[#F5F3FF]">
                                <Eye size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="px-5 py-4 border-t border-[#ECEEF6] flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[12px] text-[#69718C]">Showing 1 to {TABLE_ROWS.length} of {TABLE_ROWS.length} entries</p>
                  <div className="flex items-center gap-1.5">
                    <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} className="w-8 h-8 rounded-lg border border-[#ECEEF6] grid place-items-center text-[#69718C] hover:bg-[#F5F7FB]" aria-label="Previous">
                      <ChevronLeft size={14} />
                    </button>
                    <button type="button" onClick={() => setPage(1)} className={`min-w-[32px] h-8 px-2.5 rounded-lg text-[12px] font-semibold ${page === 1 ? "bg-[#6A5ACD] text-white" : "border border-[#ECEEF6] text-[#4C5577]"}`}>1</button>
                    <button type="button" onClick={() => setPage((p) => p + 1)} className="w-8 h-8 rounded-lg border border-[#ECEEF6] grid place-items-center text-[#69718C] hover:bg-[#F5F7FB]" aria-label="Next">
                      <ChevronRight size={14} />
                    </button>
                    <div className="ml-2 inline-flex items-center gap-1 border border-[#ECEEF6] rounded-lg pl-2 pr-1 py-1 text-[12px] text-[#4C5577]">
                      10 <span className="text-[#8D93AD]">/ page</span>
                      <ChevronDown size={12} className="text-[#8D93AD]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Environmental Impact */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] p-5 h-full flex flex-col">
                <h3 className="text-[14px] font-semibold text-[#1E2340]">Environmental Impact</h3>
                <div className="my-4 grid place-items-center">
                  <div className="w-full h-[140px] rounded-2xl bg-gradient-to-b from-[#EFF6FF] to-[#ECFCCB] grid place-items-center">
                    <img src="/earth_image.png" alt="Eco impact" className="h-[120px] object-contain" />
                  </div>
                </div>
                <p className="text-[12px] text-[#4C5577] text-center leading-snug">
                  You've contributed to a{" "}
                  <span className="text-emerald-600 font-semibold">cleaner &amp; greener planet!</span>
                </p>

                <ul className="mt-4 space-y-2.5">
                  {IMPACT.map((row) => {
                    const Icon = row.icon
                    return (
                      <li key={row.label} className="flex items-center justify-between text-[12px]">
                        <span className="inline-flex items-center gap-2 text-[#4C5577]">
                          <Icon size={14} className="text-emerald-500" />
                          {row.label}
                        </span>
                        <span className="font-semibold text-[#1E2340] tabular-nums">{row.value}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
