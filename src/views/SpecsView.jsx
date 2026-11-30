import React from "react";
import { Cpu, Layers, ShieldCheck, CheckCircle2, Server, Terminal } from "lucide-react";

export default function SpecsView() {
  const patterns = [
    {
      name: "Chain of Responsibility",
      location: "EvaluationEngine.java",
      desc: "Controls strict 5-stage evaluation order: 1. Kill Switch &rarr; 2. Whitelist &rarr; 3. DIU Email Segment &rarr; 4. Murmur3 Rollout &rarr; 5. Default.",
    },
    {
      name: "Strategy Pattern",
      location: "RuleOperatorStrategy.java",
      desc: "Decouples comparison operators (ends_with, equals, regex) and deterministic hashing algorithms into swappable strategies.",
    },
    {
      name: "Composite + Visitor",
      location: "RuleTreeVisitor.java",
      desc: "Models nested boolean condition trees ((DIU_STUDENT AND CAMPUS_DSC) OR VIP) for clean AST evaluation.",
    },
    {
      name: "Observer Pattern",
      location: "SseEventListener.java",
      desc: "Listens to Server-Sent Events (SSE). Pushes live flag changes to all connected apps in under 5 seconds (FR5).",
    },
    {
      name: "Proxy / Decorator (AOP)",
      location: "FeatureFlagAspect.java",
      desc: "Intercepts Spring Boot methods annotated with @RequireFeature and conditionally executes fallback methods if disabled.",
    },
    {
      name: "Command Pattern",
      location: "ChangeCommand.java",
      desc: "Encapsulates every flag toggle into an undoable command object, providing 1-click rollback history (FR7).",
    },
    {
      name: "Builder Pattern",
      location: "EvaluationContext.java",
      desc: "Constructs immutable student evaluation payloads (email, ID, campus, gateway, cart total) fluently.",
    },
    {
      name: "Reasoned Singleton",
      location: "SnapshotCacheStore.java",
      desc: "Thread-safe in-memory AtomicReference ensuring local evaluations execute in < 50 µs without database roundtrips.",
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
          CAP Theorem Architecture Decision (AP vs CP)
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          FlagShip strictly adopts an <strong>AP (Availability &amp; Partition Tolerance)</strong> architecture over CP. 
          Synchronous RPC calls on every user request risk bringing down WordPress or consumer apps if the flag server ever experiences downtime. 
          Instead, rules are distributed via local in-memory snapshots and cached locally. Even if the server stops, client stores continue serving accurate last-known values with zero downtime (QA2).
        </p>
      </div>

    </div>
  );
}
