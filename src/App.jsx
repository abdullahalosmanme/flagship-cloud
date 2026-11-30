import React, { useState } from "react";
import Header from "./components/Header";
import CampaignsView from "./views/CampaignsView";
import ApiTesterView from "./views/ApiTesterView";
import WordPressView from "./views/WordPressView";
import SpecsView from "./views/SpecsView";
import { 
  Sliders, 
  Terminal, 
  Layers, 
  Cpu, 
  Download,
  GraduationCap
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("CAMPAIGNS");

  // Core Flag States
  const [masterKillSwitch, setMasterKillSwitch] = useState(true);
  const [diuOffer, setDiuOffer] = useState({
    enabled: true,
    discountPct: 25,
    freeDelivery: true,
  });
  const [digitalOffer, setDigitalOffer] = useState({
    enabled: true,
    discountPct: 10,
    gateways: ["bkash", "nagad", "rocket", "cards"],
  });
  const [cartOffer, setCartOffer] = useState({
    enabled: true,
    minAmount: 500,
    reward: "Free Borhani",
  });
  const [rolloutPct, setRolloutPct] = useState(20);

  const tabs = [
    { id: "CAMPAIGNS", label: "Campaigns & Offers", icon: Sliders, badge: "Active" },
    { id: "API_TESTER", label: "Live REST API Tester", icon: Terminal, badge: "Simulate" },
    { id: "WORDPRESS", label: "WordPress Integration", icon: Layers, badge: "Plugin .ZIP" },
    { id: "SPECS", label: "Architecture & Design Patterns", icon: Cpu, badge: "Course SAD" },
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
        {activeTab === "CAMPAIGNS" && (
          <CampaignsView
            diuOffer={diuOffer}
            setDiuOffer={setDiuOffer}
            digitalOffer={digitalOffer}
            setDigitalOffer={setDigitalOffer}
            cartOffer={cartOffer}
            setCartOffer={setCartOffer}
            rolloutPct={rolloutPct}
            setRolloutPct={setRolloutPct}
            masterKillSwitch={masterKillSwitch}
            setMasterKillSwitch={setMasterKillSwitch}
          />
        )}

        {activeTab === "API_TESTER" && (
          <ApiTesterView
            diuOffer={diuOffer}
            digitalOffer={digitalOffer}
            cartOffer={cartOffer}
            masterKillSwitch={masterKillSwitch}
          />
        )}

        {activeTab === "WORDPRESS" && <WordPressView />}

        {activeTab === "SPECS" && <SpecsView />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-sky-100 py-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>
            FlagShip Platform ⚡ • Department of Software Engineering, Daffodil International University (DIU)
          </p>
          <p className="font-mono text-[11px] text-slate-400">
            Abdullah Al Osman (Student ID: 0242310005101460)
          </p>
        </div>
      </footer>
    </div>
  );
}
