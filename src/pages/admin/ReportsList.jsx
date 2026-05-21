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
  AlertCircle,
  BarChart3,
  BatteryCharging,
  Bell,
  CalendarClock,
  CarFront,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Download,
  FileBarChart,
  FileSpreadsheet,
  FileText,
  Filter,
  IndianRupee,
  Leaf,
  MapPin,
  Menu,
  MoreVertical,
  Play,
  Plus,
  ReceiptText,
  RotateCcw,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
  Users,
} from "lucide-react"

import AdminSidebar from "../../components/admin/AdminSidebar"

/* ============================================================================
 * Dummy data
 * ========================================================================== */

const adminAvatar = "https://api.dicebear.com/9.x/adventurer/svg?seed=Akash"
const avatarFor   = (seed) => `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(seed)}&backgroundColor=ffd5dc,b6e3f4,c0aede,ffdfbf,d1d4f9`

const KPIS = [
  { id: "library",    icon: FileText,    tone: "primary", label: "Reports in Library",  value: "48",  caption: "Across 7 categories" },
  { id: "generated",  icon: Sparkles,    tone: "lime",    label: "Generated (MTD)",     value: "184", caption: "↑ 18.2% vs last month" },
  { id: "scheduled",  icon: Clock,       tone: "warning", label: "Scheduled",           value: "12",  caption: "Auto-runs active" },
  { id: "downloaded", icon: Download,    tone: "info",    label: "Downloaded",          value: "91",  caption: "This month" },
  { id: "failed",     icon: AlertCircle, tone: "danger",  label: "Failed Runs",         value: "3",   caption: "Need attention" },
]

const TONES = {
  primary: { bg: "bg-[#EFEBFA]", fg: "text-[#6A5ACD]" },
  success: { bg: "bg-[#DCFCE7]", fg: "text-[#15803D]" },
  info:    { bg: "bg-[#DBEAFE]", fg: "text-[#1D4ED8]" },
  warning: { bg: "bg-[#FEF3C7]", fg: "text-[#B45309]" },
  danger:  { bg: "bg-[#FEE2E2]", fg: "text-[#B91C1C]" },
  lime:    { bg: "bg-[#F1FAD0]", fg: "text-[#78B00F]" },
  rose:    { bg: "bg-[#FFE4E6]", fg: "text-[#BE123C]" },
  teal:    { bg: "bg-[#CCFBF1]", fg: "text-[#0F766E]" },
  indigo:  { bg: "bg-[#E0E7FF]", fg: "text-[#4338CA]" },
  pink:    { bg: "bg-[#FCE7F3]", fg: "text-[#BE185D]" },
}

const CATEGORIES = [
  { id: "all",            label: "All Reports",   count: 48 },
  { id: "operations",     label: "Operations",    count: 12 },
  { id: "finance",        label: "Finance",       count: 8  },
  { id: "fleet",          label: "Fleet",         count: 7  },
  { id: "riders",         label: "Riders",        count: 6  },
  { id: "battery",        label: "Battery",       count: 5  },
  { id: "sustainability", label: "Sustainability", count: 4 },
  { id: "customers",      label: "Customers",     count: 6  },
]

