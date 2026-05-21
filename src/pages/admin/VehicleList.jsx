import { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import AdminSidebar from "../../components/admin/AdminSidebar"
import {
  ArrowUpDown,
  Bell,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Lock,
  MapPin,
  Menu,
  MoreVertical,
  PauseCircle,
  Pencil,
  Plus,
  Search,
  SlidersHorizontal,
  XCircle,
} from "lucide-react"

/* ============================================================================
 * Dummy data
 * ========================================================================== */

const SCOOTER_ICON = {
  green:     "/geo_feching.png",
  blue:      "/Blue.png",
  black:     "/black.png",
  yellow:    "/yellow.png",
  darkwhite: "/darkwhite.png",
}

const VEHICLES = [
  { id:  1, num: "EV-12KA-1234", vin: "EV12KA12340001", color: "green",     model: "Ather 450X",    battery: 78, status: "Active",      loc: "Palika Bazaar, CP", city: "New Delhi, Delhi", odo: 2156, date: "20 May 2024", time: "10:15 AM" },
  { id:  2, num: "EV-12KA-5678", vin: "EV12KA56780002", color: "blue",      model: "Ola S1 Pro",    battery: 62, status: "Active",      loc: "Karol Bagh",        city: "New Delhi, Delhi", odo: 1985, date: "20 May 2024", time: "09:45 AM" },
  { id:  3, num: "EV-12KA-9012", vin: "EV12KA90120003", color: "yellow",    model: "Ather 450S",    battery: 34, status: "Low Battery", loc: "Paharganj",         city: "New Delhi, Delhi", odo: 3245, date: "20 May 2024", time: "09:20 AM" },
  { id:  4, num: "EV-12KA-3456", vin: "EV12KA34560004", color: "black",     model: "TVS iQube",     battery: 85, status: "In Ride",     loc: "Pragati Maidan",    city: "New Delhi, Delhi", odo: 2870, date: "20 May 2024", time: "10:18 AM" },
  { id:  5, num: "EV-12KA-6789", vin: "EV12KA67890005", color: "green",     model: "Bajaj Chetak",  battery: 15, status: "Low Battery", loc: "Rajendra Place",    city: "New Delhi, Delhi", odo: 1245, date: "20 May 2024", time: "08:50 AM" },
  { id:  6, num: "EV-12KA-1122", vin: "EV12KA11220006", color: "darkwhite", model: "Ola S1 Air",    battery:  0, status: "In Service",  loc: "Service Center",    city: "New Delhi, Delhi", odo:  965, date: "Yesterday",   time: "" },
  { id:  7, num: "EV-12KA-7788", vin: "EV12KA77880007", color: "yellow",    model: "Ather 450X",    battery: 55, status: "Locked",      loc: "Connaught Place",   city: "New Delhi, Delhi", odo: 2560, date: "20 May 2024", time: "09:05 AM" },
  { id:  8, num: "EV-12KA-3344", vin: "EV12KA33440008", color: "blue",      model: "TVS iQube ST",  battery: 90, status: "Active",      loc: "Janpath Market",    city: "New Delhi, Delhi", odo: 1780, date: "20 May 2024", time: "10:01 AM" },
  { id:  9, num: "EV-12KA-8899", vin: "EV12KA88990009", color: "black",     model: "Ola S1 Pro",    battery: 28, status: "Low Battery", loc: "Lajpat Nagar",      city: "New Delhi, Delhi", odo: 2100, date: "20 May 2024", time: "08:30 AM" },
  { id: 10, num: "EV-12KA-5566", vin: "EV12KA55660010", color: "green",     model: "Ather 450S",    battery: 70, status: "Active",      loc: "India Gate",        city: "New Delhi, Delhi", odo: 3012, date: "20 May 2024", time: "10:12 AM" },
]

const TOTAL_VEHICLES = 120
const TOTAL_PAGES = 12

const userAvatar = "https://api.dicebear.com/9.x/adventurer/svg?seed=Akash"

/* ============================================================================
 * Small primitives
 * ========================================================================== */

function KpiCard ({ tone, icon: Icon, img, label, value }) {
  const tones = {
    primary: "bg-[#EFEBFA]",
    success: "bg-[#DCFCE7]",
    warning: "bg-[#FFEDD5]",
    danger:  "bg-[#FEE2E2]",
    muted:   "bg-[#EEF1F8]",
  }
  const iconColors = {
    primary: "text-[#2A195C]",
    success: "text-[#15803D]",
    warning: "text-[#C2410C]",
    danger:  "text-[#B91C1C]",
    muted:   "text-[#6B7280]",
  }
  return (
    <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] px-5 py-4 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-2xl grid place-items-center shrink-0 ${tones[tone]}`}>
        {img ? (
          <img src={img} alt="" aria-hidden className="w-8 h-8 object-contain" />
        ) : Icon ? (
          <Icon className={`w-6 h-6 ${iconColors[tone]}`} />
        ) : null}
      </div>
      <div className="min-w-0">
        <p className="text-[12px] text-[#69718C]">{label}</p>
        <p className="text-[22px] font-bold text-[#1E2340] leading-7">{value}</p>
      </div>
    </div>
  )
}

function FilterSelect ({ label, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <select
        className="appearance-none border border-[#D9DDF0] bg-white rounded-xl pl-3.5 pr-9 py-2.5 text-[13px] text-[#1E2340] font-medium min-w-[160px] focus:outline-none"
      >
        <option>{label}</option>
      </select>
      <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8D93AD] pointer-events-none" />
    </div>
  )
}

function StatusPill ({ status }) {
  const map = {
    "Active":      "bg-[#DCFCE7] text-[#15803D]",
    "Low Battery": "bg-[#FFEDD5] text-[#C2410C]",
    "In Ride":     "bg-[#DBEAFE] text-[#1D4ED8]",
    "In Service":  "bg-[#FEF3C7] text-[#B45309]",
    "Locked":      "bg-[#FEE2E2] text-[#B91C1C]",
  }
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[12px] font-semibold whitespace-nowrap ${map[status] || "bg-[#EEF1F8] text-[#4C5577]"}`}>
      {status}
    </span>
  )
}

