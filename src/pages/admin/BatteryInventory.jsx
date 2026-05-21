import { useMemo, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts"
import {
  AlertTriangle,
  Battery,
  BatteryFull,
  BatteryWarning,
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Filter,
  Layers,
  MapPin,
  Menu,
  MoreHorizontal,
  RotateCcw,
  Search,
  ShieldAlert,
  SlidersHorizontal,
  Upload,
  Wrench,
  Zap,
} from "lucide-react"

import AdminSidebar from "../../components/admin/AdminSidebar"

/* ============================================================================
 * Dummy data
 * ========================================================================== */

const userAvatar = "https://api.dicebear.com/9.x/adventurer/svg?seed=Akash"

const KPIS = [
  { id: "total",     icon: Battery,          tone: "primary", label: "Total Batteries", value: "256", caption: "All locations" },
  { id: "available", icon: BatteryFull,      tone: "success", label: "Available",       value: "132", caption: "51.56%" },
  { id: "inuse",     icon: Zap,              tone: "warning", label: "In Use",          value: "88",  caption: "34.38%" },
  { id: "maint",     icon: Wrench,           tone: "info",    label: "In Maintenance",  value: "18",  caption: "7.03%" },
  { id: "decom",     icon: BatteryWarning,   tone: "danger",  label: "Decommissioned",  value: "18",  caption: "7.03%" },
  { id: "lowstock",  icon: AlertTriangle,    tone: "rose",    label: "Low Stock Alert", value: "12",  caption: "View All", captionLink: true },
]

const TONES = {
  primary: { bg: "bg-[#EFEBFA]", fg: "text-[#2A195C]" },
  success: { bg: "bg-[#DCFCE7]", fg: "text-[#15803D]" },
  warning: { bg: "bg-[#FEF3C7]", fg: "text-[#B45309]" },
  info:    { bg: "bg-[#DBEAFE]", fg: "text-[#1D4ED8]" },
  danger:  { bg: "bg-[#FEE2E2]", fg: "text-[#B91C1C]" },
  rose:    { bg: "bg-[#FCE7F3]", fg: "text-[#BE185D]" },
}

const BATTERIES = [
  { id: 1, batteryId: "BAT-450X-12340001", serial: "BAT450X2120001", type: "Li-ion", capacity: "45 Ah", voltage: "48.6 V", soh: 92, status: "Healthy",        location: "Palika Bazaar, CP", assignedTo: "EV-12KA-1234", updated: "20 May 2024, 10:15 AM" },
  { id: 2, batteryId: "BAT-450X-12340002", serial: "BAT450X2120002", type: "Li-ion", capacity: "45 Ah", voltage: "48.6 V", soh: 88, status: "Healthy",        location: "Jantar Mantar, CP", assignedTo: "EV-12KA-1255", updated: "20 May 2024, 10:10 AM" },
  { id: 3, batteryId: "BAT-450X-12340003", serial: "BAT450X2120003", type: "Li-ion", capacity: "45 Ah", voltage: "48.6 V", soh: 65, status: "Fair",           location: "Karol Bagh",        assignedTo: "EV-12KA-1211", updated: "20 May 2024, 09:55 AM" },
  { id: 4, batteryId: "BAT-450X-12340004", serial: "BAT450X2120004", type: "Li-ion", capacity: "45 Ah", voltage: "48.6 V", soh: 34, status: "Poor",           location: "Palika Bazaar, CP", assignedTo: "",            updated: "20 May 2024, 09:40 AM" },
  { id: 5, batteryId: "BAT-450X-12340005", serial: "BAT450X2120005", type: "Li-ion", capacity: "45 Ah", voltage: "48.6 V", soh: 91, status: "Healthy",        location: "Raja Garden",       assignedTo: "EV-12KA-1288", updated: "20 May 2024, 09:30 AM" },
  { id: 6, batteryId: "BAT-450X-12340006", serial: "BAT450X2120006", type: "Li-ion", capacity: "45 Ah", voltage: "48.6 V", soh: null, status: "In Maintenance", location: "Service Center",   assignedTo: "",            updated: "20 May 2024, 09:20 AM" },
  { id: 7, batteryId: "BAT-450X-12340007", serial: "BAT450X2120007", type: "Li-ion", capacity: "45 Ah", voltage: "48.6 V", soh: null, status: "Decommissioned", location: "Warehouse",        assignedTo: "",            updated: "19 May 2024, 05:15 PM" },
]

const STATUS_TONES = {
  "Healthy":        "bg-[#DCFCE7] text-[#15803D]",
  "Fair":           "bg-[#FFEDD5] text-[#C2410C]",
  "Poor":           "bg-[#FEE2E2] text-[#B91C1C]",
  "In Maintenance": "bg-[#DBEAFE] text-[#1D4ED8]",
  "Decommissioned": "bg-[#EEF1F8] text-[#4C5577]",
}

const LOCATION_DATA = [
  { name: "Palika Bazaar, CP",   value: 80, color: "#7C3AED", pct: "31.25%" },
  { name: "Jantar Mantar, CP",   value: 48, color: "#22C55E", pct: "18.75%" },
  { name: "Karol Bagh",          value: 40, color: "#F59E0B", pct: "15.62%" },
  { name: "Raja Garden",         value: 32, color: "#3B82F6", pct: "12.50%" },
  { name: "Others",              value: 56, color: "#94A3B8", pct: "21.88%" },
]

const STATUS_DATA = [
  { name: "Available",      value: 132, color: "#22C55E", pct: "51.56%" },
  { name: "In Use",         value:  88, color: "#F59E0B", pct: "34.38%" },
  { name: "In Maintenance", value:  18, color: "#3B82F6", pct: "7.03%" },
  { name: "Decommissioned", value:  18, color: "#EF4444", pct: "7.03%" },
]

const HEALTH_DATA = [
  { name: "Healthy (80–100%)", value: 162, color: "#22C55E", pct: "63.28%" },
  { name: "Fair (50–79%)",     value:  64, color: "#F59E0B", pct: "25.00%" },
  { name: "Poor (0–49%)",      value:  30, color: "#EF4444", pct: "11.72%" },
]

const LOW_HEALTH = [
  { batteryId: "BAT-450X-12340004", soh: 34, location: "Palika Bazaar, CP" },
  { batteryId: "BAT-450X-12340011", soh: 28, location: "Karol Bagh" },
  { batteryId: "BAT-450X-12340019", soh: 22, location: "Jantar Mantar, CP" },
  { batteryId: "BAT-450X-12340023", soh: 18, location: "Raja Garden" },
]

const TOTAL_ENTRIES = 256
const TOTAL_PAGES = 37

/* ============================================================================
 * Small primitives
 * ========================================================================== */

function KpiCard ({ item }) {
  const t = TONES[item.tone] || TONES.primary
  const Icon = item.icon
  return (
    <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] px-5 py-4 flex items-center gap-3">
      <div className={`w-11 h-11 rounded-2xl grid place-items-center shrink-0 ${t.bg}`}>
        <Icon className={`w-5 h-5 ${t.fg}`} />
      </div>
      <div className="min-w-0">
        <p className="text-[12px] text-[#69718C]">{item.label}</p>
        <p className="text-[22px] font-bold text-[#1E2340] leading-7">{item.value}</p>
        {item.caption ? (
          item.captionLink ? (
            <button type="button" className="text-[11px] font-semibold text-[#6A5ACD] hover:underline">{item.caption}</button>
          ) : (
            <p className="text-[11px] text-[#69718C]">{item.caption}</p>
          )
        ) : null}
      </div>
    </div>
  )
}

