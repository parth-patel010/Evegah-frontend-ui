import { useMemo } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts"
import {
  Activity,
  Bell,
  Box,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Layers,
  MapPin,
  Menu,
  MoreHorizontal,
  Package,
  Scale,
  Settings,
  ShieldCheck,
  Thermometer,
  User,
  Wrench,
  Zap,
} from "lucide-react"

import AdminSidebar from "../../components/admin/AdminSidebar"

/* ============================================================================
 * Dummy data
 * ========================================================================== */

const userAvatar = "https://api.dicebear.com/9.x/adventurer/svg?seed=Akash"
const personAvatar = (seed) => `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(seed)}`

const TABS = [
  { id: "overview",  label: "Overview" },
  { id: "health",    label: "Battery Health" },
  { id: "metrics",   label: "Inward Metrics" },
  { id: "documents", label: "Documents" },
  { id: "history",   label: "History" },
]

const HERO_COL_1 = [
  { icon: Box,     label: "Battery Type", value: "Li-ion" },
  { icon: Zap,     label: "Voltage",      value: "48.6 V" },
  { icon: Layers,  label: "Capacity",     value: "45 Ah" },
  { icon: Scale,   label: "Weight",       value: "10.2 kg" },
]

const HERO_COL_2 = [
  { icon: Package,   label: "Compatible Model",   value: "Ather 450X" },
  { icon: ClipboardList, label: "Battery Serial No.", value: "BAT450X42120001" },
  { icon: ShieldCheck, label: "Status",             value: "Active",   tone: "emerald" },
  { icon: Settings,  label: "Inward Type",        value: "Manual" },
  { icon: Activity,  label: "Odometer Reading",   value: "2,156 km" },
]

const HERO_COL_3 = [
  { kind: "person", avatar: personAvatar("Rahul Sharma"), value: "Rahul Sharma" },
  { icon: ClipboardList, label: "Inward Date & Time", value: "20 May 2024, 10:15 AM" },
  { icon: MapPin,    label: "Inward Location",   value: "Palika Bazaar, CP" },
]

const HERO_COL_4 = [
  { icon: ShieldCheck, label: "Current SoH",  value: "Good", suffix: "(92%)" },
  { icon: Activity,    label: "Cycle Count",  value: "45" },
  { icon: ClipboardList, label: "Manufactured On",   value: "10 Apr 2024" },
  { icon: ClipboardList, label: "Warranty Valid Till", value: "14 Apr 2025" },
]

const INWARD_INFO = [
  { label: "Inward ID",          value: "BINW-2024-5678" },
  { label: "Inward Date & Time", value: "20 May 2024, 10:15 AM" },
  { label: "Inward Type",        value: "Manual" },
  { label: "Inward Reason",      value: "New Battery Inward" },
  { label: "Inward Location",    value: "Palika Bazaar, CP", secondary: "New Delhi, Delhi" },
  { kind: "person", label: "Assigned To", value: "Rahul Sharma" },
  { label: "Notes",              value: "Regular battery inward" },
]

const HEALTH_ROWS = [
  { label: "State of Charge (SoC)", value: "78%" },
  { label: "Voltage",               value: "48.6 V" },
  { label: "Current",               value: "-12.4 A" },
  { label: "Temperature",           value: "32°C" },
  { label: "Health Status",         value: "Good", strong: true },
  { label: "Power Status",          value: "Normal" },
]

const SPEC_LEFT = [
  { label: "Battery ID",         value: "BAT-450X-12340001" },
  { label: "Battery Type",       value: "Li-ion" },
  { label: "Nominal Voltage",    value: "48 V" },
  { label: "Nominal Capacity",   value: "45 Ah" },
  { label: "Energy",             value: "2.16 kWh" },
  { label: "Manufacturer",       value: "VegaH Energy" },
]

const SPEC_RIGHT = [
  { label: "Model",              value: "450X-BAT-V1" },
  { label: "IP Rating",          value: "IP67" },
  { label: "Charging Voltage",   value: "54.6 V" },
  { label: "Max Charge Current", value: "25 A" },
  { label: "Discharge Current",  value: "60 A" },
  { label: "Cells Configuration", value: "13S4P" },
]

