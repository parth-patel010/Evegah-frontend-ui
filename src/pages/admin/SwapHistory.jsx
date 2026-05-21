import { useMemo, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  Bell,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Eye,
  Filter,
  Layers,
  Loader2,
  MapPin,
  Menu,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldAlert,
  XCircle,
} from "lucide-react"

import AdminSidebar from "../../components/admin/AdminSidebar"

/* ============================================================================
 * Dummy data
 * ========================================================================== */

const userAvatar = "https://api.dicebear.com/9.x/adventurer/svg?seed=Akash"

const KPIS = [
  { id: "total",     tone: "primary", icon: RefreshCw,   label: "Total Swaps",        value: "1,284", caption: "All time" },
  { id: "completed", tone: "success", icon: CheckCircle2, label: "Completed",          value: "1,186", caption: "92.37%" },
  { id: "ongoing",   tone: "info",    icon: Loader2,     label: "Ongoing",            value: "12",    caption: "0.93%", spin: true },
  { id: "failed",    tone: "danger",  icon: XCircle,     label: "Failed / Cancelled", value: "86",    caption: "6.70%" },
  { id: "locations", tone: "violet",  icon: MapPin,      label: "Total Locations",    value: "18",    caption: "Across all zones" },
]

const TONES = {
  primary: { bg: "bg-[#EFEBFA]", fg: "text-[#6A5ACD]" },
  success: { bg: "bg-[#DCFCE7]", fg: "text-[#15803D]" },
  info:    { bg: "bg-[#DBEAFE]", fg: "text-[#1D4ED8]" },
  danger:  { bg: "bg-[#FEE2E2]", fg: "text-[#B91C1C]" },
  violet:  { bg: "bg-[#E0E7FF]", fg: "text-[#3730A3]" },
}

const SWAPS = [
  { id: "SWP-2024-0519-0001", date: "20 May 2024",  time: "10:15 AM", vehicle: "EV-12KA-1234", model: "Ather 450X", oldId: "BAT-450X-12340001", oldPct: 78, newId: "BAT-450X-12340015", newPct: 100, type: "Manual", location: "Palika Bazaar, CP",  by: "Rahul Sharma", status: "Completed", duration: "03m 24s" },
  { id: "SWP-2024-0519-0002", date: "20 May 2024",  time: "09:50 AM", vehicle: "EV-12KA-1255", model: "Ather 450X", oldId: "BAT-450X-12340003", oldPct: 42, newId: "BAT-450X-12340016", newPct:  98, type: "Manual", location: "Jantar Mantar, CP",  by: "Ritu Sharma",  status: "Completed", duration: "03m 02s" },
  { id: "SWP-2024-0519-0003", date: "20 May 2024",  time: "09:20 AM", vehicle: "EV-12KA-1288", model: "Ather 450X", oldId: "BAT-450X-12340005", oldPct: 25, newId: "BAT-450X-12340017", newPct: 100, type: "Auto",   location: "Raja Garden",       by: "System",       status: "Completed", duration: "01m 48s" },
  { id: "SWP-2024-0519-0004", date: "20 May 2024",  time: "08:45 AM", vehicle: "EV-12KA-1211", model: "Ather 450X", oldId: "BAT-450X-12340002", oldPct: 15, newId: "BAT-450X-12340018", newPct:  96, type: "Manual", location: "Karol Bagh",        by: "Mohit Singh",  status: "Ongoing",   duration: "—" },
  { id: "SWP-2024-0519-0005", date: "20 May 2024",  time: "08:05 AM", vehicle: "EV-12KA-1306", model: "Ather 450X", oldId: "BAT-450X-12340007", oldPct: 10, newId: "BAT-450X-12340019", newPct: null, type: "Manual", location: "Palika Bazaar, CP", by: "Neha Gupta",   status: "Failed",    duration: "02m 10s" },
  { id: "SWP-2024-0518-0099", date: "19 May 2024",  time: "07:30 PM", vehicle: "EV-12KA-1220", model: "Ather 450X", oldId: "BAT-450X-12340001", oldPct: 28, newId: "BAT-450X-12340014", newPct: 100, type: "Auto",   location: "Service Center",    by: "System",       status: "Completed", duration: "01m 35s" },
  { id: "SWP-2024-0518-0098", date: "19 May 2024",  time: "06:40 PM", vehicle: "EV-12KA-1240", model: "Ather 450X", oldId: "BAT-450X-12340004", oldPct: 16, newId: "BAT-450X-12340012", newPct:  97, type: "Manual", location: "Raja Garden",       by: "Aarav Verma",  status: "Completed", duration: "02m 58s" },
  { id: "SWP-2024-0518-0097", date: "19 May 2024",  time: "05:25 PM", vehicle: "EV-12KA-1299", model: "Ather 450X", oldId: "BAT-450X-12340006", oldPct: 12, newId: "BAT-450X-12340011", newPct: 100, type: "Auto",   location: "Jantar Mantar, CP", by: "System",       status: "Completed", duration: "00m 22s" },
  { id: "SWP-2024-0518-0096", date: "19 May 2024",  time: "04:10 PM", vehicle: "EV-12KA-1277", model: "Ather 450X", oldId: "BAT-450X-12340003", oldPct: 30, newId: "BAT-450X-12340010", newPct:  95, type: "Manual", location: "Karol Bagh",        by: "Ritu Sharma",  status: "Completed", duration: "03m 01s" },
  { id: "SWP-2024-0518-0095", date: "19 May 2024",  time: "03:15 PM", vehicle: "EV-12KA-1212", model: "Ather 450X", oldId: "BAT-450X-12340005", oldPct: 22, newId: "BAT-450X-12340009", newPct: 100, type: "Auto",   location: "Palika Bazaar, CP", by: "System",       status: "Completed", duration: "01m 41s" },
]

