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
  ShieldCheck,
  Phone,
  Sparkles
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
    category: "Campus Loyalty",
    attribute: "email",
    operator: "ends_with",
    value: "@diu.edu.bd",
    discountPct: 20,
    perk: "Special Retail Privilege on POS",
    sendEmailVoucher: false,
    voucherAmount: 150,
    enabled: true,
  });

  const handleToggleRule = (id) => {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  };

  const handleToggleEmailVoucher = (id) => {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, sendEmailVoucher: !r.sendEmailVoucher } : r))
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
      category: "Campus Loyalty",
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
      case "phone":
        return <Phone className="w-5 h-5 text-blue-600" />;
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

  // Human-readable condition label
  const getConditionSummary = (rule) => {
    switch (rule.attribute) {
      case "email":
        return `When Customer Email ends with "${rule.value}"`;
      case "gateway":
        return `When Payment Method is ${rule.value.toUpperCase()}`;
      case "cart_total":
        return `When Cart Basket Total is ৳${rule.value} or higher`;
      case "phone":
        return `When Phone Number starts with ${rule.value}`;
      case "time":
        return `When Shopping Hour is after ${rule.value}:00 (Late Night)`;
      case "campus":
        return `When Store Branch matches "${rule.value}"`;
      default:
        return `When ${rule.attribute} ${rule.operator.replace(/_/g, " ")} "${rule.value}"`;
    }
  };

  // Clean title without hardcoded percentage
  const getCleanTitle = (rule) => {
    return rule.name.replace(/\(\d+%\s*OFF\)/gi, "").replace(/\(\d+%\)/gi, "").trim();
  };

  return (
    <div className="space-y-6">
      
      {/* Master Kill Switch Banner (FR2) */}
      <div className={`p-6 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
        masterKillSwitch
          ? "bg-emerald-50/80 border-emerald-200 text-emerald-950"
          : "bg-rose-50/90 border-rose-200 text-rose-950"
      }`}>
        <div className="flex items-center space-x-3.5">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold shadow-xs ${
            masterKillSwitch ? "bg-emerald-600 text-white" : "bg-rose-600 text-white animate-pulse"
          }`}>
            <Power className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-extrabold text-base">
                {masterKillSwitch ? "HQ Promotion Engine: ONLINE" : "HQ Promotion Engine: EMERGENCY HALT"}
              </h3>
              <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                masterKillSwitch ? "bg-emerald-200 text-emerald-900" : "bg-rose-200 text-rose-900"
              }`}>
                {masterKillSwitch ? "Active" : "Emergency Freeze"}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
              {masterKillSwitch
                ? "All promotion rules are active and calculating discounts across POS registers with < 20µs in-memory latency. Toggle individual rules or adjust discount percentages below."
                : "Emergency Kill-Switch Triggered (FR2): All promotional discounts and student rebates are immediately halted across all checkout lanes."}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 self-start sm:self-auto">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-1.5 px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold shadow-md shadow-sky-600/20 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Create Custom Rule</span>
          </button>

          <button
            onClick={() => setMasterKillSwitch(!masterKillSwitch)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs ${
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
                isActive ? "border-sky-100 ring-1 ring-sky-50" : "border-slate-200 bg-slate-50/60 opacity-75"
              }`}
            >
              <div className="space-y-3">
                {/* Card Top: Category & Toggle */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="p-2 bg-slate-50 rounded-xl border border-slate-100">
                      {getRuleIcon(rule.attribute)}
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold uppercase tracking-wider">
                      {rule.category}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    {rule.isCustom && (
                      <button
                        onClick={() => handleDeleteRule(rule.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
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

                {/* Title & Human Condition */}
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-extrabold text-sm text-slate-900 leading-snug">
                      {getCleanTitle(rule)}
                    </h3>
                  </div>
                  
                  {/* Human-Readable Condition */}
                  <div className="mt-2 p-2 rounded-xl bg-slate-50 border border-slate-100 text-[11px] text-slate-600 font-medium leading-relaxed">
                    <span className="text-sky-700 font-bold block mb-0.5">Condition Trigger:</span>
                    <span>{getConditionSummary(rule)}</span>
                  </div>
                </div>

                {/* Discount Percentage Slider (Directly syncing with POS!) */}
                {rule.discountPct !== undefined && (
                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 font-bold">Applied Discount Rate:</span>
                      <span className="font-black text-xs text-sky-700 bg-sky-100 px-2.5 py-0.5 rounded-full font-mono">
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
                      className="w-full accent-sky-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
                    />
                    <div className="flex justify-between text-[9px] text-slate-400 font-mono">
                      <span>5% Min</span>
                      <span>25% Standard</span>
                      <span>50% Max</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Card Footer: Full Perk Description & Active Badge (No Truncation) */}
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <div className="text-xs font-semibold text-slate-700 flex items-start space-x-1.5">
                  <span className="text-amber-500">🎁</span>
                  <span>{rule.perk}</span>
                </div>

                {/* Auto Email Voucher Dispatch Toggle */}
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-base">✉️</span>
                    <div>
                      <span className="text-[11px] font-bold text-slate-800 block">
                        Auto Email Voucher on Match
                      </span>
                      <span className="text-[10px] text-slate-500">
                        {rule.sendEmailVoucher 
                          ? `Emails ৳${rule.voucherAmount || 150} voucher for next order` 
                          : "Email voucher dispatch disabled"}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleEmailVoucher(rule.id)}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                      rule.sendEmailVoucher ? "bg-sky-600" : "bg-slate-300"
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        rule.sendEmailVoucher ? "translate-x-4" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between text-[11px] pt-1">
                  <span className="text-slate-400 text-[10px]">POS Terminal Status:</span>
                  <span className={`font-bold px-2 py-0.5 rounded-full text-[10px] ${
                    isActive 
                      ? "bg-emerald-100 text-emerald-800 border border-emerald-200" 
                      : "bg-slate-100 text-slate-500"
                  }`}>
                    {isActive ? "🟢 Live in POS" : "⚪ Inactive / Paused"}
                  </span>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Gradual Rollout Controller (FR3 & QA4 Course Requirement) */}
      <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-slate-900">
                Customer Loyalty Cohort Rollout (FR3 &amp; QA4 Assignment Requirement)
              </h3>
              <p className="text-xs text-slate-500 max-w-xl">
                Ramps discount percentage progressively to a percentage of student loyalty cards using deterministic Murmur3 hashing (guaranteeing no random flickers across store registers).
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-black text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-200 self-start sm:self-auto">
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
          className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-100 rounded-lg"
        />

        <div className="flex justify-between text-[10px] text-slate-400 font-mono">
          <span>0% (Staff Only)</span>
          <span>25% (Pilot Phase)</span>
          <span>50% (Campus Expansion)</span>
          <span>75% (General Cohort)</span>
          <span>100% (All DIU Students &amp; Faculty)</span>
        </div>
      </div>

      {/* MODAL: CREATE CUSTOM PROMOTION RULE */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-sky-100 overflow-hidden animate-in zoom-in-95">
            <div className="bg-gradient-to-r from-sky-600 to-blue-600 p-5 text-white flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-white" />
                <h3 className="font-bold text-base">Create Super Shop Promotion Rule</h3>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateRule} className="p-6 space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Promotion Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Weekend Grocery Fest 20% OFF"
                  value={newRule.name}
                  onChange={(e) => setNewRule({ ...newRule, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-sky-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Rule Category *</label>
                  <select
                    value={newRule.category}
                    onChange={(e) => setNewRule({ ...newRule, category: e.target.value })}
                    className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="Campus Loyalty">Campus Loyalty</option>
                    <option value="Payment Gateway">Payment Gateway</option>
                    <option value="Telco Loyalty">Telco Loyalty</option>
                    <option value="Basket Volume">Basket Volume</option>
                    <option value="Timing">Timing / Happy Hour</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Target Field *</label>
                  <select
                    value={newRule.attribute}
                    onChange={(e) => setNewRule({ ...newRule, attribute: e.target.value })}
                    className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="email">Customer Email (@diu.edu.bd)</option>
                    <option value="gateway">Payment Method (bKash, Nagad, Card)</option>
                    <option value="phone">Phone Operator Prefix (017, 019)</option>
                    <option value="cart_total">Basket Total Minimum (৳ BDT)</option>
                    <option value="time">Order Hour / Time (24h)</option>
                    <option value="campus">Campus Branch (DSC Ashulia)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Condition Operator *</label>
                  <select
                    value={newRule.operator}
                    onChange={(e) => setNewRule({ ...newRule, operator: e.target.value })}
                    className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="ends_with">ends_with (Email domain)</option>
                    <option value="starts_with">starts_with (Phone prefix)</option>
                    <option value="contains">contains (Substring)</option>
                    <option value="equals">equals (Exact match)</option>
                    <option value="greater_than_or_equal">&gt;= (Greater or equal)</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Match Value *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. @diu.edu.bd or 1000"
                    value={newRule.value}
                    onChange={(e) => setNewRule({ ...newRule, value: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Discount Rate (%) *</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="5"
                    value={newRule.discountPct}
                    onChange={(e) => setNewRule({ ...newRule, discountPct: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Reward Perk Description</label>
                  <input
                    type="text"
                    placeholder="e.g. Free 1L Borhani + Campus Delivery"
                    value={newRule.perk}
                    onChange={(e) => setNewRule({ ...newRule, perk: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              {/* Email Voucher Dispatch Option */}
              <div className="p-3 rounded-xl bg-sky-50/60 border border-sky-100 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">
                      ✉️ Dispatch Automated Email Voucher?
                    </span>
                    <span className="text-[10px] text-slate-500">
                      Sends customer a voucher code for their next purchase
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={newRule.sendEmailVoucher}
                    onChange={(e) => setNewRule({ ...newRule, sendEmailVoucher: e.target.checked })}
                    className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500 cursor-pointer"
                  />
                </div>

                {newRule.sendEmailVoucher && (
                  <div>
                    <label className="text-[10px] font-bold text-slate-700 block mb-0.5">
                      Voucher Discount Amount (৳ BDT) for Next Order:
                    </label>
                    <input
                      type="number"
                      value={newRule.voucherAmount}
                      onChange={(e) => setNewRule({ ...newRule, voucherAmount: Number(e.target.value) })}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold font-mono"
                    />
                  </div>
                )}
              </div>

              <div className="pt-2 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl shadow-md shadow-sky-600/20"
                >
                  Broadcast Rule to POS
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}