const RECENT_INWARDS = [
  { date: "20 May 2024, 10:15 AM", id: "BINW-2024-5678", by: "Rahul Sharma",  loc: "Palika Bazaar, CP", odo: "2,156 km" },
  { date: "18 May 2024, 09:30 AM", id: "BINW-2024-5567", by: "Ritu Sharma",   loc: "Karol Bagh",        odo: "2,103 km" },
  { date: "12 May 2024, 08:00 AM", id: "BINW-2024-5446", by: "Mohit Singh",   loc: "Paharganj",         odo: "2,043 km" },
  { date: "08 May 2024, 07:45 AM", id: "BINW-2024-5320", by: "Neha Gupta",    loc: "Rajendra Place",    odo: "1,984 km" },
  { date: "04 May 2024, 09:10 AM", id: "BINW-2024-5234", by: "Sandeep Kumar", loc: "Janpath Market",    odo: "1,925 km" },
]

const CHECKLIST = [
  "Battery Physical Check",
  "Voltage Check",
  "Temperature Check",
  "Connector & Wiring Check",
  "BMS Communication Check",
  "Capacity Verification",
  "Cosmetic Condition Check",
  "Documents Verified",
]

const ATTACHMENTS = [
  { src: "/battery_inward1.png", title: "Battery Label",    time: "20 May 2024, 10:10 AM" },
  { src: "/battery_inward2.png", title: "Connector Check",  time: "20 May 2024, 10:10 AM" },
  { src: "/battery_inward3.png", title: "Top View",         time: "20 May 2024, 10:10 AM" },
  { src: "/battery_inward4.png", title: "Packaging",        time: "20 May 2024, 10:10 AM" },
]

const TIMELINE = [
  { id: "created",   title: "Inward Created",      time: "20 May 2024, 10:05 AM", done: true },
  { id: "received",  title: "Battery Received",    time: "20 May 2024, 10:07 AM", done: true },
  { id: "started",   title: "Inspection Started",  time: "20 May 2024, 10:08 AM", done: true },
  { id: "inspected", title: "Inspection Completed",time: "20 May 2024, 10:12 AM", done: true },
  { id: "completed", title: "Inward Completed",    time: "20 May 2024, 10:15 AM", done: true },
]

/* ============================================================================
 * Primitives
 * ========================================================================== */

function HeroRow ({ icon: Icon, label, value, suffix, tone }) {
  const valueClass = tone === "emerald"
    ? "text-[#15803D] font-semibold"
    : "text-[#1E2340] font-semibold"
  return (
    <li className="flex items-start gap-2.5">
      <span className="w-5 h-5 grid place-items-center text-emerald-500 mt-0.5 shrink-0">
        {Icon ? <Icon size={13} /> : null}
      </span>
      <div className="flex-1 min-w-0 flex items-center justify-between gap-3 text-[12px]">
        <span className="text-[#69718C]">{label}</span>
        <span className={`${valueClass} flex items-center gap-1 whitespace-nowrap`}>
          {tone === "emerald" ? <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> : null}
          {value}
          {suffix ? <span className="text-[#69718C] font-normal">{suffix}</span> : null}
        </span>
      </div>
    </li>
  )
}

