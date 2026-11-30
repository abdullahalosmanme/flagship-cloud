import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import DashboardView from "./views/DashboardView";
import PosTerminalView from "./views/PosTerminalView";
import InventoryView from "./views/InventoryView";
import VouchersView from "./views/VouchersView";
import HqManagerView from "./views/HqManagerView";
import SettingsView from "./views/SettingsView";
import SpecsView from "./views/SpecsView";
import { initialPosProducts } from "./data/posProducts";
import { 
  Store, 
  Menu, 
  X, 
  MapPin, 
  Radio, 
  ShieldCheck, 
  Bell,
  Sparkles,
  Ticket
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
    perk: "৳100 Instant Discount + Auto ৳150 Next-Visit Voucher Emailed",
    enabled: true,
  },
  {
    id: "rule-phone",
    name: "GP / Banglalink Privilege Bonus (5%)",
    category: "Telco Loyalty",
    attribute: "phone",
    operator: "starts_with",
    value: "017,019",
    discountPct: 5,
    perk: "5% Telco Loyalty Discount at Register",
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

const defaultStoreSettings = {
  storeName: "SmartShop Superstore",
  branch: "DIU Ashulia Smart Campus",
  vatPct: 5,
  currency: "৳",
  bkashNumber: "01700-123456",
  nagadNumber: "01800-654321",
  rocketNumber: "01900-789012"
};

const initialVouchers = [
  {
    id: "vouch-1",
    code: "SAVE150",
    discountAmount: 150,
    minBasket: 800,
    customerEmail: "osman@diu.edu.bd",
    customerPhone: "01712-345678",
    status: "ACTIVE",
    createdAt: "Nov 30, 2026",
    source: "৳1,000+ Supermarket Order",
    note: "৳150 OFF for next store purchase"
  },
  {
    id: "vouch-2",
    code: "DIU100",
    discountAmount: 100,
    minBasket: 500,
    customerEmail: "student@diu.edu.bd",
    customerPhone: "01900-112233",
    status: "ACTIVE",
    createdAt: "Nov 29, 2026",
    source: "Orientation Welcome Perk",
    note: "৳100 Welcome Discount"
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState("DASHBOARD");
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [masterKillSwitch, setMasterKillSwitch] = useState(true);
  const [rolloutPct, setRolloutPct] = useState(25);

  // Persistent Products
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem("flagship_pos_products");
      return saved ? JSON.parse(saved) : initialPosProducts;
    } catch (e) {
      return initialPosProducts;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("flagship_pos_products", JSON.stringify(products));
    } catch (e) {}
  }, [products]);

  // Persistent Rules
  const [rules, setRules] = useState(() => {
    try {
      const saved = localStorage.getItem("flagship_pos_rules");
      return saved ? JSON.parse(saved) : initialRules;
    } catch (e) {
      return initialRules;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("flagship_pos_rules", JSON.stringify(rules));
    } catch (e) {}
  }, [rules]);

  // Persistent Store Settings
  const [storeSettings, setStoreSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("flagship_store_settings");
      return saved ? JSON.parse(saved) : defaultStoreSettings;
    } catch (e) {
      return defaultStoreSettings;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("flagship_store_settings", JSON.stringify(storeSettings));
    } catch (e) {}
  }, [storeSettings]);

  // Persistent Customer Vouchers
  const [vouchers, setVouchers] = useState(() => {
    try {
      const saved = localStorage.getItem("flagship_pos_vouchers");
      return saved ? JSON.parse(saved) : initialVouchers;
    } catch (e) {
      return initialVouchers;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("flagship_pos_vouchers", JSON.stringify(vouchers));
    } catch (e) {}
  }, [vouchers]);

  const handleVoucherGenerated = (newVoucher) => {
    setVouchers((prev) => [newVoucher, ...prev]);
  };

  const activeRulesCount = rules.filter((r) => r.enabled).length;
  const activeVouchersCount = vouchers.filter((v) => v.status === "ACTIVE").length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-['Plus_Jakarta_Sans',sans-serif] text-slate-800">
      
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-30 md:hidden"
        />
      )}

      {/* Modern Left Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        rulesCount={activeRulesCount}
        productsCount={products.length}
        vouchersCount={activeVouchersCount}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Content Layout */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        
        {/* Top Navbar */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-sky-100 px-4 sm:px-8 py-3 flex items-center justify-between shadow-2xs">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 md:hidden"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
                  {storeSettings.storeName}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 hidden sm:inline-block">
                  v2.4 Enterprise POS
                </span>
              </div>
              <p className="text-[11px] text-slate-400 flex items-center">
                <MapPin className="w-3 h-3 text-sky-500 mr-1" />
                {storeSettings.branch}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* Sync latency indicator */}
            <div className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping mr-0.5" />
              <Radio className="w-3.5 h-3.5 text-emerald-600" />
              <span>In-Memory Cache (p99 &lt; 20µs)</span>
            </div>

            {/* Quick POS register launcher */}
            {activeTab !== "POS_REGISTER" && (
              <button
                onClick={() => setActiveTab("POS_REGISTER")}
                className="px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs transition-all flex items-center space-x-1.5"
              >
                <Store className="w-3.5 h-3.5" />
                <span>POS Cashier</span>
              </button>
            )}
          </div>
        </header>

        {/* View Container */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {activeTab === "DASHBOARD" && (
            <DashboardView
              products={products}
              rules={rules}
              setActiveTab={setActiveTab}
              masterKillSwitch={masterKillSwitch}
            />
          )}

          {activeTab === "POS_REGISTER" && (
            <PosTerminalView
              products={products}
              rules={rules}
              masterKillSwitch={masterKillSwitch}
              storeSettings={storeSettings}
              vouchers={vouchers}
              onVoucherGenerated={handleVoucherGenerated}
            />
          )}

          {activeTab === "INVENTORY" && (
            <InventoryView
              products={products}
              setProducts={setProducts}
            />
          )}

          {activeTab === "VOUCHERS" && (
            <VouchersView
              vouchers={vouchers}
              setVouchers={setVouchers}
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

          {activeTab === "SETTINGS" && (
            <SettingsView
              storeSettings={storeSettings}
              setStoreSettings={setStoreSettings}
            />
          )}

          {activeTab === "SPECS" && (
            <SpecsView 
              rules={rules}
              masterKillSwitch={masterKillSwitch}
            />
          )}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-sky-100 py-3.5 px-6 text-center text-xs text-slate-500">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="font-medium">
              SmartShop POS Engine • Project 3 – FlagShip Cloud Platform
            </p>
            <p className="font-mono text-[11px] text-slate-400">
              Abdullah Al Osman • ID: 0242310005101460 • DIU SWE Dept
            </p>
          </div>
        </footer>

      </div>

    </div>
  );
}