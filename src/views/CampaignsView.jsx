import React, { useState } from "react";
import { 
  GraduationCap, 
  CreditCard, 
  Sliders, 
  Power, 
  CheckCircle2, 
  Sparkles, 
  ShoppingBag,
  Plus,
  Trash2,
  MapPin,
  Moon,
  Clock,
  Filter,
  X,
  Tag
} from "lucide-react";

export default function CampaignsView({ 
  rules, 
  setRules, 
  rolloutPct, 
  setRolloutPct, 
  masterKillSwitch, 
  setMasterKillSwitch 
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newRule, setNewRule] = useState({
    name: "",
    category: "Custom Rule",
    attribute: "email",
    operator: "ends_with",
    value: "@diu.edu.bd",
    discountPct: 20,
    freeDelivery: false,
    perk: "Special Custom Perk",
    enabled: true,
  });

  const handleToggleRule = (id) => {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  };

  const handleUpdateDiscount = (id, val) => {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, discountPct: val } : r))
    );
  };

  const handleDeleteRule = (id) => {
    setRules((prev) => prev.filter((r) => r.id !== id));
  };

  const handleCreateRule = (e) => {
    e.preventDefault();
    if (!newRule.name.trim()) return;
    
    const created = {
      ...newRule,
      id: `rule-${Date.now()}`,
      isCustom: true,
    };
    setRules([created, ...rules]);
    setIsModalOpen(false);
    setNewRule({
      name: "",
      category: "Custom Rule",
      attribute: "email",
      operator: "ends_with",
      value: "",
      discountPct: 15,
      freeDelivery: false,
      perk: "Custom Offer",
      enabled: true,
    });
  };

  // Icon selector based on attribute
  const getRuleIcon = (attr) => {
    switch (attr) {
      case "email":
        return <GraduationCap className="w-5 h-5 text-emerald-600" />;
      case "gateway":
        return <CreditCard className="w-5 h-5 text-sky-600" />;
      case "campus":
        return <MapPin className="w-5 h-5 text-indigo-600" />;
      case "time":
        return <Moon className="w-5 h-5 text-purple-600" />;
      case "cart_total":
        return <ShoppingBag className="w-5 h-5 text-amber-600" />;
      default:
        return <Tag className="w-5 h-5 text-slate-600" />;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Master Kill Switch Banner (FR2) */}
      <div className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
        masterKillSwitch
          ? "bg-emerald-50/70 border-emerald-200 text-emerald-950"
          : "bg-rose-50/80 border-rose-200 text-rose-950"
      }`}>
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
            masterKillSwitch ? "bg-emerald-600 text-white" : "bg-rose-600 text-white animate-pulse"
          }`}>
            <Power className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-extrabold text-sm sm:text-base">
                {masterKillSwitch ? "FlagShip Engine: ONLINE & STREAMING" : "FlagShip Engine: KILL SWITCH ACTIVE"}
              </h3>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                masterKillSwitch ? "bg-emerald-200 text-emerald-900" : "bg-rose-200 text-rose-900"
              }`}>
                {masterKillSwitch ? "Active" : "Halted"}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {masterKillSwitch
                ? "Live targeting rules are evaluated in real-time. Connected WordPress stores receive instantaneous updates."
                : "Emergency Halt: All discounts, student perks, and dynamic rules are temporarily disabled across all platforms."}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold shadow-xs transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add Custom Rule</span>
          </button>

          <button
            onClick={() => setMasterKillSwitch(!masterKillSwitch)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-xs ${
              masterKillSwitch
                ? "bg-white text-rose-700 hover:bg-rose-50 border border-rose-300"
                : "bg-emerald-600 text-white hover:bg-emerald-700 shadow-md shadow-emerald-600/20"
            }`}
          >
            {masterKillSwitch ? "Emergency Kill" : "Resume"}
          </button>
        </div>
      </div>

      {/* Rules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {rules.map((rule) => {
          const isActive = rule.enabled && masterKillSwitch;
          return (
            <div
              key={rule.id}
              className={`bg-white p-5 rounded-2xl border shadow-xs hover:border-sky-300 transition-all flex flex-col justify-between space-y-4 ${
                isActive ? "border-sky-100" : "border-slate-200 bg-slate-50/60 opacity-80"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="p-2 bg-slate-50 rounded-xl border border-slate-100">
                      {getRuleIcon(rule.attribute)}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-bold">
                        {rule.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    {/* Delete for custom rules */}
                    {rule.isCustom && (
                      <button
                        onClick={() => handleDeleteRule(rule.id)}
                        className="p-1 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                        title="Delete Rule"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {/* Toggle Button */}
                    <button
                      onClick={() => handleToggleRule(rule.id)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                        isActive ? "bg-emerald-500" : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                          isActive ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-sm text-slate-900">{rule.name}</h3>
                  <div className="flex items-center space-x-1.5 mt-1 text-[11px] font-mono text-slate-500">
                    <span className="text-slate-400">{rule.attribute}</span>
                    <span className="font-bold text-sky-700 bg-sky-50 px-1 rounded">{rule.operator}</span>
                    <span className="font-semibold text-slate-700">"{rule.value}"</span>
                  </div>
                </div>

                {/* Discount Slider */}
                {rule.discountPct !== undefined && (
                  <div className="space-y-2 pt-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500 font-medium">Applied Benefit:</span>
                      <span className="font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded">
                        {rule.discountPct}% OFF
                      </span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="50"
                      step="5"
                      value={rule.discountPct}
                      onChange={(e) => handleUpdateDiscount(rule.id, Number(e.target.value))}
                      className="w-full accent-sky-600 cursor-pointer"
                    />
                  </div>
                )}
              </div>

              {/* Card Footer Perk */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="font-medium text-slate-600 truncate max-w-[200px]">
                  🎁 {rule.perk}
                </span>
                <span className={`font-bold ${isActive ? "text-emerald-600" : "text-slate-400"}`}>
                  {isActive ? "Active" : "Off"}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* MODAL: ADD CUSTOM RULE */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fade-in">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-sky-100 overflow-hidden">
            
            <div className="bg-gradient-to-r from-sky-600 to-blue-600 p-5 text-white flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <Filter className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-base">Create Custom Targeting Rule</h3>
                  <p className="text-xs text-sky-100">Set dynamic conditions for WordPress &amp; API clients</p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-white/80 hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateRule} className="p-5 space-y-3.5 text-xs">
              
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Rule Name / Campaign Title:</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. DSC Hostel Late Night Snack Offer"
                  value={newRule.name}
                  onChange={(e) => setNewRule({ ...newRule, name: e.target.value })}
                  className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-sky-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Target Field (Attribute):</label>
                  <select
                    value={newRule.attribute}
                    onChange={(e) => setNewRule({ ...newRule, attribute: e.target.value })}
                    className="w-full text-xs px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-sky-500"
                  >
                    <option value="email">Customer Email (e.g. @diu.edu.bd)</option>
                    <option value="gateway">Payment Gateway (bKash, Nagad, Card)</option>
                    <option value="campus">Campus Branch (DSC, Dhanmondi, Banani)</option>
                    <option value="cart_total">Cart Total Minimum (৳ BDT)</option>
                    <option value="time">Order Hour / Time (24h format)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Condition Operator:</label>
                  <select
                    value={newRule.operator}
                    onChange={(e) => setNewRule({ ...newRule, operator: e.target.value })}
                    className="w-full text-xs px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-sky-500"
                  >
                    <option value="ends_with">ends_with (Email domain matching)</option>
                    <option value="equals">equals (Exact match)</option>
                    <option value="contains">contains (Substring match)</option>
                    <option value="greater_than_or_equal">&gt;= (Greater than or equal)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Target Value:</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. @diu.edu.bd, bkash, or 500"
                  value={newRule.value}
                  onChange={(e) => setNewRule({ ...newRule, value: e.target.value })}
                  className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-sky-500 font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Discount Percentage (%):</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="5"
                    value={newRule.discountPct}
                    onChange={(e) => setNewRule({ ...newRule, discountPct: Number(e.target.value) })}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-sky-500 font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Perk / Reward Description:</label>
                  <input
                    type="text"
                    placeholder="e.g. Free Campus Delivery"
                    value={newRule.perk}
                    onChange={(e) => setNewRule({ ...newRule, perk: e.target.value })}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-sky-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-2.5 rounded-xl text-xs shadow-md shadow-sky-600/20 transition-all mt-2"
              >
                Save &amp; Activate Rule
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
