import { Fragment, useMemo, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import {
  AlertOctagon,
  Bell,
  BatteryCharging,
  Bike,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  Grid,
  LayoutGrid,
  Lock,
  MapPin,
  Menu,
  Minus,
  Pencil,
  Search,
  Settings,
  ShieldCheck,
  ShieldAlert,
  Users as UsersIcon,
} from "lucide-react"

import AdminSidebar from "../../components/admin/AdminSidebar"

/* ============================================================================
 * Dummy data
 * ========================================================================== */

const userAvatar = "https://api.dicebear.com/9.x/adventurer/svg?seed=Akash"
const profileAvatar = "https://api.dicebear.com/9.x/avataaars/svg?seed=RohitSharma&backgroundColor=ffd5dc,b6e3f4,c0aede"

const PROFILE = {
  name: "Rohit Sharma",
  status: "Active",
  designation: "Operations Manager",
  userId: "USR-002",
  email: "rohit.sharma@evegah.com",
  mobile: "+91 98765 32109",
  role: "Operations Manager",
  zone: "Connaught Place Zone",
  reportingTo: "Akash Verma (Zone Admin)",
}

const MODULES = [
  { id: "dashboard", icon: LayoutGrid,       name: "Dashboard", subtitle: "View dashboards and analytics" },
  { id: "riders",    icon: UsersIcon,        name: "Riders",    subtitle: "Manage riders and rider analytics" },
  { id: "vehicles",  icon: Bike,             name: "Vehicles",  subtitle: "Manage vehicles and documents" },
  { id: "battery",   icon: BatteryCharging,  name: "Battery",   subtitle: "Battery inventory and operations" },
  { id: "reports",   icon: FileText,         name: "Reports",   subtitle: "Generate and view reports" },
  { id: "franchise", icon: Building2,        name: "Franchise", subtitle: "Franchise management" },
  { id: "alerts",    icon: Bell,             name: "Alerts",    subtitle: "View and manage alerts" },
  { id: "settings",  icon: Settings,         name: "Settings",  subtitle: "System and platform settings" },
]

const ACTIONS = ["access", "create", "view", "edit", "delete", "export"]
const ACTION_LABEL = { access: "Access", create: "Create", view: "View", edit: "Edit", delete: "Delete", export: "Export" }

/* g = granted, r = restricted, n = not applicable */
const INITIAL_PERMS = {
  dashboard: { access: "g", create: "g", view: "g", edit: "g", delete: "g", export: "g" },
  riders:    { access: "g", create: "g", view: "g", edit: "g", delete: "g", export: "g" },
  vehicles:  { access: "g", create: "g", view: "g", edit: "g", delete: "r", export: "g" },
  battery:   { access: "g", create: "g", view: "g", edit: "g", delete: "r", export: "n" },
  reports:   { access: "g", create: "r", view: "g", edit: "g", delete: "r", export: "g" },
  franchise: { access: "g", create: "r", view: "g", edit: "r", delete: "r", export: "r" },
  alerts:    { access: "g", create: "r", view: "r", edit: "r", delete: "r", export: "r" },
  settings:  { access: "g", create: "r", view: "r", edit: "r", delete: "r", export: "r" },
}

const ACTIVITY_LOG = [
  { id: 1, tone: "emerald", actor: "Rohit Sharma",  verb: "logged into the system",            time: "Just now" },
  { id: 2, tone: "indigo",  actor: "Akash Verma",   verb: "updated Rohit's role to Operations Manager", time: "Yesterday at 4:12 PM" },
  { id: 3, tone: "amber",   actor: "Rohit Sharma",  verb: "edited a vehicle assignment in CP Zone", time: "2 days ago" },
  { id: 4, tone: "indigo",  actor: "Priya Mehta",   verb: "granted Export access on Reports",   time: "3 days ago" },
  { id: 5, tone: "rose",    actor: "System",        verb: "restricted Delete access on Settings", time: "5 days ago" },
]
const DOT_TONES = {
  emerald: "bg-emerald-500",
  indigo:  "bg-indigo-500",
  amber:   "bg-amber-500",
  rose:    "bg-rose-500",
}

/* ============================================================================
 * Primitives
 * ========================================================================== */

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

function PermissionCell ({ value, onToggle }) {
  if (value === "n") {
    return (
      <button
        type="button"
        disabled
        className="w-9 h-9 grid place-items-center rounded-lg text-[#B0B6CE] cursor-not-allowed"
        aria-label="Not applicable"
        title="Not applicable"
      >
        <Minus size={16} />
      </button>
    )
  }
  if (value === "r") {
    return (
      <button
        type="button"
        onClick={onToggle}
        className="w-9 h-9 grid place-items-center rounded-lg text-[#DC2626] hover:bg-[#FEE2E2] transition-colors"
        aria-label="Restricted (click to grant)"
        title="Restricted — click to grant"
      >
        <Lock size={15} />
      </button>
    )
  }
  return (
    <button
      type="button"
      onClick={onToggle}
      className="w-9 h-9 grid place-items-center rounded-lg text-[#16A34A] hover:bg-[#DCFCE7] transition-colors"
      aria-label="Granted (click to restrict)"
      title="Granted — click to restrict"
    >
      <CheckCircle2 size={18} strokeWidth={2.25} />
    </button>
  )
}

/* ============================================================================
 * Page
 * ========================================================================== */

export default function UserDetails () {
  const navigate = useNavigate()
  const { userId } = useParams()

  const [tab, setTab] = useState("permissions")
  const [perms, setPerms] = useState(INITIAL_PERMS)
  const [query, setQuery] = useState("")
  const [expanded, setExpanded] = useState({})
  const [allCollapsed, setAllCollapsed] = useState(true)

  const togglePerm = (moduleId, action) => {
    setPerms((prev) => {
      const cur = prev[moduleId]?.[action]
      if (cur === "n") return prev
      const next = cur === "g" ? "r" : "g"
      return { ...prev, [moduleId]: { ...prev[moduleId], [action]: next } }
    })
  }

  const toggleRow = (moduleId) => {
    setExpanded((prev) => ({ ...prev, [moduleId]: !prev[moduleId] }))
  }

  const toggleCollapseAll = () => {
    if (allCollapsed) {
      const next = {}
      MODULES.forEach((m) => { next[m.id] = true })
      setExpanded(next)
      setAllCollapsed(false)
    } else {
      setExpanded({})
      setAllCollapsed(true)
    }
  }

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return MODULES
    return MODULES.filter((m) => m.name.toLowerCase().includes(q) || m.subtitle.toLowerCase().includes(q))
  }, [query])

  const summary = useMemo(() => {
    let total = 0
    let granted = 0
    let restricted = 0
    Object.values(perms).forEach((row) => {
      ACTIONS.forEach((a) => {
        const v = row[a]
        if (v === "n") return
        total += 1
        if (v === "g") granted += 1
        else if (v === "r") restricted += 1
      })
    })
    const grantedPct    = total ? ((granted    / total) * 100).toFixed(1) : "0.0"
    const restrictedPct = total ? ((restricted / total) * 100).toFixed(1) : "0.0"
    return { total, granted, restricted, grantedPct, restrictedPct }
  }, [perms])

  const tabLabel = tab === "overview" ? "Overview" : tab === "activity" ? "Activity Log" : "Permissions"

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
                <img src={userAvatar} alt="" className="w-9 h-9 rounded-full object-cover border border-[#E1E5F4]" />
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
            <Link to="/admin/dashboard"  className="hover:text-[#1E2340]">Settings</Link>
            <ChevronRight size={12} className="text-[#B0B6CE]" />
            <Link to="/admin/roles"      className="hover:text-[#1E2340]">Users &amp; Roles</Link>
            <ChevronRight size={12} className="text-[#B0B6CE]" />
            <Link to="/admin/roles"      className="hover:text-[#1E2340]">Users</Link>
            <ChevronRight size={12} className="text-[#B0B6CE]" />
            <button type="button" onClick={() => setTab("overview")} className="hover:text-[#1E2340]">
              User Details
            </button>
            <ChevronRight size={12} className="text-[#B0B6CE]" />
            <span className="font-semibold text-[#1E2340]">{tabLabel}</span>
          </nav>

          {/* TITLE + ACTIONS */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
            <div>
              <h1 className="text-[22px] font-bold text-[#1E2340] leading-tight">
                {tab === "permissions" ? "User Permissions" : tab === "activity" ? "Activity Log" : "User Details"}
              </h1>
              <p className="text-[12px] text-[#69718C] mt-0.5">
                {tab === "permissions"
                  ? `Manage role permissions for ${PROFILE.name}`
                  : tab === "activity"
                    ? `Recent actions and events for ${PROFILE.name}`
                    : `Profile overview for ${PROFILE.name}`}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTab("overview")}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-semibold hover:bg-[#F5F7FB]"
              >
                <ChevronLeft size={13} /> Back to User Details
              </button>
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-[#6A5ACD] text-white rounded-xl text-[13px] font-bold hover:bg-[#5C4CC4]">
                <Pencil size={13} /> Edit Permissions
              </button>
            </div>
          </div>

          {/* PROFILE + SUMMARY */}
          <section className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] p-5 mb-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Profile */}
              <div className="lg:col-span-4 flex items-start gap-4">
                <img
                  src={profileAvatar}
                  alt=""
                  className="w-[88px] h-[88px] rounded-full object-cover border border-[#ECEEF6] bg-[#F5F7FB] shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-[18px] font-bold text-[#1E2340] truncate">{PROFILE.name}</h2>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[#DCFCE7] text-[#15803D]">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {PROFILE.status}
                    </span>
                  </div>
                  <p className="text-[12px] text-[#69718C] mt-0.5">{PROFILE.designation}</p>
                  <dl className="mt-2 text-[12px] text-[#4C5577] space-y-0.5">
                    <div><dt className="inline text-[#8D93AD]">User ID: </dt><dd className="inline font-semibold text-[#1E2340]">{PROFILE.userId}</dd></div>
                    <div><dt className="inline text-[#8D93AD]">Email: </dt><dd className="inline">{PROFILE.email}</dd></div>
                    <div><dt className="inline text-[#8D93AD]">Mobile: </dt><dd className="inline">{PROFILE.mobile}</dd></div>
                  </dl>
                </div>
              </div>

              {/* Role/Zone/Reporting */}
              <div className="lg:col-span-3 text-[12px] space-y-3">
                <div>
                  <p className="text-[#8D93AD] mb-1">Role</p>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[12px] font-semibold bg-[#EDE9FE] text-[#6D28D9]">
                    {PROFILE.role}
                  </span>
                </div>
                <div>
                  <p className="text-[#8D93AD] mb-1">Zone / Scope</p>
                  <p className="text-[#1E2340] font-semibold">{PROFILE.zone}</p>
                </div>
                <div>
                  <p className="text-[#8D93AD] mb-1">Reporting To</p>
                  <p className="text-[#1E2340] font-semibold">{PROFILE.reportingTo}</p>
                </div>
              </div>

              {/* Permissions Summary */}
              <div className="lg:col-span-5">
                <p className="text-[13px] font-semibold text-[#1E2340] mb-3">Permissions Summary</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                  <SummaryStat icon={Grid}        tone="primary" label="Total Modules"     value={String(MODULES.length)} />
                  <SummaryStat icon={ShieldCheck} tone="info"    label="Total Permissions" value={String(summary.total)} />
                  <SummaryStat icon={CheckCircle2} tone="success" label="Granted"          value={String(summary.granted)} />
                  <SummaryStat icon={AlertOctagon} tone="danger"  label="Restricted"       value={String(summary.restricted)} />
                </div>
              </div>
            </div>
          </section>

          {/* TABS */}
          <div className="border-b border-[#ECEEF6] mb-4 flex items-center gap-6 overflow-x-auto">
            {[
              { id: "overview",    label: "Overview" },
              { id: "permissions", label: "Permissions" },
              { id: "activity",    label: "Activity Log" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`relative pb-3 text-[13px] whitespace-nowrap transition-colors ${
                  tab === t.id
                    ? "text-[#6A5ACD] font-semibold"
                    : "text-[#69718C] font-medium hover:text-[#1E2340]"
                }`}
              >
                {t.label}
                {tab === t.id ? <span className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#6A5ACD] rounded-t-full" /> : null}
              </button>
            ))}
          </div>

          {/* TAB CONTENT */}
          {tab === "permissions" ? (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
              {/* Module Permissions table */}
              <div className="xl:col-span-9">
                <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] p-5">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-[14px] font-semibold text-[#1E2340]">Module Permissions</h3>
                      <p className="text-[12px] text-[#69718C]">View and manage permissions for each module</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8D93AD]" />
                        <input
                          type="text"
                          value={query}
                          onChange={(e) => setQuery(e.target.value)}
                          placeholder="Search modules..."
                          className="border border-[#D9DDF0] rounded-xl pl-8 pr-3 py-2 text-[12px] placeholder:text-[#B0B6CE] focus:outline-none w-[180px]"
                        />
                      </div>
                      <div className="relative">
                        <select className="appearance-none border border-[#D9DDF0] rounded-xl pl-3 pr-8 py-2 text-[12px] text-[#1E2340] bg-white font-medium">
                          <option>All Modules</option>
                          <option>Operations</option>
                          <option>Configuration</option>
                        </select>
                        <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8D93AD] pointer-events-none" />
                      </div>
                      <button
                        type="button"
                        onClick={toggleCollapseAll}
                        className="inline-flex items-center px-3 py-2 border border-[#D9DDF0] rounded-xl text-[12px] text-[#4C5577] font-medium bg-white hover:bg-[#F5F7FB]"
                      >
                        {allCollapsed ? "Expand All" : "Collapse All"}
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-[11px] uppercase tracking-wide text-[#69718C]">
                          <th className="px-3 py-2.5 font-semibold">Module</th>
                          {ACTIONS.map((a) => (
                            <th key={a} className="px-3 py-2.5 font-semibold text-center">{ACTION_LABEL[a]}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {filteredModules.length === 0 ? (
                          <tr>
                            <td colSpan={ACTIONS.length + 1} className="px-3 py-8 text-center text-[12px] text-[#8D93AD]">
                              No modules match your search.
                            </td>
                          </tr>
                        ) : filteredModules.map((m) => {
                          const Icon = m.icon
                          const isOpen = !!expanded[m.id]
                          return (
                            <Fragment key={m.id}>
                              <tr className="border-t border-[#ECEEF6] hover:bg-[#FAFBFE]">
                                <td className="px-3 py-3">
                                  <button
                                    type="button"
                                    onClick={() => toggleRow(m.id)}
                                    className="flex items-center gap-2.5 w-full text-left"
                                  >
                                    <ChevronRight
                                      size={14}
                                      className={`text-[#8D93AD] transition-transform shrink-0 ${isOpen ? "rotate-90" : ""}`}
                                    />
                                    <span className="w-8 h-8 rounded-lg bg-[#EFEBFA] grid place-items-center shrink-0">
                                      <Icon size={15} className="text-[#6A5ACD]" />
                                    </span>
                                    <span className="min-w-0">
                                      <span className="block text-[13px] font-semibold text-[#1E2340] leading-4 truncate">{m.name}</span>
                                      <span className="block text-[11px] text-[#69718C] truncate">{m.subtitle}</span>
                                    </span>
                                  </button>
                                </td>
                                {ACTIONS.map((a) => (
                                  <td key={a} className="px-3 py-2 text-center">
                                    <div className="inline-flex">
                                      <PermissionCell
                                        value={perms[m.id][a]}
                                        onToggle={() => togglePerm(m.id, a)}
                                      />
                                    </div>
                                  </td>
                                ))}
                              </tr>
                              {isOpen ? (
                                <tr className="border-t border-dashed border-[#ECEEF6] bg-[#FAFBFE]">
                                  <td colSpan={ACTIONS.length + 1} className="px-3 py-3">
                                    <div className="ml-12 flex flex-wrap items-center gap-x-6 gap-y-1 text-[11px] text-[#4C5577]">
                                      <span><span className="text-[#8D93AD]">Description: </span>{m.subtitle}</span>
                                      <span><span className="text-[#8D93AD]">Status: </span>
                                        <span className="font-semibold text-[#1E2340]">
                                          {Object.values(perms[m.id]).filter((v) => v === "g").length} granted · {Object.values(perms[m.id]).filter((v) => v === "r").length} restricted
                                        </span>
                                      </span>
                                      <button type="button" className="inline-flex items-center gap-1 text-[#6A5ACD] font-semibold hover:underline">
                                        Open module <ChevronRight size={11} />
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              ) : null}
                            </Fragment>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-3 pt-3 border-t border-[#ECEEF6] flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[12px] text-[#69718C]">
                      Showing 1 to {filteredModules.length} of {MODULES.length} modules
                    </p>
                    <div className="flex items-center gap-4 text-[11px]">
                      <span className="inline-flex items-center gap-1.5 text-[#4C5577]">
                        <CheckCircle2 size={14} className="text-[#16A34A]" /> Granted
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#4C5577]">
                        <Lock size={12} className="text-[#DC2626]" /> Restricted
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#4C5577]">
                        <Minus size={14} className="text-[#B0B6CE]" /> Not Applicable
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right column */}
              <aside className="xl:col-span-3 space-y-4">
                <SectionCard title="Role Information">
                  <div>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[12px] font-semibold bg-[#EDE9FE] text-[#6D28D9]">
                      {PROFILE.role}
                    </span>
                  </div>
                  <div className="mt-3">
                    <p className="text-[11px] text-[#8D93AD] mb-1">Description</p>
                    <p className="text-[12px] text-[#4C5577] leading-5">
                      Manage daily operations, assignments, and rider activities.
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-[#ECEEF6]">
                    <p className="text-[12px] font-semibold text-[#1E2340] mb-2">Role Statistics</p>
                    <ul className="text-[12px] space-y-1.5">
                      <li className="flex items-center justify-between"><span className="text-[#69718C]">Users with this role</span><span className="font-semibold text-[#1E2340]">18</span></li>
                      <li className="flex items-center justify-between"><span className="text-[#69718C]">Total permissions</span><span className="font-semibold text-[#1E2340]">{summary.total}</span></li>
                      <li className="flex items-center justify-between"><span className="text-[#69718C]">Granted permissions</span><span className="font-semibold text-emerald-600">{summary.granted} ({summary.grantedPct}%)</span></li>
                      <li className="flex items-center justify-between"><span className="text-[#69718C]">Restricted permissions</span><span className="font-semibold text-rose-600">{summary.restricted} ({summary.restrictedPct}%)</span></li>
                    </ul>
                  </div>
                </SectionCard>

                <SectionCard title="Quick Actions">
                  <ul className="space-y-2">
                    {[
                      { icon: UsersIcon,   label: "View Role Details" },
                      { icon: ShieldAlert, label: "Compare with Other Roles" },
                      { icon: Copy,        label: "Copy Permissions" },
                    ].map((q) => (
                      <li key={q.label}>
                        <button
                          type="button"
                          className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl border border-[#ECEEF6] text-[12px] text-[#1E2340] font-medium hover:bg-[#F5F7FB] hover:border-[#D9DDF0]"
                        >
                          <span className="inline-flex items-center gap-2">
                            <q.icon size={13} className="text-[#6A5ACD]" />
                            {q.label}
                          </span>
                          <ChevronRight size={12} className="text-[#8D93AD]" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </SectionCard>
              </aside>
            </div>
          ) : tab === "overview" ? (
            <SectionCard title="Profile Overview">
              <p className="text-[12px] text-[#69718C]">
                Showing summary for <span className="font-semibold text-[#1E2340]">{PROFILE.name}</span>{userId ? ` (ID ${userId})` : ""}.
                Switch to <button type="button" onClick={() => setTab("permissions")} className="text-[#6A5ACD] font-semibold hover:underline">Permissions</button> to manage module access.
              </p>
            </SectionCard>
          ) : (
            <SectionCard title="Activity Log">
              <ol className="relative ml-1.5 border-l border-dashed border-[#E5E7EB] space-y-3.5">
                {ACTIVITY_LOG.map((a) => (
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
          )}
        </div>
      </main>
    </div>
  )
}

/* ============================================================================
 * SummaryStat (local helper)
 * ========================================================================== */
function SummaryStat ({ icon: Icon, tone, label, value }) {
  const tones = {
    primary: { bg: "bg-[#EFEBFA]", fg: "text-[#6A5ACD]" },
    success: { bg: "bg-[#DCFCE7]", fg: "text-[#15803D]" },
    info:    { bg: "bg-[#DBEAFE]", fg: "text-[#1D4ED8]" },
    danger:  { bg: "bg-[#FEE2E2]", fg: "text-[#B91C1C]" },
  }
  const t = tones[tone] || tones.primary
  return (
    <div className="rounded-xl border border-[#ECEEF6] px-3 py-2.5 flex items-center gap-2.5">
      <div className={`w-9 h-9 rounded-xl grid place-items-center shrink-0 ${t.bg}`}>
        <Icon size={16} className={t.fg} />
      </div>
      <div className="min-w-0">
        <p className="text-[10.5px] text-[#69718C] leading-3">{label}</p>
        <p className="text-[18px] font-bold text-[#1E2340] leading-6">{value}</p>
      </div>
    </div>
  )
}
