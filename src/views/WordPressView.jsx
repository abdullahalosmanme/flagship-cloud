import React, { useState } from "react";
import { 
  Download, 
  Copy, 
  Check, 
  Layers, 
  ExternalLink, 
  ShieldCheck, 
  Key, 
  Cpu, 
  Globe 
} from "lucide-react";

export default function WordPressView() {
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const apiKey = "flg_sec_diu_smart_canteen_2026";
  const apiUrl = "https://flagship-cloud.vercel.app/api/v1/evaluate";

  const handleCopyKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(apiUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <h2 className="text-base font-bold text-slate-900">
              WordPress WooCommerce Integration Hub
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Connect any live WordPress WooCommerce store to FlagShip using our pre-built custom plugin.
          </p>
        </div>

        <a
          href="/flagship-engine.zip"
          download
          className="inline-flex items-center space-x-2 px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold shadow-md shadow-sky-600/20 transition-all self-start md:self-auto active:scale-95"
        >
          <Download className="w-4 h-4" />
          <span>Download WordPress Plugin (.zip)</span>
        </a>
      </div>

      {/* Credentials Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        
        {/* API URL */}
        <div className="bg-white p-5 rounded-2xl border border-sky-100 shadow-xs space-y-2">
          <label className="text-xs font-semibold text-slate-600 flex items-center">
            <Globe className="w-3.5 h-3.5 mr-1 text-slate-400" />
            REST API Endpoint URL
          </label>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              readOnly
              value={apiUrl}
              className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono text-slate-700 select-all"
            />
            <button
              onClick={handleCopyUrl}
              className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors shrink-0"
              title="Copy URL"
            >
              {copiedUrl ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <p className="text-[11px] text-slate-400">
            Paste this URL into your WordPress <code className="text-slate-600">Settings &rarr; FlagShip Engine</code>.
          </p>
        </div>

        {/* API Key */}
        <div className="bg-white p-5 rounded-2xl border border-sky-100 shadow-xs space-y-2">
          <label className="text-xs font-semibold text-slate-600 flex items-center">
            <Key className="w-3.5 h-3.5 mr-1 text-slate-400" />
            FlagShip Secret API Key
          </label>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              readOnly
              value={apiKey}
              className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono text-slate-700 select-all"
            />
            <button
              onClick={handleCopyKey}
              className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors shrink-0"
              title="Copy API Key"
            >
              {copiedKey ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <p className="text-[11px] text-slate-400">
            Authorizes your WordPress site to pull real-time student and gateway discounts.
          </p>
        </div>

      </div>

      {/* 3 Step Installation Flow */}
      <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-xs space-y-4">
        <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400">
          How to Setup in Your WordPress Store (3 Steps):
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-800 font-bold text-xs flex items-center justify-center">
              1
            </span>
            <h4 className="font-bold text-xs text-slate-900 mt-2">Upload Plugin</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              In WordPress admin, navigate to <strong className="text-slate-800">Plugins &rarr; Add New &rarr; Upload Plugin</strong> and upload the downloaded <code className="bg-slate-200 px-1 rounded">flagship-engine.zip</code>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-800 font-bold text-xs flex items-center justify-center">
              2
            </span>
            <h4 className="font-bold text-xs text-slate-900 mt-2">Enter API Key</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Open <strong className="text-slate-800">Settings &rarr; FlagShip Engine ⚡</strong> and paste the API Endpoint and Secret Key provided above.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center">
              3
            </span>
            <h4 className="font-bold text-xs text-slate-900 mt-2">Live Automatic Perks</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Your WooCommerce cart now checks DIU emails and bKash/Nagad selections, applying dynamic discounts without manual coupons!
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
