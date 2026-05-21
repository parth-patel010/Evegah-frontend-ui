import React, { useState } from 'react'
import {
  Search, Layers, MousePointer2, Pencil, Move, Trash2,
  Plus, Minus, Maximize2, Crosshair, MoreVertical,
  ChevronLeft, ChevronRight, Copy, Filter, Edit2
} from 'lucide-react'

const ALL_ZONES = [
  { id: 1, name: 'Connaught Place',  vehicles: 24, renters: 312, status: 'Active',   dot: '#8B5CF6' },
  { id: 2, name: 'Karol Bagh',       vehicles: 18, renters: 245, status: 'Active',   dot: '#22C55E' },
  { id: 3, name: 'Paharganj',        vehicles: 12, renters: 183, status: 'Active',   dot: '#F97316' },
  { id: 4, name: 'Rajendra Place',   vehicles: 8,  renters: 112, status: 'Active',   dot: '#0EA5E9' },
  { id: 5, name: 'Pragati Maidan',   vehicles: 6,  renters: 98,  status: 'Active',   dot: '#EC4899' },
  { id: 6, name: 'Dwarka Sector 12', vehicles: 0,  renters: 0,   status: 'Inactive', dot: '#6366F1' },
  { id: 7, name: 'Rohini Sector 18', vehicles: 0,  renters: 0,   status: 'Inactive', dot: '#14B8A6' },
  { id: 8, name: 'Okhla Phase 1',    vehicles: 0,  renters: 0,   status: 'Inactive', dot: '#F59E0B' },
]

const GEO_COORDS = [
  [28.6315, 77.2197],
  [28.6328, 77.2289],
  [28.6261, 77.2314],
  [28.6198, 77.2190],
  [28.6181, 77.2093],
  [28.6232, 77.2051],
  [28.6289, 77.2078],
  [28.6315, 77.2197],
]

// bbox: lon 77.205–77.235, lat 28.615–28.640
const toSVG = (lat, lng) => {
  const x = ((lng - 77.205) / (77.235 - 77.205)) * 100
  const y = ((28.640 - lat) / (28.640 - 28.615)) * 100
  return [x.toFixed(2), y.toFixed(2)].join(',')
}

const polygonPoints = GEO_COORDS.map(([lat, lng]) => toSVG(lat, lng)).join(' ')

const TOOLS = [
  { id: 'select',  label: 'Select',       icon: MousePointer2 },
  { id: 'polygon', label: 'Draw\nPolygon', icon: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5"/>
    </svg>
  )},
  { id: 'circle',  label: 'Draw\nCircle',  icon: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
    </svg>
  )},
  { id: 'edit',    label: 'Edit\nZone',    icon: Pencil },
  { id: 'move',    label: 'Move',          icon: Move },
  { id: 'delete',  label: 'Delete',        icon: Trash2 },
]