const REPORTS = [
  { id: "RPT-001", title: "Revenue & Billing Summary",   description: "Total earnings, refunds, payouts and pending invoices.", category: "finance",        icon: IndianRupee,     tone: "lime",    runs: 124, last: "20 May 2024, 09:30 AM", frequency: "Weekly",  favorite: true  },
  { id: "RPT-002", title: "Fleet Utilization Report",    description: "Track active hours, idle time and miles by vehicle.",   category: "fleet",          icon: CarFront,        tone: "info",    runs: 86,  last: "20 May 2024, 06:00 AM", frequency: "Daily",   favorite: false },
  { id: "RPT-003", title: "Rider Performance Report",    description: "Ride counts, ratings, KYC and earnings per rider.",     category: "riders",         icon: UserCheck,       tone: "primary", runs: 73,  last: "19 May 2024, 11:45 PM", frequency: "Weekly",  favorite: true  },
  { id: "RPT-004", title: "Battery Health Report",       description: "SoH, swap cycles, failures and maintenance alerts.",    category: "battery",        icon: BatteryCharging, tone: "warning", runs: 41,  last: "18 May 2024, 08:15 AM", frequency: "Weekly",  favorite: false },
  { id: "RPT-005", title: "CO₂ Savings Report",          description: "Carbon offset, trees-equivalent and zone-wise impact.", category: "sustainability", icon: Leaf,            tone: "success", runs: 52,  last: "17 May 2024, 02:10 PM", frequency: "Monthly", favorite: false },
  { id: "RPT-006", title: "Geo-Fence Activity Report",   description: "Entry, exit and dwell events for each defined zone.",   category: "operations",     icon: MapPin,          tone: "rose",    runs: 38,  last: "19 May 2024, 04:20 PM", frequency: "Daily",   favorite: false },
  { id: "RPT-007", title: "Rentals Summary Report",      description: "Active, completed and overdue rentals with totals.",    category: "finance",        icon: ReceiptText,     tone: "indigo",  runs: 67,  last: "20 May 2024, 07:45 AM", frequency: "Weekly",  favorite: true  },
  { id: "RPT-008", title: "Customer Insights Report",    description: "Cohort retention, lifetime value and demographics.",    category: "customers",      icon: Users,           tone: "pink",    runs: 29,  last: "15 May 2024, 12:00 PM", frequency: "Monthly", favorite: false },
  { id: "RPT-009", title: "Daily Operations KPIs",       description: "Ops snapshot: rides, swaps, alerts and SLAs.",          category: "operations",     icon: BarChart3,       tone: "teal",    runs: 142, last: "21 May 2024, 06:00 AM", frequency: "Daily",   favorite: true  },
]

const FREQ_PILL = {
  "Daily":   "bg-[#DCFCE7] text-[#15803D]",
  "Weekly":  "bg-[#DBEAFE] text-[#1D4ED8]",
  "Monthly": "bg-[#EDE9FE] text-[#6D28D9]",
  "On-demand": "bg-[#F3F4F6] text-[#4B5563]",
}

const FORMAT_ICON = {
  PDF:   { icon: FileText,        cls: "bg-[#FEE2E2] text-[#DC2626]" },
  XLSX:  { icon: FileSpreadsheet, cls: "bg-[#DCFCE7] text-[#15803D]" },
  CSV:   { icon: FileBarChart,    cls: "bg-[#DBEAFE] text-[#1D4ED8]" },
}

const GENERATED = [
  { id: "RUN-3491", report: "Revenue & Billing Summary", by: "Akash Verma",  byId: "Operations Manager", date: "20 May 2024, 09:30 AM", format: "PDF",  size: "2.1 MB", status: "Ready" },
  { id: "RUN-3490", report: "Daily Operations KPIs",     by: "System",       byId: "Auto-run",           date: "20 May 2024, 06:00 AM", format: "PDF",  size: "1.4 MB", status: "Ready" },
  { id: "RUN-3489", report: "Fleet Utilization Report",  by: "Priya Mehta",  byId: "Zone Admin",         date: "20 May 2024, 05:42 AM", format: "XLSX", size: "3.8 MB", status: "Ready" },
  { id: "RUN-3488", report: "Rider Performance Report",  by: "Akash Verma",  byId: "Operations Manager", date: "19 May 2024, 11:45 PM", format: "PDF",  size: "1.9 MB", status: "Ready" },
  { id: "RUN-3487", report: "Geo-Fence Activity Report", by: "System",       byId: "Auto-run",           date: "19 May 2024, 04:20 PM", format: "CSV",  size: "612 KB", status: "Ready" },
  { id: "RUN-3486", report: "Customer Insights Report",  by: "Divya Nair",   byId: "Analyst",            date: "19 May 2024, 02:10 PM", format: "PDF",  size: "—",     status: "Processing" },
  { id: "RUN-3485", report: "Battery Health Report",     by: "Rahul Sharma", byId: "Operations Manager", date: "18 May 2024, 08:15 AM", format: "XLSX", size: "—",     status: "Failed" },
]

const STATUS_PILL = {
  "Ready":      "bg-[#DCFCE7] text-[#15803D]",
  "Processing": "bg-[#FEF3C7] text-[#B45309]",
  "Failed":     "bg-[#FEE2E2] text-[#B91C1C]",
  "Scheduled":  "bg-[#DBEAFE] text-[#1D4ED8]",
}
const STATUS_DOT = {
  "Ready":      "bg-emerald-500",
  "Processing": "bg-amber-500",
  "Failed":     "bg-rose-500",
  "Scheduled":  "bg-blue-500",
}

