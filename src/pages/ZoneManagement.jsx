import React, { useMemo, useState } from 'react'
import ZoneTable from '../components/ZoneTable'
import ZoneMapView from '../components/ZoneMapView'
import AdminSidebar from '../components/admin/AdminSidebar'
import {
  AlertTriangle,
  ArrowDownToLine,
  ArrowUpDown,
  ArrowUpFromLine,
  Bell,
  Calendar,
  Car,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Filter,
  LogIn,
  LogOut,
  MapPin,
  Menu,
  Plus,
  Search,
  ShieldAlert,
  SlidersHorizontal,
  Upload,
} from 'lucide-react'

const tabs = [
  { id: 'map',  label: 'Zone Map' },
  { id: 'list', label: 'Zone List' },
  { id: 'geo',  label: 'Geo Fence Logs' },
]

const userAvatar = 'https://api.dicebear.com/9.x/adventurer/svg?seed=Akash'

const ZONES = [
  { id: 1,  name: 'Connaught Place',    location: 'New Delhi, Delhi', code: 'ZONE-CP-001',   manager: 'Akash Verma',   vehicles: 24, renters: 312, area: '2.45 km²', status: 'Active',   created: '15 Apr 2024\n10:30 AM' },
  { id: 2,  name: 'Karol Bagh',         location: 'New Delhi, Delhi', code: 'ZONE-KB-002',   manager: 'Ritu Sharma',   vehicles: 18, renters: 245, area: '1.80 km²', status: 'Active',   created: '16 Apr 2024\n09:15 AM' },
  { id: 3,  name: 'Paharganj',          location: 'New Delhi, Delhi', code: 'ZONE-PG-003',   manager: 'Mohit Singh',   vehicles: 12, renters: 180, area: '1.25 km²', status: 'Active',   created: '17 Apr 2024\n02:45 PM' },
  { id: 4,  name: 'Rajendra Place',     location: 'New Delhi, Delhi', code: 'ZONE-RP-004',   manager: 'Neha Gupta',    vehicles: 8,  renters: 112, area: '1.10 km²', status: 'Active',   created: '18 Apr 2024\n11:20 AM' },
  { id: 5,  name: 'Pragati Maidan',     location: 'New Delhi, Delhi', code: 'ZONE-PM-005',   manager: 'Sandeep Kumar', vehicles: 6,  renters: 98,  area: '1.05 km²', status: 'Active',   created: '19 Apr 2024\n04:30 PM' },
  { id: 6,  name: 'Dwarka Sector 12',   location: 'New Delhi, Delhi', code: 'ZONE-DS12-006', manager: 'Priya Mehta',   vehicles: 0,  renters: 0,   area: '2.10 km²', status: 'Inactive', created: '20 Apr 2024\n10:05 AM' },
  { id: 7,  name: 'Rohini Sector 18',   location: 'New Delhi, Delhi', code: 'ZONE-RS18-007', manager: 'Vikram Yadav',  vehicles: 0,  renters: 0,   area: '1.75 km²', status: 'Inactive', created: '21 Apr 2024\n09:40 AM' },
  { id: 8,  name: 'Okhla Phase 1',      location: 'New Delhi, Delhi', code: 'ZONE-OP1-008',  manager: 'Anjali Verma',  vehicles: 0,  renters: 0,   area: '1.60 km²', status: 'Inactive', created: '22 Apr 2024\n03:10 PM' },
  { id: 9,  name: 'Lajpat Nagar',       location: 'New Delhi, Delhi', code: 'ZONE-LN-009',   manager: 'Rahul Jain',    vehicles: 0,  renters: 0,   area: '1.50 km²', status: 'Inactive', created: '23 Apr 2024\n11:00 AM' },
  { id: 10, name: 'Mayur Vihar Phase 1', location: 'New Delhi, Delhi', code: 'ZONE-MV1-010', manager: 'Divya Nair',    vehicles: 0,  renters: 0,   area: '1.35 km²', status: 'Inactive', created: '24 Apr 2024\n01:25 PM' },
]

/* ============================================================================
 * Geo Fence Logs — dummy data + UI
 * ========================================================================== */

const ZONE_COLORS = {
  'Connaught Place': '#22C55E',
  'Karol Bagh':      '#F59E0B',
  'Paharganj':       '#F97316',
  'Rajendra Place':  '#8B5CF6',
  'Pragati Maidan':  '#EF4444',
}

