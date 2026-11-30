import React, { useState } from "react";
import { 
  GraduationCap, 
  CreditCard, 
  Sliders, 
  Power, 
  CheckCircle2, 
  ShoppingBag,
  Plus,
  Trash2,
  MapPin,
  Moon,
  Clock,
  Filter,
  X,
  Tag,
  ShieldCheck
} from "lucide-react";

export default function HqManagerView({ 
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
    category: "Custom Promotion",
    attribute: "email",
    operator: "ends_with",
    value: "@diu.edu.bd",
    discountPct: 20,
    perk: "Special POS Privilege",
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
      category: "Custom Promotion",
      attribute: "email",
      operator: "ends_with",
      value: "",
      discountPct: 15,
      perk: "Custom Offer",
      enabled: true,
    });
  };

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
      <div className={`p-5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
        masterKillSwitch
          ? "bg-emerald-50/80 border-emerald-200 text-emerald-950"
          : "bg-rose-50/90 border-rose-200 text-rose-950"
      }`}>
        <div className="flex items-center space-x-3.5">
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold ${
            masterKillSwitch ? "bg-emerald-600 text-white" : "bg-rose-600 text-white animate-pulse"
          }`}>
            <Power className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-extrabold text-base">
                {masterKillSwitch ? "HQ Promotion Engine: ONLINE" : "HQ Promotion Engine: EMERGENCY HALT"}
              </h3>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                masterKillSwitch ? "bg-emerald-200 text-emerald-900" : "bg-rose-200 text-rose-900"
              }`}>
                {masterKillSwitch ? "Active" : "Kill Switch Triggered"}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {masterKillSwitch
                ? "Promotions are broadcast in real-time across all POS registers in < 5 seconds via Server-Sent Events (FR5)."
                : "All promotional discounts and student rebates are immediately blocked across all checkout lanes."}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-1.5 px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold shadow-xs transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add Custom Rule</span>
          </button>

          <button
            onClick={() => setMasterKillSwitch(!masterKillSwitch)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-xs ${
              masterKillSwitch
                ? "bg-white text-rose-700 hover:bg-rose-50 border border-rose-300"
                : "bg-emerald-600 text-white hover:bg-emerald-700 shadow-md shadow-emerald-600/20"
            }`}
          >
            {masterKillSwitch ? "Emergency Kill All" : "Resume Engine"}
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
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold">
                      {rule.category}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    {rule.isCustom && (
                      <button
                        onClick={() => handleDeleteRule(rule.id)}
                        className="p-1 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                        title="Delete Rule"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}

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

      {/* Gradual Rollout Controller (FR3) */}
      <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-indigo-600" />
            <div>
              <h3 className="font-bold text-sm text-slate-900">
                FR3 &amp; QA4 Sticky Gradual Rollout (Murmur3 Hashing)
              </h3>
              <p className="text-xs text-slate-500">
                Ramping percentage expands rollout without dropping previously qualified customer loyalty IDs.
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md">
            {rolloutPct}% of Registered Customers
          </span>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          step="5"
          value={rolloutPct}
          onChange={(e) => setRolloutPct(Number(e.target.value))}
          className="w-full accent-indigo-600 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400 font-mono">
          <span>0% (Internal beta)</span>
          <span>25%</span>
          <span>50% (Half cohort)</span>
          <span>75%</span>
          <span>100% (Universal rollout)</span>
        </div>
      </div>

      {/* MODAL: ADD CUSTOM RULE */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fade-in">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-sky-100 overflow-hidden">
            <div className="bg-gradient-to-r from-sky-600 to-blue-600 p-5 text-white flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-white" />
                <h3 className="font-bold text-base">Create Super Shop Promotion Rule</h3>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateRule} className="p-5 space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Promotion Name:</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Weekend Grocery Fest 20% OFF"
                  value={newRule.name}
                  onChange={(e) => setNewRule({ ...newRule, name: e.target.value })}
                  className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-sky-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Target Field:</label>
                  <select
                    value={newRule.attribute}
                    onChange={(e) => setNewRule({ ...newRule, attribute: e.target.value })}
                    className="w-full text-xs px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  >
                    <option value="email">Customer Email (@diu.edu.bd)</option>
                    <option value="gateway">Payment Method (bKash, Nagad, Card)</option>
                    <option value="phone">Phone Operator Prefix (017, 019, 018)</option>
                    <option value="campus">Campus Branch (DSC Ashulia)</option>
                    <option value="cart_total">Basket Total Minimum (৳ BDT)</option>
                    <option value="time">Order Hour / Time (24h)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Condition Operator:</label>
                  <select
                    value={newRule.operator}
                    onChange={(e) => setNewRule({ ...newRule, operator: e.target.value })}
                    className="w-full text-xs px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  >
                    <option value="ends_with">ends_with (Email domain)</option>
                    <option value="equals">equals (Exact match)</option>
                    <option value="contains">contains (Substring)</option>
                    <option value="greater_than_or_equal">&gt;= (Greater than or equal)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Condition Value:</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. @diu.edu.bd, bkash, or 1500"
                  value={newRule.value}
                  onChange={(e) => setNewRule({ ...newRule, value: e.target.value })}
                  className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Discount Rate (%):</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="5"
                    value={newRule.discountPct}
                    onChange={(e) => setNewRule({ ...newRule, discountPct: Number(e.target.value) })}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Perk Description:</label>
                  <input
                    type="text"
                    placeholder="e.g. Free 1L Shahi Borhani"
                    value={newRule.perk}
                    onChange={(e) => setNewRule({ ...newRule, perk: e.target.value })}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-2.5 rounded-xl text-xs shadow-md transition-all mt-2"
              >
                Broadcast Rule to POS Lanes
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
