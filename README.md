# FlagShip POS ⚡ — Smart Retail Feature-Flag & Gradual-Rollout Engine
### Point of Sale (POS) Architecture for Super Shop & Campus Retail
**Course:** Software Architecture & Design | **University:** Daffodil International University (DIU)  
**Lead Architect / Student:** Abdullah Al Osman (Student ID: `0242310005101460`)  
**Department:** Department of Software Engineering (SWE)

---

## 🏬 Executive Summary
**FlagShip POS** is an enterprise-grade retail Point of Sale (POS) and dynamic promotion engine engineered for modern superstores (such as Shwapno, Meena Bazar, and the DIU Campus Smart Superstore).

Designed with a modern sidebar layout and high-throughput architecture, it enables cash registers to scan items, identify student loyalty credentials, dynamically generate digital payment QR codes (bKash, Nagad, Rocket), and calculate tiered discounts in **under 20 microseconds locally**, ensuring retail lanes never stall even during network outages.

---

## 🛒 Key System Modules & Features

### 1. 📊 Super Shop Executive Dashboard
- **Live Sales & Revenue KPI Cards:** Real-time metrics for today's gross revenue, DIU campus rebates distributed, active promotion flags, and total shelf inventory units.
- **Recent Register Transactions Feed:** Live feed of cashier transactions with timestamp, student IDs, items purchased, and savings breakdown.
- **Payment Method Distribution:** Real-time analytics tracking revenue share across bKash, Nagad, Rocket, and Cash.

### 2. 🛒 Touchscreen POS Cash Register Terminal
- **Dynamic Catalog & Search:** Fast product search by name or 10-digit barcode across categories (Pantry & Rice, Snacks & Drinks, Groceries, Personal Care).
- **Student Loyalty Detection:** Live evaluation of student card ID (`0242310005101460`) and DIU institutional email (`osman@diu.edu.bd`).
- **Dynamic Multi-Rule Discount Engine:** Automatic real-time stacking of DIU student privilege (25%), digital payment rebate (10%), and mega basket thresholds.
- **Dynamic QR Code Payment Modal:** Cashier triggers a live QR code for bKash Merchant, Nagad Sheba, or Rocket with exact bill amounts.
- **Customer Mobile Portal Simulation:** Interactive portal simulating customer scanning the QR code on their smartphone, reviewing the live discounted bill, and submitting their TrxID.
- **Printable Thermal Supermarket Receipt:** High-resolution itemized VAT tax receipt with transaction ID, cashier name, barcode, and print command.

### 3. 📦 Products & Inventory Catalog Manager
- **Product Management:** Complete grid showing SKU images, 10-digit barcodes, category badges, unit prices, and stock counters.
- **Add New Product Modal:** Easily add new retail products with custom prices, categories, barcodes, and stock that immediately appear in the POS register.
- **Stock Replenishment Controls:** Quick buttons to adjust shelf inventory stock levels on the fly.

### 4. 🎛️ HQ Promotion Rules & FlagShip Engine
- **DIU Campus Privilege Rule (25% OFF):** Configurable discount percentage and real-time toggle.
- **Digital Payment Cashback (10% OFF):** Instant rebate for bKash, Nagad, Rocket, or Card checkout.
- **Mega Basket Threshold Perk (৳1,000+):** Unlocks ৳100 discount + Free Shahi Borhani voucher.
- **Master Emergency Kill-Switch:** Instantly disengage all promotional rules across all terminals within milliseconds.
- **Dynamic Custom Rule Builder:** Managers can add arbitrary rule conditions based on customer attributes anytime.

### 5. ⚙️ Store & Payment Gateway Settings
- **Store & Branch Identity:** Configure store name, campus location, VAT rate (%), and currency symbol (`৳ BDT`).
- **Merchant Account Settings:** Configure dedicated bKash Merchant number, Nagad Sheba number, and Rocket DBBL account.

### 6. 🎓 Course Architecture & SAD Academic Compliance
- **8 Design Patterns:** Chain of Responsibility, Strategy, Composite, Observer, Proxy/Decorator, Command, Builder, Singleton.
- **CAP Theorem Analysis:** Architectural justification for AP (Availability + Partition Tolerance) in retail checkout environments.

---

## 💾 Database Architecture (Do I Need Any External Database?)

* **For Web & Vercel Deployment:** **NO external database required!**  
  The system utilizes a high-speed **In-Memory Cache paired with browser `localStorage`**. This ensures zero server costs, zero setup friction, sub-millisecond evaluation (< 20 µs), and persistent storage across page reloads.
* **For Spring Boot Backend / Enterprise Terminals:**  
  Designed for an **Embedded H2 In-Memory Database** and `ConcurrentHashMap`. It starts automatically inside the application process without requiring MySQL, PostgreSQL, or MongoDB installation.

---

## 🚀 Running the Project Locally

```bash
# Navigate to the console directory
cd "New Project/flagship-cloud-console"

# Install dependencies (if not already installed)
npm install

# Start the Vite development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.
To produce a production bundle:
```bash
npm run build
```