const GEO_LOGS = [
  { id:  1, date: '20 May 2024', time: '10:35:24 AM', vehicle: 'EV-12KA-1234', vType: 'Electric Scooter', zone: 'Connaught Place', event: 'Entered', street: 'Near Palika Bazaar',  city: 'New Delhi, Delhi' },
  { id:  2, date: '20 May 2024', time: '10:18:07 AM', vehicle: 'EV-12KA-5678', vType: 'Electric Scooter', zone: 'Karol Bagh',      event: 'Exited',  street: 'Ajmal Khan Road',    city: 'New Delhi, Delhi' },
  { id:  3, date: '20 May 2024', time: '09:47:52 AM', vehicle: 'EV-12KA-9012', vType: 'Electric Scooter', zone: 'Paharganj',       event: 'Entered', street: 'Main Bazar',         city: 'New Delhi, Delhi' },
  { id:  4, date: '20 May 2024', time: '09:32:15 AM', vehicle: 'EV-12KA-3456', vType: 'Electric Scooter', zone: 'Rajendra Place',  event: 'Exited',  street: 'Pusa Road',          city: 'New Delhi, Delhi' },
  { id:  5, date: '20 May 2024', time: '09:05:41 AM', vehicle: 'EV-12KA-6789', vType: 'Electric Scooter', zone: 'Connaught Place', event: 'Entered', street: 'Hanuman Road Area',  city: 'New Delhi, Delhi' },
  { id:  6, date: '20 May 2024', time: '08:56:12 AM', vehicle: 'EV-12KA-1122', vType: 'Electric Scooter', zone: 'Pragati Maidan',  event: 'Exited',  street: 'Bhairon Marg',       city: 'New Delhi, Delhi' },
  { id:  7, date: '20 May 2024', time: '08:33:55 AM', vehicle: 'EV-12KA-7788', vType: 'Electric Scooter', zone: 'Karol Bagh',      event: 'Entered', street: 'Gaffar Market',      city: 'New Delhi, Delhi' },
  { id:  8, date: '20 May 2024', time: '08:02:23 AM', vehicle: 'EV-12KA-3344', vType: 'Electric Scooter', zone: 'Paharganj',       event: 'Exited',  street: 'Arakshan Road',      city: 'New Delhi, Delhi' },
  { id:  9, date: '20 May 2024', time: '07:55:48 AM', vehicle: 'EV-12KA-8899', vType: 'Electric Scooter', zone: 'Rajendra Place',  event: 'Entered', street: 'Old Rajinder Nagar', city: 'New Delhi, Delhi' },
  { id: 10, date: '20 May 2024', time: '07:32:17 AM', vehicle: 'EV-12KA-5566', vType: 'Electric Scooter', zone: 'Pragati Maidan',  event: 'Exited',  street: 'Ring Road',          city: 'New Delhi, Delhi' },
]

const EVENT_SUMMARY = [
  { id: 'entered',    label: 'Total Entered', value: 67, icon: ArrowDownToLine, iconBg: 'bg-[#DCFCE7]', iconFg: 'text-[#15803D]' },
  { id: 'exited',     label: 'Total Exited',  value: 61, icon: ArrowUpFromLine, iconBg: 'bg-[#FEE2E2]', iconFg: 'text-[#B91C1C]' },
  { id: 'inside',     label: 'Inside Zone',   value: 92, icon: MapPin,          iconBg: 'bg-[#EDE9FE]', iconFg: 'text-[#6D28D9]' },
  { id: 'violations', label: 'Violations',    value:  0, icon: AlertTriangle,   iconBg: 'bg-[#FFEDD5]', iconFg: 'text-[#C2410C]' },
]

const RECENT_ALERTS = [
  { id: 'a1', tone: 'rose',    icon: ShieldAlert, title: 'Zone Violation Detected', subtitle: 'EV-12KA-9012 exited Connaught Place zone', time: '09:47 AM' },
  { id: 'a2', tone: 'emerald', icon: LogIn,       title: 'Zone Entered',            subtitle: 'EV-12KA-1234 entered Connaught Place zone', time: '10:35 AM' },
  { id: 'a3', tone: 'amber',   icon: LogOut,      title: 'Zone Exited',             subtitle: 'EV-12KA-5678 exited Karol Bagh zone',       time: '10:18 AM' },
]

