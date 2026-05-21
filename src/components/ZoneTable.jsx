import React from 'react'
import { Eye, Pencil, MoreVertical, ChevronLeft, ChevronRight } from 'lucide-react'

const Avatar = ({ name }) => {
  const avatarUrl = `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(name)}`
  return (
    <img src={avatarUrl} alt={name} className="w-8 h-8 rounded-full object-cover border border-[#E2E6F6] shrink-0" />
  )
}

const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex items-center px-3 py-1 text-[11px] font-semibold rounded-full ${
      status === 'Active'
        ? 'bg-[#ECFDF5] text-[#15803D]'
        : 'bg-[#FEF2F2] text-[#DC2626]'
    }`}
  >
    {status}
  </span>
)

// Zone dot colors matching the screenshot exactly (by index)
const DOT_COLORS = [
  '#8B5CF6', // Connaught Place  - purple
  '#10B981', // Karol Bagh       - emerald
  '#F97316', // Paharganj        - orange
  '#0EA5E9', // Rajendra Place   - sky
  '#EC4899', // Pragati Maidan   - pink
  '#6366F1', // Dwarka Sector 12 - indigo
  '#14B8A6', // Rohini Sector 18 - teal
  '#F59E0B', // Okhla Phase 1    - amber
  '#84CC16', // Lajpat Nagar     - lime
  '#06B6D4', // Mayur Vihar      - cyan
]

// Zone code badge colors matching screenshot
const CODE_STYLES = [
  { bg: '#F3F0FF', text: '#7C3AED' }, // purple  - Connaught Place
  { bg: '#ECFDF5', text: '#059669' }, // green   - Karol Bagh
  { bg: '#FFF7ED', text: '#EA580C' }, // orange  - Paharganj
  { bg: '#F0F9FF', text: '#0369A1' }, // sky     - Rajendra Place
  { bg: '#FDF2F8', text: '#BE185D' }, // pink    - Pragati Maidan
  { bg: '#EEF2FF', text: '#4338CA' }, // indigo  - Dwarka Sector 12
  { bg: '#F0FDFA', text: '#0F766E' }, // teal    - Rohini Sector 18
  { bg: '#FFFBEB', text: '#B45309' }, // amber   - Okhla Phase 1
  { bg: '#F7FEE7', text: '#4D7C0F' }, // lime    - Lajpat Nagar
  { bg: '#ECFEFF', text: '#0E7490' }, // cyan    - Mayur Vihar
]

const ZoneTable = ({ zones = [] }) => {
  return (
    <div className="overflow-x-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
      <table className="min-w-full">
        <thead>
          <tr className="text-left border-b border-[#ECEEF6] bg-[#F9FAFC]">
            {['Zone Name', 'Zone Code', 'Manager', 'Vehicles', 'Renters', 'Zone Area', 'Status', 'Created On', 'Action'].map(header => (
              <th key={header} className="px-5 py-3 text-[11px] font-semibold text-[#69718C] uppercase tracking-wider whitespace-nowrap">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-[#ECEEF6]">
          {zones.map((zone, idx) => {
            const [date, time] = zone.created.split('\n')
            const codeStyle = CODE_STYLES[idx % CODE_STYLES.length]
            const dotColor = DOT_COLORS[idx % DOT_COLORS.length]
            return (
              <tr key={zone.id} className="hover:bg-[#FAFBFF] transition-colors">
                {/* Zone Name */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: dotColor }}
                    />
                    <div>
                      <div className="font-semibold text-[#1E2340] text-[13px] whitespace-nowrap">{zone.name}</div>
                      <div className="text-[11px] text-[#69718C] mt-0.5 whitespace-nowrap">{zone.location}</div>
                    </div>
                  </div>
                </td>

                {/* Zone Code */}
                <td className="px-5 py-4">
                  <span
                    className="inline-block px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap"
                    style={{ backgroundColor: codeStyle.bg, color: codeStyle.text }}
                  >
                    {zone.code}
                  </span>
                </td>

                {/* Manager */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2.5">
                    <Avatar name={zone.manager} />
                    <span className="font-semibold text-[#1E2340] text-[13px] whitespace-nowrap">{zone.manager}</span>
                  </div>
                </td>

                {/* Vehicles */}
                <td className="px-5 py-4">
                  <div className="font-semibold text-[#1E2340] text-[13px]">{zone.vehicles}</div>
                  <div className="text-[11px] text-[#69718C]">Vehicles</div>
                </td>

                {/* Renters */}
                <td className="px-5 py-4">
                  <div className="font-semibold text-[#1E2340] text-[13px]">{zone.renters}</div>
                  <div className="text-[11px] text-[#69718C]">Renters</div>
                </td>

                {/* Zone Area */}
                <td className="px-5 py-4">
                  <span className="text-[13px] text-[#1E2340] font-semibold">{zone.area}</span>
                </td>

                {/* Status */}
                <td className="px-5 py-4">
                  <StatusBadge status={zone.status} />
                </td>

                {/* Created On */}
                <td className="px-5 py-4">
                  <div className="text-[12px] font-semibold text-[#1E2340]">{date}</div>
                  <div className="text-[11px] text-[#69718C] mt-0.5">{time}</div>
                </td>

                {/* Actions */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-0.5 text-[#8D93AD]">
                    <button
                      aria-label="view"
                      className="p-1.5 rounded-lg hover:bg-[#F0F2FA] hover:text-[#4C5577] transition-colors"
                    >
                      <Eye size={15} />
                    </button>
                    <button
                      aria-label="edit"
                      className="p-1.5 rounded-lg hover:bg-[#F0F2FA] hover:text-[#4C5577] transition-colors"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      aria-label="more"
                      className="p-1.5 rounded-lg hover:bg-[#F0F2FA] hover:text-[#4C5577] transition-colors"
                    >
                      <MoreVertical size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      {/* PAGINATION */}
      <div className="px-5 py-3.5 flex items-center justify-between border-t border-[#ECEEF6]">
        <div className="text-[12px] text-[#69718C]">
          Showing 1 to {zones.length} of {zones.length} zones
        </div>
        <div className="flex items-center gap-1.5">
          <button className="w-8 h-8 rounded-lg border border-[#D9DDF0] grid place-items-center text-[#8D93AD] hover:bg-[#F0F2FA] transition-colors">
            <ChevronLeft size={14} />
          </button>
          <button className="w-8 h-8 rounded-lg bg-[#2A195C] text-white text-[13px] font-semibold grid place-items-center">
            1
          </button>
          <button className="w-8 h-8 rounded-lg border border-[#D9DDF0] grid place-items-center text-[#8D93AD] hover:bg-[#F0F2FA] transition-colors">
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ZoneTable
