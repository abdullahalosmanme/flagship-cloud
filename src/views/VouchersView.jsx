import React, { useState } from "react";
import { 
  Ticket, 
  Plus, 
  Copy, 
  Check, 
  Mail, 
  Send, 
  Trash2, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  Search,
  X,
  ExternalLink
} from "lucide-react";

export default function VouchersView({ vouchers = [], setVouchers }) {
  const [copiedCode, setCopiedCode] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVoucherForEmail, setSelectedVoucherForEmail] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const [newVoucher, setNewVoucher] = useState({
    code: "SAVE" + Math.floor(100 + Math.random() * 900),
    discountAmount: 150,
    minBasket: 800,
    customerEmail: "osman@diu.edu.bd",
    customerPhone: "01712-345678",
    expiryDays: 30,
    note: "৳1,000+ Supermarket Basket Reward",
  });

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const handleCreateVoucher = (e) => {
    e.preventDefault();
    const created = {
      id: "vouch-" + Date.now(),
      code: newVoucher.code.toUpperCase().trim(),
      discountAmount: Number(newVoucher.discountAmount) || 100,
      minBasket: Number(newVoucher.minBasket) || 500,
      customerEmail: newVoucher.customerEmail.trim(),
      customerPhone: newVoucher.customerPhone.trim(),
      status: "ACTIVE",
      createdAt: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      source: "Manual HQ Generation",
      note: newVoucher.note,
    };

    setVouchers([created, ...vouchers]);
    setIsCreateModalOpen(false);
  };

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to remove this voucher?")) {
      setVouchers((prev) => prev.filter((v) => v.id !== id));
    }
  };

  const filteredVouchers = vouchers.filter((v) => {
    const q = searchQuery.toLowerCase();
    return (
      v.code.toLowerCase().includes(q) ||
      (v.customerEmail && v.customerEmail.toLowerCase().includes(q)) ||
      (v.customerPhone && v.customerPhone.includes(q))
    );
  });

  return (
    <div className="space-y-6">
      
      {/* Top Header Card */}
      <div className="bg-white rounded-2xl border border-sky-100 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-black text-slate-900">Coupons &amp; Email Vouchers</h1>
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
              {vouchers.filter((v) => v.status === "ACTIVE").length} Active Codes
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Automated customer reward vouchers generated when shopping over ৳1,000 at POS registers. Dispatched automatically via email for repeat store visits.
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20 transition-all flex items-center space-x-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Create Custom Voucher</span>
        </button>
      </div>

      {/* Search and Summary */}
      <div className="bg-white rounded-2xl border border-sky-100 p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by voucher code (e.g. DIU-SAVE), customer email or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:border-sky-500 font-medium"
          />
        </div>
        <div className="text-xs text-slate-500 font-medium">
          Showing <span className="font-bold text-slate-800">{filteredVouchers.length}</span> reward vouchers
        </div>
      </div>

      {/* Vouchers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredVouchers.map((v) => {
          const isActive = v.status === "ACTIVE";
          return (
            <div
              key={v.id}
              className={`rounded-2xl border p-5 relative overflow-hidden transition-all bg-white shadow-xs ${
                isActive ? "border-sky-200 hover:border-sky-400 hover:shadow-md" : "border-slate-200 opacity-60"
              }`}
            >
              {/* Top Row: Code & Copy */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                    isActive ? "bg-amber-50 text-amber-600" : "bg-slate-100 text-slate-500"
                  }`}>
                    <Ticket className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-mono font-black text-sm text-slate-900 tracking-wider">
                      {v.code}
                    </span>
                    <p className="text-[10px] text-slate-400">Created {v.createdAt}</p>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy(v.code)}
                  className={`p-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1 ${
                    copiedCode === v.code
                      ? "bg-emerald-500 text-white"
                      : "bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-sky-700"
                  }`}
                  title="Copy Code to Clipboard"
                >
                  {copiedCode === v.code ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span className="text-[10px]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="text-[10px]">Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Value & Discount */}
              <div className="bg-gradient-to-r from-sky-50/70 to-blue-50/40 rounded-xl p-3 mb-3 border border-sky-100">
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-black text-sky-800 tracking-tight">৳{v.discountAmount} OFF</span>
                  <span className="text-[10px] font-bold text-slate-500">Min. Spend ৳{v.minBasket}</span>
                </div>
                <p className="text-[11px] text-slate-600 mt-0.5 line-clamp-1">{v.note}</p>
              </div>

              {/* Customer Info */}
              <div className="space-y-1 text-xs mb-4">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">Recipient Email:</span>
                  <span className="font-bold text-slate-800 truncate max-w-[170px]">{v.customerEmail}</span>
                </div>
                {v.customerPhone && (
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Phone:</span>
                    <span className="font-mono text-slate-600">{v.customerPhone}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">Trigger:</span>
                  <span className="font-medium text-emerald-700">{v.source || "৳1,000+ Auto Reward"}</span>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  isActive ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"
                }`}>
                  {isActive ? "ACTIVE VOUCHER" : "REDEEMED"}
                </span>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => setSelectedVoucherForEmail(v)}
                    className="p-1.5 text-sky-600 hover:bg-sky-50 rounded-lg transition-colors flex items-center text-[11px] font-bold space-x-1"
                    title="View Sent Email"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>View Email</span>
                  </button>

                  <button
                    onClick={() => handleDelete(v.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {filteredVouchers.length === 0 && (
        <div className="bg-white rounded-2xl border border-sky-100 p-12 text-center text-slate-400">
          <Ticket className="w-12 h-12 mx-auto mb-3 opacity-40 text-amber-500" />
          <p className="text-sm font-bold text-slate-700">No vouchers found</p>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            When customers make orders over ৳1,000 at the POS register, automated reward vouchers will appear here.
          </p>
        </div>
      )}

      {/* Modal: Simulated Sent Customer Email Preview */}
      {selectedVoucherForEmail && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-sky-100 animate-in fade-in zoom-in-95 duration-150">
            
            {/* Modal Header */}
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-sky-400" />
                <span className="text-xs font-bold">Simulated Automated Email Dispatch</span>
              </div>
              <button
                onClick={() => setSelectedVoucherForEmail(null)}
                className="p-1 text-slate-400 hover:text-white rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Email Body */}
            <div className="p-6 bg-[#F8FAFC] space-y-4 text-xs">
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1.5">
                <div><span className="text-slate-400 font-bold">To:</span> <span className="font-mono text-slate-800">{selectedVoucherForEmail.customerEmail}</span></div>
                <div><span className="text-slate-400 font-bold">Subject:</span> <span className="font-bold text-slate-900">🎁 Your ৳{selectedVoucherForEmail.discountAmount} Reward Voucher from SmartShop Superstore!</span></div>
                <div><span className="text-slate-400 font-bold">Sender:</span> <span className="text-sky-700 font-medium">rewards@smartshop.diu.edu.bd</span></div>
              </div>

              {/* Email Content Visual */}
              <div className="bg-white p-6 rounded-2xl border border-sky-100 text-center space-y-3 shadow-xs">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 text-white mx-auto flex items-center justify-center font-bold text-lg shadow-md shadow-sky-500/20">
                  🎁
                </div>
                <h3 className="text-base font-black text-slate-900">Thank you for your ৳1,000+ purchase!</h3>
                <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                  As our valued customer, here is an exclusive <strong>৳{selectedVoucherForEmail.discountAmount} discount voucher</strong> for your next visit at the DIU Ashulia Smart Campus Superstore.
                </p>

                <div className="bg-sky-50 border-2 border-dashed border-sky-300 rounded-xl p-4 my-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-sky-700">Your Exclusive Voucher Code</p>
                  <p className="font-mono text-2xl font-black text-sky-900 tracking-widest mt-1">
                    {selectedVoucherForEmail.code}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-1">Show this code at the cashier counter or enter it during checkout</p>
                </div>

                <div className="text-[11px] text-slate-400">
                  Valid for 30 days • Min purchase ৳{selectedVoucherForEmail.minBasket}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setSelectedVoucherForEmail(null)}
                  className="px-5 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs"
                >
                  Close Email Preview
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* Modal: Create Custom Voucher */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-sky-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-extrabold text-slate-900">Create New Promotion Voucher</h3>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateVoucher} className="space-y-4 pt-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Voucher Code *</label>
                <input
                  type="text"
                  required
                  value={newVoucher.code}
                  onChange={(e) => setNewVoucher({ ...newVoucher, code: e.target.value.toUpperCase() })}
                  className="w-full px-3 py-2 text-xs font-mono font-bold rounded-xl border border-slate-200 focus:outline-hidden focus:border-sky-500 uppercase"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Discount (৳ BDT) *</label>
                  <input
                    type="number"
                    required
                    value={newVoucher.discountAmount}
                    onChange={(e) => setNewVoucher({ ...newVoucher, discountAmount: e.target.value })}
                    className="w-full px-3 py-2 text-xs font-bold rounded-xl border border-slate-200 focus:outline-hidden focus:border-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Min Basket (৳) *</label>
                  <input
                    type="number"
                    required
                    value={newVoucher.minBasket}
                    onChange={(e) => setNewVoucher({ ...newVoucher, minBasket: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:border-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Recipient Customer Email</label>
                <input
                  type="email"
                  value={newVoucher.customerEmail}
                  onChange={(e) => setNewVoucher({ ...newVoucher, customerEmail: e.target.value })}
                  placeholder="student@diu.edu.bd"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Customer Phone Number</label>
                <input
                  type="text"
                  value={newVoucher.customerPhone}
                  onChange={(e) => setNewVoucher({ ...newVoucher, customerPhone: e.target.value })}
                  placeholder="01712-345678"
                  className="w-full px-3 py-2 text-xs font-mono rounded-xl border border-slate-200 focus:outline-hidden focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Perk / Description Note</label>
                <input
                  type="text"
                  value={newVoucher.note}
                  onChange={(e) => setNewVoucher({ ...newVoucher, note: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:border-sky-500"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-700 text-white shadow-md shadow-sky-600/20"
                >
                  Generate Voucher
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}