const ALERT_TONES = {
  rose:    'bg-[#FEE2E2] text-[#B91C1C]',
  emerald: 'bg-[#D1FAE5] text-[#047857]',
  amber:   'bg-[#FEF3C7] text-[#B45309]',
}

function ZoneOverviewMap () {
  const embedUrl =
    import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL ||
    'https://www.google.com/maps?q=Connaught+Place,+New+Delhi&z=14&output=embed'

  return (
    <div className="relative w-full h-[210px] rounded-2xl overflow-hidden border border-[#ECEEF6] bg-[#F0F4F1]">
      <iframe
        title="Zone Overview Map"
        src={embedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="absolute inset-0 w-full h-full border-0"
      />
    </div>
  )
}

function FilterSelect ({ icon: Icon, label }) {
  return (
    <div className="relative">
      {Icon ? <Icon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8D93AD]" /> : null}
      <select
        className={`appearance-none border border-[#D9DDF0] bg-white rounded-xl ${Icon ? 'pl-9' : 'pl-3'} pr-8 py-2.5 text-[13px] text-[#1E2340] font-medium min-w-[160px] focus:outline-none`}
      >
        <option>{label}</option>
      </select>
      <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8D93AD] pointer-events-none" />
    </div>
  )
}

function GeoFenceLogs () {
  const [page, setPage] = useState(1)
  const totalLogs = 128
  const totalPages = 13

  const pages = useMemo(() => {
    // Build "1 2 3 4 5 ... 13" style numbers
    const window = [1, 2, 3, 4, 5]
    const out = window.map((n) => ({ kind: 'page', n }))
    out.push({ kind: 'ellipsis' })
    out.push({ kind: 'page', n: totalPages })
    return out
  }, [totalPages])

  return (
    <div className="p-6 space-y-5">
      {/* Filter row */}
      <div className="flex flex-wrap gap-3">
        <FilterSelect icon={Calendar} label="20 May 2024 – 20 May 2024" />
        <FilterSelect icon={MapPin}   label="All Zones" />
        <FilterSelect icon={Filter}   label="All Events" />
        <FilterSelect icon={Car}      label="All Vehicles" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* MAIN: Logs table */}
        <div className="xl:col-span-8">
          <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#ECEEF6]">
              <h3 className="text-[16px] font-bold text-[#1E2340]">Geo Fence Logs ({totalLogs})</h3>
              <p className="text-[12px] text-[#69718C] mt-0.5">Logs of vehicles entering or exiting geofenced zones.</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#FAFBFE]">
                  <tr className="text-left text-[12px] uppercase tracking-wide text-[#69718C]">
                    <th className="px-5 py-3 font-semibold">
                      <span className="inline-flex items-center gap-1.5">
                        Date &amp; Time
                        <ArrowUpDown size={11} className="text-[#B0B6CE]" />
                      </span>
                    </th>
                    <th className="px-5 py-3 font-semibold">Vehicle Number</th>
                    <th className="px-5 py-3 font-semibold">Vehicle Type</th>
                    <th className="px-5 py-3 font-semibold">Zone Name</th>
                    <th className="px-5 py-3 font-semibold">Event Type</th>
                    <th className="px-5 py-3 font-semibold">Location</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {GEO_LOGS.map((row) => {
                    const isEntered = row.event === 'Entered'
                    const EventIcon = isEntered ? LogIn : LogOut
                    const eventCls = isEntered
                      ? 'bg-[#DCFCE7] text-[#15803D]'
                      : 'bg-[#FEE2E2] text-[#B91C1C]'
                    return (
                      <tr key={row.id} className="border-t border-[#ECEEF6] hover:bg-[#FAFBFE]">
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <div className="text-[13px] font-medium text-[#1E2340]">{row.date}</div>
                          <div className="text-[11px] text-[#69718C]">{row.time}</div>
                        </td>
                        <td className="px-5 py-3.5 text-[13px] font-semibold text-[#1E2340] whitespace-nowrap">
                          {row.vehicle}
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <span className="inline-flex items-center gap-2 text-[13px] text-[#1E2340]">
                            <img
                              src="/geo_feching.png"
                              alt=""
                              aria-hidden="true"
                              className="w-6 h-6 object-contain shrink-0"
                            />
                            {row.vType}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <span className="inline-flex items-center gap-2 text-[13px] text-[#1E2340]">
                            <span
                              className="w-2.5 h-2.5 rounded-full"
                              style={{ backgroundColor: ZONE_COLORS[row.zone] || '#94A3B8' }}
                            />
                            {row.zone}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[12px] font-semibold ${eventCls}`}>
                            <EventIcon size={11} />
                            {row.event}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <div className="text-[13px] font-medium text-[#1E2340]">{row.street}</div>
                          <div className="text-[11px] text-[#69718C]">{row.city}</div>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[12px] font-semibold bg-[#ECFCCB] text-[#4D7C0F]">
                            Completed
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-5 py-4 border-t border-[#ECEEF6] flex flex-wrap items-center justify-between gap-3">
              <p className="text-[12px] text-[#69718C]">Showing 1 to 10 of {totalLogs} logs</p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="w-8 h-8 rounded-lg border border-[#ECEEF6] grid place-items-center text-[#69718C] hover:bg-[#F5F7FB]"
                  aria-label="Previous"
                >
                  <ChevronLeft size={14} />
                </button>
                {pages.map((p, idx) =>
                  p.kind === 'ellipsis' ? (
                    <span key={`e-${idx}`} className="px-2 text-[12px] text-[#8D93AD]">…</span>
                  ) : (
                    <button
                      key={`p-${p.n}`}
                      type="button"
                      onClick={() => setPage(p.n)}
                      className={`min-w-[32px] h-8 px-2.5 rounded-lg text-[12px] font-semibold transition-colors ${
                        page === p.n
                          ? 'bg-[#6A5ACD] text-white'
                          : 'border border-[#ECEEF6] text-[#4C5577] hover:bg-[#F5F7FB]'
                      }`}
                    >
                      {p.n}
                    </button>
                  )
                )}
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="w-8 h-8 rounded-lg border border-[#ECEEF6] grid place-items-center text-[#69718C] hover:bg-[#F5F7FB]"
                  aria-label="Next"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* SIDEBAR: Zone Overview + Event Summary + Recent Alerts */}
        <aside className="xl:col-span-4 space-y-5">
          {/* Zone Overview */}
          <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] p-5">
            <h3 className="text-[15px] font-bold text-[#1E2340] mb-3">Zone Overview</h3>
            <ZoneOverviewMap />
          </div>

          {/* Event Summary */}
          <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[15px] font-bold text-[#1E2340]">Event Summary</h3>
              <span className="text-[11px] text-[#8D93AD]">(20 May 2024)</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {EVENT_SUMMARY.map((s) => {
                const Icon = s.icon
                return (
                  <div key={s.id} className="rounded-xl border border-[#ECEEF6] p-3">
                    <div className={`w-9 h-9 rounded-xl grid place-items-center ${s.iconBg}`}>
                      <Icon size={16} className={s.iconFg} />
                    </div>
                    <p className="text-[11px] text-[#69718C] mt-3">{s.label}</p>
                    <p className="text-[20px] font-bold text-[#1E2340] leading-7">{s.value}</p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Recent Alerts */}
          <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] p-5">
            <h3 className="text-[15px] font-bold text-[#1E2340] mb-3">Recent Alerts</h3>
            <ul className="divide-y divide-[#ECEEF6]">
              {RECENT_ALERTS.map((a) => {
                const Icon = a.icon
                return (
                  <li key={a.id} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
                    <div className={`w-9 h-9 rounded-xl grid place-items-center shrink-0 ${ALERT_TONES[a.tone]}`}>
                      <Icon size={15} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold text-[#1E2340] truncate">{a.title}</p>
                      <p className="text-[11px] text-[#69718C] truncate">{a.subtitle}</p>
                    </div>
                    <span className="text-[11px] text-[#8D93AD] shrink-0">{a.time}</span>
                  </li>
                )
              })}
            </ul>
            <button
              type="button"
              className="w-full mt-3 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-[13px] font-semibold text-[#6A5ACD] hover:bg-[#F5F7FB] border border-[#ECEEF6]"
            >
              View All Alerts
              <ChevronRight size={13} />
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}

const ZoneManagement = () => {
  const [activeTab, setActiveTab] = useState('map')

  return (
    <div className="h-screen w-full flex bg-white relative overflow-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="flex relative z-10 w-full">
        <AdminSidebar />

        <main className="flex-1 w-full min-w-0 flex flex-col overflow-hidden relative z-10 sm:ml-[var(--admin-sidebar-width,16rem)]">

          {/* TOP HEADER */}
          <header className="sticky top-0 z-20 bg-white border-b border-[#ECEEF6] px-6 py-3 shrink-0">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <button className="w-9 h-9 rounded-xl border border-[#E1E5F4] grid place-items-center text-[#596080]">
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
                <button className="flex items-center gap-2 border border-[#D9DDF0] rounded-xl px-4 py-2 text-[13px] bg-white text-[#1E2340] font-medium">
                  <MapPin size={14} className="text-[#69718C]" />
                  Connaught Place Zone
                  <ChevronDown size={13} className="text-[#69718C]" />
                </button>
                <button className="relative w-9 h-9 rounded-xl border border-[#D9DDF0] grid place-items-center text-[#69718C] bg-white">
                  <Bell size={16} />
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#6A5ACD] text-white text-[10px] font-semibold grid place-items-center">5</span>
                </button>
              </div>
            </div>
          </header>

          {/* PAGE TITLE + TABS */}
          <div className="px-6 pt-5 pb-0 shrink-0 bg-white border-b border-[#ECEEF6] z-10 relative shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h1 className="text-[22px] font-bold text-[#1E2340] leading-tight">Zone Management</h1>
                <p className="text-[12px] text-[#69718C] mt-0.5">Create, manage and monitor all operational zones.</p>
              </div>
              <div className="flex items-center gap-3">
                {activeTab === 'geo' ? (
                  <button className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#D9DDF0] rounded-xl text-[13px] text-[#6A5ACD] font-semibold shadow-sm">
                    <Download size={13} /> Export Logs
                  </button>
                ) : (
                  <>
                    <button className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#D9DDF0] rounded-xl text-[13px] text-[#6A5ACD] font-semibold shadow-sm">
                      <Upload size={13} /> Import Zones
                    </button>
                    <button className="inline-flex items-center gap-2 px-4 py-2 bg-[#A7D40C] text-white rounded-xl text-[13px] font-bold shadow-sm">
                      <Plus size={14} /> Add New Zone
                    </button>
                  </>
                )}
              </div>
            </div>

            <nav className="flex items-center gap-8 mt-4">
              {tabs.map(t => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`text-[14px] pb-3.5 transition-colors relative ${
                    activeTab === t.id
                      ? 'text-[#A7D40C] font-semibold'
                      : 'text-[#69718C] font-medium hover:text-[#1E2340]'
                  }`}
                >
                  {t.label}
                  {activeTab === t.id && (
                    <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#A7D40C] rounded-t-full" />
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* TAB CONTENT */}
          <div className="flex-1 bg-white overflow-y-auto">
            {activeTab === 'map' && <div className="p-6 h-full"><ZoneMapView /></div>}

            {activeTab === 'list' && (
              <div className="p-6">
                <div className="bg-white rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-[#ECEEF6] overflow-hidden">
                  <div className="px-5 py-4 border-b border-[#ECEEF6] bg-white flex items-center justify-between gap-4">
                    <div>
                      <div className="text-[22px] font-bold text-[#1E2340] leading-tight">All Zones (10)</div>
                      <div className="text-[12px] text-[#69718C] mt-0.5">Manage all operational zones and their details.</div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="relative">
                        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8D93AD]" />
                        <input className="border border-[#D9DDF0] rounded-xl pl-8 pr-4 py-[7px] text-[13px] focus:outline-none w-48 placeholder:text-[#B0B6CE]" placeholder="Search zone" />
                      </div>
                      <div className="relative">
                        <Filter size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8D93AD]" />
                        <select className="border border-[#D9DDF0] rounded-xl pl-8 pr-7 py-[7px] text-[13px] bg-white min-w-[100px] appearance-none focus:outline-none text-[#1E2340] font-medium">
                          <option>Status</option>
                          <option>Active</option>
                          <option>Inactive</option>
                        </select>
                        <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8D93AD] pointer-events-none" />
                      </div>
                      <button className="inline-flex items-center gap-2 px-3 py-[7px] border border-[#D9DDF0] rounded-xl text-[13px] text-[#69718C] font-medium bg-white">
                        <SlidersHorizontal size={13} /> More Filters
                      </button>
                    </div>
                  </div>
                  <ZoneTable zones={ZONES} />
                </div>
              </div>
            )}

            {activeTab === 'geo' && <GeoFenceLogs />}
          </div>
        </main>
      </div>
    </div>
  )
}

export default ZoneManagement
