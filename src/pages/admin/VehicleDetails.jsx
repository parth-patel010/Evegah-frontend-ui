import { useMemo } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import {
  Activity,
  ArrowLeft,
  Bell,
  Calendar,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  FileText,
  Gauge,
  Lightbulb,
  LightbulbOff,
  Lock,
  LockOpen,
  MapPin,
  Megaphone,
  Menu,
  MoreHorizontal,
  Navigation,
  Pencil,
  PowerOff,
  RefreshCw,
  ShieldOff,
  Wrench,
  Zap,
} from "lucide-react"
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts"

import AdminSidebar from "../../components/admin/AdminSidebar"

/* ============================================================================
 * Dummy vehicle (keyed by URL param so each row gets a unique "id" in the
 * breadcrumb / title, but everything else is mockup data per request).
 * ========================================================================== */

const userAvatar = "https://api.dicebear.com/9.x/adventurer/svg?seed=Akash"
const riderAvatar = (seed) => `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(seed)}`

const TABS = [
  { id: "overview",   label: "Overview" },
  { id: "tracking",   label: "Live Tracking" },
  { id: "history",    label: "Ride History" },
  { id: "iot",        label: "IoT & Battery" },
  { id: "inward",     label: "Inward Details" },
  { id: "alerts",     label: "Alerts" },
  { id: "maintenance", label: "Maintenance" },
  { id: "documents",  label: "Documents" },
]

const VEHICLE_INFO = [
  { label: "Vehicle Number",       value: "EV-12KA-1234",   copy: true },
  { label: "VIN",                  value: "EV12KA12340001", copy: true },
  { label: "Vehicle Type",         value: "Electric Scooter" },
  { label: "Model",                value: "Ather 450X" },
  { label: "Motor ID",             value: "MTR-450X-78123" },
  { label: "Purchase Date",        value: "15 Apr 2024" },
  { label: "Warranty Valid Till",  value: "14 Apr 2025" },
  { label: "Registration Date",    value: "15 Apr 2024" },
  { label: "Insurance Valid Till", value: "14 Apr 2025" },
]

const STATUS_ROWS = [
  { label: "Vehicle Status", value: "Active",   tone: "emerald" },
  { label: "Ignition",       value: "On",       tone: "emerald" },
  { label: "Lock Status",    value: "Unlocked", tone: "emerald" },
  { label: "Lights",         value: "Off",      tone: "muted"   },
  { label: "Riding Status",  value: "In Ride",  tone: "indigo"  },
  { label: "Connectivity",   value: "Online",   tone: "emerald" },
  { label: "Health",         value: "Good",     tone: "emerald" },
]

const DOT_TONES = {
  emerald: "bg-emerald-500",
  indigo:  "bg-indigo-500",
  amber:   "bg-amber-500",
  rose:    "bg-rose-500",
  muted:   "bg-slate-300",
}

const ACTIONS = [
  { id: "lock",       label: "Lock",       icon: Lock,       tone: "rose"    },
  { id: "unlock",     label: "Unlock",     icon: LockOpen,   tone: "emerald" },
  { id: "lights_on",  label: "Lights On",  icon: Lightbulb,  tone: "amber"   },
  { id: "lights_off", label: "Lights Off", icon: LightbulbOff,tone: "muted"   },
  { id: "horn",       label: "Horn",       icon: Megaphone,  tone: "indigo"  },
  { id: "locate",     label: "Locate",     icon: Navigation, tone: "rose"    },
  { id: "restart",    label: "Restart",    icon: RefreshCw,  tone: "blue"    },
  { id: "immobilize", label: "Immobilize", icon: ShieldOff,  tone: "amber"   },
]

const ACTION_TONES = {
  rose:    "bg-[#FEE2E2] text-[#B91C1C]",
  emerald: "bg-[#D1FAE5] text-[#047857]",
  amber:   "bg-[#FEF3C7] text-[#B45309]",
  muted:   "bg-[#EEF1F8] text-[#4C5577]",
  indigo:  "bg-[#E0E7FF] text-[#3730A3]",
  blue:    "bg-[#DBEAFE] text-[#1D4ED8]",
}