function FilterSelect ({ icon: Icon, label }) {
  return (
    <div className="relative">
      <div className="absolute -top-1.5 left-3 px-1 bg-white text-[10px] font-semibold text-[#69718C]">{label.split(" ").length > 1 ? label.split(" ").slice(-1)[0] : ""}</div>
      <div className="flex items-center border border-[#D9DDF0] bg-white rounded-xl pl-3 pr-9 py-2.5 min-w-[170px]">
        {Icon ? <Icon size={13} className="text-[#8D93AD] mr-2 shrink-0" /> : null}
        <span className="text-[13px] text-[#1E2340] font-medium truncate">{label}</span>
      </div>
      <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8D93AD] pointer-events-none" />
    </div>
  )
}

function SoHBar ({ value }) {
  if (value == null) return <span className="text-[#8D93AD]">—</span>
  const v = Math.max(0, Math.min(100, Number(value)))
  const color =
    v >= 80 ? "bg-[#22C55E]" :
    v >= 50 ? "bg-[#F59E0B]" :
              "bg-[#EF4444]"
  return (
    <div className="flex items-center gap-2 min-w-[110px]">
      <span className="text-[13px] font-semibold text-[#1E2340] tabular-nums w-9">{v}%</span>
      <div className="flex-1 h-1.5 rounded-full bg-[#EEF1F8] overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${v}%` }} />
      </div>
    </div>
  )
}

