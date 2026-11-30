import React from "react";
import { Store, Radio, MapPin, Shield, Zap } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-sky-100 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Student Info */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-sky-500/20">
              <Store className="w-5 h-5 fill-white/20" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-lg text-slate-900 tracking-tight">SmartShop POS ⚡</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 border border-sky-200">
                  Feature-Flag Powered
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Abdullah Al Osman • ID: 0242310005101460 • DIU SWE Dept
              </p>
            </div>
          </div>

          {/* Right Status */}
          <div className="flex items-center space-x-3">
            <div className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-600 text-xs font-semibold">
              <MapPin className="w-3.5 h-3.5 text-sky-600" />
              <span>DSC Ashulia Campus Branch</span>
            </div>

            <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping mr-0.5" />
              <Radio className="w-3.5 h-3.5 text-emerald-600" />
              <span>In-Memory Sync (&lt; 20 µs)</span>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