const SCHEDULED = [
  { id: 1, report: "Daily Operations KPIs",   freq: "Every day · 06:00",       next: "Tomorrow, 06:00", channel: "Email + Drive" },
  { id: 2, report: "Revenue & Billing Summary", freq: "Every Mon · 09:30",     next: "27 May, 09:30",   channel: "Slack #finance" },
  { id: 3, report: "Fleet Utilization Report", freq: "Every Mon · 05:30",      next: "27 May, 05:30",   channel: "Email" },
  { id: 4, report: "CO₂ Savings Report",       freq: "1st of every month",     next: "01 Jun, 09:00",   channel: "Drive only" },
]

const GENERATION_TREND = [
  { day: "Mon", value: 22 },
  { day: "Tue", value: 31 },
  { day: "Wed", value: 28 },
  { day: "Thu", value: 36 },
  { day: "Fri", value: 41 },
  { day: "Sat", value: 18 },
  { day: "Sun", value: 8  },
]

const CATEGORY_DONUT = [
  { name: "Operations",     value: 32, color: "#6A5ACD", pct: "32%" },
  { name: "Finance",        value: 26, color: "#78B00F", pct: "26%" },
  { name: "Fleet",          value: 18, color: "#2563EB", pct: "18%" },
  { name: "Battery",        value: 12, color: "#F59E0B", pct: "12%" },
  { name: "Sustainability", value: 8,  color: "#16A34A", pct: "8%"  },
  { name: "Customers",      value: 4,  color: "#BE185D", pct: "4%"  },
]

