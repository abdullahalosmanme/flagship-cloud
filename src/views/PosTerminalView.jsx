import React, { useState } from "react";
import { initialPosProducts } from "../data/posProducts";
import { 
  ShoppingBag, 
  Search, 
  Trash2, 
  Plus, 
  Minus, 
  Printer, 
  Sparkles, 
  CheckCircle2, 
  CreditCard, 
  GraduationCap, 
  Barcode, 
  Receipt,
  X,
  Store,
  QrCode,
  Smartphone,
  ArrowRight,
  ShieldCheck,
  Zap
} from "lucide-react";

export default function PosTerminalView({ 
  products = initialPosProducts, 
  rules = [], 
  masterKillSwitch = true, 
  storeSettings = {
    storeName: "SmartShop Superstore",
    branch: "DIU Ashulia Smart Campus",
    vatPct: 5,
    currency: "৳",
    bkashNumber: "01700-123456",
    nagadNumber: "01800-654321",
    rocketNumber: "01900-789012"
  } 
}) {
  const productList = products && products.length > 0 ? products : initialPosProducts;
  const [cart, setCart] = useState([
    { ...productList[0], qty: 2 },
    { ...productList[3], qty: 1 }
  ]);
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Customer identity
  const [customerEmail, setCustomerEmail] = useState("osman@diu.edu.bd");
  const [customerId, setCustomerId] = useState("0242310005101460");
  const [paymentMethod, setPaymentMethod] = useState("bkash");

  // Modals state
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [isCustomerPortalOpen, setIsCustomerPortalOpen] = useState(false);
  const [customerTrxId, setCustomerTrxId] = useState("TRX" + Math.floor(100000 + Math.random() * 900000));
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Filter products
  const filteredProducts = productList.filter((p) => {
    const matchCat = selectedCategory === "ALL" || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.barcode.includes(searchQuery);
    return matchCat && matchSearch;
  });

  // Cart operations
  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.id === id) {
            const newQty = i.qty + delta;
            return newQty > 0 ? { ...i, qty: newQty } : null;
          }
          return i;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => setCart([]);

  // Calculate pricing & dynamic FlagShip rules
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const cleanEmail = (customerEmail || "").trim().toLowerCase();
  const isDiuStudent = cleanEmail.endsWith("@diu.edu.bd") || cleanEmail.endsWith("@daffodilvarsity.edu.bd");
  const isDigitalPayment = ["bkash", "nagad", "rocket", "card"].includes(paymentMethod.toLowerCase());

  let diuDiscountPct = 0;
  let digitalDiscountPct = 0;
  let basketDiscountAmount = 0;

  if (masterKillSwitch) {
    rules.filter((r) => r.enabled).forEach((rule) => {
      if (rule.attribute === "email" && isDiuStudent) {
        diuDiscountPct = rule.discountPct || 25;
      }
      if (rule.attribute === "gateway" && isDigitalPayment) {
        digitalDiscountPct = rule.discountPct || 10;
      }
      if (rule.attribute === "cart_total" && subtotal >= Number(rule.value)) {
        basketDiscountAmount = 100;
      }
    });
  }

  const diuDiscountAmount = Math.round((subtotal * diuDiscountPct) / 100);
  const digitalDiscountAmount = Math.round((subtotal * digitalDiscountPct) / 100);
  const totalSavings = diuDiscountAmount + digitalDiscountAmount + basketDiscountAmount;
  const netPayable = Math.max(0, subtotal - totalSavings);

  const handleCheckoutClick = () => {
    if (cart.length === 0) return;
    if (isDigitalPayment) {
      setIsQrModalOpen(true);
    } else {
      setIsReceiptOpen(true);
    }
  };

  const handleConfirmCustomerPayment = () => {
    setPaymentSuccess(true);
    setTimeout(() => {
      setPaymentSuccess(false);
      setIsCustomerPortalOpen(false);
      setIsQrModalOpen(false);
      setIsReceiptOpen(true);
    }, 1200);
  };

  // Gateway specifics
  const getGatewayMeta = () => {
    switch (paymentMethod) {
      case "bkash":
        return { name: "bKash Merchant", color: "bg-pink-600", text: "text-pink-600", num: storeSettings.bkashNumber, logo: "bKash" };
      case "nagad":
        return { name: "Nagad Sheba", color: "bg-orange-600", text: "text-orange-600", num: storeSettings.nagadNumber, logo: "Nagad" };
      case "rocket":
        return { name: "DBBL Rocket", color: "bg-purple-700", text: "text-purple-700", num: storeSettings.rocketNumber, logo: "Rocket" };
      default:
        return { name: "Visa / Mastercard POS", color: "bg-blue-600", text: "text-blue-600", num: "POS Terminal #01", logo: "Card" };
    }
  };

  const gatewayMeta = getGatewayMeta();

  return (
    <div className="space-y-6">
      
      {/* Top POS Action & Customer Bar */}
      <div className="bg-white p-4 rounded-2xl border border-sky-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold shadow-xs">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-base font-extrabold text-slate-900">
                {storeSettings.storeName}
              </h2>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                Register #01 Active
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {storeSettings.branchName} • Cashier: Register 01
            </p>
          </div>
        </div>

        {/* Quick Customer Switcher */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => {
              setCustomerEmail("osman@diu.edu.bd");
              setCustomerId("0242310005101460");
              setPaymentMethod("bkash");
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center space-x-1.5 ${
              isDiuStudent
                ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                : "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100"
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Scan DIU Student Card (25% OFF)</span>
          </button>

          <button
            onClick={() => {
              setCustomerEmail("guest@gmail.com");
              setCustomerId("WALK-IN-GUEST");
              setPaymentMethod("cash");
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              !isDiuStudent
                ? "bg-slate-700 text-white border-slate-700"
                : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200"
            }`}
          >
            <span>Walk-in Customer</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Products on Left (7 cols), Billing Tray on Right (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left Section: Catalog & Search (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          <div className="bg-white p-3.5 rounded-2xl border border-sky-100 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center space-x-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none py-0.5">
              {["ALL", "Pantry & Rice", "Snacks & Drinks", "Groceries", "Personal Care"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? "bg-sky-600 text-white shadow-xs"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {cat === "ALL" ? "All Items" : cat}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-56">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Scan Barcode / Search..."
                className="w-full text-xs pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-sky-500 font-mono"
              />
            </div>
          </div>

          {/* Product Items Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => addToCart(p)}
                className="bg-white p-3 rounded-2xl border border-sky-100 hover:border-sky-400 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group active:scale-98"
              >
                <div>
                  <div className="relative h-28 bg-slate-50 rounded-xl overflow-hidden mb-2">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <span className="absolute top-1.5 left-1.5 text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/90 font-bold text-slate-700 shadow-2xs">
                      #{p.barcode.slice(-4)}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-slate-800 line-clamp-2 leading-snug group-hover:text-sky-700">
                    {p.name}
                  </h4>
                </div>

                <div className="pt-2 mt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-sm font-extrabold text-slate-900">৳{p.price}</span>
                  <button className="w-6 h-6 rounded-lg bg-sky-50 text-sky-700 group-hover:bg-sky-600 group-hover:text-white flex items-center justify-center transition-colors">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Right Section: POS Register Invoice (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-sky-100 shadow-xs p-5 flex flex-col justify-between space-y-4">
            
            {/* Customer Details Box */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex items-center justify-between font-bold text-slate-800">
                <span className="flex items-center">
                  <GraduationCap className="w-4 h-4 mr-1 text-sky-600" />
                  Customer Loyalty / DIU ID:
                </span>
                {isDiuStudent ? (
                  <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                    DIU Student Verified 🎓
                  </span>
                ) : (
                  <span className="text-[10px] font-medium text-slate-500 bg-slate-200 px-2 py-0.5 rounded-full">
                    Regular Customer
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Student ID"
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value)}
                  className="px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono"
                />
                <input
                  type="email"
                  placeholder="Email (@diu.edu.bd)"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono"
                />
              </div>
            </div>

            {/* Scanned Items Table */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider pb-1 border-b border-slate-100">
                <span>Scanned Items ({cart.reduce((a, b) => a + b.qty, 0)})</span>
                <button
                  onClick={clearCart}
                  className="text-rose-500 hover:text-rose-700 capitalize font-medium text-[11px]"
                >
                  Clear All
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="py-10 text-center text-slate-400 space-y-2">
                  <Barcode className="w-8 h-8 mx-auto stroke-1 text-slate-300" />
                  <p className="text-xs">No items scanned on POS counter.</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100 max-h-52 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div key={item.id} className="py-2 flex items-center justify-between text-xs">
                      <div className="flex-1 pr-2">
                        <p className="font-bold text-slate-800 truncate">{item.name}</p>
                        <p className="text-[11px] text-slate-400">
                          ৳{item.price} × {item.qty} = <strong className="text-slate-700">৳{item.price * item.qty}</strong>
                        </p>
                      </div>

                      <div className="flex items-center space-x-1.5">
                        <button
                          onClick={() => updateQty(item.id, -1)}
                          className="w-5 h-5 rounded bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold text-slate-700"
                        >
                          -
                        </button>
                        <span className="font-mono font-bold w-5 text-center">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.id, 1)}
                          className="w-5 h-5 rounded bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold text-slate-700"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-1 text-slate-300 hover:text-rose-600 transition-colors ml-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
                <span>Select POS Payment Method:</span>
                {isDigitalPayment && (
                  <span className="text-[10px] text-sky-700 bg-sky-50 px-2 py-0.5 rounded font-extrabold flex items-center">
                    <QrCode className="w-3 h-3 mr-1" />
                    Dynamic QR Ready (10% Bonus)
                  </span>
                )}
              </label>

              <div className="grid grid-cols-4 gap-1.5 text-xs font-bold">
                {[
                  { id: "bkash", label: "bKash POS", color: "text-pink-600" },
                  { id: "nagad", label: "Nagad POS", color: "text-orange-600" },
                  { id: "rocket", label: "Rocket POS", color: "text-purple-600" },
                  { id: "cash", label: "Cash (COD)", color: "text-slate-700" },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setPaymentMethod(m.id)}
                    className={`py-2 px-1 rounded-xl border text-center transition-all ${
                      paymentMethod === m.id
                        ? "border-sky-600 bg-sky-50 shadow-xs"
                        : "border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <span className={m.color}>{m.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Live Pricing Breakdown */}
            <div className="space-y-2 pt-3 border-t border-slate-200 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Gross Subtotal:</span>
                <span>৳{subtotal}</span>
              </div>

              {diuDiscountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold bg-emerald-50 p-1.5 rounded-lg">
                  <span>🎓 DIU Student Privilege ({diuDiscountPct}%)</span>
                  <span>-৳{diuDiscountAmount}</span>
                </div>
              )}

              {digitalDiscountAmount > 0 && (
                <div className="flex justify-between text-sky-700 font-bold bg-sky-50 p-1.5 rounded-lg">
                  <span>💳 Digital POS Gateway Bonus (10%)</span>
                  <span>-৳{digitalDiscountAmount}</span>
                </div>
              )}

              {basketDiscountAmount > 0 && (
                <div className="flex justify-between text-amber-800 font-bold bg-amber-50 p-1.5 rounded-lg">
                  <span>🛍️ Mega Basket Threshold Perk</span>
                  <span>-৳{basketDiscountAmount}</span>
                </div>
              )}

              <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                <span>Net Payable Bill:</span>
                <span className="text-xl text-sky-700 font-mono">৳{netPayable}</span>
              </div>
            </div>

            {/* Main Action Button */}
            <button
              disabled={cart.length === 0}
              onClick={handleCheckoutClick}
              className={`w-full text-white font-extrabold py-3 rounded-xl text-xs shadow-md transition-all flex items-center justify-center space-x-2 active:scale-98 disabled:opacity-50 ${
                isDigitalPayment
                  ? "bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 shadow-sky-600/20"
                  : "bg-slate-900 hover:bg-slate-800"
              }`}
            >
              {isDigitalPayment ? (
                <>
                  <QrCode className="w-4 h-4" />
                  <span>Generate Dynamic {paymentMethod.toUpperCase()} QR Code</span>
                </>
              ) : (
                <>
                  <Printer className="w-4 h-4" />
                  <span>Complete Cash Sale &amp; Print Receipt</span>
                </>
              )}
            </button>

          </div>
        </div>

      </div>

      {/* DYNAMIC QR CODE PAYMENT MODAL */}
      {isQrModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-slate-200 text-xs">
            
            {/* Header */}
            <div className={`p-5 text-white flex items-center justify-between ${gatewayMeta.color}`}>
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-xs">
                  <QrCode className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base">{gatewayMeta.name} Scan &amp; Pay</h3>
                  <p className="text-[11px] text-white/80">Smart POS Instant Payment</p>
                </div>
              </div>
              <button
                onClick={() => setIsQrModalOpen(false)}
                className="p-1 rounded-lg text-white/80 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* QR Body */}
            <div className="p-6 text-center space-y-4 bg-slate-50/50">
              
              {/* Dynamic QR Box */}
              <div className="relative w-56 h-56 mx-auto bg-white p-4 rounded-2xl shadow-md border border-slate-200 flex flex-col items-center justify-center">
                
                {/* SVG QR Code Simulation */}
                <svg className="w-44 h-44 text-slate-900" viewBox="0 0 100 100" fill="currentColor">
                  {/* Top-left position block */}
                  <rect x="5" y="5" width="25" height="25" rx="3" fill="none" stroke="currentColor" strokeWidth="5"/>
                  <rect x="12" y="12" width="11" height="11" rx="1"/>
                  {/* Top-right position block */}
                  <rect x="70" y="5" width="25" height="25" rx="3" fill="none" stroke="currentColor" strokeWidth="5"/>
                  <rect x="77" y="12" width="11" height="11" rx="1"/>
                  {/* Bottom-left position block */}
                  <rect x="5" y="70" width="25" height="25" rx="3" fill="none" stroke="currentColor" strokeWidth="5"/>
                  <rect x="12" y="77" width="11" height="11" rx="1"/>
                  {/* Data dots */}
                  <rect x="36" y="8" width="5" height="5"/>
                  <rect x="44" y="14" width="5" height="5"/>
                  <rect x="52" y="8" width="5" height="5"/>
                  <rect x="38" y="22" width="5" height="5"/>
                  <rect x="46" y="28" width="5" height="5"/>
                  <rect x="56" y="24" width="5" height="5"/>
                  <rect x="8" y="38" width="5" height="5"/>
                  <rect x="16" y="44" width="5" height="5"/>
                  <rect x="24" y="38" width="5" height="5"/>
                  <rect x="38" y="38" width="8" height="8" rx="2" fill="#0284c7"/>
                  <rect x="52" y="42" width="6" height="6"/>
                  <rect x="64" y="38" width="5" height="5"/>
                  <rect x="72" y="44" width="5" height="5"/>
                  <rect x="82" y="38" width="6" height="6"/>
                  <rect x="40" y="54" width="6" height="6"/>
                  <rect x="48" y="60" width="5" height="5"/>
                  <rect x="58" y="56" width="6" height="6"/>
                  <rect x="70" y="54" width="5" height="5"/>
                  <rect x="80" y="62" width="6" height="6"/>
                  <rect x="38" y="72" width="5" height="5"/>
                  <rect x="46" y="78" width="6" height="6"/>
                  <rect x="56" y="74" width="5" height="5"/>
                  <rect x="70" y="74" width="6" height="6"/>
                  <rect x="82" y="78" width="5" height="5"/>
                </svg>

                {/* Center Gateway Pill */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className={`px-2 py-0.5 rounded-md text-white font-extrabold text-[9px] shadow-md ${gatewayMeta.color}`}>
                    {gatewayMeta.logo}
                  </span>
                </div>
              </div>

              {/* Payment Details */}
              <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs space-y-1">
                <div className="flex justify-between text-slate-500">
                  <span>Merchant Account:</span>
                  <strong className="text-slate-800 font-mono">{gatewayMeta.num}</strong>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Reference:</span>
                  <strong className="text-slate-800 font-mono">DSC-POS-849</strong>
                </div>
                <div className="flex justify-between text-base font-extrabold text-slate-900 pt-1 border-t border-slate-100">
                  <span>Amount to Pay:</span>
                  <span className="text-sky-700 font-mono">৳{netPayable} BDT</span>
                </div>
              </div>

              {/* Action: Open Customer Interactive Payment Link */}
              <div className="space-y-2">
                <button
                  onClick={() => setIsCustomerPortalOpen(true)}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 shadow-md transition-all active:scale-98"
                >
                  <Smartphone className="w-4 h-4 text-sky-400" />
                  <span>📱 Simulate Customer Mobile Scan &amp; Pay</span>
                </button>
                <p className="text-[10px] text-slate-400">
                  Customer scans QR with their mobile app &rarr; submits TrxID &rarr; POS terminal receives payment!
                </p>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* CUSTOMER MOBILE PAYMENT PORTAL SIMULATOR */}
      {isCustomerPortalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-xs rounded-3xl shadow-2xl overflow-hidden border border-slate-200 text-xs">
            
            <div className={`p-4 text-white text-center ${gatewayMeta.color}`}>
              <p className="text-[10px] uppercase font-bold tracking-wider opacity-90">Customer Mobile Checkout</p>
              <h3 className="text-base font-extrabold mt-0.5">{gatewayMeta.name} Gateway</h3>
              <p className="text-xs text-white/90 font-mono mt-1">Merchant: SmartShop DIU Superstore</p>
            </div>

            <div className="p-5 space-y-3.5">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1 text-center">
                <span className="text-[11px] text-slate-500">Total Payable Bill</span>
                <p className="text-xl font-extrabold text-slate-900 font-mono">৳{netPayable} BDT</p>
                <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.2 rounded-full">
                  10% Digital Rebate Included
                </span>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-600">Customer Mobile Account:</label>
                <input
                  type="text"
                  defaultValue="01792-841920"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-600">Transaction ID (TrxID):</label>
                <input
                  type="text"
                  value={customerTrxId}
                  onChange={(e) => setCustomerTrxId(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono font-bold text-sky-800"
                />
              </div>

              <button
                onClick={handleConfirmCustomerPayment}
                disabled={paymentSuccess}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-xl text-xs shadow-md shadow-emerald-600/20 flex items-center justify-center space-x-2 transition-all active:scale-98 disabled:opacity-50"
              >
                {paymentSuccess ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-white animate-spin" />
                    <span>Verifying with FlagShip...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm &amp; Send to POS Register</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <button
                onClick={() => setIsCustomerPortalOpen(false)}
                className="w-full text-center text-slate-400 hover:text-slate-600 text-[11px] font-medium pt-1"
              >
                Cancel and return to QR
              </button>
            </div>

          </div>
        </div>
      )}

      {/* REALISTIC THERMAL POS RECEIPT MODAL */}
      {isReceiptOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden border border-slate-200 font-mono text-xs">
            
            <div className="bg-slate-900 text-white p-3 flex items-center justify-between">
              <span className="font-bold flex items-center">
                <Receipt className="w-4 h-4 mr-1.5 text-sky-400" />
                POS Thermal Invoice
              </span>
              <button
                onClick={() => setIsReceiptOpen(false)}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 bg-[#FCFDFD] text-slate-800">
              
              <div className="text-center space-y-1">
                <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-900">
                  {storeSettings.storeName}
                </h3>
                <p className="text-[10px] text-slate-500">{storeSettings.branchName}</p>
                <p className="text-[10px] text-slate-500">BIN: 0049210492 • Mushak-6.3</p>
                <p className="text-[10px] text-slate-400">Date: {new Date().toLocaleString()}</p>
                <div className="border-b border-dashed border-slate-300 my-2" />
              </div>

              <div className="text-[11px] space-y-0.5">
                <p>Customer: <strong className="text-slate-900">{customerEmail}</strong></p>
                <p>Student ID: <strong className="text-slate-900">{customerId}</strong></p>
                <p>Payment: <strong className="uppercase text-sky-700">{paymentMethod} POS</strong></p>
                {isDigitalPayment && (
                  <p className="text-emerald-700 font-bold">TrxID: {customerTrxId}</p>
                )}
                <div className="border-b border-dashed border-slate-300 my-2" />
              </div>

              <div className="space-y-1.5 text-[11px]">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <span className="truncate max-w-[190px]">
                      {item.name} × {item.qty}
                    </span>
                    <span className="font-bold">৳{item.price * item.qty}</span>
                  </div>
                ))}
                <div className="border-b border-dashed border-slate-300 my-2" />
              </div>

              <div className="space-y-1 text-[11px]">
                <div className="flex justify-between">
                  <span>Gross Total:</span>
                  <span>৳{subtotal}</span>
                </div>

                {diuDiscountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>DIU Student Disc (25%):</span>
                    <span>-৳{diuDiscountAmount}</span>
                  </div>
                )}

                {digitalDiscountAmount > 0 && (
                  <div className="flex justify-between text-sky-700 font-bold">
                    <span>Digital POS Cashback (10%):</span>
                    <span>-৳{digitalDiscountAmount}</span>
                  </div>
                )}

                {basketDiscountAmount > 0 && (
                  <div className="flex justify-between text-amber-800 font-bold">
                    <span>Mega Basket Rebate:</span>
                    <span>-৳{basketDiscountAmount}</span>
                  </div>
                )}

                <div className="border-b border-slate-900 pt-1" />
                <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-1">
                  <span>NET PAID:</span>
                  <span>৳{netPayable}</span>
                </div>
              </div>

              <div className="text-center pt-3 space-y-2">
                <div className="w-48 h-10 mx-auto bg-slate-900 text-white flex items-center justify-center tracking-widest text-xs font-mono font-bold">
                  |||||||||||||||||||||||||||||
                </div>
                <p className="text-[10px] font-bold text-slate-600">
                  Thank You For Shopping At DIU SmartShop!
                </p>
                <p className="text-[9px] text-slate-400">Powered by FlagShip Feature-Flag Cloud Engine</p>
              </div>

            </div>

            <div className="p-3 bg-slate-100 border-t border-slate-200 flex space-x-2">
              <button
                onClick={() => window.print()}
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 rounded-xl text-xs flex items-center justify-center space-x-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Physical Receipt</span>
              </button>
              <button
                onClick={() => setIsReceiptOpen(false)}
                className="px-4 py-2 bg-white text-slate-700 font-bold rounded-xl text-xs border border-slate-300"
              >
                Done
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