const BATTERY_INFO = [
  { label: "Battery ID",   value: "BAT-450X-12340001" },
  { label: "Battery Type", value: "Li-ion" },
  { label: "Voltage",      value: "48.6 V" },
  { label: "Current",      value: "-12.4 A" },
  { label: "Temperature",  value: "32°C" },
  { label: "Cycle Count",  value: "45" },
  { label: "Health",       value: "Good", strong: true },
]

const ACTIVITY = [
  { id: 1, tone: "emerald", title: "Ride Started",          time: "20 May 2024, 09:45 AM" },
  { id: 2, tone: "indigo",  title: "Entered Karol Bagh Zone", time: "20 May 2024, 09:50 AM" },
  { id: 3, tone: "amber",   title: "Low Battery Alert (25%)", time: "20 May 2024, 09:58 AM" },
  { id: 4, tone: "rose",    title: "Exited Karol Bagh Zone",  time: "20 May 2024, 10:06 AM" },
  { id: 5, tone: "emerald", title: "Reached Destination",     time: "20 May 2024, 10:08 AM" },
]

const QUICK_INFO = [
  { label: "Assigned To",      kind: "avatar", value: "Rahul Sharma" },
  { label: "Renter (Current)", kind: "avatar", value: "Aarav Verma" },
  { label: "Current Ride ID",  value: "RID-2024-5678" },
  { label: "Pickup Time",      value: "20 May 2024, 09:45 AM" },
  { label: "Pickup Location",  value: "Palika Bazaar, CP" },
  { label: "Destination",      value: "Pragati Maidan Gate 1" },
  { label: "Distance",         value: "5.2 km" },
  { label: "Ride Duration",    value: "18 mins" },
]

const DOCUMENTS = [
  { id: 1, name: "Registration Certificate", size: "245 KB", tone: "rose"    },
  { id: 2, name: "Insurance Certificate",    size: "198 KB", tone: "indigo"  },
  { id: 3, name: "Purchase Invoice",         size: "312 KB", tone: "amber"   },
  { id: 4, name: "Warranty Card",            size: "176 KB", tone: "emerald" },
]

const DOC_TONES = {
  rose:    "bg-[#FEE2E2] text-[#B91C1C]",
  indigo:  "bg-[#E0E7FF] text-[#3730A3]",
  amber:   "bg-[#FEF3C7] text-[#B45309]",
  emerald: "bg-[#D1FAE5] text-[#047857]",
}

/* ============================================================================
 * Helpers
 * ========================================================================== */