const TABS = [
  { id: "library",   label: "Report Library", count: 48  },
  { id: "generated", label: "Generated",      count: 184 },
  { id: "scheduled", label: "Scheduled",      count: 12  },
  { id: "custom",    label: "Custom",         count: 5   },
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

function ReportCard ({ r }) {
  const t = TONES[r.tone] || TONES.primary
  const Icon = r.icon
  return (
    <div className="group bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] p-4 flex flex-col hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <div className={`w-11 h-11 rounded-2xl grid place-items-center shrink-0 ${t.bg}`}>
          <Icon className={`w-5 h-5 ${t.fg}`} />
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            title={r.favorite ? "Favorited" : "Mark as favorite"}
            className={`w-7 h-7 grid place-items-center rounded-lg ${r.favorite ? "text-amber-500" : "text-[#B0B6CE] hover:text-amber-400"}`}
          >
            <Star size={14} fill={r.favorite ? "currentColor" : "none"} />
          </button>
          <button type="button" className="w-7 h-7 grid place-items-center rounded-lg text-[#8D93AD] hover:text-[#4C5577] hover:bg-[#F5F7FB]">
            <MoreVertical size={14} />
          </button>
        </div>
      </div>
      <h4 className="mt-3 text-[14px] font-semibold text-[#1E2340] leading-5">{r.title}</h4>
      <p className="mt-1 text-[11.5px] text-[#69718C] leading-4 line-clamp-2">{r.description}</p>

      <div className="mt-3 grid grid-cols-2 gap-y-1.5 text-[11px]">
        <span className="text-[#8D93AD]">Frequency</span>
        <span className="text-right">
          <span className={`inline-flex items-center px-1.5 py-0.5 rounded-md text-[10.5px] font-semibold ${FREQ_PILL[r.frequency] || FREQ_PILL["On-demand"]}`}>
            {r.frequency}
          </span>
        </span>
        <span className="text-[#8D93AD]">Total runs</span>
        <span className="text-right text-[#1E2340] font-semibold tabular-nums">{r.runs}</span>
        <span className="text-[#8D93AD]">Last run</span>
        <span className="text-right text-[#4C5577] truncate">{r.last}</span>
      </div>

      <div className="mt-3 pt-3 border-t border-[#ECEEF6] flex items-center gap-1.5">
        <button type="button" className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-[12px] font-bold text-white bg-[#6A5ACD] hover:bg-[#5C4CC4]">
          <Play size={12} /> Run Now
        </button>
        <button type="button" title="Schedule" className="w-9 h-9 rounded-xl border border-[#D9DDF0] grid place-items-center text-[#4C5577] hover:bg-[#F5F7FB]">
          <CalendarClock size={13} />
        </button>
        <button type="button" title="Duplicate" className="w-9 h-9 rounded-xl border border-[#D9DDF0] grid place-items-center text-[#4C5577] hover:bg-[#F5F7FB]">
          <Copy size={13} />
        </button>
      </div>
    </div>
  )
}

function GenTooltip ({ active, payload }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-[#ECEEF6] rounded-lg px-2.5 py-1.5 shadow-md text-[11px]">
      <p className="font-semibold text-[#1E2340]">{payload[0].payload.day}</p>
      <p className="text-[#4C5577]">{payload[0].value} reports</p>
    </div>
  )
}

/* ============================================================================
 * Page
 * ========================================================================== */

export default function ReportsList () {
  const navigate = useNavigate()
  const [tab, setTab] = useState("library")
  const [category, setCategory] = useState("all")

  const filteredReports = useMemo(() => {
    if (category === "all") return REPORTS
    return REPORTS.filter((r) => r.category === category)
  }, [category])

  const weekTotal = GENERATION_TREND.reduce((s, d) => s + Number(d.value || 0), 0)
  const donutTotal = CATEGORY_DONUT.reduce((s, d) => s + Number(d.value || 0), 0)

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
            <span className="font-semibold text-[#1E2340]">Reports</span>
          </nav>

          {/* TITLE + ACTIONS */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
            <div>
              <h1 className="text-[22px] font-bold text-[#1E2340] leading-tight">Reports</h1>
              <p className="text-[12px] text-[#69718C] mt-0.5">Generate insights, export data and schedule automated reports.</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-semibold hover:bg-[#F5F7FB]">
                <CalendarClock size={13} /> Schedule
              </button>
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#6A5ACD] rounded-xl text-[13px] text-[#6A5ACD] font-semibold hover:bg-[#F5F3FF]">
                <Download size={13} /> Export All
              </button>
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-[#6A5ACD] text-white rounded-xl text-[13px] font-bold hover:bg-[#5C4CC4]">
                <Plus size={14} /> New Report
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
                  placeholder="Search reports by name, category or owner"
                  className="w-full border border-[#D9DDF0] rounded-xl pl-9 pr-3 py-2.5 text-[13px] placeholder:text-[#B0B6CE] focus:outline-none"
                />
              </div>
              <FilterSelect icon={ShieldCheck}    label="Category"  value="All Categories" />
              <FilterSelect icon={FileText}       label="Format"    value="All Formats" />
              <FilterSelect icon={CalendarClock}  label="Date"      value="This Month" />
              <FilterSelect icon={Settings}       label="Frequency" value="All Frequencies" />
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
          <div className="border-b border-[#ECEEF6] mb-3 flex items-center gap-6 overflow-x-auto">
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

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
            {/* MAIN */}
            <div className="xl:col-span-9">
              {tab === "library" ? (
                <>
                  {/* Category chips */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-1">
                    {CATEGORIES.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setCategory(c.id)}
                        className={`whitespace-nowrap inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-[12.5px] transition-colors ${
                          category === c.id
                            ? "bg-[#6A5ACD] text-white font-semibold shadow-sm"
                            : "bg-white border border-[#ECEEF6] text-[#4C5577] font-medium hover:bg-[#F5F7FB]"
                        }`}
                      >
                        {c.label}
                        <span className={`text-[10.5px] px-1.5 py-0.5 rounded-md font-semibold ${category === c.id ? "bg-white/20 text-white" : "bg-[#EEF1F8] text-[#69718C]"}`}>
                          {c.count}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Report grid */}
                  {filteredReports.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-[#ECEEF6] p-10 text-center text-[13px] text-[#8D93AD]">
                      No reports in this category yet.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                      {filteredReports.map((r) => <ReportCard key={r.id} r={r} />)}
                    </div>
                  )}
                </>
              ) : tab === "generated" ? (
                <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-[#FAFBFE]">
                        <tr className="text-left text-[12px] uppercase tracking-wide text-[#69718C]">
                          <th className="px-4 py-3 w-10">
                            <input type="checkbox" className="w-4 h-4 rounded border-[#D9DDF0] text-[#6A5ACD] focus:ring-[#6A5ACD]" />
                          </th>
                          <th className="px-4 py-3 font-semibold">Run ID</th>
                          <th className="px-4 py-3 font-semibold">Report</th>
                          <th className="px-4 py-3 font-semibold">Generated By</th>
                          <th className="px-4 py-3 font-semibold">Date &amp; Time</th>
                          <th className="px-4 py-3 font-semibold">Format</th>
                          <th className="px-4 py-3 font-semibold text-right">Size</th>
                          <th className="px-4 py-3 font-semibold">Status</th>
                          <th className="px-4 py-3 font-semibold text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {GENERATED.map((g) => {
                          const fmt = FORMAT_ICON[g.format] || FORMAT_ICON.PDF
                          const FIcon = fmt.icon
                          return (
                            <tr key={g.id} className="border-t border-[#ECEEF6] hover:bg-[#FAFBFE]">
                              <td className="px-4 py-3">
                                <input type="checkbox" className="w-4 h-4 rounded border-[#D9DDF0] text-[#6A5ACD] focus:ring-[#6A5ACD]" />
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap text-[13px] font-bold text-[#6A5ACD]">{g.id}</td>
                              <td className="px-4 py-3 whitespace-nowrap text-[13px] font-semibold text-[#1E2340]">{g.report}</td>
                              <td className="px-4 py-3 whitespace-nowrap">
                                <div className="flex items-center gap-2 min-w-0">
                                  <img src={avatarFor(g.by)} alt="" className="w-7 h-7 rounded-full object-cover border border-[#ECEEF6] shrink-0" />
                                  <div className="min-w-0">
                                    <p className="text-[12.5px] font-semibold text-[#1E2340] truncate">{g.by}</p>
                                    <p className="text-[10.5px] text-[#69718C] truncate">{g.byId}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap text-[12.5px] text-[#4C5577]">{g.date}</td>
                              <td className="px-4 py-3 whitespace-nowrap">
                                <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-semibold ${fmt.cls}`}>
                                  <FIcon size={11} /> {g.format}
                                </span>
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap text-right text-[12.5px] text-[#4C5577] tabular-nums">{g.size}</td>
                              <td className="px-4 py-3 whitespace-nowrap">
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[12px] font-semibold ${STATUS_PILL[g.status]}`}>
                                  <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[g.status]}`} />
                                  {g.status}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex items-center justify-end gap-1">
                                  <button type="button" title="Download" disabled={g.status !== "Ready"} className={`w-8 h-8 rounded-lg grid place-items-center ${g.status === "Ready" ? "text-[#6A5ACD] hover:bg-[#F5F3FF]" : "text-[#D9DDF0] cursor-not-allowed"}`}>
                                    <Download size={14} />
                                  </button>
                                  <button type="button" title="Re-run" className="w-8 h-8 rounded-lg grid place-items-center text-[#4C5577] hover:bg-[#F5F7FB]">
                                    <Play size={14} />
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
                  <div className="px-4 py-3 border-t border-[#ECEEF6] flex items-center justify-between text-[12px] text-[#69718C]">
                    <span>Showing 1 to {GENERATED.length} of 184 runs</span>
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 size={12} className="text-emerald-500" /> {GENERATED.filter((g) => g.status === "Ready").length} ready
                      <span className="mx-1.5 text-[#D9DDF0]">|</span>
                      <Clock size={12} className="text-amber-500" /> {GENERATED.filter((g) => g.status === "Processing").length} processing
                      <span className="mx-1.5 text-[#D9DDF0]">|</span>
                      <AlertCircle size={12} className="text-rose-500" /> {GENERATED.filter((g) => g.status === "Failed").length} failed
                    </span>
                  </div>
                </div>
              ) : tab === "scheduled" ? (
                <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] divide-y divide-[#ECEEF6]">
                  {SCHEDULED.map((s) => (
                    <div key={s.id} className="px-5 py-4 flex items-center gap-4 hover:bg-[#FAFBFE]">
                      <div className="w-11 h-11 rounded-2xl bg-[#EFEBFA] grid place-items-center shrink-0">
                        <CalendarClock size={18} className="text-[#6A5ACD]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[13.5px] font-semibold text-[#1E2340] truncate">{s.report}</p>
                        <p className="text-[11.5px] text-[#69718C] truncate">{s.freq} · Next run: {s.next}</p>
                      </div>
                      <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11.5px] font-semibold bg-[#DBEAFE] text-[#1D4ED8]">
                        <Bell size={11} /> {s.channel}
                      </span>
                      <button type="button" className="text-[11px] font-semibold text-[#4C5577] border border-[#D9DDF0] rounded-lg px-2.5 py-1 hover:bg-[#F5F7FB]">Pause</button>
                      <button type="button" className="w-8 h-8 rounded-lg grid place-items-center text-[#4C5577] hover:bg-[#F5F7FB]">
                        <MoreVertical size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <SectionCard title="Custom Reports">
                  <p className="text-[12px] text-[#69718C]">
                    Build a custom report with drag-and-drop fields, filters and visualisations.
                    Coming soon — switch back to <button type="button" onClick={() => setTab("library")} className="text-[#6A5ACD] font-semibold hover:underline">Report Library</button> to run an existing one.
                  </p>
                </SectionCard>
              )}
            </div>

            {/* SIDE PANEL */}
            <aside className="xl:col-span-3 space-y-4">
              <SectionCard
                title="Generation Trend"
                action={<span className="text-[11px] font-medium text-[#69718C]">Last 7 days</span>}
              >
                <p className="text-[20px] font-bold text-[#1E2340] leading-6">{weekTotal}</p>
                <p className="text-[11px] text-[#16A34A] font-semibold">↑ 18.2% vs previous week</p>
                <div className="mt-3 h-[110px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={GENERATION_TREND} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="genFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%"   stopColor="#6A5ACD" stopOpacity={0.35} />
                          <stop offset="100%" stopColor="#6A5ACD" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <Tooltip content={<GenTooltip />} cursor={{ stroke: "#E5E7EB", strokeDasharray: 3 }} />
                      <Area type="monotone" dataKey="value" stroke="#6A5ACD" strokeWidth={2} fill="url(#genFill)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <ul className="grid grid-cols-7 text-[10px] text-[#8D93AD] text-center mt-1">
                  {GENERATION_TREND.map((d) => <li key={d.day}>{d.day}</li>)}
                </ul>
              </SectionCard>

              <SectionCard title="Reports by Category">
                <div className="flex items-center gap-3">
                  <div className="relative w-[120px] h-[120px] shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={CATEGORY_DONUT} dataKey="value" innerRadius={42} outerRadius={56} paddingAngle={2} stroke="none">
                          {CATEGORY_DONUT.map((d) => <Cell key={d.name} fill={d.color} />)}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 grid place-items-center pointer-events-none">
                      <div className="text-center">
                        <p className="text-[18px] font-bold text-[#1E2340] leading-5">{donutTotal}</p>
                        <p className="text-[10px] text-[#69718C]">Reports</p>
                      </div>
                    </div>
                  </div>
                  <ul className="flex-1 space-y-1.5 text-[11.5px]">
                    {CATEGORY_DONUT.map((d) => (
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
                title="Quick Templates"
                action={<button type="button" className="text-[11px] font-medium text-[#6A5ACD] hover:underline">Browse</button>}
              >
                <ul className="space-y-2">
                  {REPORTS.filter((r) => r.favorite).slice(0, 4).map((r) => {
                    const t = TONES[r.tone] || TONES.primary
                    const Icon = r.icon
                    return (
                      <li key={r.id}>
                        <button
                          type="button"
                          className="w-full flex items-center gap-2.5 p-2 rounded-xl text-left border border-[#ECEEF6] hover:bg-[#F5F7FB] hover:border-[#D9DDF0] transition-colors"
                        >
                          <span className={`w-8 h-8 rounded-lg grid place-items-center shrink-0 ${t.bg}`}>
                            <Icon size={14} className={t.fg} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[12.5px] font-semibold text-[#1E2340] leading-4 truncate">{r.title}</span>
                            <span className="block text-[10.5px] text-[#69718C] leading-3">Last {r.last.split(",")[0]}</span>
                          </span>
                          <ChevronRight size={12} className="text-[#8D93AD]" />
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </SectionCard>
            </aside>
          </div>
        </div>
      </main>
    </div>
  )
}
