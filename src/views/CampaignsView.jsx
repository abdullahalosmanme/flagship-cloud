import React from "react";
import { 
  GraduationCap, 
  CreditCard, 
  Sliders, 
  Power, 
  CheckCircle2, 
  Sparkles, 
  ShoppingBag,
  Clock,
  ShieldCheck
} from "lucide-react";

export default function CampaignsView({ 
  diuOffer, 
  setDiuOffer, 
  digitalOffer, 
  setDigitalOffer, 
  cartOffer, 
  setCartOffer, 
  rolloutPct, 
  setRolloutPct, 
  masterKillSwitch, 
  setMasterKillSwitch 
}) {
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
                {masterKillSwitch ? "FlagShip Engine: ONLINE & STREAMING" : "FlagShip Engine: KILL SWITCH ACTIVATED"}
              </h3>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                masterKillSwitch ? "bg-emerald-200 text-emerald-900" : "bg-rose-200 text-rose-900"
              }`}>
                {masterKillSwitch ? "Active" : "Halted"}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {masterKillSwitch
                ? "Rules are evaluated in real-time. Connected WordPress and client stores receive instant updates."
                : "All dynamic discounts & perks across connected WordPress stores are instantly blocked."}
            </p>
          </div>
        </div>

        <button
          onClick={() => setMasterKillSwitch(!masterKillSwitch)}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-xs self-start sm:self-auto ${
            masterKillSwitch
              ? "bg-white text-rose-700 hover:bg-rose-100 border border-rose-300"
              : "bg-emerald-600 text-white hover:bg-emerald-700 shadow-md shadow-emerald-600/20"
          }`}
        >
          {masterKillSwitch ? "Press to Kill (Emergency Halt)" : "Resume All Campaigns"}
        </button>
      </div>

      {/* Main Campaign Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        
        {/* CARD 1: DIU Student Privilege Campaign */}
        <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-xs hover:border-sky-300 transition-all space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900">DIU Student Privilege Offer</h3>
                <p className="text-[11px] text-slate-400">Target: @diu.edu.bd &amp; @daffodilvarsity.edu.bd</p>
              </div>
            </div>

            {/* Toggle Switch */}
            <button
              onClick={() => setDiuOffer({ ...diuOffer, enabled: !diuOffer.enabled })}
              className={`relative inline-flex h-6 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                diuOffer.enabled && masterKillSwitch ? "bg-emerald-500" : "bg-slate-300"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                  diuOffer.enabled && masterKillSwitch ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-600">Student Discount Rate:</span>
              <span className="font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                {diuOffer.discountPct}% OFF
              </span>
            </div>
            
            <input
              type="range"
              min="5"
              max="50"
              step="5"
              value={diuOffer.discountPct}
              onChange={(e) => setDiuOffer({ ...diuOffer, discountPct: Number(e.target.value) })}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>5%</span>
              <span>25% (Standard)</span>
              <span>50%</span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Free Campus Delivery:</span>
            <span className="font-bold text-slate-800">
              {diuOffer.freeDelivery ? "Included (DSC Campus)" : "Standard Fee"}
            </span>
          </div>
        </div>

        {/* CARD 2: Digital Payment Gateway Bonus */}
        <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-xs hover:border-sky-300 transition-all space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900">Digital Gateway Cashback (bKash / Nagad)</h3>
                <p className="text-[11px] text-slate-400">Target: bKash, Nagad, Rocket, Cards vs COD</p>
              </div>
            </div>

            <button
              onClick={() => setDigitalOffer({ ...digitalOffer, enabled: !digitalOffer.enabled })}
              className={`relative inline-flex h-6 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                digitalOffer.enabled && masterKillSwitch ? "bg-sky-600" : "bg-slate-300"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                  digitalOffer.enabled && masterKillSwitch ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-600">Digital Gateway Bonus:</span>
              <span className="font-extrabold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md">
                {digitalOffer.discountPct}% Extra OFF
              </span>
            </div>
            
            <input
              type="range"
              min="5"
              max="20"
              step="1"
              value={digitalOffer.discountPct}
              onChange={(e) => setDigitalOffer({ ...digitalOffer, discountPct: Number(e.target.value) })}
              className="w-full accent-sky-600 cursor-pointer"
            />
            
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>5%</span>
              <span>10% (Recommended)</span>
              <span>20%</span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Manual COD Payment:</span>
            <span className="font-bold text-slate-800">0% (Standard Rate)</span>
          </div>
        </div>

        {/* CARD 3: Cart Minimum Order Threshold */}
        <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-xs hover:border-sky-300 transition-all space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900">Cart Spend Threshold Perk</h3>
                <p className="text-[11px] text-slate-400">Triggered on minimum order value</p>
              </div>
            </div>

            <button
              onClick={() => setCartOffer({ ...cartOffer, enabled: !cartOffer.enabled })}
              className={`relative inline-flex h-6 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                cartOffer.enabled && masterKillSwitch ? "bg-amber-500" : "bg-slate-300"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                  cartOffer.enabled && masterKillSwitch ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-600">Minimum Cart Total:</span>
              <span className="font-extrabold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md">
                ৳{cartOffer.minAmount} BDT
              </span>
            </div>

            <input
              type="range"
              min="300"
              max="2000"
              step="100"
              value={cartOffer.minAmount}
              onChange={(e) => setCartOffer({ ...cartOffer, minAmount: Number(e.target.value) })}
              className="w-full accent-amber-500 cursor-pointer"
            />

            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>৳300</span>
              <span>৳500</span>
              <span>৳2000</span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Perk Reward:</span>
            <span className="font-bold text-slate-800">Complimentary Chilled Shahi Borhani 🎁</span>
          </div>
        </div>

        {/* CARD 4: Sticky Gradual Rollout (FR3 / QA4) */}
        <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-xs hover:border-sky-300 transition-all space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900">Gradual Rollout (Murmur3 Hashing)</h3>
                <p className="text-[11px] text-slate-400">Zero-churn sticky rollout across all users</p>
              </div>
            </div>

            <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md">
              {rolloutPct}% Cohort
            </span>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-600">Rollout Threshold:</span>
              <span className="font-extrabold text-indigo-700">{rolloutPct}% of active students</span>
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
              <span>0% (Off)</span>
              <span>50% (Half cohort)</span>
              <span>100% (All students)</span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>QA4 Consistency:</span>
            <span className="font-bold text-emerald-600 flex items-center">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-500" />
              100% Non-churning
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}