function Copyable ({ text }) {
  const onClick = () => {
    try { navigator.clipboard?.writeText(text) } catch { /* ignore */ }
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] text-[#1E2340]">
      <span className="font-medium">{text}</span>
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

function SectionCard ({ title, action, children, padding = "p-5", className = "" }) {
  return (
    <div className={`bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] ${padding} ${className}`}>
      {title ? (
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[15px] font-semibold text-[#1E2340]">{title}</h3>
          {action}
        </div>
      ) : null}
      {children}
    </div>
  )
}

function HeaderStat ({ icon: Icon, label, children }) {
  return (
    <div className="flex items-center gap-3 px-5 py-2.5 border-l border-[#ECEEF6] first:border-l-0">
      <Icon className="w-4 h-4 text-[#8D93AD] shrink-0" />
      <div className="min-w-0">
        <p className="text-[11px] text-[#69718C] leading-3">{label}</p>
        <div className="mt-0.5 text-[14px] font-semibold text-[#1E2340] leading-5">
          {children}
        </div>
      </div>
    </div>
  )
}

function BatterySoC ({ value }) {
  const v = Math.max(0, Math.min(100, Number(value || 0)))
  const data = [
    { name: "soc",  value: v,         color: "#22C55E" },
    { name: "rest", value: 100 - v,   color: "#E5E7EB" },
  ]
  return (
    <div className="relative w-[160px] h-[160px] shrink-0">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            innerRadius={56}
            outerRadius={72}
            startAngle={90}
            endAngle={-270}
            stroke="none"
          >
            {data.map((d) => <Cell key={d.name} fill={d.color} />)}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 grid place-items-center pointer-events-none">
        <div className="text-center">
          <p className="text-[24px] font-bold text-[#1E2340] leading-7">{v}%</p>
          <p className="text-[11px] text-[#69718C] mt-0.5">Battery SoC</p>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * Page
 * ========================================================================== */

export default function VehicleDetails () {
  const { id: routeId } = useParams()
  const navigate = useNavigate()

  const vehicleNumber = useMemo(() => {
    return routeId && /^EV-/i.test(routeId) ? routeId : "EV-12KA-1234"
  }, [routeId])

  const embedUrl =
    "https://www.google.com/maps?q=Connaught+Place,+New+Delhi&z=16&output=embed"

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
          <nav className="flex items-center gap-2 text-[12px] text-[#69718C] mb-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="w-7 h-7 rounded-lg border border-[#ECEEF6] grid place-items-center text-[#4C5577] hover:bg-white"
              aria-label="Back"
            >
              <ArrowLeft size={14} />
            </button>
            <Link to="/admin/vehicles" className="hover:text-[#1E2340]">Vehicles</Link>
            <ChevronRight size={12} className="text-[#B0B6CE]" />
            <Link to="/admin/vehicles" className="hover:text-[#1E2340]">Vehicle List</Link>
            <ChevronRight size={12} className="text-[#B0B6CE]" />
            <span className="font-semibold text-[#1E2340]">{vehicleNumber}</span>
          </nav>

          {/* HERO CARD */}
          <section className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] p-5 mb-5">
            <div className="flex flex-col xl:flex-row xl:items-center gap-5">
              <div className="flex items-center gap-5 flex-1 min-w-0">
                <img
                  src="/Vehicle_details_image.png"
                  alt={vehicleNumber}
                  className="w-32 h-32 object-contain shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h1 className="text-[26px] font-bold text-[#1E2340] leading-8">{vehicleNumber}</h1>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[12px] font-semibold bg-[#DCFCE7] text-[#15803D]">
                      Active
                    </span>
                  </div>
                  <p className="text-[13px] text-[#69718C] mt-1">
                    Electric Scooter <span className="mx-2 text-[#B0B6CE]">•</span> Ather 450X
                  </p>

                  <div className="mt-4 flex flex-wrap items-stretch rounded-2xl border border-[#ECEEF6] bg-[#FAFBFE]">
                    <HeaderStat icon={Zap} label="Battery">
                      <div className="flex items-center gap-2">
                        <span>78%</span>
                        <div className="w-20 h-1.5 rounded-full bg-[#E5E7EB] overflow-hidden">
                          <div className="h-full bg-[#22C55E]" style={{ width: "78%" }} />
                        </div>
                      </div>
                    </HeaderStat>
                    <HeaderStat icon={Gauge} label="Speed">25 km/h</HeaderStat>
                    <HeaderStat icon={Activity} label="Odometer">2,156 km</HeaderStat>
                    <HeaderStat icon={Wrench} label="Status">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Online
                      </span>
                    </HeaderStat>
                    <HeaderStat icon={Calendar} label="Last Updated">20 May 2024, 10:15 AM</HeaderStat>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button type="button" className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#6A5ACD] rounded-xl text-[13px] text-[#6A5ACD] font-semibold bg-white hover:bg-[#F5F3FF]">
                  <MapPin size={14} /> View on Map
                </button>
                <button type="button" className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-semibold bg-white hover:bg-[#F5F7FB]">
                  <MoreHorizontal size={14} /> More Actions
                  <ChevronDown size={12} className="text-[#8D93AD]" />
                </button>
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

          {/* ROW 1: Info / Map / Status / Actions */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
            {/* Vehicle Information */}
            <div className="lg:col-span-3">
              <SectionCard title="Vehicle Information">
                <dl className="space-y-2.5 text-[13px]">
                  {VEHICLE_INFO.map((row) => (
                    <div key={row.label} className="flex items-start justify-between gap-3">
                      <dt className="text-[#69718C] shrink-0">{row.label}</dt>
                      <dd className="text-right min-w-0">
                        {row.copy ? (
                          <Copyable text={row.value} />
                        ) : (
                          <span className="text-[#1E2340] font-medium">{row.value}</span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
                <button
                  type="button"
                  className="mt-4 w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-[#ECEEF6] text-[#6A5ACD] hover:bg-[#F5F3FF] text-[13px] font-semibold"
                >
                  <Pencil size={13} /> Edit Vehicle
                </button>
              </SectionCard>
            </div>

            {/* Current Location */}
            <div className="lg:col-span-3">
              <SectionCard
                title="Current Location"
                action={
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#15803D] bg-[#DCFCE7] px-2 py-0.5 rounded-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live
                  </span>
                }
              >
                <div className="text-[13px] text-[#1E2340] font-semibold">Palika Bazaar, CP</div>
                <div className="text-[12px] text-[#69718C] mb-3">New Delhi, Delhi 110001</div>
                <div className="relative w-full h-[170px] rounded-xl overflow-hidden border border-[#ECEEF6] bg-[#F0F4F1]">
                  <iframe
                    title="Vehicle location"
                    src={embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full border-0"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px]">
                  <span className="text-[#8D93AD]">Last Updated: 20 May 2024, 10:15 AM</span>
                  <button type="button" className="inline-flex items-center gap-1 font-semibold text-[#6A5ACD] hover:underline">
                    <MapPin size={11} /> View on Map
                  </button>
                </div>
              </SectionCard>
            </div>

            {/* Vehicle Status */}
            <div className="lg:col-span-3">
              <SectionCard title="Vehicle Status">
                <ul className="space-y-3">
                  {STATUS_ROWS.map((s) => (
                    <li key={s.label} className="flex items-center justify-between gap-3 text-[13px]">
                      <span className="inline-flex items-center gap-2 text-[#4C5577]">
                        <span className={`w-1.5 h-1.5 rounded-full ${DOT_TONES[s.tone]}`} />
                        {s.label}
                      </span>
                      <span className="font-semibold text-[#1E2340]">{s.value}</span>
                    </li>
                  ))}
                </ul>
              </SectionCard>
            </div>

            {/* Vehicle Actions */}
            <div className="lg:col-span-3">
              <SectionCard title="Vehicle Actions">
                <div className="grid grid-cols-4 gap-2">
                  {ACTIONS.map((a) => {
                    const Icon = a.icon
                    return (
                      <button
                        key={a.id}
                        type="button"
                        className="flex flex-col items-center gap-1.5 py-3 rounded-xl border border-[#ECEEF6] bg-white hover:bg-[#FAFBFE]"
                      >
                        <span className={`w-9 h-9 rounded-full grid place-items-center ${ACTION_TONES[a.tone]}`}>
                          <Icon size={15} />
                        </span>
                        <span className="text-[10px] font-medium text-[#1E2340] text-center leading-3">
                          {a.label}
                        </span>
                      </button>
                    )
                  })}
                </div>
                <button
                  type="button"
                  className="mt-4 w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-[#ECEEF6] text-[#4C5577] hover:bg-[#F5F7FB] text-[13px] font-semibold"
                >
                  More Actions <MoreHorizontal size={13} />
                </button>
              </SectionCard>
            </div>
          </section>

          {/* ROW 2: Battery / Activity / Quick Info / Documents */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
            {/* Battery Details */}
            <div className="lg:col-span-3">
              <SectionCard title="Battery Details">
                <div className="flex items-start gap-4">
                  <BatterySoC value={78} />
                  <dl className="flex-1 min-w-0 space-y-1.5 text-[12px]">
                    {BATTERY_INFO.map((row) => (
                      <div key={row.label} className="flex items-center justify-between gap-2">
                        <dt className="text-[#69718C]">{row.label}</dt>
                        <dd className={`font-${row.strong ? "bold" : "semibold"} text-[#1E2340] tabular-nums`}>
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <button
                  type="button"
                  className="mt-4 w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-[#ECEEF6] text-[#6A5ACD] hover:bg-[#F5F3FF] text-[13px] font-semibold"
                >
                  <Activity size={13} /> View Battery Analytics
                </button>
              </SectionCard>
            </div>

            {/* Recent Activity */}
            <div className="lg:col-span-3">
              <SectionCard
                title="Recent Activity"
                action={
                  <button type="button" className="text-[12px] font-medium text-[#6A5ACD] hover:underline">
                    View All
                  </button>
                }
              >
                <ol className="relative ml-1.5 border-l border-dashed border-[#E5E7EB] space-y-3.5">
                  {ACTIVITY.map((a) => (
                    <li key={a.id} className="pl-4 relative">
                      <span className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-white ${DOT_TONES[a.tone]}`} />
                      <p className="text-[13px] font-semibold text-[#1E2340] leading-4">{a.title}</p>
                      <p className="text-[11px] text-[#69718C] mt-0.5">{a.time}</p>
                    </li>
                  ))}
                </ol>
              </SectionCard>
            </div>

            {/* Quick Info */}
            <div className="lg:col-span-3">
              <SectionCard title="Quick Info">
                <dl className="space-y-3 text-[13px]">
                  {QUICK_INFO.map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-3">
                      <dt className="text-[#69718C] shrink-0">{row.label}</dt>
                      <dd className="text-right min-w-0">
                        {row.kind === "avatar" ? (
                          <span className="inline-flex items-center gap-2">
                            <img src={riderAvatar(row.value)} alt="" className="w-6 h-6 rounded-full bg-[#F5F7FB]" />
                            <span className="font-semibold text-[#1E2340]">{row.value}</span>
                          </span>
                        ) : (
                          <span className="font-semibold text-[#1E2340]">{row.value}</span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </SectionCard>
            </div>

            {/* Documents */}
            <div className="lg:col-span-3">
              <SectionCard
                title="Documents"
                action={
                  <button type="button" className="text-[12px] font-medium text-[#6A5ACD] hover:underline">
                    View All
                  </button>
                }
              >
                <ul className="space-y-3">
                  {DOCUMENTS.map((d) => (
                    <li key={d.id} className="flex items-center gap-3">
                      <span className={`w-10 h-10 rounded-xl grid place-items-center shrink-0 ${DOC_TONES[d.tone]}`}>
                        <FileText size={16} />
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-semibold text-[#1E2340] truncate">{d.name}</p>
                        <p className="text-[11px] text-[#69718C]">PDF • {d.size}</p>
                      </div>
                      <button
                        type="button"
                        title="Download"
                        className="w-8 h-8 rounded-lg grid place-items-center text-[#4C5577] hover:bg-[#F5F7FB]"
                      >
                        <Download size={14} />
                      </button>
                    </li>
                  ))}
                </ul>
              </SectionCard>
            </div>
          </section>

          {/* MAINTENANCE SUMMARY */}
          <section className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] p-5">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5 flex-1">
                <MaintBlock icon={Calendar}  iconBg="bg-[#EFEBFA]" iconFg="text-[#2A195C]" label="Maintenance Summary" big={null}>
                  <p className="text-[11px] text-[#69718C] uppercase tracking-wider font-semibold">Last Service Date</p>
                  <p className="text-[14px] font-bold text-[#1E2340] mt-0.5">10 May 2024</p>
                </MaintBlock>
                <MaintBlock icon={Wrench}    iconBg="bg-[#FFEDD5]" iconFg="text-[#C2410C]">
                  <p className="text-[11px] text-[#69718C] uppercase tracking-wider font-semibold">Next Service Due</p>
                  <p className="text-[14px] font-bold text-[#1E2340] mt-0.5">1,844 km / 45 days</p>
                </MaintBlock>
                <MaintBlock icon={RefreshCw} iconBg="bg-[#DBEAFE]" iconFg="text-[#1D4ED8]">
                  <p className="text-[11px] text-[#69718C] uppercase tracking-wider font-semibold">Total Services</p>
                  <p className="text-[14px] font-bold text-[#1E2340] mt-0.5">2</p>
                </MaintBlock>
                <MaintBlock icon={PowerOff}  iconBg="bg-[#FEE2E2]" iconFg="text-[#B91C1C]">
                  <p className="text-[11px] text-[#69718C] uppercase tracking-wider font-semibold">Open Issues</p>
                  <p className="text-[14px] font-bold text-[#1E2340] mt-0.5">0</p>
                </MaintBlock>
              </div>
              <button
                type="button"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl border border-[#6A5ACD] text-[#6A5ACD] hover:bg-[#F5F3FF] text-[13px] font-semibold shrink-0"
              >
                View Maintenance History
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

function MaintBlock ({ icon: Icon, iconBg, iconFg, children }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-10 h-10 rounded-xl grid place-items-center shrink-0 ${iconBg}`}>
        <Icon className={`w-5 h-5 ${iconFg}`} />
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  )
}
