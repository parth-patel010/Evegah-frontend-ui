import { useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import {
  BatteryCharging,
  Bell,
  Cake,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  DollarSign,
  Edit,
  IdCard,
  MapPin,
  Menu,
  MessageSquare,
  MoreHorizontal,
  Package,
  Phone,
  Route,
  Shield,
  Star,
  TrendingUp,
  User,
  UserCheck,
  Zap,
} from "lucide-react"

import AdminSidebar from "../../components/admin/AdminSidebar"

/* ============================================================================
 * Dummy data
 * ========================================================================== */

const adminAvatar = "https://api.dicebear.com/9.x/adventurer/svg?seed=Akash"
const RIDER_IMAGE = "/deault_rider_profile.png"
const SCOOTY_IMAGE = "/rider_profile_model1.png"

const PROFILE = {
  name: "Rahul Kumar",
  status: "Active",
  riderId: "RID-2024-000578",
  mobile: "+91 98765 43210",
  email: "rahul.kumar@evegah.com",
  dob: "12 Mar 1998",
  gender: "Male",
  address: "Near Milan Cinema,\nConnaught Place, Delhi - 110001",
  joinedOn: "15 Jan 2024",
  aadhaar: "XXXX XXXX 5678",
  license: "DL-08-2020-1234567",
}

const PERFORMANCE = [
  { id: "deliveries", icon: Package,    tone: "primary", label: "Total Deliveries", value: "126",     trend: "↑ 12.5% vs last month", trendTone: "up" },
  { id: "distance",   icon: Route,      tone: "info",    label: "Distance Covered", value: "654 km",  trend: "↑ 6.3% vs last month",  trendTone: "up" },
  { id: "rating",     icon: Star,       tone: "warning", label: "Customer Rating",  value: "4.8 / 5", trend: "↑ 0.2 vs last month",   trendTone: "up" },
  { id: "earnings",   icon: DollarSign, tone: "success", label: "Earnings",         value: "₹18,450", trend: "↑ 15.6% vs last month", trendTone: "up" },
]

const TONES = {
  primary: { bg: "bg-[#EFEBFA]", fg: "text-[#6A5ACD]" },
  success: { bg: "bg-[#DCFCE7]", fg: "text-[#15803D]" },
  info:    { bg: "bg-[#DBEAFE]", fg: "text-[#1D4ED8]" },
  warning: { bg: "bg-[#FEF3C7]", fg: "text-[#B45309]" },
  danger:  { bg: "bg-[#FEE2E2]", fg: "text-[#B91C1C]" },
}

const PERSONAL_FIELDS = [
  { id: "dob",      icon: Cake,     label: "Date of Birth",   value: "12 Mar 1998" },
  { id: "gender",   icon: User,     label: "Gender",          value: "Male" },
  { id: "address",  icon: MapPin,   label: "Address",         value: "Near Milan Cinema,\nConnaught Place, Delhi - 110001" },
  { id: "joined",   icon: Calendar, label: "Joined On",       value: "15 Jan 2024" },
  { id: "aadhaar",  icon: IdCard,   label: "Aadhaar Number",  value: "XXXX XXXX 5678" },
  { id: "license",  icon: CreditCard, label: "Driving License", value: "DL-08-2020-1234567" },
]

const TABS = [
  { id: "overview",    label: "Overview" },
  { id: "documents",   label: "Documents" },
  { id: "vehicles",    label: "Vehicles" },
  { id: "activity",    label: "Activity" },
  { id: "earnings",    label: "Earnings" },
  { id: "performance", label: "Performance" },
  { id: "incidents",   label: "Incidents" },
  { id: "reviews",     label: "Reviews" },
]

const RIDER_STATUS = [
  { id: "status",       icon: UserCheck, label: "Status",           pill: { text: "Active",      cls: "bg-[#DCFCE7] text-[#15803D]" } },
  { id: "online",       icon: Zap,       label: "Online",           pill: { text: "Yes",         cls: "bg-[#DCFCE7] text-[#15803D]" } },
  { id: "availability", icon: Shield,    label: "Availability",     value: "Available",   valueCls: "text-[#15803D] font-semibold" },
  { id: "lastSeen",     icon: Calendar,  label: "Last Seen",        value: "20 May 2024, 11:35 AM" },
  { id: "currentZone",  icon: MapPin,    label: "Current Zone",     value: "Connaught Place" },
  { id: "duty",         icon: Calendar,  label: "Duty Hours (Today)", value: "06h 45m" },
]

const ACTIVITY = [
  { id: 1, tone: "emerald", icon: Zap,        label: "Go Online",          time: "20 May 2024, 09:00 AM" },
  { id: 2, tone: "emerald", icon: Package,    label: "Delivery Completed", time: "20 May 2024, 10:15 AM" },
  { id: 3, tone: "blue",    icon: BatteryCharging, label: "Battery Swapped", time: "20 May 2024, 10:45 AM" },
  { id: 4, tone: "emerald", icon: Package,    label: "Delivery Completed", time: "20 May 2024, 11:25 AM" },
  { id: 5, tone: "amber",   icon: Star,       label: "Rating Received (5 ★)", time: "20 May 2024, 11:30 AM" },
]
const ACT_TONES = {
  emerald: { bg: "bg-[#DCFCE7]", fg: "text-[#15803D]" },
  blue:    { bg: "bg-[#DBEAFE]", fg: "text-[#1D4ED8]" },
  amber:   { bg: "bg-[#FEF3C7]", fg: "text-[#B45309]" },
  rose:    { bg: "bg-[#FEE2E2]", fg: "text-[#B91C1C]" },
}

const BADGES = [
  { id: 1, label: "100 Deliveries", date: "10 Feb 2024", color: "#15803D", bg: "bg-[#DCFCE7]", icon: Package },
  { id: 2, label: "Speed Star",     date: "25 Feb 2024", color: "#2563EB", bg: "bg-[#DBEAFE]", icon: Zap },
  { id: 3, label: "5 Star Rating",  date: "05 Mar 2024", color: "#7C3AED", bg: "bg-[#EDE9FE]", icon: Star },
  { id: 4, label: "Consistent",     date: "15 Apr 2024", color: "#D97706", bg: "bg-[#FEF3C7]", icon: Shield },
]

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

function PerfTile ({ item }) {
  const t = TONES[item.tone] || TONES.primary
  const Icon = item.icon
  return (
    <div className="rounded-xl bg-[#FAFBFE] border border-[#ECEEF6] p-3 flex items-start gap-2.5">
      <div className={`w-9 h-9 rounded-xl grid place-items-center shrink-0 ${t.bg}`}>
        <Icon size={16} className={t.fg} />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] text-[#69718C] leading-3">{item.label}</p>
        <p className="text-[18px] font-bold text-[#1E2340] leading-6 mt-0.5">{item.value}</p>
        <p className="text-[10.5px] text-emerald-600 font-medium leading-3 mt-0.5">{item.trend}</p>
      </div>
    </div>
  )
}

/* ============================================================================
 * Page
 * ========================================================================== */

export default function RiderProfile () {
  const navigate = useNavigate()
  const { riderId } = useParams()
  const [tab, setTab] = useState("overview")

  const displayId = riderId || PROFILE.riderId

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
            <Link to="/admin/riders" className="hover:text-[#1E2340]">Riders</Link>
            <ChevronRight size={12} className="text-[#B0B6CE]" />
            <span className="font-semibold text-[#1E2340]">Rider Profile</span>
          </nav>

          {/* TITLE + ACTIONS */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
            <div>
              <h1 className="text-[22px] font-bold text-[#1E2340] leading-tight">Rider Profile</h1>
              <p className="text-[12px] text-[#69718C] mt-0.5">View and manage rider information and activity</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-semibold hover:bg-[#F5F7FB]">
                <MoreHorizontal size={14} /> More Actions <ChevronDown size={13} />
              </button>
            </div>
          </div>

          {/* PROFILE BAND */}
          <section className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] p-5 mb-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* LEFT: Avatar + identity */}
              <div className="lg:col-span-4 flex items-start gap-4">
                <div className="w-[120px] h-[120px] rounded-full border-[3px] border-[#EFEBFA] bg-[#F5F7FB] shrink-0 overflow-hidden grid place-items-center">
                  <img src={RIDER_IMAGE} alt={PROFILE.name} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-[18px] font-bold text-[#1E2340] truncate">{PROFILE.name}</h2>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[#DCFCE7] text-[#15803D]">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {PROFILE.status}
                    </span>
                  </div>
                  <dl className="mt-2 text-[12px] text-[#4C5577] space-y-1.5">
                    <div>
                      <dt className="text-[#8D93AD] text-[11px]">Rider ID</dt>
                      <dd className="font-semibold text-[#1E2340]">{displayId}</dd>
                    </div>
                    <div>
                      <dt className="text-[#8D93AD] text-[11px]">Mobile Number</dt>
                      <dd className="font-medium text-[#1E2340]">{PROFILE.mobile}</dd>
                    </div>
                    <div>
                      <dt className="text-[#8D93AD] text-[11px]">Email Address</dt>
                      <dd className="text-[#4C5577] truncate">{PROFILE.email}</dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* MIDDLE: Personal fields */}
              <div className="lg:col-span-4 grid grid-cols-1 gap-2.5 lg:border-x lg:border-[#ECEEF6] lg:px-5">
                {PERSONAL_FIELDS.map((f) => {
                  const Icon = f.icon
                  return (
                    <div key={f.id} className="grid grid-cols-[24px_120px_1fr] items-start gap-3 text-[12px]">
                      <div className="w-6 h-6 rounded-md bg-[#EFEBFA] grid place-items-center mt-0.5 shrink-0">
                        <Icon size={12} className="text-[#6A5ACD]" />
                      </div>
                      <span className="text-[#8D93AD] mt-0.5">{f.label}</span>
                      <span className="text-[#1E2340] font-medium whitespace-pre-line">{f.value}</span>
                    </div>
                  )
                })}
              </div>

              {/* RIGHT: Performance */}
              <div className="lg:col-span-4">
                <p className="text-[13px] font-semibold text-[#1E2340] mb-3">
                  Performance Summary <span className="text-[11px] font-normal text-[#69718C]">(This Month)</span>
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {PERFORMANCE.map((p) => <PerfTile key={p.id} item={p} />)}
                </div>
              </div>
            </div>
          </section>

          {/* TABS */}
          <div className="border-b border-[#ECEEF6] mb-4 flex items-center gap-6 overflow-x-auto">
            {TABS.map((t) => (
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
          {tab === "overview" ? (
            <>
              {/* TOP ROW: Status / Assignment / Activity */}
              <section className="grid grid-cols-1 xl:grid-cols-12 gap-4 mb-4">
                {/* Rider Status */}
                <SectionCard title="Rider Status" className="xl:col-span-3">
                  <ul className="space-y-3 text-[12.5px]">
                    {RIDER_STATUS.map((s) => {
                      const Icon = s.icon
                      return (
                        <li key={s.id} className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 text-[#4C5577]">
                            <Icon size={13} className="text-[#8D93AD]" />
                            {s.label}
                          </span>
                          {s.pill ? (
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${s.pill.cls}`}>
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                              {s.pill.text}
                            </span>
                          ) : (
                            <span className={`text-[12.5px] ${s.valueCls || "text-[#1E2340] font-medium"}`}>{s.value}</span>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                  <button
                    type="button"
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#6A5ACD] text-[13px] text-[#6A5ACD] font-semibold hover:bg-[#F5F3FF]"
                  >
                    <MessageSquare size={13} /> Message Rider
                  </button>
                </SectionCard>

                {/* Current Assignment */}
                <SectionCard
                  className="xl:col-span-6"
                  title="Current Assignment"
                  action={
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#EDE9FE] text-[#6D28D9]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6D28D9]" />
                      On Duty
                    </span>
                  }
                >
                  <div className="flex flex-col sm:flex-row items-start gap-4">
                    <div className="w-[150px] sm:w-[180px] shrink-0">
                      <img src={SCOOTY_IMAGE} alt="Vehicle" className="w-full h-auto object-contain" />
                    </div>
                    <div className="grid grid-cols-2 gap-x-5 gap-y-3 text-[12px] flex-1">
                      <div>
                        <p className="text-[#8D93AD] text-[11px]">Vehicle</p>
                        <p className="text-[#1E2340] font-semibold">EV-12KA-1234</p>
                      </div>
                      <div>
                        <p className="text-[#8D93AD] text-[11px]">Battery</p>
                        <div className="flex items-center gap-2">
                          <p className="text-[#1E2340] font-semibold">BAT-450X-…</p>
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10.5px] font-semibold bg-[#DCFCE7] text-[#15803D]">
                            <BatteryCharging size={10} /> 78%
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-[#8D93AD] text-[11px]">Started</p>
                        <p className="text-[#1E2340] font-semibold">20</p>
                        <p className="text-[10.5px] text-[#69718C]">20 May 2024, 19:25</p>
                      </div>
                      <div>
                        <p className="text-[#8D93AD] text-[11px]">Started At</p>
                        <p className="text-[#1E2340] font-semibold">20 May 2024, 09:15 AM</p>
                      </div>
                      <div>
                        <p className="text-[#8D93AD] text-[11px]">Current Zone</p>
                        <p className="text-[#1E2340] font-semibold">⬤</p>
                      </div>
                      <div>
                        <p className="text-[#8D93AD] text-[11px]">Next Delivery</p>
                        <p className="text-[#1E2340] font-semibold">#ORD-124578</p>
                        <p className="text-[10.5px] text-[#69718C]">Shivaji Stadium, Delhi</p>
                      </div>
                      <div>
                        <p className="text-[#8D93AD] text-[11px]">Deliveries Completed</p>
                        <p className="text-[#1E2340] font-semibold">14</p>
                      </div>
                    </div>
                  </div>
                </SectionCard>

                {/* Recent Activity */}
                <SectionCard
                  className="xl:col-span-3"
                  title="Recent Activity"
                  action={<button type="button" className="text-[11px] font-medium text-[#6A5ACD] hover:underline">View All</button>}
                >
                  <ul className="space-y-3">
                    {ACTIVITY.map((a) => {
                      const t = ACT_TONES[a.tone] || ACT_TONES.emerald
                      const Icon = a.icon
                      return (
                        <li key={a.id} className="flex items-center gap-2.5">
                          <span className={`w-7 h-7 rounded-lg grid place-items-center shrink-0 ${t.bg}`}>
                            <Icon size={13} className={t.fg} />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-[12px] text-[#1E2340] font-medium truncate">{a.label}</p>
                          </div>
                          <p className="text-[10.5px] text-[#8D93AD] whitespace-nowrap">{a.time}</p>
                        </li>
                      )
                    })}
                  </ul>
                </SectionCard>
              </section>

              {/* BOTTOM ROW: Earnings / Badges / Emergency */}
              <section className="grid grid-cols-1 xl:grid-cols-12 gap-4 mb-2">
                {/* Earnings Overview */}
                <SectionCard
                  className="xl:col-span-5"
                  title="Earnings Overview"
                  action={
                    <button type="button" className="inline-flex items-center gap-1 text-[11px] text-[#4C5577] font-medium border border-[#ECEEF6] rounded-lg px-2 py-1">
                      This Month <ChevronDown size={11} />
                    </button>
                  }
                >
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <EarningStat icon={DollarSign} tone="success" label="Total Earnings" value="₹18,450" trend="↑ 15.6% vs last month" />
                    <EarningStat icon={TrendingUp} tone="info"    label="Incentives"     value="₹2,150" />
                    <EarningStat icon={CreditCard} tone="warning" label="Cash Collected" value="₹4,200" />
                  </div>
                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#ECEEF6] text-[12px]">
                    <div>
                      <p className="text-[#8D93AD] text-[11px]">Payout Received</p>
                      <p className="text-[#1E2340] font-bold text-[14px]">₹16,300</p>
                    </div>
                    <div>
                      <p className="text-[#8D93AD] text-[11px]">Pending Payout</p>
                      <p className="text-[#1E2340] font-bold text-[14px]">₹2,150</p>
                    </div>
                    <div>
                      <p className="text-[#8D93AD] text-[11px]">Last Payout Date</p>
                      <p className="text-[#1E2340] font-bold text-[14px]">15 May 2024</p>
                    </div>
                  </div>
                </SectionCard>

                {/* Badges & Achievements */}
                <SectionCard
                  className="xl:col-span-4"
                  title="Badges & Achievements"
                  action={<button type="button" className="text-[11px] font-medium text-[#6A5ACD] hover:underline">View All</button>}
                >
                  <div className="grid grid-cols-4 gap-2">
                    {BADGES.map((b) => {
                      const Icon = b.icon
                      return (
                        <div key={b.id} className="text-center">
                          <div className={`w-14 h-14 mx-auto rounded-full grid place-items-center ${b.bg}`}>
                            <Icon size={22} style={{ color: b.color }} />
                          </div>
                          <p className="mt-2 text-[11px] font-semibold text-[#1E2340] leading-3">{b.label}</p>
                          <p className="text-[10px] text-[#8D93AD] mt-0.5 leading-3">Earned on</p>
                          <p className="text-[10px] text-[#8D93AD] leading-3">{b.date}</p>
                        </div>
                      )
                    })}
                  </div>
                </SectionCard>

                {/* Emergency Contact */}
                <SectionCard
                  className="xl:col-span-3"
                  title="Emergency Contact"
                  action={
                    <button type="button" className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6A5ACD] hover:underline">
                      <Edit size={11} /> Edit
                    </button>
                  }
                >
                  <ul className="space-y-3 text-[12px]">
                    <li>
                      <p className="text-[#8D93AD] text-[11px]">Name</p>
                      <p className="text-[#1E2340] font-semibold">Suresh Kumar</p>
                    </li>
                    <li>
                      <p className="text-[#8D93AD] text-[11px]">Relation</p>
                      <p className="text-[#1E2340] font-semibold">Father</p>
                    </li>
                    <li>
                      <p className="text-[#8D93AD] text-[11px]">Mobile Number</p>
                      <p className="text-[#1E2340] font-semibold">+91 98765 12345</p>
                    </li>
                  </ul>
                  <button
                    type="button"
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#6A5ACD] text-[13px] text-[#6A5ACD] font-semibold hover:bg-[#F5F3FF]"
                  >
                    <Phone size={13} /> Call Now
                  </button>
                </SectionCard>
              </section>

              {/* FOOTER LINE */}
              <p className="text-[11px] text-[#8D93AD] mt-3">
                Rider ID: <span className="text-[#4C5577] font-medium">{displayId}</span>
                <span className="mx-2">|</span>
                Created on: <span className="text-[#4C5577] font-medium">{PROFILE.joinedOn}</span>
              </p>
            </>
          ) : (
            <SectionCard title={TABS.find((x) => x.id === tab)?.label}>
              <p className="text-[12px] text-[#69718C]">
                {TABS.find((x) => x.id === tab)?.label} for <span className="font-semibold text-[#1E2340]">{PROFILE.name}</span> coming soon.
                Switch to <button type="button" onClick={() => setTab("overview")} className="text-[#6A5ACD] font-semibold hover:underline">Overview</button> to see the live data.
              </p>
            </SectionCard>
          )}
        </div>
      </main>
    </div>
  )
}

/* ============================================================================
 * EarningStat (local helper)
 * ========================================================================== */
function EarningStat ({ icon: Icon, tone, label, value, trend }) {
  const t = TONES[tone] || TONES.success
  return (
    <div className="rounded-xl bg-[#FAFBFE] border border-[#ECEEF6] p-3">
      <div className="flex items-center gap-2 mb-1.5">
        <div className={`w-7 h-7 rounded-lg grid place-items-center ${t.bg}`}>
          <Icon size={13} className={t.fg} />
        </div>
        <p className="text-[10.5px] text-[#69718C]">{label}</p>
      </div>
      <p className="text-[18px] font-bold text-[#1E2340] leading-6">{value}</p>
      {trend ? <p className="text-[10px] text-emerald-600 font-medium leading-3 mt-0.5">{trend}</p> : null}
    </div>
  )
}
