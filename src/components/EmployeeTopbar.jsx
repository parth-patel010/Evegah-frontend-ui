import { NavLink } from "react-router-dom";
import {
  BatteryCharging,
  Bike,
  LayoutGrid,
  LogOut,
  Menu,
  RotateCcw,
  UserPlus,
  MapPin,
  Bell,
  ChevronDown,
} from "lucide-react";
import logo from "../assets/logo.png";

const navItem =
  "inline-flex items-center gap-2 px-4 py-3 rounded-2xl text-base transition whitespace-nowrap";
const active = "bg-brand-light text-brand-dark font-medium";
const inactive = "text-gray-600 hover:bg-gray-100";

export default function EmployeeTopbar({
  onSidebarToggle,
  showSidebarButton = true,
  isSidebarOpen = false,
  onLogout = () => {},
}) {

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-evegah-border">
      <div className="px-4 sm:px-8 py-3 sm:py-4 grid grid-cols-[auto,1fr,auto] items-center gap-3 sm:gap-4">
        <div className="flex items-center gap-3 sm:flex-shrink-0">
          <img src={logo} className="h-14 sm:h-24" alt="eVEGAH" />
        </div>

        {/* Desktop nav only */}
        <nav className="hidden sm:block overflow-x-auto">
          <div className="flex items-center justify-start sm:justify-center gap-2 min-w-max">
            <NavLink
              to="/employee/dashboard"
              className={({ isActive }) =>
                `${navItem} ${isActive ? active : inactive}`
              }
            >
              <LayoutGrid size={18} />
              Dashboard
            </NavLink>

            <NavLink
              to="/employee/new-rider"
              className={({ isActive }) =>
                `${navItem} ${isActive ? active : inactive}`
              }
            >
              <UserPlus size={18} />
              New Rider
            </NavLink>

            <NavLink
              to="/employee/retain-rider"
              className={({ isActive }) =>
                `${navItem} ${isActive ? active : inactive}`
              }
            >
              <RotateCcw size={18} />
              Retain Rider
            </NavLink>

            <NavLink
              to="/employee/return-vehicle"
              className={({ isActive }) =>
                `${navItem} ${isActive ? active : inactive}`
              }
            >
              <Bike size={18} />
              Return Vehicle
            </NavLink>

            <NavLink
              to="/employee/battery-swap"
              className={({ isActive }) =>
                `${navItem} ${isActive ? active : inactive}`
              }
            >
              <BatteryCharging size={18} />
              Battery Swap
            </NavLink>
          </div>
        </nav>
        <div className="flex items-center justify-end gap-3">
          {showSidebarButton ? (
            <button
              type="button"
              className={`sm:hidden h-11 w-11 rounded-2xl border border-evegah-border bg-white grid place-items-center text-gray-700 transition-all duration-200 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand-primary ${
                isSidebarOpen ? "shadow-lg border-brand-primary" : ""
              }`}
              aria-label={isSidebarOpen ? "Close menu" : "Open menu"}
              aria-expanded={isSidebarOpen}
              onClick={onSidebarToggle}
            >
              <Menu size={18} className={`transition-transform duration-200 ${isSidebarOpen ? "rotate-90" : ""}`} />
            </button>
          ) : null}
          <div className="hidden sm:flex items-center gap-3">
            <button className="flex items-center gap-2 border border-evegah-border rounded-2xl px-4 py-2 text-sm bg-white">
              <MapPin size={16} />
              <span className="text-sm">Connaught Place Zone</span>
              <ChevronDown size={14} />
            </button>

            <button className="relative p-3 rounded-2xl border border-evegah-border bg-white grid place-items-center">
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-purple-500 text-white text-xs grid place-items-center">3</span>
            </button>

            <button className="flex items-center gap-3 border border-evegah-border rounded-2xl px-3 py-1 bg-white">
              <img src={logo} alt="avatar" className="w-8 h-8 rounded-full object-cover" />
              <div className="hidden sm:block text-left">
                <div className="text-sm font-semibold">Akash Verma</div>
                <div className="text-xs text-evegah-muted">Zone Employee</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
