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
  Zap,
  Ticket,
  Mail,
  User,
  Phone,
  Gift,
  Copy,
  Check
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
  },
  vouchers = [],
  onVoucherGenerated = () => {},
  onVoucherRedeemed = () => {},
  onTransactionCompleted = () => {}
}) {
  const productList = products && products.length > 0 ? products : initialPosProducts;
  
  // Cart state
  const [cart, setCart] = useState([
    { ...productList[0], qty: 2 },
    { ...productList[3], qty: 1 }
  ]);
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Customer identity
  const [customerName, setCustomerName] = useState("Abdullah Al Osman");
  const [customerPhone, setCustomerPhone] = useState("01712-345678");
  const [customerEmail, setCustomerEmail] = useState("osman@diu.edu.bd");
  const [customerId, setCustomerId] = useState("0242310005101460");
  const [paymentMethod, setPaymentMethod] = useState("bkash");

  // Voucher redemption input & auto-detection for repeat customers
  const [voucherInput, setVoucherInput] = useState("");
  const [appliedVoucher, setAppliedVoucher] = useState(null);
  const [autoDetectedVoucher, setAutoDetectedVoucher] = useState(null);
  const [voucherError, setVoucherError] = useState("");

  // Automatically detect customer unredeemed vouchers from previous orders
  React.useEffect(() => {
    if (!customerEmail) return;
    const clean = customerEmail.trim().toLowerCase();
    const existingActive = (vouchers || []).find(
      (v) => v.customerEmail && v.customerEmail.trim().toLowerCase() === clean && v.status === "ACTIVE"
    );
    if (existingActive) {
      setAppliedVoucher(existingActive);
      setAutoDetectedVoucher(existingActive);
    } else {
      if (autoDetectedVoucher) {
        setAppliedVoucher(null);
        setAutoDetectedVoucher(null);
      }
    }
  }, [customerEmail, vouchers]);

  // Modals state
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [isCustomerPortalOpen, setIsCustomerPortalOpen] = useState(false);
  const [customerTrxId, setCustomerTrxId] = useState("TRX" + Math.floor(100000 + Math.random() * 900000));
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [isEmailVoucherModalOpen, setIsEmailVoucherModalOpen] = useState(false);
  const [generatedVoucherData, setGeneratedVoucherData] = useState(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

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

  const clearCart = () => {
    setCart([]);
    setAppliedVoucher(null);
  };

  // Rule Evaluation
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const cleanEmail = (customerEmail || "").trim().toLowerCase();
  const isDiuStudent = cleanEmail.endsWith("@diu.edu.bd") || cleanEmail.endsWith("@daffodilvarsity.edu.bd");
  const isDigitalPayment = ["bkash", "nagad", "rocket", "card"].includes(paymentMethod.toLowerCase());
  const cleanPhone = (customerPhone || "").trim();
  const isGpOrBlOperator = cleanPhone.startsWith("017") || cleanPhone.startsWith("013") || cleanPhone.startsWith("019") || cleanPhone.startsWith("014");

  let diuDiscountPct = 0;
  let digitalDiscountPct = 0;
  let basketDiscountAmount = 0;
  let telcoDiscountPct = 0;

  if (masterKillSwitch) {
    rules.filter((r) => r.enabled).forEach((rule) => {
      if (rule.attribute === "email" && isDiuStudent) {
        diuDiscountPct = Math.max(diuDiscountPct, rule.discountPct || 25);
      }
      if (rule.attribute === "gateway" && isDigitalPayment) {
        digitalDiscountPct = Math.max(digitalDiscountPct, rule.discountPct || 10);
      }
      if (rule.attribute === "cart_total" && subtotal >= Number(rule.value || 1000)) {
        basketDiscountAmount = 100;
      }
      if (rule.attribute === "phone" && isGpOrBlOperator) {
        telcoDiscountPct = 5;
      }
    });
  }

  // Calculate discounts
  const diuDiscountAmount = Math.round((subtotal * diuDiscountPct) / 100);
  const digitalDiscountAmount = Math.round((subtotal * digitalDiscountPct) / 100);
  const telcoDiscountAmount = Math.round((subtotal * telcoDiscountPct) / 100);
  const voucherDiscountAmount = appliedVoucher ? appliedVoucher.discountAmount : 0;

  const totalSavings = diuDiscountAmount + digitalDiscountAmount + basketDiscountAmount + telcoDiscountAmount + voucherDiscountAmount;
  const netPayable = Math.max(0, subtotal - totalSavings);

  // Check if active promotional rules have Auto Email Voucher enabled for this order
  const activeBasketRule = rules.find(
    (r) => r.attribute === "cart_total" && r.enabled && masterKillSwitch && subtotal >= Number(r.value || 1000)
  );
  const isEmailVoucherRuleEnabled = activeBasketRule ? activeBasketRule.sendEmailVoucher : (subtotal >= 1000);
  const voucherDiscountVal = activeBasketRule?.voucherAmount || 150;
  const voucherThresholdVal = Number(activeBasketRule?.value || 1000);

  // Handle Voucher Redemption
  const handleApplyVoucher = (e) => {
    e.preventDefault();
    setVoucherError("");
    const code = voucherInput.trim().toUpperCase();
    if (!code) return;

    // Check predefined or generated vouchers
    const found = (vouchers || []).find((v) => v.code === code && v.status === "ACTIVE");
    if (found) {
      if (subtotal < (found.minBasket || 0)) {
        setVoucherError(`Requires minimum order of ৳${found.minBasket}`);
        return;
      }
      setAppliedVoucher(found);
      setVoucherInput("");
    } else if (code === "SAVE150") {
      setAppliedVoucher({
        code: "SAVE150",
        discountAmount: 150,
        note: "Campus Promo Voucher",
      });
      setVoucherInput("");
    } else if (code === "DIU100") {
      setAppliedVoucher({
        code: "DIU100",
        discountAmount: 100,
        note: "Student Welcome Perk",
      });
      setVoucherInput("");
    } else {
      setVoucherError("Invalid or expired voucher code");
    }
  };

  const handleCheckoutClick = () => {
    if (cart.length === 0) return;
    if (isDigitalPayment) {
      setIsQrModalOpen(true);
    } else {
      finalizeTransaction();
    }
  };

  // Finalize transaction, record history, & trigger auto email voucher if rule enabled
  const finalizeTransaction = (customTrxId) => {
    const finalTrx = customTrxId || customerTrxId || ("TRX" + Math.floor(100000 + Math.random() * 900000));
    const txId = "TX-" + Math.floor(100000 + Math.random() * 900000);
    const now = new Date();
    const timestamp = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + " • " + now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

    let newVouch = null;
    if (isEmailVoucherRuleEnabled && customerEmail) {
      newVouch = {
        id: "vouch-" + Date.now(),
        code: "DIU-SAVE-" + Math.floor(1000 + Math.random() * 9000),
        discountAmount: voucherDiscountVal,
        minBasket: 800,
        customerEmail: customerEmail,
        customerPhone: customerPhone,
        status: "ACTIVE",
        createdAt: now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        source: `৳${voucherThresholdVal}+ Order Reward`,
        note: `৳${voucherDiscountVal} OFF for next store purchase`,
      };
      setGeneratedVoucherData(newVouch);
      onVoucherGenerated(newVouch);
    }

    // Mark applied voucher as REDEEMED so customer cannot use it again
    if (appliedVoucher && appliedVoucher.id) {
      onVoucherRedeemed(appliedVoucher.id);
    }

    const txRecord = {
      id: txId,
      timestamp: timestamp,
      customerName: customerName || "Walk-in Guest",
      customerPhone: customerPhone || "N/A",
      customerEmail: customerEmail || "N/A",
      customerId: customerId || "REGULAR",
      items: cart.map(i => ({ id: i.id, name: i.name, qty: i.qty, price: i.price })),
      itemsSummary: cart.map(i => `${i.name} (x${i.qty})`).join(", "),
      subtotal: subtotal,
      totalDiscount: totalSavings,
      netPayable: netPayable,
      paymentMethod: paymentMethod,
      trxId: finalTrx,
      voucherCodeGenerated: newVouch ? newVouch.code : null,
      status: "COMPLETED"
    };

    onTransactionCompleted(txRecord);

    if (newVouch) {
      setIsEmailVoucherModalOpen(true);
    } else {
      setIsReceiptOpen(true);
    }
  };

  const handleConfirmCustomerPayment = (trx) => {
    setPaymentSuccess(true);
    setTimeout(() => {
      setPaymentSuccess(false);
      setIsCustomerPortalOpen(false);
      setIsQrModalOpen(false);
      finalizeTransaction(trx);
    }, 1000);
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
        return { name: "Cash Counter", color: "bg-slate-700", text: "text-slate-700", num: "Counter #01", logo: "Cash" };
    }
  };

  const gatewayMeta = getGatewayMeta();

  return (
    <div className="space-y-6">
      
      {/* Top Customer Quick Presets & Status */}
      <div className="bg-white p-4 rounded-2xl border border-sky-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 text-white flex items-center justify-center font-bold shadow-xs">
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
              {storeSettings.branch} • Cashier: Osman (DIU)
            </p>
          </div>
        </div>

        {/* Quick Customer Profile Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              setCustomerName("Abdullah Al Osman");
              setCustomerPhone("01712-345678");
              setCustomerEmail("osman@diu.edu.bd");
              setCustomerId("0242310005101460");
              setPaymentMethod("bkash");
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center space-x-1.5 ${
              isDiuStudent && customerName.includes("Osman")
                ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                : "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100"
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>DIU Student Card (25% OFF)</span>
          </button>

          <button
            onClick={() => {
              setCustomerName("Dr. Sheikh Faisal");
              setCustomerPhone("01811-998877");
              setCustomerEmail("faisal.swe@diu.edu.bd");
              setCustomerId("FAC-SWE-889");
              setPaymentMethod("nagad");
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center space-x-1.5 ${
              customerName.includes("Faisal")
                ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                : "bg-indigo-50 text-indigo-800 border-indigo-200 hover:bg-indigo-100"
            }`}
          >
            <span>DIU Faculty Card (25% + Bonus)</span>
          </button>

          <button
            onClick={() => {
              setCustomerName("Walk-in Customer");
              setCustomerPhone("01900-112233");
              setCustomerEmail("guest@gmail.com");
              setCustomerId("GUEST-01");
              setPaymentMethod("cash");
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              !isDiuStudent
                ? "bg-slate-700 text-white border-slate-700"
                : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200"
            }`}
          >
            <span>Walk-in Guest</span>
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
                placeholder="Scan Barcode or Search..."
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:border-sky-500 font-medium"
              />
            </div>
          </div>

          {/* Product Items Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 max-h-[580px] overflow-y-auto pr-1">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => addToCart(p)}
                className="bg-white rounded-2xl border border-sky-100 hover:border-sky-400 p-3 shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-full h-24 rounded-xl overflow-hidden mb-2 bg-slate-100">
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
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
              <div className="flex items-center justify-between font-bold text-slate-800">
                <span className="flex items-center">
                  <User className="w-4 h-4 mr-1 text-sky-600" />
                  Customer Profile &amp; Loyalty:
                </span>
                {isDiuStudent ? (
                  <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center">
                    <GraduationCap className="w-3 h-3 mr-1" />
                    DIU Verified (25% OFF)
                  </span>
                ) : (
                  <span className="text-[10px] font-medium text-slate-500 bg-slate-200 px-2 py-0.5 rounded-full">
                    Regular Customer
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-500 font-bold block mb-0.5">Customer Name</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 font-bold block mb-0.5">Phone Number</label>
                  <input
                    type="text"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="01712-345678"
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-500 font-bold block mb-0.5">Institutional Email</label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="name@diu.edu.bd"
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 font-bold block mb-0.5">Student / Membership ID</label>
                  <input
                    type="text"
                    value={customerId}
                    onChange={(e) => setCustomerId(e.target.value)}
                    placeholder="0242310005101460"
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono"
                  />
                </div>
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
                <div className="py-8 text-center text-slate-400 space-y-1">
                  <Barcode className="w-8 h-8 mx-auto stroke-1 text-slate-300" />
                  <p className="text-xs">No items scanned on POS counter.</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100 max-h-44 overflow-y-auto pr-1">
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

            {/* Auto-Detected Customer Previous Reward */}
            {autoDetectedVoucher && (
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs flex items-center justify-between animate-in fade-in">
                <div className="flex items-center space-x-2">
                  <span className="text-base">🎉</span>
                  <div>
                    <span className="font-extrabold block text-emerald-900">
                      Welcome Back! Unredeemed Voucher Auto-Calculated:
                    </span>
                    <span className="text-[10px] text-emerald-700">
                      Code: <strong className="font-mono">{autoDetectedVoucher.code}</strong> • ৳{autoDetectedVoucher.discountAmount} Discount Applied
                    </span>
                  </div>
                </div>
                <span className="text-xs font-black text-emerald-700 bg-white px-2.5 py-1 rounded shadow-2xs font-mono">
                  -৳{autoDetectedVoucher.discountAmount}
                </span>
              </div>
            )}

            {/* Voucher Code Redemption Input */}
            <div className="p-3 bg-sky-50/50 rounded-xl border border-sky-100 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-700 flex items-center">
                  <Ticket className="w-3.5 h-3.5 mr-1 text-sky-600" />
                  Have a Voucher / Promo Code?
                </span>
                {appliedVoucher && (
                  <button
                    onClick={() => {
                      setAppliedVoucher(null);
                      setAutoDetectedVoucher(null);
                    }}
                    className="text-[10px] text-rose-600 font-bold hover:underline"
                  >
                    Remove
                  </button>
                )}
              </div>

              {appliedVoucher ? (
                <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between font-bold text-xs">
                  <span>🎟️ Code "{appliedVoucher.code}" Applied</span>
                  <span>-৳{appliedVoucher.discountAmount} OFF</span>
                </div>
              ) : (
                <form onSubmit={handleApplyVoucher} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter Code (e.g. SAVE150)"
                    value={voucherInput}
                    onChange={(e) => setVoucherInput(e.target.value.toUpperCase())}
                    className="flex-1 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono uppercase"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-lg text-xs transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}

              {voucherError && (
                <p className="text-[10px] text-rose-600 font-bold">{voucherError}</p>
              )}
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-1.5 pt-1 border-t border-slate-100">
              <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
                <span>Payment Gateway:</span>
                {isDigitalPayment && (
                  <span className="text-[10px] text-sky-700 bg-sky-50 px-2 py-0.5 rounded font-extrabold flex items-center">
                    <QrCode className="w-3 h-3 mr-1" />
                    Dynamic QR (10% Bonus)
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

            {/* Auto Email Voucher Alert based on Promotional Rule Toggle */}
            {isEmailVoucherRuleEnabled && (
              <div className="bg-gradient-to-r from-sky-50 via-indigo-50 to-blue-50 border border-sky-200 rounded-xl p-2.5 text-xs text-sky-900 flex items-start space-x-2 animate-in fade-in">
                <Mail className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold">✉️ Auto Email Voucher Rule Active ({activeBasketRule?.name || "Order Threshold"})</p>
                  <p className="text-[11px] text-sky-800">
                    Order threshold met! An exclusive <strong>৳{voucherDiscountVal} Next-Visit Voucher Code</strong> will be automatically dispatched to <span className="font-mono font-bold text-sky-950">{customerEmail}</span> on checkout!
                  </p>
                </div>
              </div>
            )}

            {/* Live Pricing Breakdown */}
            <div className="space-y-1.5 pt-2 border-t border-slate-200 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Gross Subtotal:</span>
                <span className="font-bold">৳{subtotal}</span>
              </div>

              {diuDiscountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold bg-emerald-50 p-1.5 rounded-lg">
                  <span>🎓 DIU Student Privilege ({diuDiscountPct}%)</span>
                  <span>-৳{diuDiscountAmount}</span>
                </div>
              )}

              {digitalDiscountAmount > 0 && (
                <div className="flex justify-between text-sky-700 font-bold bg-sky-50 p-1.5 rounded-lg">
                  <span>💳 Digital POS Gateway Bonus ({digitalDiscountPct}%)</span>
                  <span>-৳{digitalDiscountAmount}</span>
                </div>
              )}

              {basketDiscountAmount > 0 && (
                <div className="flex justify-between text-amber-800 font-bold bg-amber-50 p-1.5 rounded-lg">
                  <span>🛍️ Mega Basket Threshold Perk</span>
                  <span>-৳{basketDiscountAmount}</span>
                </div>
              )}

              {voucherDiscountAmount > 0 && (
                <div className="flex justify-between text-purple-700 font-bold bg-purple-50 p-1.5 rounded-lg">
                  <span>🎟️ Redeemed Voucher ({appliedVoucher.code})</span>
                  <span>-৳{voucherDiscountAmount}</span>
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
                <svg className="w-44 h-44 text-slate-900" viewBox="0 0 100 100" fill="currentColor">
                  <rect x="5" y="5" width="25" height="25" rx="3" fill="none" stroke="currentColor" strokeWidth="5"/>
                  <rect x="12" y="12" width="11" height="11" rx="1"/>
                  <rect x="70" y="5" width="25" height="25" rx="3" fill="none" stroke="currentColor" strokeWidth="5"/>
                  <rect x="77" y="12" width="11" height="11" rx="1"/>
                  <rect x="5" y="70" width="25" height="25" rx="3" fill="none" stroke="currentColor" strokeWidth="5"/>
                  <rect x="12" y="77" width="11" height="11" rx="1"/>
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
                  <span>Customer:</span>
                  <strong className="text-slate-800">{customerName}</strong>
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
                  <span>📱 Customer Mobile Scan &amp; Pay Link</span>
                </button>
              </div>

              {/* Cashier Direct TrxID Option */}
              <div className="pt-2 border-t border-slate-200 text-left space-y-1.5">
                <label className="text-[10px] font-bold text-slate-600 block">
                  Or Cashier Counter Manual TrxID Confirmation:
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customerTrxId}
                    onChange={(e) => setCustomerTrxId(e.target.value)}
                    placeholder="e.g. TRX192834"
                    className="flex-1 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono font-bold"
                  />
                  <button
                    onClick={() => handleConfirmCustomerPayment(customerTrxId)}
                    className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-all shadow-xs shrink-0"
                  >
                    Confirm &amp; Bill
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* CUSTOMER MOBILE PAYMENT PORTAL SIMULATOR */}
      {isCustomerPortalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-xs rounded-3xl shadow-2xl overflow-hidden border border-slate-200 text-xs">
            
            {/* Phone Top Notch */}
            <div className="bg-slate-900 text-white px-4 py-2 flex items-center justify-between text-[10px]">
              <span>9:41 AM</span>
              <div className="w-16 h-3.5 bg-black rounded-full" />
              <span>5G 100%</span>
            </div>

            {/* App Header */}
            <div className={`p-4 text-white text-center ${gatewayMeta.color}`}>
              <h4 className="font-extrabold text-sm">{gatewayMeta.name}</h4>
              <p className="text-[10px] text-white/80">DIU Campus Merchant Checkout</p>
            </div>

            <div className="p-4 space-y-3 bg-slate-50">
              <div className="bg-white p-3 rounded-2xl border border-slate-200 text-center space-y-1">
                <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Store Merchant</p>
                <p className="font-extrabold text-slate-800">{storeSettings.storeName}</p>
                <p className="text-[11px] text-slate-500 font-mono">Account: {gatewayMeta.num}</p>
                <div className="text-2xl font-black text-slate-900 font-mono py-1">
                  ৳{netPayable} BDT
                </div>
                <p className="text-[10px] text-emerald-600 font-bold">
                  Instant Discount: -৳{totalSavings} saved!
                </p>
              </div>

              {/* Itemized Cart View on Mobile */}
              <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-1 max-h-32 overflow-y-auto">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Scanned Items ({cart.length})</p>
                {cart.map(i => (
                  <div key={i.id} className="flex justify-between text-[10px]">
                    <span className="truncate max-w-[150px] text-slate-700">{i.name} (x{i.qty})</span>
                    <span className="font-bold text-slate-900">৳{i.price * i.qty}</span>
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 mb-1">
                  Your bKash Transaction ID (TrxID)
                </label>
                <input
                  type="text"
                  value={customerTrxId}
                  onChange={(e) => setCustomerTrxId(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 font-mono text-center font-bold text-slate-800"
                />
              </div>

              <button
                onClick={() => handleConfirmCustomerPayment(customerTrxId)}
                disabled={paymentSuccess}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl shadow-md transition-all active:scale-98 flex items-center justify-center space-x-2"
              >
                {paymentSuccess ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 animate-bounce" />
                    <span>Payment Received!</span>
                  </>
                ) : (
                  <>
                    <ArrowRight className="w-4 h-4" />
                    <span>Confirm &amp; Pay ৳{netPayable}</span>
                  </>
                )}
              </button>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 mb-1">
                  Generated Transaction ID (TrxID)
                </label>
                <input
                  type="text"
                  value={customerTrxId}
                  onChange={(e) => setCustomerTrxId(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 font-mono text-center font-bold text-slate-800"
                />
              </div>

              <button
                onClick={handleConfirmCustomerPayment}
                disabled={paymentSuccess}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl shadow-md transition-all active:scale-98 flex items-center justify-center space-x-2"
              >
                {paymentSuccess ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 animate-bounce" />
                    <span>Payment Received!</span>
                  </>
                ) : (
                  <>
                    <ArrowRight className="w-4 h-4" />
                    <span>Tap to Pay ৳{netPayable}</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setIsCustomerPortalOpen(false)}
                className="w-full py-1 text-center text-slate-400 hover:text-slate-600 text-[11px]"
              >
                Cancel Simulation
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ৳1,000+ AUTOMATED EMAIL VOUCHER SENT MODAL */}
      {isEmailVoucherModalOpen && generatedVoucherData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-fade-in">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-sky-100 text-xs animate-in zoom-in-95">
            
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 p-5 text-white flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Gift className="w-6 h-6 text-white" />
                <div>
                  <h3 className="font-black text-base">Automatic Voucher Generated!</h3>
                  <p className="text-[11px] text-amber-100">৳1,000+ Supermarket Reward Triggered</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsEmailVoucherModalOpen(false);
                  setIsReceiptOpen(true);
                }}
                className="p-1 rounded-lg text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Email Dispatch Simulated Card */}
            <div className="p-6 space-y-4 bg-[#F8FAFC]">
              
              <div className="bg-white p-4 rounded-2xl border border-sky-100 space-y-2 shadow-xs">
                <div className="flex items-center space-x-2 text-emerald-700 font-bold text-xs pb-2 border-b border-slate-100">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Dispatched to {customerEmail}</span>
                </div>

                <div className="text-center py-2">
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider font-bold">Exclusive Voucher Code</p>
                  <div className="font-mono text-2xl font-black text-sky-900 tracking-widest my-1">
                    {generatedVoucherData.code}
                  </div>
                  <p className="text-emerald-700 font-extrabold text-sm">
                    ৳{generatedVoucherData.discountAmount} OFF Next Store Visit!
                  </p>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-500 space-y-1">
                  <div className="flex justify-between">
                    <span>Recipient Customer:</span>
                    <strong className="text-slate-800">{customerName}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Phone:</span>
                    <strong className="text-slate-800 font-mono">{customerPhone}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Validity:</span>
                    <strong className="text-slate-800">30 Days (Campus Store)</strong>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(generatedVoucherData.code);
                    setCopiedCode(true);
                    setTimeout(() => setCopiedCode(false), 2000);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors"
                >
                  {copiedCode ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedCode ? "Copied!" : "Copy Code"}</span>
                </button>

                <button
                  onClick={() => {
                    setIsEmailVoucherModalOpen(false);
                    setIsReceiptOpen(true);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center justify-center space-x-1.5 shadow-md shadow-sky-600/20 transition-all"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Receipt</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* THERMAL SUPERMARKET RECEIPT MODAL */}
      {isReceiptOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-fade-in">
          <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden border border-slate-200 text-xs">
            
            {/* Header */}
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Receipt className="w-4 h-4 text-sky-400" />
                <span className="font-bold text-xs">Thermal Receipt Preview</span>
              </div>
              <button
                onClick={() => setIsReceiptOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Printable Paper Canvas */}
            <div className="p-6 bg-[#FAFAFA] font-mono text-[11px] text-slate-800 space-y-3 max-h-[460px] overflow-y-auto">
              
              <div className="text-center space-y-1">
                <h3 className="font-black text-sm uppercase tracking-wider">{storeSettings.storeName}</h3>
                <p className="text-[10px] text-slate-500">{storeSettings.branch}</p>
                <p className="text-[10px] text-slate-500">VAT Reg: BIN-002948192-01</p>
                <p className="text-[9px] text-slate-400 pt-1">
                  Date: {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}
                </p>
              </div>

              {/* Customer Info */}
              <div className="border-t border-b border-dashed border-slate-300 py-1.5 space-y-0.5 text-[10px]">
                <div className="flex justify-between">
                  <span className="text-slate-500">Customer:</span>
                  <span className="font-bold">{customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Phone:</span>
                  <span>{customerPhone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Email:</span>
                  <span>{customerEmail}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Cashier:</span>
                  <span>Osman (0242310005101460)</span>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-1">
                <div className="flex justify-between font-bold border-b border-slate-200 pb-1 text-[10px]">
                  <span>Item Description</span>
                  <span>Total</span>
                </div>
                {cart.map((i) => (
                  <div key={i.id} className="flex justify-between text-[10px]">
                    <span className="truncate max-w-[160px]">{i.name} (x{i.qty})</span>
                    <span>৳{i.price * i.qty}</span>
                  </div>
                ))}
              </div>

              {/* Financial Breakdown */}
              <div className="border-t border-dashed border-slate-300 pt-2 space-y-1 text-[10px]">
                <div className="flex justify-between">
                  <span>Gross Subtotal:</span>
                  <span>৳{subtotal}</span>
                </div>

                {diuDiscountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>DIU Campus Discount ({diuDiscountPct}%):</span>
                    <span>-৳{diuDiscountAmount}</span>
                  </div>
                )}

                {digitalDiscountAmount > 0 && (
                  <div className="flex justify-between text-sky-700 font-bold">
                    <span>Digital POS Rebate ({digitalDiscountPct}%):</span>
                    <span>-৳{digitalDiscountAmount}</span>
                  </div>
                )}

                {basketDiscountAmount > 0 && (
                  <div className="flex justify-between text-amber-800 font-bold">
                    <span>Mega Basket Perk:</span>
                    <span>-৳{basketDiscountAmount}</span>
                  </div>
                )}

                {voucherDiscountAmount > 0 && (
                  <div className="flex justify-between text-purple-700 font-bold">
                    <span>Voucher Applied ({appliedVoucher.code}):</span>
                    <span>-৳{voucherDiscountAmount}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>VAT ({storeSettings.vatPct}% Included):</span>
                  <span>৳{Math.round(netPayable * (storeSettings.vatPct / 100))}</span>
                </div>

                <div className="flex justify-between text-xs font-black pt-1 border-t border-slate-300 text-slate-900">
                  <span>NET TOTAL PAID:</span>
                  <span>৳{netPayable} BDT</span>
                </div>

                <div className="flex justify-between text-[10px] text-slate-500 pt-1">
                  <span>Paid Via:</span>
                  <span className="font-bold uppercase">{paymentMethod}</span>
                </div>
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>TrxID:</span>
                  <span className="font-bold">{customerTrxId}</span>
                </div>
              </div>

              {/* Barcode Footer */}
              <div className="text-center pt-2 space-y-1 border-t border-dashed border-slate-300">
                <div className="tracking-widest font-black text-sm">
                  ||| | ||||| || |||| |||
                </div>
                <p className="text-[9px] text-slate-400">
                  THANK YOU FOR SHOPPING AT SMARTSHOP!
                </p>
              </div>

            </div>

            {/* Print Trigger Button */}
            <div className="p-4 bg-white border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => {
                  clearCart();
                  setIsReceiptOpen(false);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
              >
                Close &amp; Next Order
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center space-x-1.5 shadow-md"
              >
                <Printer className="w-4 h-4" />
                <span>Print Thermal Receipt</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}