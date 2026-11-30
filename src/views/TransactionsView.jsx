import React, { useState } from "react";
import { 
  Receipt, 
  Search, 
  ShoppingBag, 
  Printer, 
  Filter, 
  CheckCircle2, 
  Calendar, 
  User, 
  Phone, 
  Mail, 
  CreditCard, 
  ArrowUpRight,
  ExternalLink,
  X,
  Store,
  Ticket
} from "lucide-react";

export default function TransactionsView({ transactions = [], storeSettings = {} }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("ALL");
  const [selectedTxForReceipt, setSelectedTxForReceipt] = useState(null);

  const filtered = transactions.filter((tx) => {
    const q = searchQuery.toLowerCase();
    const matchSearch = 
      tx.id.toLowerCase().includes(q) ||
      (tx.customerName && tx.customerName.toLowerCase().includes(q)) ||
      (tx.customerPhone && tx.customerPhone.includes(q)) ||
      (tx.customerEmail && tx.customerEmail.toLowerCase().includes(q)) ||
      (tx.trxId && tx.trxId.toLowerCase().includes(q));

    const matchMethod = selectedMethod === "ALL" || tx.paymentMethod.toLowerCase() === selectedMethod.toLowerCase();
    return matchSearch && matchMethod;
  });

  const totalRevenue = transactions.reduce((acc, tx) => acc + (tx.netPayable || 0), 0);
  const totalSavingsGiven = transactions.reduce((acc, tx) => acc + (tx.totalDiscount || 0), 0);

  return (
    <div className="space-y-6">
      
      {/* Top Header Card */}
      <div className="bg-white rounded-2xl border border-sky-100 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-black text-slate-900">POS Sales &amp; Transactions History</h1>
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              {transactions.length} Orders Logged
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Real-time audit log of all completed cash register sales, bKash / Nagad QR transactions, customer discounts, and thermal receipts.
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Gross Sales</p>
            <p className="text-lg font-black text-slate-900 font-mono">৳{totalRevenue}</p>
          </div>
          <div className="h-8 w-px bg-slate-200" />
          <div className="text-right">
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Rebates Given</p>
            <p className="text-lg font-black text-emerald-600 font-mono">৳{totalSavingsGiven}</p>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl border border-sky-100 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by Transaction ID, Customer Name, Phone, Email or TrxID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:border-sky-500 font-medium"
          />
        </div>

        <div className="flex space-x-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {["ALL", "bKash", "Nagad", "Rocket", "Cash"].map((m) => (
            <button
              key={m}
              onClick={() => setSelectedMethod(m)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                selectedMethod === m
                  ? "bg-sky-600 text-white shadow-xs"
                  : "bg-slate-50 text-slate-600 hover:bg-sky-50 hover:text-sky-700"
              }`}
            >
              {m === "ALL" ? "All Methods" : m}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-2xl border border-sky-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-sky-100 text-[11px] font-black uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4">Order ID &amp; Time</th>
                <th className="py-3.5 px-4">Customer Details</th>
                <th className="py-3.5 px-4">Purchased Items</th>
                <th className="py-3.5 px-4">Payment &amp; TrxID</th>
                <th className="py-3.5 px-4 text-right">Discounts</th>
                <th className="py-3.5 px-4 text-right">Net Paid</th>
                <th className="py-3.5 px-4 text-center">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((tx) => (
                <tr key={tx.id} className="hover:bg-sky-50/40 transition-colors">
                  
                  {/* ID & Time */}
                  <td className="py-3.5 px-4">
                    <span className="font-mono font-black text-slate-900 block">{tx.id}</span>
                    <span className="text-[10px] text-slate-400 flex items-center mt-0.5">
                      <Calendar className="w-3 h-3 mr-1" />
                      {tx.timestamp}
                    </span>
                  </td>

                  {/* Customer */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center space-x-1.5 font-bold text-slate-800">
                      <span>{tx.customerName}</span>
                      {tx.customerEmail && tx.customerEmail.includes("diu.edu.bd") && (
                        <span className="text-[9px] font-bold px-1.5 py-0.2 bg-emerald-100 text-emerald-800 rounded">
                          DIU
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                      {tx.customerPhone} • {tx.customerEmail}
                    </div>
                  </td>

                  {/* Items Summary */}
                  <td className="py-3.5 px-4 max-w-xs">
                    <p className="text-[11px] text-slate-700 font-medium line-clamp-1">
                      {tx.itemsSummary || (tx.items && tx.items.map(i => `${i.name} (x${i.qty})`).join(", "))}
                    </p>
                    <span className="text-[10px] text-slate-400 font-mono">
                      Subtotal: ৳{tx.subtotal}
                    </span>
                  </td>

                  {/* Payment */}
                  <td className="py-3.5 px-4">
                    <span className={`inline-block px-2 py-0.5 rounded font-mono font-bold text-[10px] uppercase ${
                      tx.paymentMethod === "bkash" ? "bg-pink-100 text-pink-700" :
                      tx.paymentMethod === "nagad" ? "bg-orange-100 text-orange-700" :
                      tx.paymentMethod === "rocket" ? "bg-purple-100 text-purple-700" :
                      "bg-slate-100 text-slate-700"
                    }`}>
                      {tx.paymentMethod}
                    </span>
                    {tx.trxId && (
                      <div className="text-[10px] font-mono text-slate-500 mt-0.5">
                        Trx: {tx.trxId}
                      </div>
                    )}
                  </td>

                  {/* Discounts */}
                  <td className="py-3.5 px-4 text-right">
                    {tx.totalDiscount > 0 ? (
                      <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded text-[11px]">
                        -৳{tx.totalDiscount}
                      </span>
                    ) : (
                      <span className="text-slate-400 text-[11px]">৳0</span>
                    )}
                  </td>

                  {/* Net Paid */}
                  <td className="py-3.5 px-4 text-right font-black text-slate-900 font-mono text-sm">
                    ৳{tx.netPayable}
                  </td>

                  {/* Receipt Action */}
                  <td className="py-3.5 px-4 text-center">
                    <button
                      onClick={() => setSelectedTxForReceipt(tx)}
                      className="p-1.5 rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-600 hover:text-white transition-all font-bold text-[11px] inline-flex items-center space-x-1"
                      title="View & Print Invoice"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Receipt</span>
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="p-12 text-center text-slate-400 space-y-2">
            <Receipt className="w-10 h-10 mx-auto stroke-1 text-slate-300" />
            <p className="text-sm font-bold text-slate-600">No transactions match your search</p>
            <p className="text-xs text-slate-400">Complete sales at the POS Cash Register to see them logged here.</p>
          </div>
        )}
      </div>

      {/* Historical Thermal Receipt Modal */}
      {selectedTxForReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-fade-in">
          <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden border border-slate-200 text-xs">
            
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Receipt className="w-4 h-4 text-sky-400" />
                <span className="font-bold text-xs">Receipt: {selectedTxForReceipt.id}</span>
              </div>
              <button
                onClick={() => setSelectedTxForReceipt(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 bg-[#FAFAFA] font-mono text-[11px] text-slate-800 space-y-3 max-h-[460px] overflow-y-auto">
              <div className="text-center space-y-1">
                <h3 className="font-black text-sm uppercase tracking-wider">
                  {storeSettings.storeName || "SmartShop Superstore"}
                </h3>
                <p className="text-[10px] text-slate-500">{storeSettings.branch || "DIU Ashulia Campus"}</p>
                <p className="text-[9px] text-slate-400 pt-1">
                  Order Date: {selectedTxForReceipt.timestamp}
                </p>
              </div>

              <div className="border-t border-b border-dashed border-slate-300 py-1.5 space-y-0.5 text-[10px]">
                <div className="flex justify-between">
                  <span className="text-slate-500">Customer:</span>
                  <span className="font-bold">{selectedTxForReceipt.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Phone:</span>
                  <span>{selectedTxForReceipt.customerPhone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Email:</span>
                  <span>{selectedTxForReceipt.customerEmail}</span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-bold border-b border-slate-200 pb-1 text-[10px]">
                  <span>Item Description</span>
                  <span>Total</span>
                </div>
                {selectedTxForReceipt.items && selectedTxForReceipt.items.map((i, idx) => (
                  <div key={idx} className="flex justify-between text-[10px]">
                    <span className="truncate max-w-[160px]">{i.name} (x{i.qty})</span>
                    <span>৳{i.price * i.qty}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-dashed border-slate-300 pt-2 space-y-1 text-[10px]">
                <div className="flex justify-between">
                  <span>Gross Subtotal:</span>
                  <span>৳{selectedTxForReceipt.subtotal}</span>
                </div>
                {selectedTxForReceipt.totalDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Total Discount Saved:</span>
                    <span>-৳{selectedTxForReceipt.totalDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs font-black pt-1 border-t border-slate-300 text-slate-900">
                  <span>NET TOTAL PAID:</span>
                  <span>৳{selectedTxForReceipt.netPayable} BDT</span>
                </div>
                <div className="flex justify-between text-[10px] text-slate-500 pt-1">
                  <span>Paid Via:</span>
                  <span className="font-bold uppercase">{selectedTxForReceipt.paymentMethod}</span>
                </div>
                {selectedTxForReceipt.trxId && (
                  <div className="flex justify-between text-[10px] text-slate-500">
                    <span>TrxID:</span>
                    <span className="font-bold">{selectedTxForReceipt.trxId}</span>
                  </div>
                )}
              </div>

              <div className="text-center pt-2 space-y-1 border-t border-dashed border-slate-300">
                <div className="tracking-widest font-black text-sm">
                  ||| | ||||| || |||| |||
                </div>
                <p className="text-[9px] text-slate-400">
                  OFFICIAL SUPERMARKET TAX INVOICE
                </p>
              </div>
            </div>

            <div className="p-4 bg-white border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => setSelectedTxForReceipt(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center space-x-1.5 shadow-md"
              >
                <Printer className="w-4 h-4" />
                <span>Print Copy</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}