import React, { useState } from "react";
import { 
  Terminal, 
  Send, 
  Sparkles, 
  CheckCircle2, 
  Zap, 
  Code2, 
  Layers,
  GraduationCap,
  CreditCard,
  MapPin
} from "lucide-react";

export default function ApiTesterView({ rules, masterKillSwitch }) {
  const [email, setEmail] = useState("osman@diu.edu.bd");
  const [paymentMethod, setPaymentMethod] = useState("bkash");
  const [campus, setCampus] = useState("Daffodil Smart City (DSC)");
  const [cartTotal, setCartTotal] = useState(850);
  const [response, setResponse] = useState(null);
  const [latency, setLatency] = useState(16);

  const handleTestApi = () => {
    const startTime = performance.now();
    const cleanEmail = (email || "").trim().toLowerCase();

    const matchedRules = [];
    let totalDiscountPct = 0;
    const perksAwarded = [];

    if (masterKillSwitch) {
      rules.filter(r => r.enabled).forEach(rule => {
        let match = false;

        if (rule.attribute === "email") {
          if (rule.operator === "ends_with") {
            match = cleanEmail.endsWith(rule.value.toLowerCase());
          } else if (rule.operator === "equals") {
            match = cleanEmail === rule.value.toLowerCase();
          } else if (rule.operator === "contains") {
            match = cleanEmail.includes(rule.value.toLowerCase());
          }
        } else if (rule.attribute === "gateway") {
          const gateways = rule.value.toLowerCase().split(",").map(g => g.trim());
          match = gateways.includes(paymentMethod.toLowerCase());
        } else if (rule.attribute === "campus") {
          match = campus.toLowerCase().includes(rule.value.toLowerCase());
        } else if (rule.attribute === "cart_total") {
          match = cartTotal >= Number(rule.value);
        } else if (rule.attribute === "time") {
          // Assume current evening hour 22
          match = 22 >= Number(rule.value);
        }

        if (match) {
          matchedRules.push({
            ruleId: rule.id,
            name: rule.name,
            attribute: rule.attribute,
            discountGranted: rule.discountPct || 0,
            perk: rule.perk
          });

          if (rule.discountPct) {
            totalDiscountPct += rule.discountPct;
          }
          if (rule.perk) {
            perksAwarded.push(rule.perk);
          }
        }
      });
    }

    const discountAmount = Math.round((cartTotal * totalDiscountPct) / 100);
    const finalAmount = Math.max(0, cartTotal - discountAmount);

    const execTime = Math.round((performance.now() - startTime) * 1000) || 16;
    setLatency(execTime);

    setResponse({
      status: "success",
      engine: "FlagShip Cloud Engine v2.0",
      timestamp: new Date().toISOString(),
      evaluationMetrics: {
        latencyMicros: execTime,
        p99Compliant: execTime < 50,
        cacheMode: "IN_MEMORY_ATOMIC_SNAPSHOT",
      },
      clientContext: {
        email: cleanEmail,
        paymentGateway: paymentMethod,
        campus: campus,
        cartSubtotal: cartTotal,
      },
      flagDecisions: {
        masterKillSwitchActive: masterKillSwitch,
        matchedRulesCount: matchedRules.length,
        matchedRulesList: matchedRules,
        perksUnlocked: perksAwarded,
        pricingSummary: {
          subtotal: cartTotal,
          totalDiscountPct: totalDiscountPct,
          totalSavings: discountAmount,
          netPayable: finalAmount,
        }
      }
    });
  };

  const setPresetDiu = () => {
    setEmail("osman@diu.edu.bd");
    setPaymentMethod("bkash");
    setCampus("Daffodil Smart City (DSC)");
    setCartTotal(850);
  };

  const setPresetGuest = () => {
    setEmail("guest.customer@gmail.com");
    setPaymentMethod("cash_on_delivery");
    setCampus("Dhanmondi Campus");
    setCartTotal(420);
  };

  return (
    <div className="space-y-6">
      
      {/* Intro Header */}
      <div className="bg-white p-5 rounded-2xl border border-sky-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Interactive REST API Live Simulator
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Test custom &amp; preset rules live. Connected WordPress stores receive this exact JSON format in &lt; 50 µs.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={setPresetDiu}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition-all flex items-center space-x-1"
          >
            <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
            <span>Preset: DIU Student (bKash)</span>
          </button>

          <button
            onClick={setPresetGuest}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all"
          >
            <span>Preset: Regular Guest (Cash)</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left Form (5 cols) */}
        <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-sky-100 shadow-xs space-y-4">
          <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400">
            Client Request Simulator
          </h3>

          <div className="space-y-3 text-xs">
            
            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Customer Email:</label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. student@diu.edu.bd"
                className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono focus:outline-hidden focus:border-sky-500"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Payment Gateway:</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-sky-500 font-medium"
              >
                <option value="bkash">bKash (Digital Gateway — 10% Bonus)</option>
                <option value="nagad">Nagad (Digital Gateway — 10% Bonus)</option>
                <option value="rocket">Rocket (Digital Gateway — 10% Bonus)</option>
                <option value="card">Visa / Mastercard (Digital Gateway — 10% Bonus)</option>
                <option value="cash_on_delivery">Manual Cash on Delivery (COD — 0% Bonus)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Campus Branch:</label>
              <select
                value={campus}
                onChange={(e) => setCampus(e.target.value)}
                className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-sky-500 font-medium"
              >
                <option value="Daffodil Smart City (DSC)">Daffodil Smart City (DSC - Ashulia)</option>
                <option value="Dhanmondi Campus">Dhanmondi Campus (Sobhanbag)</option>
                <option value="Banani Campus">Banani Campus</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Cart Total (BDT ৳):</label>
              <input
                type="number"
                value={cartTotal}
                onChange={(e) => setCartTotal(Number(e.target.value))}
                min="50"
                step="50"
                className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono focus:outline-hidden focus:border-sky-500"
              />
            </div>

            <button
              onClick={handleTestApi}
              className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-2.5 rounded-xl text-xs shadow-md shadow-sky-600/20 transition-all flex items-center justify-center space-x-2 mt-2 active:scale-98"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Evaluate Live Against Active Rules</span>
            </button>

          </div>
        </div>

        {/* Right JSON Output (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900 text-slate-200 rounded-2xl p-5 shadow-md flex flex-col justify-between font-mono text-xs">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-slate-400 text-[11px]">
              <span className="flex items-center text-sky-400 font-bold">
                <Code2 className="w-4 h-4 mr-1.5" />
                Live JSON Evaluation Response (200 OK)
              </span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 font-mono text-[10px] border border-emerald-500/30">
                Latency: {latency} µs (&lt; 50 µs QA1)
              </span>
            </div>

            <div className="mt-3 overflow-x-auto max-h-96 pr-2">
              {response ? (
                <pre className="text-sky-200 leading-relaxed text-[11px]">
                  {JSON.stringify(response, null, 2)}
                </pre>
              ) : (
                <div className="py-16 text-center text-slate-500 space-y-2">
                  <Terminal className="w-8 h-8 mx-auto stroke-1 text-slate-600" />
                  <p>Click "Evaluate Live Against Active Rules" to test.</p>
                </div>
              )}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 text-[10px] text-slate-500 flex items-center justify-between">
            <span>GET /api/v1/flags/evaluate</span>
            <span className="text-emerald-400">Active Rules: {rules.filter(r => r.enabled).length} Evaluated</span>
          </div>
        </div>

      </div>

    </div>
  );
}
