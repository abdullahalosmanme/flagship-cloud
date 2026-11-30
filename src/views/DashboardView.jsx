import React from "react";
import { 
  Store, 
  TrendingUp, 
  Users, 
  CreditCard, 
  Zap, 
  ShoppingBag, 
  ArrowUpRight, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  Plus, 
  Sliders,
  DollarSign,
  PackageCheck
} from "lucide-react";

export default function DashboardView({ 
  products = [], 
  rules = [], 
  setActiveTab, 
  masterKillSwitch = true 
}) {
  const activeRulesCount = rules.filter((r) => r.enabled).length;
  const totalStockUnits = products.reduce((acc, p) => acc + (p.stock || 0), 0);

  // Mock live recent sales
  const recentTransactions = [
    {
      id: "TX-99042",
      time: "2 mins ago",
      customer: "Abdullah Al Osman",
      idNumber: "0242310005101460",
      items: "Chinigura Rice x2, Borhani x1",
      method: "bKash",
      total: 304,
      saved: 101,
      status: "COMPLETED",
    },
    {
      id: "TX-99041",
      time: "14 mins ago",
      customer: "Nafis Fuad",
      idNumber: "0242310005101122",
      items: "Nescafe Coffee x1, Orange Juice x2",
      method: "Nagad",
      total: 630,
      saved: 210,
      status: "COMPLETED",
    },
    {
      id: "TX-99040",
      time: "28 mins ago",
      customer: "DIU Faculty Staff",
      idNumber: "FAC-SWE-889",
      items: "Mustard Oil x2, Fresh Milk x3",
      method: "bKash",
      total: 515,
      saved: 145,
      status: "COMPLETED",
    },
    {
      id: "TX-99039",
      time: "42 mins ago",
      customer: "Walk-in Customer",
      idNumber: "GUEST-09",
      items: "Maggi Noodles Pack x4",
      method: "Cash",
      total: 260,
      saved: 0,
      status: "COMPLETED",
    },
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Banner / Store Status */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-700 p-6 sm:p-8 text-white shadow-lg shadow-sky-600/15">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-bold text-sky-100 mb-3 border border-white/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Live DIU Smart Campus Superstore Node
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, Cashier Osman 👋
            </h1>
            <p className="text-sm text-sky-100 mt-1 max-w-xl">
              High-speed retail POS connected to FlagShip In-Memory Rule Engine. Sub-millisecond discount evaluation for DIU faculty, students & mobile gateways.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveTab("POS_REGISTER")}
              className="px-5 py-3 rounded-xl bg-white text-sky-700 hover:bg-sky-50 font-bold text-xs shadow-md transition-all flex items-center space-x-2"
            >
              <Store className="w-4 h-4 text-sky-600" />
              <span>Open POS Register</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab("INVENTORY")}
              className="px-4 py-3 rounded-xl bg-sky-500/30 hover:bg-sky-500/40 border border-white/20 text-white font-bold text-xs transition-all flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add Product</span>
            </button>
          </div>
        </div>

        {/* Decorative background shapes */}
        <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-white/5 blur-2xl pointer-events-none" />
        <div className="absolute right-40 -top-12 w-48 h-48 rounded-full bg-sky-400/10 blur-xl pointer-events-none" />
      </div>

      {/* 4 Stat Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1 */}
        <div className="bg-white rounded-2xl p-5 border border-sky-100 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Today's Revenue</span>
            <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
              ৳
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-black text-slate-900 tracking-tight">৳ 48,250</div>
            <div className="flex items-center mt-1 text-xs text-emerald-600 font-bold space-x-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+18.4% vs yesterday</span>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl p-5 border border-sky-100 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Campus Rebates Given</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-black text-slate-900 tracking-tight">৳ 9,620</div>
            <p className="text-xs text-slate-500 mt-1">
              Benefited <span className="font-bold text-indigo-600">84 students</span> today
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl p-5 border border-sky-100 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Promo Flags</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-black text-slate-900 tracking-tight">{activeRulesCount}</span>
              <span className="text-xs text-slate-500">/ {rules.length} configured</span>
            </div>
            <div className="flex items-center mt-1 text-xs font-bold">
              {masterKillSwitch ? (
                <span className="text-emerald-600 flex items-center">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 mr-1.5" />
                  Engine Online (p99 &lt; 20µs)
                </span>
              ) : (
                <span className="text-rose-600 flex items-center">
                  <span className="w-2 h-2 rounded-full bg-rose-500 mr-1.5" />
                  Kill-Switch Active (0% Rebate)
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-2xl p-5 border border-sky-100 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Inventory Stock</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <PackageCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-black text-slate-900 tracking-tight">{products.length} Items</div>
            <p className="text-xs text-slate-500 mt-1">
              <span className="font-bold text-emerald-600">{totalStockUnits} units</span> available on shelf
            </p>
          </div>
        </div>

      </div>

      {/* Grid: Recent Transactions & Payment Gateway Share */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Live POS Transactions */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-sky-100 shadow-xs p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Recent Register Transactions</h2>
              <p className="text-xs text-slate-500">Live feed from Ashulia Superstore Terminal #01</p>
            </div>
            <button
              onClick={() => setActiveTab("POS_REGISTER")}
              className="text-xs font-bold text-sky-600 hover:text-sky-800 flex items-center space-x-1"
            >
              <span>Launch Terminal</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100 overflow-x-auto">
            {recentTransactions.map((tx) => (
              <div key={tx.id} className="py-3.5 flex items-center justify-between gap-4">
                <div className="flex items-center space-x-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-slate-900 truncate">{tx.customer}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                        {tx.idNumber}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 truncate">{tx.items}</p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-xs font-extrabold text-slate-900">৳{tx.total}</div>
                  <div className="flex items-center justify-end space-x-1.5 mt-0.5">
                    <span className="text-[10px] font-bold text-emerald-600">
                      -৳{tx.saved} off
                    </span>
                    <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-sky-100 text-sky-800">
                      {tx.method}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Col: Payment Channel Distribution & System Health */}
        <div className="space-y-6">
          
          {/* Payment Methods */}
          <div className="bg-white rounded-2xl border border-sky-100 shadow-xs p-6">
            <h2 className="text-base font-extrabold text-slate-900 mb-1">Payment Method Share</h2>
            <p className="text-xs text-slate-500 mb-4">Real-time payment split at register</p>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-pink-600 flex items-center">
                    <span className="w-2 h-2 rounded-full bg-pink-500 mr-1.5" />
                    bKash QR Merchant (48%)
                  </span>
                  <span className="text-slate-800">৳23,160</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-pink-500 rounded-full" style={{ width: "48%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-orange-600 flex items-center">
                    <span className="w-2 h-2 rounded-full bg-orange-500 mr-1.5" />
                    Nagad QR Sheba (32%)
                  </span>
                  <span className="text-slate-800">৳15,440</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-orange-500 rounded-full" style={{ width: "32%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-purple-600 flex items-center">
                    <span className="w-2 h-2 rounded-full bg-purple-500 mr-1.5" />
                    Rocket / DBBL (10%)
                  </span>
                  <span className="text-slate-800">৳4,825</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: "10%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-emerald-600 flex items-center">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 mr-1.5" />
                    Cash Register (10%)
                  </span>
                  <span className="text-slate-800">৳4,825</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: "10%" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Engine Rule Overview */}
          <div className="bg-sky-50/70 border border-sky-100 rounded-2xl p-5">
            <div className="flex items-center space-x-2 text-sky-900 font-extrabold text-sm mb-2">
              <ShieldCheck className="w-4 h-4 text-sky-600" />
              <span>FlagShip Cloud Rules Engine</span>
            </div>
            <p className="text-xs text-sky-800/80 mb-3 leading-relaxed">
              Evaluating rules client-side with Spring Boot Starter design contract. Guaranteed sub-50µs response time for offline resilience (CAP AP Mode).
            </p>
            <button
              onClick={() => setActiveTab("HQ_RULES")}
              className="w-full py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center space-x-1.5"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Manage Rules &amp; Kill-Switch</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}