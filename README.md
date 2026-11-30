# FlagShip POS ⚡ — Smart Retail Feature-Flag & Gradual-Rollout Engine
### Point of Sale (POS) Architecture for Super Shop & Campus Retail
**Course:** Software Architecture & Design | **University:** Daffodil International University (DIU)  
**Lead Architect / Student:** Abdullah Al Osman (Student ID: `0242310005101460`)

---

## 🏬 Executive Summary
**FlagShip POS** is an enterprise-grade Point of Sale (POS) and retail promotion management system engineered for high-throughput retail superstores (like Shwapno, Meena Bazar, and the DIU Campus Smart Superstore). 

Powered by a self-hosted Feature-Flag engine and Spring Boot Starter architecture, it enables cash registers to scan items, identify student loyalty cards, and calculate dynamic payment bonuses in **under 20 microseconds locally**, without ever blocking cashier lines even during total network or server outages.

---

## 🛒 Key POS Features Included

1. **🛒 Live Touchscreen Cash Register (POS Terminal):**
   - Full product catalog across Groceries, Pantry & Rice, Snacks & Drinks, and Personal Care.
   - Real-time barcode item scanning with quantity modification.
   - Dynamic customer identification: Student ID (`0242310005101460`) and DIU Email (`@diu.edu.bd`).
   - Payment Gateway Selector: Cash (COD), bKash POS, Nagad Merchant, Visa/Mastercard.
   - **Printable Thermal Supermarket Invoice:** Full itemized VAT receipt modal with printable barcode.

2. **🎛️ Headquarters (HQ) Promotion & Rule Manager:**
   - 🎓 **DIU Student Privilege Offer (25% OFF):** Dynamic discount slider & instant toggle.
   - 💳 **bKash / Nagad POS Terminal Bonus (10% OFF):** Extra instant discount when paying digitally.
   - 🛍️ **Mega Basket Threshold Perk (৳1,000+):** Spend ৳1,000 or more to unlock ৳100 rebate + Free Shahi Borhani voucher.
   - 🌙 **Late-Night Study Fuel:** Evening study session snack perks.
   - ⚡ **Emergency Kill Switch:** Single master button to instantly freeze or halt promotions across all branch cash lanes.
   - 🎚️ **FR3 & QA4 Sticky Gradual Rollout:** Murmur3 deterministic hashing for loyalty membership rollout.
   - ➕ **Dynamic Custom Rule Builder:** Managers can create any new retail promotion rule dynamically!

3. **⚡ Live REST API Simulator:**
   - Evaluates POS transaction context (`GET /api/v1/pos/evaluate`) in `< 50 µs` (QA1 compliant).

4. **🎓 Academic Architecture (Software Architecture & Design):**
   - 8 Design Patterns (Chain of Responsibility, Strategy, Composite, Observer, Proxy/Decorator, Command, Builder, Singleton).
   - CAP Theorem AP Architecture Analysis (Why high-volume supermarket registers must prioritize Availability over synchronous blocking).

---

## 💾 Database Architecture (Do I Need Any External Database?)

* **For Vercel & Web Deployment:** **NO external database required!**  
  The application utilizes high-speed **In-Memory Cache & Browser Storage (`localStorage`)**. This guarantees that all rules and discounts persist across reloads with zero latency and zero hosting costs.
* **For Spring Boot Backend / POS Terminals:**  
  Uses an **Embedded H2 In-Memory Database**. It boots automatically in memory alongside the Spring application without requiring separate MySQL or PostgreSQL installations on local PCs.

---

## 🚀 How to Run Locally

```bash
cd "New Project/flagship-cloud-console"
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.