function PersonRow ({ avatar, value }) {
  return (
    <li className="flex items-start gap-2.5">
      <img src={avatar} alt="" className="w-5 h-5 rounded-full bg-[#F5F7FB] shrink-0" />
      <div className="flex-1 text-[12px] font-semibold text-[#1E2340]">{value}</div>
    </li>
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

function StateOfHealthDonut ({ value, label = "State of Health", caption = "Good" }) {
  const v = Math.max(0, Math.min(100, Number(value || 0)))
  const data = [
    { name: "v",    value: v,         color: "#22C55E" },
    { name: "rest", value: 100 - v,   color: "#E5E7EB" },
  ]
  return (
    <div className="relative w-[170px] h-[170px] shrink-0">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" innerRadius={60} outerRadius={76} startAngle={90} endAngle={-270} stroke="none">
            {data.map((d) => <Cell key={d.name} fill={d.color} />)}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 grid place-items-center pointer-events-none text-center">
        <div>
          <p className="text-[26px] font-bold text-[#1E2340] leading-7">{v}%</p>
          <p className="text-[10px] text-[#69718C] mt-0.5">{label}</p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">{caption}</p>
        </div>
      </div>
    </div>
  )
}

function BatterySocBar ({ value }) {
  const v = Math.max(0, Math.min(100, Number(value || 0)))
  return (
    <div className="flex items-center gap-3">
      <span className="text-[18px] font-bold text-[#1E2340] leading-5">{v}%</span>
      <div className="flex flex-col">
        <span className="text-[10px] text-[#69718C]">Battery SoC</span>
        <div className="w-28 h-1.5 rounded-full bg-[#E5E7EB] overflow-hidden mt-1">
          <div className="h-full bg-[#22C55E]" style={{ width: `${v}%` }} />
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * Page
 * ========================================================================== */

export default function BatteryInward () {
  const { id: routeId } = useParams()
  const navigate = useNavigate()

  const batteryId = useMemo(() => {
    return routeId && /^BAT-/i.test(routeId) ? routeId : "BAT-450X-12340001"
  }, [routeId])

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
                  <div className="text-[15px] font-semibold text-[#1E2340] leading-5">Hello, Akash</div>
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
            <Link to="/admin/battery/inventory" className="hover:text-[#1E2340]">Battery</Link>
            <ChevronRight size={12} className="text-[#B0B6CE]" />
            <Link to="/admin/battery/inward" className="hover:text-[#1E2340]">Battery Inward</Link>
            <ChevronRight size={12} className="text-[#B0B6CE]" />
            <span className="font-semibold text-[#1E2340]">{batteryId}</span>
          </nav>

          {/* HERO CARD */}
          <section className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] p-5 mb-5">
            {/* Top row: title + actions */}
            <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-4">
              <div className="flex items-start gap-5 flex-1 min-w-0">
                {/* Battery image + SoC */}
                <div className="flex flex-col items-center gap-3 shrink-0">
                  <img src="/Battery_image.png" alt="Battery" className="w-36 h-36 object-contain" />
                  <BatterySocBar value={78} />
                </div>

                {/* Title and details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-3 flex-wrap mb-1">
                    <div className="flex items-center gap-3">
                      <h1 className="text-[22px] font-bold text-[#1E2340]">Battery Inward Details</h1>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[12px] font-semibold bg-[#DCFCE7] text-[#15803D]">
                        Completed
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button type="button" className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#6A5ACD] rounded-xl text-[12px] text-[#6A5ACD] font-semibold bg-white hover:bg-[#F5F3FF]">
                        <MapPin size={13} /> View on Map
                      </button>
                      <button type="button" className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#D9DDF0] rounded-xl text-[12px] text-[#4C5577] font-semibold bg-white hover:bg-[#F5F7FB]">
                        <MoreHorizontal size={13} /> More Actions
                        <ChevronDown size={11} className="text-[#8D93AD]" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[20px] font-bold text-[#1E2340]">{batteryId}</span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[#DCFCE7] text-[#15803D]">
                      Healthy
                    </span>
                  </div>

                  {/* 4-column info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-1">
                    <ul className="space-y-1.5">
                      {HERO_COL_1.map((r) => <HeroRow key={r.label} {...r} />)}
                    </ul>
                    <ul className="space-y-1.5">
                      {HERO_COL_2.map((r) => <HeroRow key={r.label} {...r} />)}
                    </ul>
                    <ul className="space-y-1.5">
                      {HERO_COL_3.map((r, i) =>
                        r.kind === "person"
                          ? <PersonRow key={`p-${i}`} avatar={r.avatar} value={r.value} />
                          : <HeroRow key={r.label} {...r} />
                      )}
                    </ul>
                    <ul className="space-y-1.5">
                      {HERO_COL_4.map((r) => <HeroRow key={r.label} {...r} />)}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* TABS */}
            <nav className="mt-5 -mx-5 px-5 border-t border-[#ECEEF6] flex items-center gap-7 overflow-x-auto pt-3">
              {TABS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  className={`relative pb-3 text-[13px] whitespace-nowrap transition-colors ${
                    i === 0
                      ? "text-[#A7D40C] font-semibold"
                      : "text-[#69718C] font-medium hover:text-[#1E2340]"
                  }`}
                >
                  {t.label}
                  {i === 0 ? (
                    <span className="absolute left-0 right-0 -bottom-[1px] h-[3px] bg-[#A7D40C] rounded-t-full" />
                  ) : null}
                </button>
              ))}
            </nav>
          </section>

          {/* ROW 1: Inward Info / Battery Health Overview / Battery Specifications */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
            <div className="lg:col-span-3">
              <SectionCard title="Inward Information">
                <dl className="space-y-3 text-[13px]">
                  {INWARD_INFO.map((row, idx) => (
                    <div key={`${row.label}-${idx}`} className="flex items-start justify-between gap-3">
                      <dt className="text-[#69718C] shrink-0 inline-flex items-center gap-2">
                        <FieldIcon name={row.label} />
                        {row.label}
                      </dt>
                      <dd className="text-right min-w-0">
                        {row.kind === "person" ? (
                          <span className="inline-flex items-center gap-2">
                            <img src={personAvatar(row.value)} alt="" className="w-5 h-5 rounded-full bg-[#F5F7FB]" />
                            <span className="font-semibold text-[#1E2340]">{row.value}</span>
                          </span>
                        ) : (
                          <>
                            <span className="font-semibold text-[#1E2340] block">{row.value}</span>
                            {row.secondary ? <span className="text-[11px] text-[#69718C]">{row.secondary}</span> : null}
                          </>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </SectionCard>
            </div>

            <div className="lg:col-span-5">
              <SectionCard title="Battery Health Overview">
                <div className="flex items-center gap-5 flex-wrap">
                  <StateOfHealthDonut value={92} />
                  <ul className="flex-1 min-w-[180px] space-y-2.5 text-[13px]">
                    {HEALTH_ROWS.map((row) => (
                      <li key={row.label} className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 text-[#4C5577]">
                          <HealthIcon label={row.label} />
                          {row.label}
                        </span>
                        <span className={`font-${row.strong ? "bold" : "semibold"} text-[#1E2340] tabular-nums ${row.label === "Health Status" ? "text-emerald-600" : ""}`}>
                          {row.value}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  className="mt-5 w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-[#ECEEF6] text-[#6A5ACD] hover:bg-[#F5F3FF] text-[13px] font-semibold"
                >
                  <Activity size={13} /> View Detailed Health Report
                </button>
              </SectionCard>
            </div>

            <div className="lg:col-span-4">
              <SectionCard title="Battery Specifications">
                <div className="grid grid-cols-2 gap-x-5 gap-y-2 text-[13px]">
                  <ul className="space-y-2">
                    {SPEC_LEFT.map((r) => (
                      <li key={r.label} className="flex items-start justify-between gap-2">
                        <span className="text-[#69718C]">{r.label}</span>
                        <span className="font-semibold text-[#1E2340] text-right tabular-nums">{r.value}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-2">
                    {SPEC_RIGHT.map((r) => (
                      <li key={r.label} className="flex items-start justify-between gap-2">
                        <span className="text-[#69718C]">{r.label}</span>
                        <span className="font-semibold text-[#1E2340] text-right tabular-nums">{r.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SectionCard>
            </div>
          </section>

          {/* ROW 2: Recent Inwards / Inward Checklist / Attachments */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
            {/* Recent Inwards */}
            <div className="lg:col-span-5">
              <SectionCard
                title="Recent Inwards"
                action={<button type="button" className="text-[11px] font-medium text-[#6A5ACD] hover:underline">View All</button>}
                padding="p-0"
              >
                <div className="p-5 pb-3">
                  <h3 className="sr-only">Recent Inwards</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-[12px]">
                    <thead>
                      <tr className="text-left text-[11px] uppercase tracking-wide text-[#69718C] border-b border-[#ECEEF6]">
                        <th className="px-5 py-2 font-semibold">Date &amp; Time</th>
                        <th className="px-5 py-2 font-semibold">Inward ID</th>
                        <th className="px-5 py-2 font-semibold">Inward By</th>
                        <th className="px-5 py-2 font-semibold">Location</th>
                        <th className="px-5 py-2 font-semibold">Odometer</th>
                      </tr>
                    </thead>
                    <tbody>
                      {RECENT_INWARDS.map((r) => (
                        <tr key={r.id} className="border-t border-[#ECEEF6] hover:bg-[#FAFBFE]">
                          <td className="px-5 py-2.5 whitespace-nowrap text-[#1E2340]">{r.date}</td>
                          <td className="px-5 py-2.5 whitespace-nowrap font-semibold text-[#6A5ACD]">{r.id}</td>
                          <td className="px-5 py-2.5 whitespace-nowrap text-[#4C5577]">{r.by}</td>
                          <td className="px-5 py-2.5 whitespace-nowrap text-[#1E2340]">{r.loc}</td>
                          <td className="px-5 py-2.5 whitespace-nowrap text-[#4C5577] tabular-nums">{r.odo}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </SectionCard>
            </div>

            {/* Inward Checklist */}
            <div className="lg:col-span-3">
              <SectionCard
                title="Inward Checklist"
                action={<button type="button" className="text-[11px] font-medium text-[#6A5ACD] hover:underline">View Checklist</button>}
              >
                <ul className="space-y-2.5">
                  {CHECKLIST.map((c) => (
                    <li key={c} className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-[12px] text-[#4C5577]">
                        <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                        {c}
                      </span>
                      <span className="text-[11px] font-bold text-emerald-600">OK</span>
                    </li>
                  ))}
                </ul>
              </SectionCard>
            </div>

            {/* Attachments */}
            <div className="lg:col-span-4">
              <SectionCard
                title="Attachments"
                action={<button type="button" className="text-[11px] font-medium text-[#6A5ACD] hover:underline">View All ({ATTACHMENTS.length + 1})</button>}
              >
                <div className="grid grid-cols-4 gap-2.5">
                  {ATTACHMENTS.map((a) => (
                    <figure key={a.title} className="text-center">
                      <div className="w-full h-20 rounded-lg overflow-hidden border border-[#ECEEF6] bg-[#FAFBFE]">
                        <img src={a.src} alt={a.title} className="w-full h-full object-cover" />
                      </div>
                      <figcaption>
                        <p className="text-[11px] font-semibold text-[#1E2340] mt-1.5">{a.title}</p>
                        <p className="text-[10px] text-[#8D93AD]">{a.time}</p>
                      </figcaption>
                    </figure>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between text-[#B0B6CE]">
                  <button type="button" className="w-6 h-6 rounded-full grid place-items-center hover:bg-[#F5F7FB]" aria-label="Previous">
                    <ChevronLeft size={14} />
                  </button>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6A5ACD]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5E7EB]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5E7EB]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5E7EB]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5E7EB]" />
                  </div>
                  <button type="button" className="w-6 h-6 rounded-full grid place-items-center hover:bg-[#F5F7FB]" aria-label="Next">
                    <ChevronRight size={14} />
                  </button>
                </div>
              </SectionCard>
            </div>
          </section>

          {/* TIMELINE */}
          <section className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] p-5">
            <h3 className="text-[14px] font-semibold text-[#1E2340] mb-5">Timeline</h3>
            <ol className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {TIMELINE.map((step, i) => {
                const isLast = i === TIMELINE.length - 1
                return (
                  <li key={step.id} className="relative">
                    {!isLast ? (
                      <span className="hidden lg:block absolute top-4 left-[calc(50%+22px)] right-[-12px] h-[2px] bg-emerald-200" />
                    ) : null}
                    <div className="flex items-start gap-3">
                      <span className="w-8 h-8 rounded-full grid place-items-center bg-emerald-100 text-emerald-600 shrink-0">
                        <CheckCircle2 size={16} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[12px] font-semibold text-[#1E2340]">{step.title}</p>
                        <p className="text-[11px] text-[#69718C]">{step.time}</p>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ol>
          </section>
        </div>
      </main>
    </div>
  )
}

/* ============================================================================
 * Small icon helpers — keep imports light
 * ========================================================================== */

function FieldIcon ({ name: label }) {
  const map = {
    "Inward ID":          ClipboardList,
    "Inward Date & Time": ClipboardList,
    "Inward Type":        Settings,
    "Inward Reason":      Wrench,
    "Inward Location":    MapPin,
    "Notes":              ClipboardList,
    "Assigned To":        User,
  }
  const C = map[label] || ClipboardList
  return <C size={13} className="text-emerald-500" />
}

function HealthIcon ({ label }) {
  const map = {
    "State of Charge (SoC)": Zap,
    "Voltage":               Zap,
    "Current":               Activity,
    "Temperature":           Thermometer,
    "Health Status":         ShieldCheck,
    "Power Status":          Zap,
  }
  const C = map[label] || Activity
  return <C size={13} className="text-emerald-500" />
}