const STATUS_TONES = {
  "Completed": "bg-[#DCFCE7] text-[#15803D]",
  "Ongoing":   "bg-[#DBEAFE] text-[#1D4ED8]",
  "Failed":    "bg-[#FEE2E2] text-[#B91C1C]",
}

const TOTAL_ENTRIES = 1284
const TOTAL_PAGES = 129
const TABS = [
  { id: "all",    label: "All Swaps" },
  { id: "manual", label: "Manual Swaps" },
  { id: "auto",   label: "Auto Swaps" },
]

/* ============================================================================
 * Primitives
 * ========================================================================== */

function KpiCard ({ item }) {
  const t = TONES[item.tone] || TONES.primary
  const Icon = item.icon
  return (
    <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] px-5 py-4 flex items-center gap-3">
      <div className={`w-12 h-12 rounded-2xl grid place-items-center shrink-0 ${t.bg}`}>
        <Icon className={`w-6 h-6 ${t.fg} ${item.spin ? "animate-spin" : ""}`} style={item.spin ? { animationDuration: "2.5s" } : undefined} />
      </div>
      <div className="min-w-0">
        <p className="text-[12px] text-[#69718C]">{item.label}</p>
        <p className="text-[22px] font-bold text-[#1E2340] leading-7">{item.value}</p>
        <p className="text-[11px] text-[#69718C]">{item.caption}</p>
      </div>
    </div>
  )
}

function FilterSelect ({ icon: Icon, label, value }) {
  return (
    <div className="relative">
      <div className="absolute -top-2 left-3 px-1 bg-white text-[10px] font-semibold text-[#69718C]">{label}</div>
      <div className="flex items-center border border-[#D9DDF0] bg-white rounded-xl pl-3 pr-9 py-2.5 min-w-[170px]">
        {Icon ? <Icon size={13} className="text-[#8D93AD] mr-2 shrink-0" /> : null}
        <span className="text-[13px] text-[#1E2340] font-medium truncate">{value}</span>
      </div>
      <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8D93AD] pointer-events-none" />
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

function CopyableId ({ text, className = "" }) {
  const onClick = () => {
    try { navigator.clipboard?.writeText(text) } catch { /* ignore */ }
  }
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span className="font-semibold text-[13px] text-[#6A5ACD]">{text}</span>
      <button
        type="button"
        onClick={onClick}
        title="Copy"
        className="w-5 h-5 rounded grid place-items-center text-[#8D93AD] hover:bg-[#F5F7FB] hover:text-[#4C5577]"
      >
        <Copy size={11} />
      </button>
    </span>
  )
}

function SortableTh ({ children, className = "" }) {
  return (
    <th className={`px-4 py-3 font-semibold ${className}`}>
      <span className="inline-flex items-center gap-1.5">
        {children}
        <ChevronDown size={11} className="text-[#B0B6CE]" />
      </span>
    </th>
  )
}

/* ============================================================================
 * Page
 * ========================================================================== */

