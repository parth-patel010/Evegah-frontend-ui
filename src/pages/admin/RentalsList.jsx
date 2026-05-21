import { useMemo, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  Area,
  AreaChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts"
import {
  AlertTriangle,
  Bell,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Download,
  Eye,
  Filter,
  IndianRupee,
  MapPin,
  Menu,
  MoreVertical,
  Pencil,
  Plus,
  ReceiptText,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react"

import AdminSidebar from "../../components/admin/AdminSidebar"

/* ============================================================================
 * Dummy data
 * ========================================================================== */

const adminAvatar = "https://api.dicebear.com/9.x/adventurer/svg?seed=Akash"
const avatarFor   = (seed) => `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(seed)}&backgroundColor=ffd5dc,b6e3f4,c0aede,ffdfbf,d1d4f9`

const KPIS = [
  { id: "total",     icon: ReceiptText,   tone: "primary", label: "Total Rentals",  value: "487",     caption: "All time" },
  { id: "active",    icon: CheckCircle2,  tone: "success", label: "Active Rentals", value: "124",     caption: "Currently ongoing" },
  { id: "completed", icon: CheckCircle2,  tone: "info",    label: "Completed",      value: "312",     caption: "Successfully closed" },
  { id: "overdue",   icon: AlertTriangle, tone: "danger",  label: "Overdue",        value: "7",       caption: "Past return date" },
  { id: "revenue",   icon: CircleDollarSign, tone: "lime", label: "Revenue (MTD)",  value: "₹4.82L",  caption: "↑ 11.4% vs last month" },
]

const TONES = {
  primary: { bg: "bg-[#EFEBFA]", fg: "text-[#6A5ACD]" },
  success: { bg: "bg-[#DCFCE7]", fg: "text-[#15803D]" },
  info:    { bg: "bg-[#DBEAFE]", fg: "text-[#1D4ED8]" },
  warning: { bg: "bg-[#FEF3C7]", fg: "text-[#B45309]" },
  danger:  { bg: "bg-[#FEE2E2]", fg: "text-[#B91C1C]" },
  lime:    { bg: "bg-[#F1FAD0]", fg: "text-[#78B00F]" },
}

const VEHICLE_ICON = {
  Scooty: "/geo_feching.png",
  Bike:   "/Blue.png",
}

const STATUS_PILL = {
  "Active":    "bg-[#DCFCE7] text-[#15803D]",
  "Pending":   "bg-[#FEF3C7] text-[#B45309]",
  "Completed": "bg-[#DBEAFE] text-[#1D4ED8]",
  "Overdue":   "bg-[#FEE2E2] text-[#B91C1C]",
  "Cancelled": "bg-[#F3F4F6] text-[#4B5563]",
}
const STATUS_DOT = {
  "Active":    "bg-emerald-500",
  "Pending":   "bg-amber-500",
  "Completed": "bg-blue-500",
  "Overdue":   "bg-rose-500",
  "Cancelled": "bg-slate-400",
}

const PLAN_PILL = {
  "Weekly":  "bg-[#EDE9FE] text-[#6D28D9]",
  "Monthly": "bg-[#DBEAFE] text-[#1D4ED8]",
  "Daily":   "bg-[#FEF3C7] text-[#B45309]",
}

const RENTALS = [
  { id: "RNT-2024-1287", rider: { name: "Anil Kumar",   phone: "+91 98765 12345", id: "RD-1024" }, vehicle: { plate: "DL01AB1234", type: "Scooty" }, plan: "Monthly", duration: "30 days", start: "01 May 2024", end: "31 May 2024", amount: 4500, status: "Active",    zone: "Connaught Place" },
  { id: "RNT-2024-1288", rider: { name: "Priya Singh",  phone: "+91 98765 23456", id: "RD-1025" }, vehicle: { plate: "DL05CD5678", type: "Bike"   }, plan: "Weekly",  duration: "7 days",  start: "16 May 2024", end: "23 May 2024", amount: 1450, status: "Active",    zone: "Karol Bagh" },
  { id: "RNT-2024-1289", rider: { name: "Suresh Patel", phone: "+91 98765 34567", id: "RD-1026" }, vehicle: { plate: "DL08EF9012", type: "Scooty" }, plan: "Monthly", duration: "30 days", start: "10 Apr 2024", end: "10 May 2024", amount: 4500, status: "Completed", zone: "Jantar Mantar" },
  { id: "RNT-2024-1290", rider: { name: "Meera Reddy",  phone: "+91 98765 45678", id: "RD-1027" }, vehicle: { plate: "DL02GH3456", type: "Bike"   }, plan: "Weekly",  duration: "7 days",  start: "12 May 2024", end: "19 May 2024", amount: 1450, status: "Overdue",   zone: "Paharganj" },
  { id: "RNT-2024-1291", rider: { name: "Karan Joshi",  phone: "+91 98765 56789", id: "RD-1028" }, vehicle: { plate: "DL09KL3456", type: "Scooty" }, plan: "Daily",   duration: "3 days",  start: "20 May 2024", end: "23 May 2024", amount: 720,  status: "Pending",   zone: "Pragati Maidan" },
  { id: "RNT-2024-1292", rider: { name: "Asha Verma",   phone: "+91 98765 67890", id: "RD-1029" }, vehicle: { plate: "DL10IJ7890", type: "Scooty" }, plan: "Monthly", duration: "30 days", start: "05 May 2024", end: "04 Jun 2024", amount: 4500, status: "Active",    zone: "Connaught Place" },
  { id: "RNT-2024-1293", rider: { name: "Rohit Yadav",  phone: "+91 98765 78901", id: "RD-1030" }, vehicle: { plate: "DL07KL1234", type: "Bike"   }, plan: "Monthly", duration: "30 days", start: "01 Apr 2024", end: "30 Apr 2024", amount: 5200, status: "Completed", zone: "Raja Garden" },
  { id: "RNT-2024-1294", rider: { name: "Divya Sharma", phone: "+91 98765 89012", id: "RD-1031" }, vehicle: { plate: "DL11MN5678", type: "Scooty" }, plan: "Weekly",  duration: "7 days",  start: "18 May 2024", end: "25 May 2024", amount: 1450, status: "Active",    zone: "Rajendra Place" },
  { id: "RNT-2024-1295", rider: { name: "Naveen Gupta", phone: "+91 98765 90123", id: "RD-1032" }, vehicle: { plate: "DL14PQ9012", type: "Bike"   }, plan: "Weekly",  duration: "7 days",  start: "08 May 2024", end: "15 May 2024", amount: 1650, status: "Overdue",   zone: "Pitampura" },
  { id: "RNT-2024-1296", rider: { name: "Vikas Mehta",  phone: "+91 98765 01234", id: "RD-1033" }, vehicle: null,                                  plan: "Weekly",  duration: "7 days",  start: "10 May 2024", end: "17 May 2024", amount: 0,    status: "Cancelled", zone: "Connaught Place" },
]

const TABS = [
  { id: "all",       label: "All Rentals", count: 487 },
  { id: "active",    label: "Active",      count: 124 },
  { id: "pending",   label: "Pending",     count: 32  },
  { id: "completed", label: "Completed",   count: 312 },
  { id: "overdue",   label: "Overdue",     count: 7   },
  { id: "cancelled", label: "Cancelled",   count: 12  },
]

const STATUS_DONUT = [
  { name: "Active",    value: 124, color: "#16A34A", pct: "25.5%" },
  { name: "Pending",   value: 32,  color: "#F59E0B", pct: "6.6%"  },
  { name: "Completed", value: 312, color: "#2563EB", pct: "64.1%" },
  { name: "Overdue",   value: 7,   color: "#DC2626", pct: "1.4%"  },
  { name: "Cancelled", value: 12,  color: "#94A3B8", pct: "2.5%"  },
]

const REVENUE_TREND = [
  { day: "Mon", value: 42_500 },
  { day: "Tue", value: 56_200 },
  { day: "Wed", value: 48_900 },
  { day: "Thu", value: 71_400 },
  { day: "Fri", value: 65_800 },
  { day: "Sat", value: 82_100 },
  { day: "Sun", value: 74_600 },
]

const ACTIVITY = [
  { id: 1, tone: "emerald", actor: "Anil Kumar",   verb: "started a new Monthly rental on DL01AB1234", time: "Just now" },
  { id: 2, tone: "indigo",  actor: "Suresh Patel", verb: "successfully closed RNT-2024-1289",          time: "20 min ago" },
  { id: 3, tone: "rose",    actor: "Meera Reddy",  verb: "rental went overdue (RNT-2024-1290)",        time: "2 hours ago" },
  { id: 4, tone: "amber",   actor: "Karan Joshi",  verb: "requested a Daily plan extension",           time: "Yesterday" },
  { id: 5, tone: "emerald", actor: "Asha Verma",   verb: "renewed her Monthly plan",                   time: "2 days ago" },
]
const DOT_TONES = {
  emerald: "bg-emerald-500",
  indigo:  "bg-indigo-500",
  amber:   "bg-amber-500",
  rose:    "bg-rose-500",
}

const TOTAL_ENTRIES = 487
const TOTAL_PAGES   = 49

/* ============================================================================
 * Primitives
 * ========================================================================== */

function KpiCard ({ item }) {
  const t = TONES[item.tone] || TONES.primary
  const Icon = item.icon
  return (
    <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] px-5 py-4 flex items-center gap-3">
      <div className={`w-12 h-12 rounded-2xl grid place-items-center shrink-0 ${t.bg}`}>
        <Icon className={`w-6 h-6 ${t.fg}`} />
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
      <div className="flex items-center border border-[#D9DDF0] bg-white rounded-xl pl-3 pr-9 py-2.5 min-w-[160px]">
        {Icon ? <Icon size={13} className="text-[#8D93AD] mr-2 shrink-0" /> : null}
        <span className="text-[13px] text-[#1E2340] font-medium truncate">{value}</span>
      </div>
      <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8D93AD] pointer-events-none" />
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

function RevenueTooltip ({ active, payload }) {
  if (!active || !payload?.length) return null
  const v = payload[0].value
  return (
    <div className="bg-white border border-[#ECEEF6] rounded-lg px-2.5 py-1.5 shadow-md text-[11px]">
      <p className="font-semibold text-[#1E2340]">{payload[0].payload.day}</p>
      <p className="text-[#4C5577]">₹{v.toLocaleString("en-IN")}</p>
    </div>
  )
}

/* ============================================================================
 * Page
 * ========================================================================== */

export default function RentalsList () {
  const navigate = useNavigate()
  const [page, setPage] = useState(1)
  const [tab, setTab] = useState("all")
  const [selected, setSelected] = useState({})

  const filtered = useMemo(() => {
    if (tab === "active")    return RENTALS.filter((r) => r.status === "Active")
    if (tab === "pending")   return RENTALS.filter((r) => r.status === "Pending")
    if (tab === "completed") return RENTALS.filter((r) => r.status === "Completed")
    if (tab === "overdue")   return RENTALS.filter((r) => r.status === "Overdue")
    if (tab === "cancelled") return RENTALS.filter((r) => r.status === "Cancelled")
    return RENTALS
  }, [tab])

  const pageNumbers = useMemo(() => {
    if (TOTAL_PAGES <= 5) return Array.from({ length: TOTAL_PAGES }, (_, i) => i + 1)
    return [1, 2, 3, "…", TOTAL_PAGES - 1, TOTAL_PAGES]
  }, [])

  const allChecked  = filtered.length > 0 && filtered.every((r) => selected[r.id])
  const someChecked = !allChecked && filtered.some((r) => selected[r.id])

  const toggleAll = () => {
    if (allChecked) {
      setSelected({})
    } else {
      const next = { ...selected }
      filtered.forEach((r) => { next[r.id] = true })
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

  const donutTotal = STATUS_DONUT.reduce((s, d) => s + Number(d.value || 0), 0)
  const weekRevenue = REVENUE_TREND.reduce((s, d) => s + Number(d.value || 0), 0)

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
                <img src={adminAvatar} alt="" className="w-9 h-9 rounded-full object-cover border border-[#E1E5F4]" />
                <div>
                  <div className="text-[15px] font-semibold text-[#1E2340] leading-5">Hello, Akash <span aria-hidden>👋</span></div>
                  <div className="text-[11px] text-[#69718C]">Zone Admin</div>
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
            <Link to="/admin/dashboard" className="hover:text-[#1E2340]">Admin</Link>
            <ChevronRight size={12} className="text-[#B0B6CE]" />
            <span className="font-semibold text-[#1E2340]">Rentals</span>
          </nav>

          {/* TITLE + ACTIONS */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
            <div>
              <h1 className="text-[22px] font-bold text-[#1E2340] leading-tight">Rentals</h1>
              <p className="text-[12px] text-[#69718C] mt-0.5">Track active rentals, history, billing and rental agreements.</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-semibold hover:bg-[#F5F7FB]">
                <Download size={13} /> Export
              </button>
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-[#6A5ACD] text-white rounded-xl text-[13px] font-bold hover:bg-[#5C4CC4]">
                <Plus size={14} /> New Rental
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
                  placeholder="Search by rental ID, rider name, or vehicle plate"
                  className="w-full border border-[#D9DDF0] rounded-xl pl-9 pr-3 py-2.5 text-[13px] placeholder:text-[#B0B6CE] focus:outline-none"
                />
              </div>
              <FilterSelect icon={CheckCircle2} label="Status"   value="All Status" />
              <FilterSelect icon={ReceiptText}  label="Plan"     value="All Plans"  />
              <FilterSelect icon={MapPin}       label="Zone"     value="All Zones"  />
              <FilterSelect icon={Calendar}     label="Date"     value="This Month" />
              <button type="button" className="inline-flex items-center gap-2 px-3 py-2.5 border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-medium bg-white">
                <SlidersHorizontal size={13} /> More
              </button>
              <div className="flex-1" />
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-medium bg-white hover:bg-[#F5F7FB]">
                <RotateCcw size={13} /> Reset
              </button>
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] text-white font-semibold bg-[#6A5ACD] hover:bg-[#5C4CC4]">
                <Filter size={13} /> Apply
              </button>
            </div>
          </div>

          {/* TABS */}
          <div className="border-b border-[#ECEEF6] mb-2 flex items-center gap-6 overflow-x-auto">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`relative pb-3 text-[13px] inline-flex items-center gap-2 whitespace-nowrap transition-colors ${
                  tab === t.id
                    ? "text-[#6A5ACD] font-semibold"
                    : "text-[#69718C] font-medium hover:text-[#1E2340]"
                }`}
              >
                {t.label}
                <span className={`text-[11px] px-1.5 py-0.5 rounded-md font-semibold ${tab === t.id ? "bg-[#EFEBFA] text-[#6A5ACD]" : "bg-[#EEF1F8] text-[#69718C]"}`}>
                  {t.count}
                </span>
                {tab === t.id ? (
                  <span className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#6A5ACD] rounded-t-full" />
                ) : null}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 mt-2">
            {/* TABLE */}
            <div className="xl:col-span-9">
              <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] overflow-hidden">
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
                        <th className="px-4 py-3 font-semibold">Rental ID</th>
                        <th className="px-4 py-3 font-semibold">Rider</th>
                        <th className="px-4 py-3 font-semibold">Vehicle</th>
                        <th className="px-4 py-3 font-semibold">Plan</th>
                        <th className="px-4 py-3 font-semibold">Period</th>
                        <th className="px-4 py-3 font-semibold text-right">Amount</th>
                        <th className="px-4 py-3 font-semibold">Status</th>
                        <th className="px-4 py-3 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.length === 0 ? (
                        <tr>
                          <td colSpan={9} className="px-4 py-10 text-center text-[13px] text-[#8D93AD]">
                            No rentals in this view.
                          </td>
                        </tr>
                      ) : filtered.map((r) => {
                        const isSelected = !!selected[r.id]
                        return (
                          <tr
                            key={r.id}
                            className={`border-t border-[#ECEEF6] hover:bg-[#FAFBFE] cursor-pointer ${isSelected ? "bg-[#F5F3FF]" : ""}`}
                          >
                            <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => toggleOne(r.id)}
                                className="w-4 h-4 rounded border-[#D9DDF0] text-[#6A5ACD] focus:ring-[#6A5ACD]"
                              />
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <p className="text-[13px] font-bold text-[#6A5ACD] hover:underline">{r.id}</p>
                              <p className="text-[11px] text-[#69718C]">{r.zone}</p>
                            </td>
                            <td
                              className="px-4 py-3 whitespace-nowrap"
                              onClick={() => navigate(`/admin/riders/${r.rider.id}`)}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <img src={avatarFor(r.rider.name)} alt="" className="w-9 h-9 rounded-full object-cover border border-[#ECEEF6] bg-[#F5F7FB] shrink-0" />
                                <div className="min-w-0">
                                  <p className="text-[13px] font-semibold text-[#1E2340] truncate">{r.rider.name}</p>
                                  <p className="text-[11px] text-[#69718C] truncate">{r.rider.phone}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              {r.vehicle ? (
                                <div className="flex items-center gap-2">
                                  <img src={VEHICLE_ICON[r.vehicle.type] || "/geo_feching.png"} alt="" className="w-6 h-6 object-contain" />
                                  <div className="leading-4">
                                    <p className="text-[12.5px] font-semibold text-[#1E2340]">{r.vehicle.plate}</p>
                                    <p className="text-[11px] text-[#69718C]">{r.vehicle.type}</p>
                                  </div>
                                </div>
                              ) : (
                                <span className="text-[12px] text-[#B0B6CE]">— unassigned —</span>
                              )}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="leading-4">
                                <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold ${PLAN_PILL[r.plan] || "bg-[#EEF1F8] text-[#69718C]"}`}>
                                  {r.plan}
                                </span>
                                <p className="text-[11px] text-[#69718C] mt-0.5">{r.duration}</p>
                              </div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-[12px] text-[#4C5577]">
                              <p>{r.start}</p>
                              <p className="text-[11px] text-[#8D93AD]">→ {r.end}</p>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-right">
                              <span className="inline-flex items-center gap-0.5 text-[13px] font-bold text-[#1E2340] tabular-nums">
                                <IndianRupee size={12} />{r.amount.toLocaleString("en-IN")}
                              </span>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[12px] font-semibold ${STATUS_PILL[r.status]}`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[r.status]}`} />
                                {r.status}
                              </span>
                            </td>
                            <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                              <div className="flex items-center justify-end gap-1">
                                <button type="button" title="View" className="w-8 h-8 rounded-lg grid place-items-center text-[#6A5ACD] hover:bg-[#F5F3FF]">
                                  <Eye size={14} />
                                </button>
                                <button type="button" title="Edit" className="w-8 h-8 rounded-lg grid place-items-center text-[#4C5577] hover:bg-[#F5F7FB]">
                                  <Pencil size={14} />
                                </button>
                                <button type="button" title="More" className="w-8 h-8 rounded-lg grid place-items-center text-[#4C5577] hover:bg-[#F5F7FB]">
                                  <MoreVertical size={14} />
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
                    Showing 1 to {filtered.length} of {TOTAL_ENTRIES} rentals
                  </p>
                  <div className="flex items-center gap-1.5">
                    <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} className="w-8 h-8 rounded-lg border border-[#ECEEF6] grid place-items-center text-[#69718C] hover:bg-[#F5F7FB]" aria-label="Previous">
                      <ChevronLeft size={14} />
                    </button>
                    {pageNumbers.map((n, i) => n === "…" ? (
                      <span key={`dots-${i}`} className="px-2 text-[12px] text-[#8D93AD]">…</span>
                    ) : (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setPage(n)}
                        className={`min-w-[32px] h-8 px-2.5 rounded-lg text-[12px] font-semibold transition-colors ${
                          page === n
                            ? "bg-[#6A5ACD] text-white"
                            : "border border-[#ECEEF6] text-[#4C5577] hover:bg-[#F5F7FB]"
                        }`}
                      >
                        {n}
                      </button>
                    ))}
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

            {/* SIDE PANEL */}
            <aside className="xl:col-span-3 space-y-4">
              <SectionCard
                title="Revenue Trend"
                action={<span className="text-[11px] font-medium text-[#69718C]">Last 7 days</span>}
              >
                <p className="text-[20px] font-bold text-[#1E2340] leading-6">₹{weekRevenue.toLocaleString("en-IN")}</p>
                <p className="text-[11px] text-[#16A34A] font-semibold">↑ 14.2% vs previous week</p>
                <div className="mt-3 h-[110px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={REVENUE_TREND} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%"   stopColor="#6A5ACD" stopOpacity={0.35} />
                          <stop offset="100%" stopColor="#6A5ACD" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <Tooltip content={<RevenueTooltip />} cursor={{ stroke: "#E5E7EB", strokeDasharray: 3 }} />
                      <Area type="monotone" dataKey="value" stroke="#6A5ACD" strokeWidth={2} fill="url(#revFill)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <ul className="grid grid-cols-7 text-[10px] text-[#8D93AD] text-center mt-1">
                  {REVENUE_TREND.map((d) => <li key={d.day}>{d.day}</li>)}
                </ul>
              </SectionCard>

              <SectionCard title="Status Distribution">
                <div className="flex items-center gap-3">
                  <div className="relative w-[120px] h-[120px] shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={STATUS_DONUT} dataKey="value" innerRadius={42} outerRadius={56} paddingAngle={2} stroke="none">
                          {STATUS_DONUT.map((d) => <Cell key={d.name} fill={d.color} />)}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 grid place-items-center pointer-events-none">
                      <div className="text-center">
                        <p className="text-[18px] font-bold text-[#1E2340] leading-5">{donutTotal}</p>
                        <p className="text-[10px] text-[#69718C]">Total</p>
                      </div>
                    </div>
                  </div>
                  <ul className="flex-1 space-y-1.5 text-[11.5px]">
                    {STATUS_DONUT.map((d) => (
                      <li key={d.name} className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-[#4C5577]">
                          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                          {d.name}
                        </span>
                        <span className="font-semibold text-[#1E2340] tabular-nums">
                          {d.value} <span className="text-[#8D93AD] font-normal">({d.pct})</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SectionCard>

              <SectionCard
                title="Recent Activity"
                action={<button type="button" className="text-[11px] font-medium text-[#6A5ACD] hover:underline">View All</button>}
              >
                <ol className="relative ml-1.5 border-l border-dashed border-[#E5E7EB] space-y-3.5">
                  {ACTIVITY.map((a) => (
                    <li key={a.id} className="pl-4 relative">
                      <span className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-white ${DOT_TONES[a.tone]}`} />
                      <p className="text-[12px] text-[#1E2340] leading-4">
                        <span className="font-semibold">{a.actor}</span>{" "}
                        <span className="text-[#4C5577]">{a.verb}</span>
                      </p>
                      <p className="text-[11px] text-[#8D93AD] mt-0.5">{a.time}</p>
                    </li>
                  ))}
                </ol>
              </SectionCard>
            </aside>
          </div>
        </div>
      </main>
    </div>
  )
}