const StatusBadge = ({ status }) => (
  <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold ${
    status === 'Active' ? 'bg-[#ECFDF5] text-[#15803D]' : 'bg-[#F3F4F6] text-[#6B7280]'
  }`}>{status}</span>
)

export default function ZoneMapView() {
  const [activeTool, setActiveTool] = useState('select')
  const [detailTab, setDetailTab]   = useState('geo')
  const [selectedZone]              = useState(ALL_ZONES[0])

  return (
    <div className="flex gap-6 h-full" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ── MAIN MAP SECTION ─────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0 bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_2px_10px_rgba(0,0,0,0.04)] overflow-hidden">

        {/* Map Container */}
        <div className="relative flex-1" style={{ minHeight: 380, background: '#e8e0d8' }}>

          {/* Left Toolbar (Floating) */}
          <div className="absolute left-4 top-4 bottom-4 w-[56px] bg-white rounded-2xl shadow-sm border border-[#ECEEF6] flex flex-col items-center py-2 z-20">
            {TOOLS.map((tool) => {
              const Icon = tool.icon
              const isActive = activeTool === tool.id
              return (
                <button
                  key={tool.id}
                  onClick={() => setActiveTool(tool.id)}
                  className={`flex flex-col items-center justify-center gap-0.5 w-12 py-2 my-0.5 rounded-xl transition-colors ${
                    isActive ? 'bg-[#EEE9FF] text-[#6A5ACD]' : 'text-[#6B7280] hover:bg-[#F5F7FD]'
                  }`}
                  style={{ minHeight: 52 }}
                >
                  <Icon size={16} strokeWidth={1.8} />
                  <span className="text-[9px] font-medium leading-tight text-center whitespace-pre-line">{tool.label}</span>
                </button>
              )
            })}
          </div>

          {/* Map Area */}
          <div className="absolute inset-0 w-full h-full">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=77.205%2C28.615%2C77.235%2C28.640&layer=mapnik"
              className="w-full h-full border-0 pointer-events-auto"
              title="Zone Map"
            />

            {/* SVG polygon overlay */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <defs>
                <filter id="shadow">
                  <feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.2"/>
                </filter>
              </defs>
              <polygon
                points={polygonPoints}
                fill="rgba(106,90,205,0.15)"
                stroke="#6A5ACD"
                strokeWidth="0.3"
                strokeLinejoin="round"
              />
              {/* Vertex points */}
              {polygonPoints.split(' ').map((pt, i) => {
                const [x, y] = pt.split(',')
                return <circle key={i} cx={x} cy={y} r="0.6" fill="white" stroke="#6A5ACD" strokeWidth="0.3" />
              })}
            </svg>

            {/* Connaught Place label overlay */}
            <div
              className="absolute pointer-events-none flex flex-col items-center"
              style={{ left: '46.5%', top: '44%', transform: 'translate(-50%,-50%)' }}
            >
              <div className="w-7 h-7 rounded-full bg-[#6A5ACD] flex items-center justify-center shadow-md border-2 border-white">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
              </div>
              <div className="mt-1 bg-white/90 backdrop-blur-sm text-[#6A5ACD] text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
                Connaught<br/>Place
              </div>
            </div>

            {/* Map Top Controls */}
            <div className="absolute top-4 left-[80px] right-4 flex items-center justify-between pointer-events-none z-20">
              {/* Search */}
              <div className="pointer-events-auto relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
                <input
                  className="bg-white border border-[#D9DDF0] rounded-xl pl-9 pr-4 py-2 text-[12px] focus:outline-none shadow-sm"
                  placeholder="Search location"
                  style={{ width: 240 }}
                />
              </div>

              {/* Layer / Traffic */}
              <div className="flex items-center gap-2 pointer-events-auto">
                <button className="flex items-center gap-1.5 bg-white border border-[#D9DDF0] rounded-xl px-3 py-2 text-[12px] text-[#374151] font-medium shadow-sm hover:bg-[#F5F7FD]">
                  <Layers size={14} className="text-[#69718C]" /> Layers
                </button>
                <button className="flex items-center gap-1.5 bg-white border border-[#D9DDF0] rounded-xl px-3 py-2 text-[12px] text-[#374151] font-medium shadow-sm hover:bg-[#F5F7FD]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#69718C]"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>
                  Traffic
                </button>
              </div>
            </div>

            {/* Map Zoom Controls */}
            <div className="absolute right-4 bottom-14 flex flex-col gap-1 pointer-events-auto z-20">
              <button className="w-8 h-8 bg-white border border-[#D9DDF0] rounded-lg grid place-items-center text-[#374151] shadow-sm hover:bg-[#F5F7FD]">
                <Plus size={15} />
              </button>
              <button className="w-8 h-8 bg-white border border-[#D9DDF0] rounded-lg grid place-items-center text-[#374151] shadow-sm hover:bg-[#F5F7FD]">
                <Minus size={15} />
              </button>
            </div>
            <div className="absolute right-4 bottom-4 flex flex-col gap-1 pointer-events-auto z-20">
              <button className="w-8 h-8 bg-white border border-[#D9DDF0] rounded-lg grid place-items-center text-[#374151] shadow-sm hover:bg-[#F5F7FD]">
                <Maximize2 size={14} />
              </button>
              <button className="w-8 h-8 bg-white border border-[#D9DDF0] rounded-lg grid place-items-center text-[#374151] shadow-sm hover:bg-[#F5F7FD]">
                <Crosshair size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* ── ZONE DETAILS ─────────────────────────────────────── */}
        <div className="bg-white p-6 shrink-0 relative z-10" style={{ boxShadow: '0 -4px 20px -10px rgba(0,0,0,0.05)' }}>
          <div className="text-[15px] font-bold text-[#1E2340] mb-4">Zone Details</div>

          {/* Sub-tabs: Geo Fence / Zone Statistics */}
          <div className="flex items-center gap-8 border-b border-[#ECEEF6] mb-5">
            {[{ id:'geo', label:'Geo Fence'}, {id:'stats', label:'Zone Statistics'}].map(t => (
              <button
                key={t.id}
                onClick={() => setDetailTab(t.id)}
                className={`text-[13px] pb-2.5 transition-colors relative ${
                  detailTab === t.id
                    ? 'text-[#A7D40C] font-bold'
                    : 'text-[#69718C] font-medium hover:text-[#1E2340]'
                }`}
              >
                {t.label}
                {detailTab === t.id && (
                  <div className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#A7D40C] rounded-t-full" />
                )}
              </button>
            ))}
          </div>

          <div className="flex gap-10">
            {/* Left: General Stats */}
            <div className="flex-1 max-w-[240px]">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: selectedZone.dot }} />
                <span className="text-[14px] font-semibold text-[#1E2340]">{selectedZone.name}</span>
                <StatusBadge status={selectedZone.status} />
                <button className="ml-1 text-[#8D93AD] hover:text-[#6A5ACD]"><Pencil size={13} /></button>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-5">
                <div>
                  <div className="text-[11px] text-[#69718C] mb-1">Total Vehicles</div>
                  <div className="text-[20px] font-bold text-[#1E2340] leading-tight">{selectedZone.vehicles}</div>
                </div>
                <div>
                  <div className="text-[11px] text-[#69718C] mb-1">Total Renters</div>
                  <div className="text-[20px] font-bold text-[#1E2340] leading-tight">{selectedZone.renters}</div>
                </div>
                <div>
                  <div className="text-[11px] text-[#69718C] mb-1">Zone Area</div>
                  <div className="text-[15px] font-bold text-[#1E2340] leading-tight mt-1">2.45 km²</div>
                </div>
              </div>

              <div className="flex gap-8">
                <div>
                  <div className="text-[11px] text-[#69718C] mb-1">Created On</div>
                  <div className="text-[12px] font-bold text-[#1E2340]">15 Apr 2024, 10:30 AM</div>
                </div>
                <div>
                  <div className="text-[11px] text-[#69718C] mb-1">Created By</div>
                  <div className="text-[12px] font-bold text-[#1E2340]">Akash Verma</div>
                </div>
              </div>
            </div>

            <div className="w-px bg-transparent self-stretch" />

            {/* Right: Geo fence info */}
            {detailTab === 'geo' && (
              <div className="flex-1 flex gap-10">
                <div className="flex-1 max-w-[180px]">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[12px] text-[#69718C]">Zone Type</span>
                    <span className="text-[12px] font-semibold text-[#6A5ACD] bg-[#F3F0FF] px-2 py-0.5 rounded">Polygon</span>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[12px] text-[#69718C]">Total Points</span>
                    <span className="text-[12px] font-bold text-[#1E2340]">8</span>
                  </div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[12px] text-[#69718C]">Last Updated</span>
                    <span className="text-[12px] font-bold text-[#1E2340]">20 May 2024, 09:15 AM</span>
                  </div>
                  <button className="inline-flex items-center gap-2 px-4 py-2 border border-[#D9DDF0] rounded-xl text-[12px] text-[#6A5ACD] font-bold bg-white w-full justify-center hover:bg-[#F5F7FD]">
                    <Edit2 size={13} /> Edit Geo Fence
                  </button>
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[12px] font-medium text-[#69718C]">Geo Fence Coordinates (8 Points)</span>
                    <button className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#D9DDF0] rounded-lg text-[11px] text-[#6A5ACD] font-bold bg-white hover:bg-[#F5F7FD]">
                      <Copy size={12} /> Copy All
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                    {[
                      [1, '28.6315, 77.2197'],
                      [2, '28.6328, 77.2289'],
                      [3, '28.6261, 77.2314'],
                      [4, '28.6198, 77.2190'],
                    ].map(([n, coord]) => (
                      <div key={n} className="text-[11px] text-[#1E2340] font-medium">
                        <span className="text-[#69718C] inline-block w-4">{n}.</span> {coord}
                      </div>
                    ))}
                    {[
                      [5, '28.6181, 77.2093'],
                      [6, '28.6232, 77.2051'],
                      [7, '28.6289, 77.2078'],
                      [8, '28.6315, 77.2197'],
                    ].map(([n, coord]) => (
                      <div key={n} className="text-[11px] text-[#1E2340] font-medium">
                        <span className="text-[#69718C] inline-block w-4">{n}.</span> {coord}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {detailTab === 'stats' && (
              <div className="flex-1 text-[13px] text-[#69718C] flex items-center justify-center">
                Zone statistics coming soon...
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL: ALL ZONES ─────────────────────────────── */}
      <div className="w-[340px] bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex flex-col shrink-0 overflow-hidden">
        {/* Header */}
        <div className="px-5 pt-5 pb-4 border-b border-[#ECEEF6]">
          <div className="text-[16px] font-bold text-[#1E2340] mb-4">All Zones (8)</div>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8D93AD]" />
            <input
              className="w-full border border-[#D9DDF0] rounded-xl pl-9 pr-9 py-2 text-[12px] focus:outline-none placeholder:text-[#B0B6CE]"
              placeholder="Search zone"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8D93AD]">
              <Filter size={14} />
            </button>
          </div>
        </div>

        {/* Zone list */}
        <div className="flex-1 overflow-y-auto">
          {ALL_ZONES.map((zone, idx) => (
            <div
              key={zone.id}
              className={`px-5 py-4 border-b border-[#ECEEF6] hover:bg-[#FAFBFF] transition-colors cursor-pointer`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0 mt-1" style={{ backgroundColor: zone.dot }} />
                  <div>
                    <div className="text-[13px] font-bold text-[#1E2340] leading-tight mb-1">{zone.name}</div>
                    <div className="text-[11px] text-[#8D93AD]">
                      {zone.vehicles} Vehicles · {zone.renters} Renters
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={zone.status} />
                  <button className="text-[#8D93AD] hover:text-[#4C5577]"><MoreVertical size={14} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="px-5 py-4 border-t border-[#ECEEF6] flex items-center justify-end gap-2">
          <button className="w-8 h-8 rounded-lg border border-[#D9DDF0] grid place-items-center text-[#8D93AD] hover:bg-[#F0F2FA]">
            <ChevronLeft size={14} />
          </button>
          <button className="w-8 h-8 rounded-lg bg-[#2A195C] text-white text-[13px] font-bold grid place-items-center">1</button>
          <button className="w-8 h-8 rounded-lg border border-[#D9DDF0] grid place-items-center text-[#69718C] text-[13px] font-medium hover:bg-[#F0F2FA]">2</button>
          <button className="w-8 h-8 rounded-lg border border-[#D9DDF0] grid place-items-center text-[#8D93AD] hover:bg-[#F0F2FA]">
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

    </div>
  )
}
