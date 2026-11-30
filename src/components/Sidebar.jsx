import React from "react";
import { 
  LayoutDashboard, 
  Store, 
  Package, 
  Sliders, 
  Settings, 
  Cpu, 
  MapPin, 
  Ticket,
  Receipt,
  ChevronRight
} from "lucide-react";

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  rulesCount, 
  productsCount, 
  vouchersCount = 0,
  transactionsCount = 0,
  isMobileOpen, 
  setIsMobileOpen 
}) {
  const retailMenuItems = [
    { id: "DASHBOARD", label: "Dashboard Overview", icon: LayoutDashboard, badge: null },
    { id: "POS_REGISTER", label: "POS Cash Register", icon: Store, badge: "Live POS" },
    { id: "TRANSACTIONS", label: "Sales & Transactions", icon: Receipt, badge: `${transactionsCount}` },
    { id: "INVENTORY", label: "Products & Stock", icon: Package, badge: `${productsCount}` },
    { id: "VOUCHERS", label: "Coupons & Vouchers", icon: Ticket, badge: `${vouchersCount} Active` },
    { id: "HQ_RULES", label: "Promotion Rules", icon: Sliders, badge: `${rulesCount} Active` },
    { id: "SETTINGS", label: "Store & Gateways", icon: Settings, badge: null },
  ];

  return (
    <aside className={`
      fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-sky-100 flex flex-col justify-between shrink-0 shadow-sm transition-transform duration-200 ease-in-out
      md:translate-x-0 md:static md:h-screen
      ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
    `}>
      
      {/* Top Brand Logo */}
      <div>
        <div className="h-16 flex items-center px-6 border-b border-sky-100 bg-gradient-to-r from-sky-50/50 to-white">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-600 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-sky-500/20">
              <Store className="w-5 h-5 fill-white/20" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-base tracking-tight text-slate-900">SmartShop</span>
                <span className="text-[10px] font-extrabold px-1.5 py-0.2 rounded bg-sky-100 text-sky-800">
                  POS
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium truncate max-w-[140px]">
                DSC Ashulia Superstore
              </p>
            </div>
          </div>
        </div>

        {/* Retail Operations Menu */}
        <div className="p-3 space-y-1">
          <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Store Operations
          </p>
          {retailMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (setIsMobileOpen) setIsMobileOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? "bg-sky-600 text-white shadow-xs shadow-sky-600/20"
                    : "text-slate-600 hover:bg-sky-50/70 hover:text-sky-700"
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400"}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                      isActive
                        ? "bg-white/20 text-white font-extrabold"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Academic SAD Section (Subtle & clean at bottom) */}
        <div className="p-3 pt-2">
          <p className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Academic Reference
          </p>
          <button
            onClick={() => {
              setActiveTab("SPECS");
              if (setIsMobileOpen) setIsMobileOpen(false);
            }}
            className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === "SPECS"
                ? "bg-indigo-600 text-white shadow-xs"
                : "text-slate-500 hover:bg-indigo-50/60 hover:text-indigo-700"
            }`}
          >
            <div className="flex items-center space-x-2.5">
              <Cpu className={`w-4 h-4 ${activeTab === "SPECS" ? "text-white" : "text-indigo-500"}`} />
              <span>Course Architecture (SAD)</span>
            </div>
            <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
              activeTab === "SPECS" ? "bg-white/20 text-white" : "bg-indigo-50 text-indigo-700"
            }`}>
              8 Patterns
            </span>
          </button>
        </div>

      </div>

      {/* Bottom User Card */}
      <div className="p-4 border-t border-sky-100 bg-slate-50/60">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
            AO
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-slate-800 truncate">Abdullah Al Osman</p>
            <p className="text-[10px] text-slate-500 font-mono">ID: 0242310005101460</p>
          </div>
        </div>
        <div className="mt-2 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[10px] text-slate-500 font-medium">
          <span className="flex items-center">
            <MapPin className="w-3 h-3 mr-0.5 text-sky-600" />
            Ashulia Campus #01
          </span>
          <span className="text-emerald-700 font-bold flex items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1 animate-pulse" />
            POS Live
          </span>
        </div>
      </div>

    </aside>
  );
}