function StatusPill ({ status }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[12px] font-semibold whitespace-nowrap ${STATUS_TONES[status] || "bg-[#EEF1F8] text-[#4C5577]"}`}>
      {status}
    </span>
  )
}

function DonutCard ({ title, data, totalLabel = "Total", action }) {
  const total = data.reduce((s, d) => s + Number(d.value || 0), 0)
  return (
    <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[14px] font-semibold text-[#1E2340]">{title}</h3>
        {action}
      </div>
      <div className="flex items-center gap-4">
        <div className="relative w-[140px] h-[140px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} dataKey="value" innerRadius={48} outerRadius={66} paddingAngle={2} stroke="none">
                {data.map((d, i) => <Cell key={`${title}-${i}`} fill={d.color} />)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 grid place-items-center pointer-events-none">
            <div className="text-center">
              <p className="text-[20px] font-bold text-[#1E2340] leading-6">{total}</p>
              <p className="text-[10px] text-[#69718C]">{totalLabel}</p>
            </div>
          </div>
        </div>
        <ul className="flex-1 space-y-2 text-[12px]">
          {data.map((d) => (
            <li key={d.name} className="flex items-start justify-between gap-2">
              <span className="inline-flex items-start gap-2 text-[#4C5577] min-w-0">
                <span className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: d.color }} />
                <span className="truncate">{d.name}</span>
              </span>
              <span className="text-[#1E2340] font-semibold tabular-nums shrink-0">
                {d.value} <span className="text-[#8D93AD] font-normal">({d.pct})</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ============================================================================
 * Page
 * ========================================================================== */

export default function BatteryInventory () {
  const navigate = useNavigate()
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState({})

  const pages = useMemo(() => {
    return [
      { kind: "page", n: 1 },
      { kind: "page", n: 2 },
      { kind: "page", n: 3 },
      { kind: "page", n: 4 },
      { kind: "page", n: 5 },
      { kind: "ellipsis" },
      { kind: "page", n: TOTAL_PAGES },
    ]
  }, [])

  const allChecked = BATTERIES.every((b) => selected[b.id])
  const someChecked = !allChecked && BATTERIES.some((b) => selected[b.id])

  const toggleAll = () => {
    if (allChecked) {
      setSelected({})
    } else {
      const next = {}
      BATTERIES.forEach((b) => { next[b.id] = true })
      setSelected(next)
    }
  }
  const toggleOne = (id) => {
    setSelected((prev) => {
      const next = { ...prev }
      if (next[id]) delete next[id]
      else next[id] = true
      return next
    })
  }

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
            <span className="font-semibold text-[#1E2340]">Battery Inventory</span>
          </nav>

          {/* TITLE */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
            <div>
              <h1 className="text-[22px] font-bold text-[#1E2340] leading-tight">Battery Inventory</h1>
              <p className="text-[12px] text-[#69718C] mt-0.5">Manage and track all battery stock across locations</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-[#6A5ACD] text-white rounded-xl text-[13px] font-semibold hover:bg-[#5C4CC4]">
                + Add Battery
              </button>
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-semibold">
                <Upload size={13} /> Import
              </button>
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-semibold">
                <Download size={13} /> Export
              </button>
            </div>
          </div>

          {/* KPI ROW */}
          <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-5">
            {KPIS.map((k) => <KpiCard key={k.id} item={k} />)}
          </section>

          {/* FILTER ROW */}
          <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] p-3 mb-5">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[240px]">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8D93AD]" />
                <input
                  type="text"
                  placeholder="Search by Battery ID / Serial No."
                  className="w-full border border-[#D9DDF0] rounded-xl pl-9 pr-3 py-2.5 text-[13px] placeholder:text-[#B0B6CE] focus:outline-none"
                />
              </div>
              <FilterSelect icon={ShieldAlert}        label="All Status" />
              <FilterSelect icon={Layers}             label="All Types" />
              <FilterSelect icon={BatteryCustomIcon}  label="All" />
              <FilterSelect icon={MapPin}             label="All Locations" />
              <button type="button" className="inline-flex items-center gap-2 px-3 py-2.5 border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-medium bg-white">
                <SlidersHorizontal size={13} /> More Filters
              </button>
              <div className="flex-1" />
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-medium bg-white hover:bg-[#F5F7FB]">
                <RotateCcw size={13} /> Reset
              </button>
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] text-white font-semibold bg-[#6A5ACD] hover:bg-[#5C4CC4]">
                Apply
              </button>
            </div>
          </div>

          {/* TABLE */}
          <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] overflow-hidden mb-5">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#FAFBFE]">
                  <tr className="text-left text-[12px] uppercase tracking-wide text-[#69718C]">
                    <th className="px-4 py-3 w-10">
                      <input
                        type="checkbox"
                        checked={allChecked}
                        ref={(el) => { if (el) el.indeterminate = someChecked }}
                        onChange={toggleAll}
                        className="w-4 h-4 rounded border-[#D9DDF0] text-[#6A5ACD] focus:ring-[#6A5ACD]"
                      />
                    </th>
                    <th className="px-4 py-3 font-semibold">Battery ID</th>
                    <th className="px-4 py-3 font-semibold">Serial Number</th>
                    <th className="px-4 py-3 font-semibold">Battery Type</th>
                    <th className="px-4 py-3 font-semibold">Capacity</th>
                    <th className="px-4 py-3 font-semibold">Voltage</th>
                    <th className="px-4 py-3 font-semibold">SoH (Health)</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Location</th>
                    <th className="px-4 py-3 font-semibold">In Use / Assigned To</th>
                    <th className="px-4 py-3 font-semibold">Last Updated</th>
                    <th className="px-4 py-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {BATTERIES.map((b) => {
                    const isSelected = !!selected[b.id]
                    return (
                      <tr key={b.id} className={`border-t border-[#ECEEF6] hover:bg-[#FAFBFE] ${isSelected ? "bg-[#F5F3FF]" : ""}`}>
                        <td className="px-4 py-3">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleOne(b.id)}
                            className="w-4 h-4 rounded border-[#D9DDF0] text-[#6A5ACD] focus:ring-[#6A5ACD]"
                          />
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-[13px] font-semibold text-[#6A5ACD]">{b.batteryId}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-[13px] text-[#4C5577]">{b.serial}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-[13px] text-[#4C5577]">{b.type}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-[13px] text-[#4C5577]">{b.capacity}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-[13px] text-[#4C5577]">{b.voltage}</td>
                        <td className="px-4 py-3"><SoHBar value={b.soh} /></td>
                        <td className="px-4 py-3"><StatusPill status={b.status} /></td>
                        <td className="px-4 py-3 whitespace-nowrap text-[13px] text-[#1E2340]">{b.location}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-[13px] font-semibold text-[#6A5ACD]">
                          {b.assignedTo || <span className="text-[#B0B6CE]">—</span>}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-[13px] text-[#4C5577]">{b.updated}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-1">
                            <button type="button" title="View" className="w-8 h-8 rounded-lg grid place-items-center text-[#6A5ACD] hover:bg-[#F5F3FF]">
                              <Eye size={14} />
                            </button>
                            <button type="button" title="More" className="w-8 h-8 rounded-lg grid place-items-center text-[#4C5577] hover:bg-[#F5F7FB]">
                              <MoreHorizontal size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className="px-4 py-4 border-t border-[#ECEEF6] flex flex-wrap items-center justify-between gap-3">
              <p className="text-[12px] text-[#69718C]">Showing 1 to {BATTERIES.length} of {TOTAL_ENTRIES} entries</p>
              <div className="flex items-center gap-1.5">
                <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} className="w-8 h-8 rounded-lg border border-[#ECEEF6] grid place-items-center text-[#69718C] hover:bg-[#F5F7FB]" aria-label="Previous">
                  <ChevronLeft size={14} />
                </button>
                {pages.map((p, idx) =>
                  p.kind === "ellipsis" ? (
                    <span key={`e-${idx}`} className="px-2 text-[12px] text-[#8D93AD]">…</span>
                  ) : (
                    <button
                      key={`p-${p.n}`}
                      type="button"
                      onClick={() => setPage(p.n)}
                      className={`min-w-[32px] h-8 px-2.5 rounded-lg text-[12px] font-semibold transition-colors ${
                        page === p.n
                          ? "bg-[#6A5ACD] text-white"
                          : "border border-[#ECEEF6] text-[#4C5577] hover:bg-[#F5F7FB]"
                      }`}
                    >
                      {p.n}
                    </button>
                  )
                )}
                <button type="button" onClick={() => setPage((p) => Math.min(TOTAL_PAGES, p + 1))} className="w-8 h-8 rounded-lg border border-[#ECEEF6] grid place-items-center text-[#69718C] hover:bg-[#F5F7FB]" aria-label="Next">
                  <ChevronRight size={14} />
                </button>

                <div className="ml-2 inline-flex items-center gap-1 border border-[#ECEEF6] rounded-lg pl-2 pr-1 py-1 text-[12px] text-[#4C5577]">
                  10 <span className="text-[#8D93AD]">/ page</span>
                  <ChevronDown size={12} className="text-[#8D93AD]" />
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM CHARTS ROW */}
          <section className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-5">
            <DonutCard
              title="Stock by Location"
              data={LOCATION_DATA}
              action={<button type="button" className="text-[11px] font-medium text-[#6A5ACD] hover:underline">View All</button>}
            />
            <DonutCard
              title="Stock by Status"
              data={STATUS_DATA}
              action={<button type="button" className="text-[11px] font-medium text-[#6A5ACD] hover:underline">View All</button>}
            />
            <DonutCard
              title="Health Distribution"
              data={HEALTH_DATA}
              action={<button type="button" className="text-[11px] font-medium text-[#6A5ACD] hover:underline">View All</button>}
            />

            <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[14px] font-semibold text-[#1E2340]">Low Health Alerts</h3>
                <button type="button" className="text-[11px] font-medium text-[#6A5ACD] hover:underline">View All</button>
              </div>
              <ul className="space-y-2.5">
                {LOW_HEALTH.map((row) => (
                  <li key={row.batteryId} className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg grid place-items-center bg-[#FEE2E2] shrink-0">
                      <AlertTriangle size={14} className="text-[#B91C1C]" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] font-semibold text-[#6A5ACD] truncate">{row.batteryId}</p>
                      <p className="text-[11px] text-[#69718C] truncate">{row.location}</p>
                    </div>
                    <span className="text-[12px] font-bold text-[#B91C1C] tabular-nums">{row.soh}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* FOOTER NOTE */}
          <div className="text-center text-[12px] text-[#8D93AD] py-3 flex items-center justify-center gap-2">
            <span className="inline-block w-1 h-1 rounded-full bg-[#B0B6CE]" />
            Data is auto refreshed every 5 minutes <span className="text-[#D9DDF0]">•</span> Last updated: 20 May 2024, 10:15 AM
            <RotateCcw size={11} className="text-[#8D93AD]" />
          </div>
        </div>
      </main>
    </div>
  )
}

/* Local icon alias just to give the third filter a distinct icon */
function BatteryCustomIcon (props) {
  return <Filter {...props} />
}
