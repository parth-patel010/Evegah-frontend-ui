import { useMemo, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts"
import {
  Ban,
  Bell,
  Bike,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  FileText,
  Filter,
  MapPin,
  Menu,
  MoreVertical,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Users as UsersIcon,
} from "lucide-react"

import AdminSidebar from "../../components/admin/AdminSidebar"

/* ============================================================================
 * Dummy data
 * ========================================================================== */

const adminAvatar  = "https://api.dicebear.com/9.x/adventurer/svg?seed=Akash"
const avatarFor    = (seed) => `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(seed)}&backgroundColor=ffd5dc,b6e3f4,c0aede,ffdfbf,d1d4f9`

const KPIS = [
  { id: "total",     icon: UsersIcon,     tone: "primary", label: "Total Riders",     value: "152", caption: "All registered" },
  { id: "active",    icon: CheckCircle2,  tone: "success", label: "Active Riders",    value: "124", caption: "With active rental" },
  { id: "onrent",    icon: Bike,          tone: "info",    label: "On-Rent",          value: "98",  caption: "Currently riding" },
  { id: "kyc",       icon: FileText,      tone: "warning", label: "KYC Pending",      value: "18",  caption: "Awaiting verification" },
  { id: "suspended", icon: Ban,           tone: "danger",  label: "Suspended",        value: "10",  caption: "Access blocked" },
]

const TONES = {
  primary: { bg: "bg-[#EFEBFA]", fg: "text-[#6A5ACD]" },
  success: { bg: "bg-[#DCFCE7]", fg: "text-[#15803D]" },
  info:    { bg: "bg-[#DBEAFE]", fg: "text-[#1D4ED8]" },
  warning: { bg: "bg-[#FEF3C7]", fg: "text-[#B45309]" },
  danger:  { bg: "bg-[#FEE2E2]", fg: "text-[#B91C1C]" },
}

const RIDERS = [
  { id: "RD-1024", name: "Anil Kumar",     phone: "+91 98765 12345", email: "anil.kumar@gmail.com",     status: "Active",      vehicle: { plate: "DL01AB1234", type: "Scooty" }, plan: "Monthly",  planEnds: "12 Jun",  wallet: 540,   lastRide: "5 min ago",  joined: "12 Jan 2024", zone: "Connaught Place" },
  { id: "RD-1025", name: "Priya Singh",    phone: "+91 98765 23456", email: "priya.singh@gmail.com",    status: "Active",      vehicle: { plate: "DL05CD5678", type: "Bike"   }, plan: "Weekly",   planEnds: "26 May",  wallet: 220,   lastRide: "20 min ago", joined: "18 Feb 2024", zone: "Karol Bagh" },
  { id: "RD-1026", name: "Suresh Patel",   phone: "+91 98765 34567", email: "suresh.patel@gmail.com",   status: "On-Rent",     vehicle: { plate: "DL08EF9012", type: "Scooty" }, plan: "Monthly",  planEnds: "02 Jul",  wallet: 1200,  lastRide: "1 hour ago", joined: "02 Mar 2024", zone: "Jantar Mantar" },
  { id: "RD-1027", name: "Meera Reddy",    phone: "+91 98765 45678", email: "meera.reddy@gmail.com",    status: "Active",      vehicle: { plate: "DL02GH3456", type: "Bike"   }, plan: "Weekly",   planEnds: "23 May",  wallet: 360,   lastRide: "2 hours ago", joined: "11 Mar 2024", zone: "Paharganj" },
  { id: "RD-1028", name: "Karan Joshi",    phone: "+91 98765 56789", email: "karan.joshi@gmail.com",    status: "KYC Pending", vehicle: null,                                    plan: "—",        planEnds: "—",       wallet: 0,     lastRide: "—",          joined: "25 Mar 2024", zone: "Pragati Maidan" },
  { id: "RD-1029", name: "Asha Verma",     phone: "+91 98765 67890", email: "asha.verma@gmail.com",     status: "Active",      vehicle: { plate: "DL10IJ7890", type: "Scooty" }, plan: "Monthly",  planEnds: "04 Jul",  wallet: 820,   lastRide: "Yesterday",  joined: "04 Apr 2024", zone: "Connaught Place" },
  { id: "RD-1030", name: "Rohit Yadav",    phone: "+91 98765 78901", email: "rohit.yadav@gmail.com",    status: "On-Rent",     vehicle: { plate: "DL07KL1234", type: "Bike"   }, plan: "Monthly",  planEnds: "10 Jul",  wallet: 50,    lastRide: "2 days ago", joined: "10 Apr 2024", zone: "Raja Garden" },
  { id: "RD-1031", name: "Divya Sharma",   phone: "+91 98765 89012", email: "divya.sharma@gmail.com",   status: "Active",      vehicle: { plate: "DL11MN5678", type: "Scooty" }, plan: "Weekly",   planEnds: "24 May",  wallet: 140,   lastRide: "2 days ago", joined: "18 Apr 2024", zone: "Rajendra Place" },
  { id: "RD-1032", name: "Naveen Gupta",   phone: "+91 98765 90123", email: "naveen.gupta@gmail.com",   status: "KYC Pending", vehicle: null,                                    plan: "—",        planEnds: "—",       wallet: 0,     lastRide: "—",          joined: "18 May 2024", zone: "Pitampura" },
  { id: "RD-1033", name: "Vikas Mehta",    phone: "+91 98765 01234", email: "vikas.mehta@gmail.com",    status: "Suspended",   vehicle: null,                                    plan: "Cancelled", planEnds: "—",      wallet: 0,     lastRide: "3 days ago", joined: "20 May 2024", zone: "Connaught Place" },
]

const STATUS_PILL = {
  "Active":      "bg-[#DCFCE7] text-[#15803D]",
  "On-Rent":     "bg-[#DBEAFE] text-[#1D4ED8]",
  "KYC Pending": "bg-[#FEF3C7] text-[#B45309]",
  "Suspended":   "bg-[#FEE2E2] text-[#B91C1C]",
}
const STATUS_DOT = {
  "Active":      "bg-emerald-500",
  "On-Rent":     "bg-blue-500",
  "KYC Pending": "bg-amber-500",
  "Suspended":   "bg-rose-500",
}

const VEHICLE_ICON = {
  Scooty: "/geo_feching.png",
  Bike:   "/Blue.png",
}

const TABS = [
  { id: "all",       label: "All Riders",   count: 152 },
  { id: "active",    label: "Active",       count: 124 },
  { id: "onrent",    label: "On-Rent",      count: 98 },
  { id: "kyc",       label: "KYC Pending",  count: 18 },
  { id: "suspended", label: "Suspended",    count: 10 },
]

const STATUS_DONUT = [
  { name: "Active",      value: 124, color: "#16A34A", pct: "81.6%" },
  { name: "On-Rent",     value: 98,  color: "#2563EB", pct: "64.5%" },
  { name: "KYC Pending", value: 18,  color: "#F59E0B", pct: "11.8%" },
  { name: "Suspended",   value: 10,  color: "#DC2626", pct: "6.6%"  },
]

const ACTIVITY = [
  { id: 1, tone: "emerald", actor: "Anil Kumar",     verb: "started a ride on DL01AB1234",      time: "Just now" },
  { id: 2, tone: "indigo",  actor: "Asha Verma",     verb: "renewed her Monthly plan",          time: "20 min ago" },
  { id: 3, tone: "amber",   actor: "Karan Joshi",    verb: "submitted KYC documents",           time: "2 hours ago" },
  { id: 4, tone: "rose",    actor: "Vikas Mehta",    verb: "was suspended for missed payments", time: "Yesterday" },
  { id: 5, tone: "emerald", actor: "Meera Reddy",    verb: "completed a 12 km ride",            time: "2 days ago" },
]
const DOT_TONES = {
  emerald: "bg-emerald-500",
  indigo:  "bg-indigo-500",
  amber:   "bg-amber-500",
  rose:    "bg-rose-500",
}

const TOTAL_ENTRIES = 152
const TOTAL_PAGES   = 16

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

/* ============================================================================
 * Page
 * ========================================================================== */

export default function RidersList () {
  const navigate = useNavigate()
  const [page, setPage] = useState(1)
  const [tab, setTab] = useState("all")
  const [selected, setSelected] = useState({})

  const filtered = useMemo(() => {
    if (tab === "active")    return RIDERS.filter((r) => r.status === "Active")
    if (tab === "onrent")    return RIDERS.filter((r) => r.status === "On-Rent")
    if (tab === "kyc")       return RIDERS.filter((r) => r.status === "KYC Pending")
    if (tab === "suspended") return RIDERS.filter((r) => r.status === "Suspended")
    return RIDERS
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
            <span className="font-semibold text-[#1E2340]">Riders</span>
          </nav>

          {/* TITLE + ACTIONS */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
            <div>
              <h1 className="text-[22px] font-bold text-[#1E2340] leading-tight">Riders</h1>
              <p className="text-[12px] text-[#69718C] mt-0.5">Manage rider profiles, rentals, KYC status and account access.</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-semibold hover:bg-[#F5F7FB]">
                <Download size={13} /> Export
              </button>
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#6A5ACD] rounded-xl text-[13px] text-[#6A5ACD] font-semibold hover:bg-[#F5F3FF]">
                <Send size={13} /> Invite Rider
              </button>
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-[#6A5ACD] text-white rounded-xl text-[13px] font-bold hover:bg-[#5C4CC4]">
                <Plus size={14} /> Add Rider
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
                  placeholder="Search by name, phone, or rider ID"
                  className="w-full border border-[#D9DDF0] rounded-xl pl-9 pr-3 py-2.5 text-[13px] placeholder:text-[#B0B6CE] focus:outline-none"
                />
              </div>
              <FilterSelect icon={ShieldCheck} label="Status"  value="All Status" />
              <FilterSelect icon={MapPin}      label="Zone"    value="All Zones" />
              <FilterSelect icon={Bike}        label="Vehicle" value="All Vehicles" />
              <button type="button" className="inline-flex items-center gap-2 px-3 py-2.5 border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-medium bg-white">
                <SlidersHorizontal size={13} /> More Filters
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
                        <th className="px-4 py-3 font-semibold">Rider</th>
                        <th className="px-4 py-3 font-semibold">Status</th>
                        <th className="px-4 py-3 font-semibold">Vehicle</th>
                        <th className="px-4 py-3 font-semibold">Plan</th>
                        <th className="px-4 py-3 font-semibold text-right">Wallet</th>
                        <th className="px-4 py-3 font-semibold">Last Ride</th>
                        <th className="px-4 py-3 font-semibold">Joined</th>
                        <th className="px-4 py-3 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.length === 0 ? (
                        <tr>
                          <td colSpan={9} className="px-4 py-10 text-center text-[13px] text-[#8D93AD]">
                            No riders in this view.
                          </td>
                        </tr>
                      ) : filtered.map((r) => {
                        const isSelected = !!selected[r.id]
                        return (
                          <tr
                            key={r.id}
                            onClick={() => navigate(`/admin/riders/${r.id}`)}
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
                              <div className="flex items-center gap-3 min-w-0">
                                <img src={avatarFor(r.name)} alt="" className="w-9 h-9 rounded-full object-cover border border-[#ECEEF6] bg-[#F5F7FB] shrink-0" />
                                <div className="min-w-0">
                                  <p className="text-[13px] font-semibold text-[#1E2340] truncate">{r.name}</p>
                                  <p className="text-[11px] text-[#69718C] truncate">{r.phone} · <span className="font-medium">{r.id}</span></p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[12px] font-semibold ${STATUS_PILL[r.status]}`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[r.status]}`} />
                                {r.status}
                              </span>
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
                              {r.plan === "—" ? (
                                <span className="text-[12px] text-[#B0B6CE]">—</span>
                              ) : (
                                <div className="leading-4">
                                  <p className="text-[12.5px] font-semibold text-[#1E2340]">{r.plan}</p>
                                  {r.planEnds !== "—" ? <p className="text-[11px] text-[#69718C]">Ends {r.planEnds}</p> : null}
                                </div>
                              )}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-right">
                              <span className={`text-[13px] font-semibold tabular-nums ${r.wallet === 0 ? "text-[#B0B6CE]" : "text-[#1E2340]"}`}>
                                ₹{r.wallet.toLocaleString("en-IN")}
                              </span>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-[13px] text-[#4C5577]">{r.lastRide}</td>
                            <td className="px-4 py-3 whitespace-nowrap text-[13px] text-[#4C5577]">{r.joined}</td>
                            <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                              <div className="flex items-center justify-end gap-1">
                                <button
                                  type="button"
                                  title="View"
                                  onClick={() => navigate(`/admin/riders/${r.id}`)}
                                  className="w-8 h-8 rounded-lg grid place-items-center text-[#6A5ACD] hover:bg-[#F5F3FF]"
                                >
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
                    Showing 1 to {filtered.length} of {TOTAL_ENTRIES} riders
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
                        <p className="text-[10px] text-[#69718C]">Riders</p>
                      </div>
                    </div>
                  </div>
                  <ul className="flex-1 space-y-2 text-[12px]">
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

              <SectionCard title="Top Rider">
                <div className="flex items-center gap-3">
                  <img src="/deault_rider_profile.png" alt="" className="w-14 h-14 rounded-full object-cover border border-[#ECEEF6] bg-[#F5F7FB] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-[#1E2340] truncate">Anil Kumar</p>
                    <p className="text-[11px] text-[#69718C] truncate">Connaught Place · Monthly Plan</p>
                    <p className="text-[11px] text-[#16A34A] font-semibold mt-0.5">428 rides · ★ 4.9</p>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-3 text-center text-[11px]">
                  <div>
                    <p className="text-[#8D93AD]">Distance</p>
                    <p className="font-bold text-[#1E2340] text-[13px]">812 km</p>
                  </div>
                  <div className="border-x border-[#ECEEF6]">
                    <p className="text-[#8D93AD]">Earnings</p>
                    <p className="font-bold text-[#1E2340] text-[13px]">₹24.6k</p>
                  </div>
                  <div>
                    <p className="text-[#8D93AD]">Wallet</p>
                    <p className="font-bold text-[#1E2340] text-[13px]">₹540</p>
                  </div>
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