function BatteryBar ({ value }) {
  const v = Math.max(0, Math.min(100, Number(value || 0)))
  const color =
    v === 0 ? "bg-[#E5E7EB]" :
    v < 30  ? "bg-[#EF4444]" :
    v < 60  ? "bg-[#F59E0B]" :
              "bg-[#22C55E]"
  return (
    <div className="flex items-center gap-2 min-w-[120px]">
      <span className="text-[13px] font-semibold text-[#1E2340] tabular-nums w-9">{v}%</span>
      <div className="flex-1 h-1.5 rounded-full bg-[#EEF1F8] overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${v}%` }} />
      </div>
    </div>
  )
}

/* ============================================================================
 * Page
 * ========================================================================== */

export default function VehicleList () {
  const navigate = useNavigate()
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState({})

  const openVehicle = (num) => navigate(`/admin/vehicles/${num}`)

  const pages = useMemo(() => {
    return [
      { kind: "page", n: 1 },
      { kind: "page", n: 2 },
      { kind: "page", n: 3 },
      { kind: "ellipsis" },
      { kind: "page", n: TOTAL_PAGES },
    ]
  }, [])

  const allChecked = VEHICLES.every((v) => selected[v.id])
  const someChecked = !allChecked && VEHICLES.some((v) => selected[v.id])

  const toggleAll = () => {
    if (allChecked) {
      setSelected({})
    } else {
      const next = {}
      VEHICLES.forEach((v) => { next[v.id] = true })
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
          {/* PAGE TITLE */}
          <div className="flex items-start justify-between gap-3 mb-5">
            <div>
              <h1 className="text-[22px] font-bold text-[#1E2340] leading-tight">Vehicle List</h1>
              <p className="text-[12px] text-[#69718C] mt-0.5">View and manage all vehicles in your zone.</p>
            </div>
            <div className="flex items-center gap-3">
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#D9DDF0] rounded-xl text-[13px] text-[#6A5ACD] font-semibold shadow-sm">
                <Download size={13} /> Export
              </button>
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-[#6A5ACD] text-white rounded-xl text-[13px] font-bold shadow-sm hover:bg-[#5C4CC4]">
                <Plus size={14} /> Add Vehicle
              </button>
            </div>
          </div>

          {/* KPI ROW */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-5">
            <KpiCard tone="primary" img={SCOOTER_ICON.green} label="Total Vehicles" value="120" />
            <KpiCard tone="success" icon={CheckCircle2}      label="Active"         value="92" />
            <KpiCard tone="warning" icon={XCircle}           label="In Service"     value="12" />
            <KpiCard tone="danger"  icon={Lock}              label="Locked"         value="6" />
            <KpiCard tone="muted"   icon={PauseCircle}       label="Inactive"       value="10" />
          </section>

          {/* SEARCH + FILTERS */}
          <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] p-3 mb-5">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[260px]">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8D93AD]" />
                <input
                  type="text"
                  placeholder="Search by vehicle number, model or VIN"
                  className="w-full border border-[#D9DDF0] rounded-xl pl-9 pr-3 py-2.5 text-[13px] placeholder:text-[#B0B6CE] focus:outline-none"
                />
              </div>
              <FilterSelect label="All Status" />
              <FilterSelect label="All Vehicle Types" />
              <FilterSelect label="All Battery Levels" />
              <button type="button" className="inline-flex items-center gap-2 px-3 py-2.5 border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-medium bg-white">
                <SlidersHorizontal size={13} /> More Filters
                <ChevronDown size={12} className="text-[#8D93AD]" />
              </button>
              <div className="flex-1" />
              <button type="button" className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-medium bg-white hover:bg-[#F5F7FB]">
                <span className="inline-block w-3.5 h-3.5 border-2 border-[#8D93AD] border-t-transparent rounded-full" />
                Clear
              </button>
            </div>
          </div>

          {/* TABLE */}
          <div className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#FAFBFE]">
                  <tr className="text-left text-[12px] uppercase tracking-wide text-[#69718C]">
                    <th className="px-5 py-3 w-10">
                      <input
                        type="checkbox"
                        checked={allChecked}
                        ref={(el) => { if (el) el.indeterminate = someChecked }}
                        onChange={toggleAll}
                        className="w-4 h-4 rounded border-[#D9DDF0] text-[#6A5ACD] focus:ring-[#6A5ACD]"
                      />
                    </th>
                    <th className="px-5 py-3 font-semibold">
                      <span className="inline-flex items-center gap-1.5">Vehicle Number <ArrowUpDown size={11} className="text-[#B0B6CE]" /></span>
                    </th>
                    <th className="px-5 py-3 font-semibold">Vehicle Type</th>
                    <th className="px-5 py-3 font-semibold">Model</th>
                    <th className="px-5 py-3 font-semibold">
                      <span className="inline-flex items-center gap-1.5">Battery <ArrowUpDown size={11} className="text-[#B0B6CE]" /></span>
                    </th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 font-semibold">Current Location</th>
                    <th className="px-5 py-3 font-semibold">
                      <span className="inline-flex items-center gap-1.5">Odometer (km) <ArrowUpDown size={11} className="text-[#B0B6CE]" /></span>
                    </th>
                    <th className="px-5 py-3 font-semibold">Last Updated</th>
                    <th className="px-5 py-3 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {VEHICLES.map((v) => {
                    const img = SCOOTER_ICON[v.color] || SCOOTER_ICON.green
                    const isSelected = Boolean(selected[v.id])
                    return (
                      <tr
                        key={v.id}
                        onClick={() => openVehicle(v.num)}
                        className={`border-t border-[#ECEEF6] hover:bg-[#FAFBFE] cursor-pointer ${isSelected ? "bg-[#F5F3FF]" : ""}`}
                      >
                        <td className="px-5 py-3.5" onClick={(e) => e.stopPropagation()}>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleOne(v.id)}
                            className="w-4 h-4 rounded border-[#D9DDF0] text-[#6A5ACD] focus:ring-[#6A5ACD]"
                          />
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <div className="text-[13px] font-semibold text-[#6A5ACD] hover:underline">{v.num}</div>
                          <div className="text-[11px] text-[#69718C]">VIN: {v.vin}</div>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <span className="inline-flex items-center gap-2 text-[13px] text-[#1E2340]">
                            <img src={img} alt="" aria-hidden className="w-7 h-7 object-contain shrink-0" />
                            Electric Scooter
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-[13px] text-[#4C5577] whitespace-nowrap">{v.model}</td>
                        <td className="px-5 py-3.5">
                          <BatteryBar value={v.battery} />
                        </td>
                        <td className="px-5 py-3.5">
                          <StatusPill status={v.status} />
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <div className="flex items-start gap-1.5">
                            <MapPin size={13} className="text-[#8D93AD] mt-0.5 shrink-0" />
                            <div>
                              <div className="text-[13px] font-medium text-[#1E2340]">{v.loc}</div>
                              <div className="text-[11px] text-[#69718C]">{v.city}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-[13px] text-[#4C5577] whitespace-nowrap tabular-nums">{v.odo.toLocaleString("en-IN")}</td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <div className="text-[13px] text-[#1E2340]">{v.date}</div>
                          {v.time ? <div className="text-[11px] text-[#69718C]">{v.time}</div> : null}
                        </td>
                        <td className="px-5 py-3.5" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-end gap-1">
                            <button type="button" title="View on map" className="w-8 h-8 rounded-lg grid place-items-center text-[#6A5ACD] hover:bg-[#F5F3FF]">
                              <MapPin size={14} />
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

            {/* PAGINATION */}
            <div className="px-5 py-4 border-t border-[#ECEEF6] flex flex-wrap items-center justify-between gap-3">
              <p className="text-[12px] text-[#69718C]">Showing 1 to {VEHICLES.length} of {TOTAL_VEHICLES} vehicles</p>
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
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(TOTAL_PAGES, p + 1))}
                  className="w-8 h-8 rounded-lg border border-[#ECEEF6] grid place-items-center text-[#69718C] hover:bg-[#F5F7FB]"
                  aria-label="Next"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
