import { useMemo, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts"
import {
  Bell,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Lock,
  Mail,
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
  UserPlus,
  Users as UsersIcon,
} from "lucide-react"

import AdminSidebar from "../../components/admin/AdminSidebar"

/* ============================================================================
 * Dummy data
 * ========================================================================== */

const userAvatar = "https://api.dicebear.com/9.x/adventurer/svg?seed=Akash"
const avatarFor = (seed) => `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(seed)}`

const KPIS = [
  { id: "total",     icon: UsersIcon,    tone: "primary", label: "Total Users",      value: "24", caption: "All registered" },
  { id: "admins",    icon: ShieldCheck,  tone: "success", label: "Active Admins",    value: "4",  caption: "Full access" },
  { id: "employees", icon: UserPlus,     tone: "info",    label: "Active Employees", value: "18", caption: "Zone access" },
  { id: "pending",   icon: Mail,         tone: "warning", label: "Pending Invites",  value: "2",  caption: "Awaiting acceptance" },
  { id: "suspended", icon: Lock,         tone: "danger",  label: "Suspended",        value: "0",  caption: "0% of total" },
]

const TONES = {
  primary: { bg: "bg-[#EFEBFA]", fg: "text-[#6A5ACD]" },
  success: { bg: "bg-[#DCFCE7]", fg: "text-[#15803D]" },
  info:    { bg: "bg-[#DBEAFE]", fg: "text-[#1D4ED8]" },
  warning: { bg: "bg-[#FEF3C7]", fg: "text-[#B45309]" },
  danger:  { bg: "bg-[#FEE2E2]", fg: "text-[#B91C1C]" },
}

const USERS = [
  { id: 1,  name: "Akash Verma",     email: "akash.verma@evegah.com",    role: "Admin",    zone: "All Zones",       status: "Active",    lastActive: "Just now",       joined: "12 Jan 2024" },
  { id: 2,  name: "Rahul Sharma",    email: "rahul.sharma@evegah.com",   role: "Employee", zone: "Connaught Place", status: "Active",    lastActive: "5 min ago",      joined: "18 Feb 2024" },
  { id: 3,  name: "Priya Mehta",     email: "priya.mehta@evegah.com",    role: "Admin",    zone: "All Zones",       status: "Active",    lastActive: "20 min ago",     joined: "02 Mar 2024" },
  { id: 4,  name: "Mohit Singh",     email: "mohit.singh@evegah.com",    role: "Employee", zone: "Karol Bagh",      status: "Active",    lastActive: "1 hour ago",     joined: "11 Mar 2024" },
  { id: 5,  name: "Ritu Sharma",     email: "ritu.sharma@evegah.com",    role: "Employee", zone: "Jantar Mantar",   status: "Active",    lastActive: "3 hours ago",    joined: "25 Mar 2024" },
  { id: 6,  name: "Neha Gupta",      email: "neha.gupta@evegah.com",     role: "Employee", zone: "Paharganj",       status: "Active",    lastActive: "Yesterday",      joined: "04 Apr 2024" },
  { id: 7,  name: "Sandeep Kumar",   email: "sandeep.kumar@evegah.com",  role: "Employee", zone: "Pragati Maidan",  status: "Active",    lastActive: "Yesterday",      joined: "10 Apr 2024" },
  { id: 8,  name: "Aarav Verma",     email: "aarav.verma@evegah.com",    role: "Employee", zone: "Raja Garden",     status: "Active",    lastActive: "2 days ago",     joined: "18 Apr 2024" },
  { id: 9,  name: "Divya Nair",      email: "divya.nair@evegah.com",     role: "Employee", zone: "Rajendra Place",  status: "Pending",   lastActive: "—",              joined: "18 May 2024" },
  { id: 10, name: "Vikram Yadav",    email: "vikram.yadav@evegah.com",   role: "Employee", zone: "Pitampura",       status: "Pending",   lastActive: "—",              joined: "20 May 2024" },
]

const ROLE_PILL = {
  "Admin":    "bg-[#EDE9FE] text-[#6D28D9]",
  "Employee": "bg-[#DBEAFE] text-[#1D4ED8]",
}
const STATUS_PILL = {
  "Active":    "bg-[#DCFCE7] text-[#15803D]",
  "Pending":   "bg-[#FEF3C7] text-[#B45309]",
  "Suspended": "bg-[#FEE2E2] text-[#B91C1C]",
}

const TABS = [
  { id: "all",       label: "All Users",  count: 24 },
  { id: "admins",    label: "Admins",     count: 4 },
  { id: "employees", label: "Employees",  count: 18 },
  { id: "pending",   label: "Pending",    count: 2 },
  { id: "suspended", label: "Suspended",  count: 0 },
]

const ROLE_DONUT = [
  { name: "Admin",    value: 4,  color: "#6D28D9", pct: "16.7%" },
  { name: "Employee", value: 18, color: "#1D4ED8", pct: "75.0%" },
  { name: "Pending",  value: 2,  color: "#F59E0B", pct: "8.3%" },
]

const ACTIVITY = [
  { id: 1, tone: "emerald", actor: "Akash Verma",     verb: "logged in",              time: "Just now" },
  { id: 2, tone: "indigo",  actor: "Priya Mehta",     verb: "updated user permissions for Rahul Sharma", time: "20 min ago" },
  { id: 3, tone: "amber",   actor: "System",          verb: "invited divya.nair@evegah.com to Rajendra Place", time: "2 hours ago" },
  { id: 4, tone: "rose",    actor: "Mohit Singh",     verb: "suspended a vendor account",  time: "Yesterday" },
  { id: 5, tone: "emerald", actor: "Sandeep Kumar",   verb: "created a new employee account", time: "2 days ago" },
]

const DOT_TONES = {
  emerald: "bg-emerald-500",
  indigo:  "bg-indigo-500",
  amber:   "bg-amber-500",
  rose:    "bg-rose-500",
}

const TOTAL_ENTRIES = 24
const TOTAL_PAGES = 3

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

export default function UsersRoles () {
  const navigate = useNavigate()
  const [page, setPage] = useState(1)
  const [tab, setTab] = useState("all")
  const [selected, setSelected] = useState({})

  const filtered = useMemo(() => {
    if (tab === "admins")    return USERS.filter((u) => u.role === "Admin")
    if (tab === "employees") return USERS.filter((u) => u.role === "Employee")
    if (tab === "pending")   return USERS.filter((u) => u.status === "Pending")
    if (tab === "suspended") return USERS.filter((u) => u.status === "Suspended")
    return USERS
  }, [tab])

  const pages = useMemo(() => Array.from({ length: TOTAL_PAGES }, (_, i) => i + 1), [])

  const allChecked  = filtered.length > 0 && filtered.every((u) => selected[u.id])
  const someChecked = !allChecked && filtered.some((u) => selected[u.id])

  const toggleAll = () => {
    if (allChecked) {
      setSelected({})
    } else {
      const next = { ...selected }
      filtered.forEach((u) => { next[u.id] = true })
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

  const donutTotal = ROLE_DONUT.reduce((s, d) => s + Number(d.value || 0), 0)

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
            <Link to="/admin/dashboard" className="hover:text-[#1E2340]">Admin</Link>
            <ChevronRight size={12} className="text-[#B0B6CE]" />
            <span className="font-semibold text-[#1E2340]">Users &amp; Roles</span>
          </nav>

          {/* TITLE + ACTIONS */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
            <div>
              <h1 className="text-[22px] font-bold text-[#1E2340] leading-tight">Users &amp; Roles</h1>
              <p className="text-[12px] text-[#69718C] mt-0.5">Manage admin users, employees, and access permissions.</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-semibold hover:bg-[#F5F7FB]">
                <Download size={13} /> Export
              </button>
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#6A5ACD] rounded-xl text-[13px] text-[#6A5ACD] font-semibold hover:bg-[#F5F3FF]">
                <Send size={13} /> Invite User
              </button>
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-[#6A5ACD] text-white rounded-xl text-[13px] font-bold hover:bg-[#5C4CC4]">
                <Plus size={14} /> Add User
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
                  placeholder="Search by name, email, or user ID"
                  className="w-full border border-[#D9DDF0] rounded-xl pl-9 pr-3 py-2.5 text-[13px] placeholder:text-[#B0B6CE] focus:outline-none"
                />
              </div>
              <FilterSelect icon={ShieldCheck} label="Role"   value="All Roles" />
              <FilterSelect icon={CheckCircle2} label="Status" value="All Status" />
              <FilterSelect icon={MapPin}      label="Zone"   value="All Zones" />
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
                        <th className="px-4 py-3 font-semibold">User</th>
                        <th className="px-4 py-3 font-semibold">Role</th>
                        <th className="px-4 py-3 font-semibold">Zone</th>
                        <th className="px-4 py-3 font-semibold">Status</th>
                        <th className="px-4 py-3 font-semibold">Last Active</th>
                        <th className="px-4 py-3 font-semibold">Joined</th>
                        <th className="px-4 py-3 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="px-4 py-10 text-center text-[13px] text-[#8D93AD]">
                            No users in this view.
                          </td>
                        </tr>
                      ) : filtered.map((u) => {
                        const isSelected = !!selected[u.id]
                        return (
                          <tr
                            key={u.id}
                            onClick={() => navigate(`/admin/roles/${u.id}`)}
                            className={`border-t border-[#ECEEF6] hover:bg-[#FAFBFE] cursor-pointer ${isSelected ? "bg-[#F5F3FF]" : ""}`}
                          >
                            <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => toggleOne(u.id)}
                                className="w-4 h-4 rounded border-[#D9DDF0] text-[#6A5ACD] focus:ring-[#6A5ACD]"
                              />
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="flex items-center gap-3 min-w-0">
                                <img src={avatarFor(u.name)} alt="" className="w-9 h-9 rounded-full object-cover border border-[#ECEEF6] bg-[#F5F7FB] shrink-0" />
                                <div className="min-w-0">
                                  <p className="text-[13px] font-semibold text-[#1E2340] truncate">{u.name}</p>
                                  <p className="text-[11px] text-[#69718C] truncate">{u.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[12px] font-semibold ${ROLE_PILL[u.role]}`}>
                                {u.role}
                              </span>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-[13px] text-[#4C5577]">{u.zone}</td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[12px] font-semibold ${STATUS_PILL[u.status]}`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${u.status === "Active" ? "bg-emerald-500" : u.status === "Pending" ? "bg-amber-500" : "bg-rose-500"}`} />
                                {u.status}
                              </span>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-[13px] text-[#4C5577]">{u.lastActive}</td>
                            <td className="px-4 py-3 whitespace-nowrap text-[13px] text-[#4C5577]">{u.joined}</td>
                            <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                              <div className="flex items-center justify-end gap-1">
                                <button
                                  type="button"
                                  title="View"
                                  onClick={() => navigate(`/admin/roles/${u.id}`)}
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
                    Showing 1 to {filtered.length} of {TOTAL_ENTRIES} users
                  </p>
                  <div className="flex items-center gap-1.5">
                    <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} className="w-8 h-8 rounded-lg border border-[#ECEEF6] grid place-items-center text-[#69718C] hover:bg-[#F5F7FB]" aria-label="Previous">
                      <ChevronLeft size={14} />
                    </button>
                    {pages.map((n) => (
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

            {/* SIDE PANEL: Role distribution + Recent Activity */}
            <aside className="xl:col-span-3 space-y-4">
              <SectionCard title="Role Distribution">
                <div className="flex items-center gap-3">
                  <div className="relative w-[120px] h-[120px] shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={ROLE_DONUT} dataKey="value" innerRadius={42} outerRadius={56} paddingAngle={2} stroke="none">
                          {ROLE_DONUT.map((d) => <Cell key={d.name} fill={d.color} />)}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 grid place-items-center pointer-events-none">
                      <div className="text-center">
                        <p className="text-[18px] font-bold text-[#1E2340] leading-5">{donutTotal}</p>
                        <p className="text-[10px] text-[#69718C]">Users</p>
                      </div>
                    </div>
                  </div>
                  <ul className="flex-1 space-y-2 text-[12px]">
                    {ROLE_DONUT.map((d) => (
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
