import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import PosTerminalView from "./views/PosTerminalView";
import HqManagerView from "./views/HqManagerView";
import ApiTesterView from "./views/ApiTesterView";
import SpecsView from "./views/SpecsView";
import { 
  Store, 
  Sliders, 
  Terminal, 
  Cpu, 
  ShoppingBag,
  Zap
} from "lucide-react";

const initialRules = [
  {
    id: "rule-diu",
    name: "DIU Student & Faculty Privilege (25% OFF)",
    category: "Campus Loyalty",
    attribute: "email",
    operator: "ends_with",
    value: "@diu.edu.bd",
    discountPct: 25,
    perk: "25% OFF Bill + Campus Free Delivery",
    enabled: true,
  },
  {
    id: "rule-digital",
    name: "bKash / Nagad POS Terminal Cashback (10%)",
    category: "Payment Gateway",
    attribute: "gateway",
    operator: "contains",
    value: "bkash,nagad,rocket,card",
    discountPct: 10,
    perk: "10% Instant Digital Rebate on POS",
    enabled: true,
  },
  {
    id: "rule-cart",
    name: "Mega Basket Threshold Reward (৳1,000+)",
    category: "Basket Volume",
    attribute: "cart_total",
    operator: "greater_than_or_equal",
    value: "1000",
    discountPct: 10,
    perk: "৳100 Instant Discount + Free 1L Borhani",
    enabled: true,
  },
  {
    id: "rule-night",
    name: "Late-Night Exam Study Fuel (After 9 PM)",
    category: "Timing",
    attribute: "time",
    operator: "greater_than_or_equal",
    value: "21",
    discountPct: 5,
    perk: "Free Malai Cha & Hot Shingara Voucher",
    enabled: false,
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState("POS_REGISTER");
  const [masterKillSwitch, setMasterKillSwitch] = useState(true);
  const [rolloutPct, setRolloutPct] = useState(25);

  const [rules, setRules] = useState(() => {
    const saved = localStorage.getItem("flagship_pos_rules");
    return saved ? JSON.parse(saved) : initialRules;
  });

  useEffect(() => {
    localStorage.setItem("flagship_pos_rules", JSON.stringify(rules));
  }, [rules]);

  const tabs = [
    { id: "POS_REGISTER", label: "🛒 POS Cash Register", icon: Store, badge: "Live Terminal" },
    { id: "HQ_RULES", label: "🎛️ HQ Rule Manager", icon: Sliders, badge: `${rules.filter(r => r.enabled).length} Active` },
    { id: "API_TESTER", label: "⚡ REST API Simulator", icon: Terminal, badge: "p99 < 50µs" },
    { id: "SPECS", label: "🎓 Course Architecture (SAD)", icon: Cpu, badge: "Patterns & CAP" },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Universal Top Header */}
      <Header />

      {/* Navigation Sub-header */}
      <div className="bg-white border-b border-sky-100 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 sm:space-x-4 overflow-x-auto py-2.5 scrollbar-none">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-sky-600 text-white shadow-xs shadow-sky-600/20"
                      : "text-slate-600 hover:text-sky-700 hover:bg-sky-50"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400"}`} />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-sky-100 text-sky-800"
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === "POS_REGISTER" && (
          <PosTerminalView
            rules={rules}
            masterKillSwitch={masterKillSwitch}
          />
        )}

        {activeTab === "HQ_RULES" && (
          <HqManagerView
            rules={rules}
            setRules={setRules}
            rolloutPct={rolloutPct}
            setRolloutPct={setRolloutPct}
            masterKillSwitch={masterKillSwitch}
            setMasterKillSwitch={setMasterKillSwitch}
          />
        )}

        {activeTab === "API_TESTER" && (
          <ApiTesterView
            rules={rules}
            masterKillSwitch={masterKillSwitch}
          />
        )}

        {activeTab === "SPECS" && <SpecsView />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-sky-100 py-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>
            SmartShop POS Terminal • Powered by FlagShip Feature-Flag Cloud Engine
          </p>
          <p className="font-mono text-[11px] text-slate-400">
            Abdullah Al Osman (Student ID: 0242310005101460) • Department of Software Engineering, DIU
          </p>
        </div>
      </footer>
    </div>
  );
}
