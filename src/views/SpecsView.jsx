import React from "react";
import { Cpu, Layers, ShieldCheck, CheckCircle2, Server, Terminal, Store } from "lucide-react";

export default function SpecsView() {
  const patterns = [
    {
      name: "Chain of Responsibility Pattern",
      location: "PosEvaluationPipeline.java",
      desc: "Controls strict 5-stage retail checkout order (FR2): 1. Master Kill Switch &rarr; 2. VIP Whitelist &rarr; 3. DIU Student Segment &rarr; 4. bKash/Nagad POS Gateway &rarr; 5. Standard Retail Price.",
    },
    {
      name: "Strategy Pattern (Discount & Hashing)",
      location: "PromotionStrategy.java",
      desc: "Decouples comparison operators (ends_with, equals, greater_than_or_equal) and deterministic customer loyalty hashing (MurmurHash3) into pluggable strategies.",
    },
    {
      name: "Composite + Visitor Pattern",
      location: "RuleTreeVisitor.java",
      desc: "Models complex nested promotional rules (e.g. (STUDENT AND DSC_CAMPUS) OR BILL > ৳1000) as an AST composite tree, evaluated cleanly via Visitor.",
    },
    {
      name: "Observer Pattern (Live POS Broadcast)",
      location: "SseEventListener.java",
      desc: "Subscribes each POS register to central Server-Sent Events (SSE). HQ promotion changes propagate to all checkout counters in < 5 seconds (FR5 / QA3).",
    },
    {
      name: "Proxy / Decorator (Spring Boot AOP)",
      location: "FeatureFlagAspect.java",
      desc: "Guards billing methods via @RequireFeature annotations. Intercepts item scan calculations and conditionally delegates to fallbacks if offline.",
    },
    {
      name: "Command Pattern (1-Click Rollback)",
      location: "PromotionCommand.java",
      desc: "Encapsulates every promotional change into an executable and undoable command object, supporting 1-click promotion rollbacks with full diff audit (FR7).",
    },
    {
      name: "Builder Pattern",
      location: "PosBillingContext.java",
      desc: "Constructs immutable customer billing payloads (student ID, email, payment gateway, cart subtotal) cleanly via fluent method chaining.",
    },
    {
      name: "Reasoned Singleton (In-Memory Cache)",
      location: "SnapshotCacheStore.java",
      desc: "Managed thread-safe singleton AtomicReference cache. Ensures every cashier barcode scan calculates discounts in < 50 µs without database roundtrips (QA1).",
    },
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-sky-100 shadow-xs">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 bg-sky-50 text-sky-600 rounded-xl">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Academic Architecture &amp; Design Patterns Specification
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Course: Software Architecture &amp; Design | Daffodil International University (DIU)
            </p>
          </div>
        </div>
      </div>

      {/* Design Patterns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {patterns.map((p, idx) => (
          <div
            key={idx}
            className="p-4 bg-white rounded-2xl border border-sky-100 shadow-xs hover:border-sky-300 transition-all space-y-2"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-xs text-slate-900 flex items-center">
                <span className="w-2 h-2 rounded-full bg-sky-600 mr-2" />
                {p.name}
              </h3>
              <span className="text-[10px] font-mono text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                {p.location}
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>

      {/* CAP Theorem Card */}
      <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-xs space-y-3">
        <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400 flex items-center">
          <Server className="w-4 h-4 mr-1.5 text-sky-600" />
          CAP Theorem Architectural Analysis: Why Super Shop POS Requires AP Architecture
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          In high-volume supermarket point-of-sale environments (e.g. Shwapno, Meena Bazar, or DIU Campus Superstore), <strong>Availability (A)</strong> is non-negotiable. 
          If a central server or network connection fails during peak hours, cash registers cannot freeze or halt billing. 
          FlagShip deploys an <strong>AP (Availability &amp; Partition Tolerance)</strong> architecture where each cash register operates off a thread-safe local in-memory snapshot. Even with the flag server offline for 30 minutes, POS billing continues uninterrupted with zero exceptions (QA2).
        </p>
      </div>

    </div>
  );
}
