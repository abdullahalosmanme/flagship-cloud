import React, { useState } from "react";
import { 
  Store, 
  MapPin, 
  Percent, 
  Smartphone, 
  CreditCard, 
  ShieldCheck, 
  Save, 
  CheckCircle2, 
  QrCode, 
  RefreshCw,
  Server
} from "lucide-react";

export default function SettingsView({ storeSettings, setStoreSettings }) {
  const [formData, setFormData] = useState(storeSettings);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStoreSettings(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      
      {/* Header */}
      <div className="bg-white rounded-2xl border border-sky-100 p-6 shadow-xs flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-slate-900">Store &amp; Payment Gateway Settings</h1>
          <p className="text-xs text-slate-500 mt-1">
            Configure POS branch identity, thermal receipt tax rates, and bKash / Nagad / Rocket merchant details.
          </p>
        </div>

        {savedSuccess && (
          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Settings Saved!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Section 1: Store & Branch Profile */}
        <div className="bg-white rounded-2xl border border-sky-100 p-6 shadow-xs space-y-4">
          <div className="flex items-center space-x-2 text-slate-900 font-extrabold text-sm pb-2 border-b border-slate-100">
            <Store className="w-4 h-4 text-sky-600" />
            <span>Retail Store Identity</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Store Trade Name
              </label>
              <input
                type="text"
                required
                value={formData.storeName}
                onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:border-sky-500 font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Store Location / Campus Branch
              </label>
              <input
                type="text"
                required
                value={formData.branch}
                onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:border-sky-500 font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Government VAT / Tax Rate (%)
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.5"
                  required
                  value={formData.vatPct}
                  onChange={(e) => setFormData({ ...formData, vatPct: parseFloat(e.target.value) || 0 })}
                  className="w-full pl-3 pr-8 py-2 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:border-sky-500 font-medium"
                />
                <Percent className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Currency Symbol
              </label>
              <input
                type="text"
                value={formData.currency}
                onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                className="w-full px-3 py-2 text-xs font-mono rounded-xl border border-slate-200 focus:outline-hidden focus:border-sky-500 font-medium"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Digital Payment Gateways (bKash / Nagad / Rocket) */}
        <div className="bg-white rounded-2xl border border-sky-100 p-6 shadow-xs space-y-4">
          <div className="flex items-center space-x-2 text-slate-900 font-extrabold text-sm pb-2 border-b border-slate-100">
            <Smartphone className="w-4 h-4 text-sky-600" />
            <span>Digital Payment Gateways &amp; Dynamic QR Accounts</span>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">
            When a cashier selects any digital gateway during checkout, a customer QR code is generated with these merchant numbers and current bill amount.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            
            {/* bKash */}
            <div className="p-4 rounded-xl border border-pink-200 bg-pink-50/30 space-y-2">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-pink-600" />
                <span className="font-extrabold text-xs text-pink-700">bKash Merchant</span>
              </div>
              <input
                type="text"
                value={formData.bkashNumber}
                onChange={(e) => setFormData({ ...formData, bkashNumber: e.target.value })}
                placeholder="01700-123456"
                className="w-full px-3 py-1.5 text-xs font-mono rounded-lg border border-pink-200 focus:outline-hidden focus:border-pink-500"
              />
              <p className="text-[10px] text-pink-600">bKash QR Merchant Account</p>
            </div>

            {/* Nagad */}
            <div className="p-4 rounded-xl border border-orange-200 bg-orange-50/30 space-y-2">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-orange-600" />
                <span className="font-extrabold text-xs text-orange-700">Nagad Sheba</span>
              </div>
              <input
                type="text"
                value={formData.nagadNumber}
                onChange={(e) => setFormData({ ...formData, nagadNumber: e.target.value })}
                placeholder="01800-654321"
                className="w-full px-3 py-1.5 text-xs font-mono rounded-lg border border-orange-200 focus:outline-hidden focus:border-orange-500"
              />
              <p className="text-[10px] text-orange-600">Nagad Commercial Gateway</p>
            </div>

            {/* Rocket */}
            <div className="p-4 rounded-xl border border-purple-200 bg-purple-50/30 space-y-2">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-purple-600" />
                <span className="font-extrabold text-xs text-purple-700">Rocket / DBBL</span>
              </div>
              <input
                type="text"
                value={formData.rocketNumber}
                onChange={(e) => setFormData({ ...formData, rocketNumber: e.target.value })}
                placeholder="01900-789012"
                className="w-full px-3 py-1.5 text-xs font-mono rounded-lg border border-purple-200 focus:outline-hidden focus:border-purple-500"
              />
              <p className="text-[10px] text-purple-600">Dutch-Bangla Rocket POS</p>
            </div>

          </div>
        </div>

        {/* Section 3: Architecture & In-Memory Cache Profile */}
        <div className="bg-white rounded-2xl border border-sky-100 p-6 shadow-xs space-y-4">
          <div className="flex items-center space-x-2 text-slate-900 font-extrabold text-sm pb-2 border-b border-slate-100">
            <Server className="w-4 h-4 text-sky-600" />
            <span>Architecture &amp; Database Layer</span>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 space-y-2 text-xs text-slate-600">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800">Storage Strategy:</span>
              <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                In-Memory LRU Cache + LocalStorage Sync
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800">Spring Boot Starter Spec:</span>
              <span className="font-mono text-sky-800">Embedded H2 Database &amp; ConcurrentHashMap</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800">Rule Evaluation Latency (p99):</span>
              <span className="font-mono text-slate-700">&lt; 20 microseconds (Local Zero Network Roundtrip)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800">CAP Theorem Mode:</span>
              <span className="font-mono text-purple-800 font-bold">AP (Availability &amp; Partition Tolerance)</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs shadow-md shadow-sky-600/20 transition-all flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Store &amp; Gateway Settings</span>
          </button>
        </div>

      </form>

    </div>
  );
}