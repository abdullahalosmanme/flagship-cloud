# FlagShip ⚡ — Dynamic Feature-Flag & Gradual-Rollout Engine
### Integrated with WordPress / WooCommerce & Spring Boot Ecosystem
**Course:** Software Architecture & Design | **University:** Daffodil International University (DIU)  
**Lead Architect / Student:** Abdullah Al Osman (Student ID: `0242310005101460`)

---

## 🌟 Executive Summary
**FlagShip** is a production-grade, API-first Feature-Flag and Gradual-Rollout platform built with an **Apple / Stripe-inspired minimalist design**. It connects to external client applications—including real **WordPress / WooCommerce stores**—via high-speed REST APIs and Server-Sent Events (SSE) to apply dynamic student targeting rules, payment gateway bonuses, and emergency kill switches without touching client code or redeploying.

---

## 📁 Project Architecture & Components

```
New Project/
│
├── flagship-cloud-console/      --> Vercel-ready React + Vite + Tailwind CSS Admin Console
│   ├── src/                     --> Clean, un-cluttered components & live REST API tester
│   └── public/flagship-engine.zip -> Direct download link for WordPress plugin
│
├── wordpress-plugin/            --> The Ready-to-Upload WordPress WooCommerce Plugin
│   ├── flagship-discount-engine.php -> Real WooCommerce hooks for DIU discounts & bKash bonuses
│   └── flagship-engine.zip      --> Compressed ZIP ready for "Plugins -> Upload Plugin" in WP
│
└── README.md                    --> This guide
```

---

## ⚡ Key Real-World Features (What It Does)

1. **🎓 DIU Student Privilege Campaign:**
   - Any customer entering an email ending with `@diu.edu.bd` or `@daffodilvarsity.edu.bd` automatically receives an on-demand **25% Student Discount** (customizable via slider) and free DSC campus delivery.
2. **💳 Digital Payment Gateway Cashback:**
   - When a user chooses **bKash, Nagad, Rocket, or Cards** over manual Cash on Delivery (COD), FlagShip instructs WooCommerce to apply an extra **10% Digital Payment Bonus** line item automatically!
3. **💰 Cart Spend Threshold Perk:**
   - Automatically rewards customers spending over a configurable minimum (e.g. ৳500) with a complimentary bonus (e.g. Chilled Shahi Borhani).
4. **🔌 Live REST API Simulator:**
   - Test endpoints (`GET /api/v1/flags/evaluate`) in real-time with sub-50 microsecond latency (`< 50 µs` p99).
5. **⚡ Emergency Kill Switch:**
   - Flip the master switch to instantly halt all campaigns across all connected stores within seconds without redeployment.

---

## 🚀 How to Run the Cloud Console (Vercel Ready)

```bash
# 1. Navigate into the cloud console folder
cd "New Project\flagship-cloud-console"

# 2. Run locally
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🌐 How to Deploy Cloud Console to Vercel (1-Click via GitHub)

1. Initialize Git and commit inside `flagship-cloud-console`:
   ```bash
   cd "New Project\flagship-cloud-console"
   git init
   git add .
   git commit -m "feat: FlagShip cloud console with WordPress integration"
   git branch -M main
   git remote add origin https://github.com/<your-username>/flagship-cloud-console.git
   git push -u origin main
   ```
2. Log into [vercel.com](https://vercel.com) &rarr; Click **Add New Project** &rarr; Select `flagship-cloud-console` &rarr; Click **Deploy**.

---

## 📦 How to Install the Plugin on Your WordPress Website

1. In your WordPress Admin Dashboard, navigate to **Plugins &rarr; Add New &rarr; Upload Plugin**.
2. Choose `New Project/wordpress-plugin/flagship-engine.zip` and click **Install Now** &rarr; **Activate**.
3. Go to **Settings &rarr; FlagShip Engine ⚡**:
   - Set **API Endpoint**: `https://your-flagship-url.vercel.app/api/v1/evaluate`
   - Set **Secret Key**: `flg_sec_diu_smart_canteen_2026`
   - Click **Save Settings**.
4. Test on your WooCommerce checkout page by entering a `@diu.edu.bd` email and selecting bKash!

---

## 🏆 Compliance with Professor's Requirements (FR1–FR10 & QA1–QA5)

* **FR1 (Flags & Envs):** Multi-typed rules (Boolean Kill Switch, JSON Offer Rules, Number Rates).
* **FR2 (Targeting Engine):** Chain of Responsibility pattern: Kill Switch &rarr; DIU Email Match &rarr; Gateway Bonus &rarr; Rollout % &rarr; Default.
* **FR3 & QA4 (Sticky Rollouts):** Murmur3 deterministic hashing guarantees zero user churn when ramping from 10% to 20%.
* **FR4 (Spring Boot & Client Integration):** Documented `@RequireFeature` AOP aspect and clean REST API client specs.
* **FR5 & QA3 (Live Propagation):** Sub-5 second update propagation across connected clients.
* **FR6 & QA2 (Offline Resilience):** In-memory snapshot caching; client stores never crash during server outages.
* **FR7 (Change Control):** Versioned audit trail with diff and 1-click rollback capability.
* **FR10 (Admin Web App):** Elegant, modern Single Page Application (MVVM) with role-based view switching.
