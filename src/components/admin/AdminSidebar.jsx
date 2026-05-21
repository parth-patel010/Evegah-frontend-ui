import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  House,
  ClipboardList,
  CarFront,
  ReceiptText,
  Users,
  UserCog,
  UserCheck,
  BatteryCharging,
  FileText,
  Bell,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Leaf,
  MapPin,
  Palette,
  Settings,
} from "lucide-react";

import logo from "../../assets/logo.png";
import EvegahAssistant from "./EvegahAssistant";

const userAvatar = "https://api.dicebear.com/9.x/adventurer/svg?seed=Akash";

const menuItems = [
  { to: "/admin/dashboard", label: "Dashboard", icon: House },
  { to: "/admin/registrations", label: "Registrations", icon: ClipboardList },
  { to: "/admin/vehicles", label: "Vehicles", icon: CarFront },
  { to: "/admin/rentals", label: "Rentals", icon: ReceiptText },
  { to: "/admin/riders", label: "Riders", icon: UserCheck },
  { to: "/admin/users", label: "Renters", icon: Users },
  {
    label: "Battery",
    icon: BatteryCharging,
    matchPrefix: "/admin/battery",
    children: [
      { to: "/admin/battery/inventory", label: "Battery Inventory" },
      { to: "/admin/battery/inward",    label: "Battery Inward" },
      { to: "/admin/battery/list",      label: "Battery List" },
      { to: "/admin/battery-swaps",     label: "Swap History" },
    ],
  },
  { to: "/admin/reports", label: "Reports", icon: FileText },
  { to: "/admin/alerts", label: "Alerts", icon: Bell },
  { to: "/admin/zones", label: "Zone Management", icon: MapPin },
  { to: "/admin/roles", label: "Users & Roles", icon: UserCog },
  { to: "/admin/co2-saving", label: "CO\u2082 Saving", icon: Leaf },
  { to: "/admin/white-label", label: "White Label", icon: Palette },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminSidebar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState(() => {
    const init = {};
    menuItems.forEach((item) => {
      if (item.children && item.matchPrefix &&
          (location?.pathname || "").startsWith(item.matchPrefix)) {
        init[item.label] = true;
      }
    });
    return init;
  });

  useEffect(() => {
    setExpandedGroups((prev) => {
      const next = { ...prev };
      menuItems.forEach((item) => {
        if (item.children && item.matchPrefix &&
            (location?.pathname || "").startsWith(item.matchPrefix)) {
          next[item.label] = true;
        }
      });
      return next;
    });
  }, [location.pathname]);

  const toggleGroup = (label) =>
    setExpandedGroups((prev) => ({ ...prev, [label]: !prev[label] }));

  useEffect(() => {
    try {
      const raw = localStorage.getItem("evegah.admin.sidebarCollapsed.v1");
      if (raw === "1") setCollapsed(true);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("evegah.admin.sidebarCollapsed.v1", collapsed ? "1" : "0");
    } catch {
      // ignore
    }
  }, [collapsed]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.style.setProperty(
      "--admin-sidebar-width",
      collapsed ? "5rem" : "16rem"
    );
    return () => {
      document.documentElement.style.removeProperty("--admin-sidebar-width");
    };
  }, [collapsed]);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(min-width: 640px)");
    const sync = () => setOpen(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  const linkClass = ({ isActive }) =>
    `group relative flex items-center ${collapsed ? "justify-center" : "gap-3"} ${collapsed ? "px-3" : "px-4"} py-3 rounded-xl text-[14px] font-medium transition-all duration-200 overflow-visible ${isActive
      ? "active bg-[#F1FAD0] text-[#78B00F]"
      : "text-[#4C5577] hover:bg-[#F5F7FD]"
    }`;

  return (
    <>
      {/* Mobile toggle */}
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="sm:hidden fixed top-6 right-6 z-30 w-14 h-14 rounded-3xl bg-[#2A195C] backdrop-blur-xl border border-white/30 shadow-2xl grid place-items-center text-white hover:scale-110 transition-all duration-300"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
      ) : null}

      {/* Backdrop for mobile */}
      {open ? (
        <button
          type="button"
          className="sm:hidden fixed inset-0 z-30 bg-black/60 backdrop-blur-sm"
          aria-label="Close menu backdrop"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <aside
        className={`fixed top-0 left-0 z-40 ${collapsed ? "w-20" : "w-64"} shrink-0 bg-white border-r border-[#ECEEF6] min-h-screen h-screen ${collapsed ? "px-3" : "px-4"} pt-4 flex flex-col overflow-hidden transform transition-all duration-500 shadow-sm ${open ? "translate-x-0" : "-translate-x-full sm:translate-x-0"
          }`}
        style={{ minHeight: "100%", height: "100%", fontFamily: "'Inter', sans-serif" }}
      >
        <div className="relative z-10 mb-5">
          {!collapsed ? (
            <div className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <img
                  src={logo}
                  alt="eVEGAH"
                  className="h-14 w-auto object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() => setCollapsed(true)}
                className="hidden sm:grid w-9 h-9 rounded-xl bg-white grid place-items-center text-slate-700 hover:bg-slate-50 transition-all duration-300 border border-slate-200 shrink-0"
                aria-label="Collapse sidebar"
              >
                <ChevronLeft size={18} />
              </button>

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="sm:hidden w-9 h-9 rounded-xl bg-white/50 backdrop-blur-sm grid place-items-center text-slate-700 hover:bg-white/80 transition-all duration-300 border border-white/30 shrink-0"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <img
                src={logo}
                alt="eVEGAH"
                className="h-10 w-auto object-contain"
              />

              <button
                type="button"
                onClick={() => setCollapsed(false)}
                className="hidden sm:grid w-9 h-9 rounded-xl bg-white grid place-items-center text-slate-700 hover:bg-slate-50 transition-all duration-300 border border-slate-200 shrink-0"
                aria-label="Expand sidebar"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>

        <nav className="relative z-10 space-y-1 flex-1 min-h-0 overflow-x-hidden overflow-y-auto pr-1 bg-white">
          {menuItems.map((item) => {
            const Icon = item.icon;

            if (item.children) {
              const isExpanded = !!expandedGroups[item.label];
              const isActiveGroup = (location?.pathname || "").startsWith(item.matchPrefix || "");
              const groupClass = `group relative flex items-center w-full ${collapsed ? "justify-center" : "gap-3"} ${collapsed ? "px-3" : "px-4"} py-3 rounded-xl text-[14px] font-medium transition-all duration-200 ${
                isActiveGroup
                  ? "bg-[#F1FAD0] text-[#78B00F]"
                  : "text-[#4C5577] hover:bg-[#F5F7FD]"
              }`;
              return (
                <div key={item.label}>
                  <button
                    type="button"
                    onClick={() => toggleGroup(item.label)}
                    className={groupClass}
                    title={collapsed ? item.label : undefined}
                  >
                    <div className="w-8 h-8 shrink-0 rounded-lg flex items-center justify-center">
                      <Icon size={18} strokeWidth={2} />
                    </div>
                    {!collapsed ? (
                      <>
                        <span className="flex-1 text-left font-medium text-[14px] leading-5">{item.label}</span>
                        <ChevronDown
                          size={14}
                          className={`shrink-0 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                        />
                      </>
                    ) : null}
                  </button>

                  {!collapsed && isExpanded ? (
                    <div className="mt-1 ml-9 pl-3 border-l border-[#ECEEF6] space-y-0.5">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.label}
                          to={child.to}
                          onClick={() => setOpen(false)}
                          className={({ isActive }) =>
                            `block px-3 py-2 rounded-lg text-[13px] transition-colors ${
                              isActive
                                ? "bg-[#F1FAD0] text-[#78B00F] font-semibold"
                                : "text-[#69718C] hover:bg-[#F5F7FD] font-medium"
                            }`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            }

            return (
              <NavLink
                key={item.label}
                to={item.to}
                className={linkClass}
                onClick={() => setOpen(false)}
                title={collapsed ? item.label : undefined}
              >
                <div className="w-8 h-8 shrink-0 rounded-lg flex items-center justify-center transition-colors duration-200">
                  <Icon size={18} strokeWidth={2} />
                </div>
                {!collapsed ? (
                  <div className="flex-1 min-w-0">
                    <span className="block font-medium text-[14px] leading-5">{item.label}</span>
                  </div>
                ) : null}
              </NavLink>
            );
          })}
        </nav>

        <div className="px-4 py-4">
          <div className="bg-[#F9FAFF] border border-[#ECEEF6] rounded-2xl p-4 mb-4">
            <div className="text-[13px] font-semibold text-[#1E2340]">Need Help?</div>
            <div className="text-[11px] text-[#69718C] mt-1.5 leading-4">Raise a ticket or connect with support team.</div>
            <button className="mt-3 w-full text-[13px] font-medium px-3 py-2 rounded-xl border border-[#D6DAEE] text-[#6A5ACD] bg-white">Contact Support</button>
          </div>

          <div className={`bg-white border border-[#ECEEF6] rounded-2xl p-3 flex items-center gap-3 ${collapsed ? "flex-col text-center" : ""}`}>
            <img src={userAvatar} alt="avatar" className="w-10 h-10 rounded-full object-cover border border-[#E2E6F6]" />
            {!collapsed ? (
              <>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-[#1E2340] text-[13px]">Akash Verma</div>
                  <div className="text-[11px] text-[#69718C]">Zone Employee</div>
                </div>
                <ChevronDown size={14} className="text-[#8D93AD] shrink-0" />
              </>
            ) : null}
          </div>
        </div>
      </aside>

      <EvegahAssistant />
    </>
  );
}