export default function SwapHistory () {
  const navigate = useNavigate()
  const [page, setPage] = useState(1)
  const [tab, setTab] = useState("all")

  const pages = useMemo(() => [
    { kind: "page", n: 1 },
    { kind: "page", n: 2 },
    { kind: "page", n: 3 },
    { kind: "page", n: 4 },
    { kind: "page", n: 5 },
    { kind: "ellipsis" },
    { kind: "page", n: TOTAL_PAGES },
  ], [])

  const filtered = useMemo(() => {
    if (tab === "manual") return SWAPS.filter((s) => s.type === "Manual")
    if (tab === "auto")   return SWAPS.filter((s) => s.type === "Auto")
    return SWAPS
  }, [tab])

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
            <Link to="/admin/battery/inventory" className="hover:text-[#1E2340]">Battery</Link>
            <ChevronRight size={12} className="text-[#B0B6CE]" />
            <span className="font-semibold text-[#1E2340]">Swap History</span>
          </nav>

          {/* TITLE + ACTIONS */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
            <div>
              <h1 className="text-[22px] font-bold text-[#1E2340] leading-tight">Swap History</h1>
              <p className="text-[12px] text-[#69718C] mt-0.5">Track all battery swap activities and history</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-semibold">
                <Download size={13} /> Export
              </button>
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#6A5ACD] rounded-xl text-[13px] text-[#6A5ACD] font-semibold">
                <Filter size={13} /> Filters
              </button>
            </div>
          </div>

          {/* KPI ROW */}
          <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-5">
            {KPIS.map((k) => <KpiCard key={k.id} item={k} />)}
          </section>

          {/* FILTER ROW */}
          <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] p-3 mb-5">
            <div className="flex flex-wrap items-end gap-3">
              <div className="relative flex-1 min-w-[240px]">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8D93AD]" />
                <input
                  type="text"
                  placeholder="Search by Swap ID / Battery ID / Vehicle"
                  className="w-full border border-[#D9DDF0] rounded-xl pl-9 pr-3 py-2.5 text-[13px] placeholder:text-[#B0B6CE] focus:outline-none"
                />
              </div>
              <FilterSelect icon={Calendar}     label="Date Range" value="15 May 2024 - 20 May 2024" />
              <FilterSelect icon={ShieldAlert}  label="Status"     value="All Status" />
              <FilterSelect icon={Layers}       label="Swap Type"  value="All Types" />
              <FilterSelect icon={MapPin}       label="Location"   value="All Locations" />
              <div className="flex-1" />
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-medium bg-white hover:bg-[#F5F7FB]">
                <RotateCcw size={13} /> Reset
              </button>
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] text-white font-semibold bg-[#6A5ACD] hover:bg-[#5C4CC4]">
                Apply
              </button>
            </div>
          </div>

          {/* TABS */}
          <div className="border-b border-[#ECEEF6] mb-2 flex items-center gap-7">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`relative pb-3 text-[13px] transition-colors ${
                  tab === t.id
                    ? "text-[#6A5ACD] font-semibold"
                    : "text-[#69718C] font-medium hover:text-[#1E2340]"
                }`}
              >
                {t.label}
                {tab === t.id ? (
                  <span className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#6A5ACD] rounded-t-full" />
                ) : null}
              </button>
            ))}
          </div>

          {/* TABLE */}
          <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] overflow-hidden mb-5">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#FAFBFE]">
                  <tr className="text-left text-[12px] uppercase tracking-wide text-[#69718C]">
                    <th className="px-4 py-3 font-semibold">Swap ID</th>
                    <SortableTh>Date &amp; Time</SortableTh>
                    <SortableTh>Vehicle</SortableTh>
                    <SortableTh>Old Battery</SortableTh>
                    <SortableTh>New Battery</SortableTh>
                    <th className="px-4 py-3 font-semibold">Swap Type</th>
                    <th className="px-4 py-3 font-semibold">Location</th>
                    <th className="px-4 py-3 font-semibold">Swapped By</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Duration</th>
                    <th className="px-4 py-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s) => {
                    const isOngoing = s.status === "Ongoing"
                    return (
                      <tr key={s.id} className="border-t border-[#ECEEF6] hover:bg-[#FAFBFE]">
                        <td className="px-4 py-3 whitespace-nowrap"><CopyableId text={s.id} /></td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="text-[13px] text-[#1E2340]">{s.date}, {s.time}</div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="text-[13px] font-semibold text-[#1E2340]">{s.vehicle}</div>
                          <div className="text-[11px] text-[#69718C]">{s.model}</div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="text-[13px] font-semibold text-[#6A5ACD]">{s.oldId}</div>
                          <div className="text-[11px] text-[#69718C]">{s.oldPct}% (Out)</div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="text-[13px] font-semibold text-[#6A5ACD]">{s.newId}</div>
                          <div className="text-[11px] text-[#69718C]">
                            {s.newPct == null ? "—" : `${s.newPct}% (In)`}
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-[13px] text-[#4C5577]">{s.type}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-[13px] text-[#1E2340]">{s.location}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-[13px] text-[#1E2340]">{s.by}</td>
                        <td className="px-4 py-3"><StatusPill status={s.status} /></td>
                        <td className="px-4 py-3 whitespace-nowrap text-[13px] text-[#4C5577] tabular-nums">{s.duration}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              type="button"
                              title={isOngoing ? "Refresh" : "View"}
                              className={`w-8 h-8 rounded-lg grid place-items-center hover:bg-[#F5F7FB] ${isOngoing ? "text-[#1D4ED8]" : "text-[#6A5ACD]"}`}
                            >
                              {isOngoing ? <RefreshCw size={14} /> : <Eye size={14} />}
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
              <p className="text-[12px] text-[#69718C]">
                Showing 1 to {filtered.length} of {TOTAL_ENTRIES.toLocaleString("en-IN")} entries
              </p>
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
        </div>
      </main>
    </div>
  )
}
