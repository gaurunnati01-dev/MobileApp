# U-GAUR — Everyday E-Commerce & Instant Delivery Marketplace

**Live App:** [ugaur.vercel.app](https://ugaur.vercel.app/)  
**Repository:** [gaurunnati01-dev/MobileApp](https://github.com/gaurunnati01-dev/MobileApp)

U-GAUR is a responsive, editorial e-commerce marketplace built with **React 18**, **Material UI v5**, **Framer Motion**, and **React Router v6**, integrating live free public APIs with deterministic offline fallbacks and a sandboxed multi-rail Payment Gateway checkout.

---

## Core Architecture & Features (Free APIs Only)

- **Live Catalog & Fallback Engine (`src/services/catalogApi.js`):** Hydrates up to 194 products across 24 categories using **DummyJSON** + **FakeStore API**, with instant offline catalog fallback when APIs rate-limit or timeout.
- **India Postal Pincode Serviceability:** Real-time PIN lookup via `api.postalpincode.in` auto-filling City, State, fulfillment hub, COD eligibility, and SLA (`Tomorrow by 9 PM` for metro hubs).
- **Interactive Payment Gateway (`src/components/PaymentGatewayModal.js`):**
  - **UPI / Instant QR:** Generates live `upi://pay` QR codes via free **QR Server API** (`api.qrserver.com`) with inline SVG fallback + VPA validation.
  - **Credit / Debit / RuPay Card:** Standard **Luhn checksum** validation, automatic network detection (`VISA`, `MASTERCARD`, `RUPAY`, `AMEX`), and 1-click test cards.
  - **Netbanking & No-Cost EMI:** Major bank selector with 3/6-month 0% APR EMI schedule.
  - **Idempotency & 3DS Challenge:** Generates an `Idempotency-Key` (`idem_...`) per attempt, includes a 3DS OTP challenge (`482910`), and supports simulated bank decline + safe retry without duplicate debits.
- **Tax Invoice & Live Order Tracking (`src/pages/Checkout.js`, `src/components/Navbar.js`):**
  - Generates an itemized **18% GST (CGST 9% + SGST 9%) Tax Invoice** with downloadable `.txt` receipt, Transaction ID, RRN, and Idempotency Key.
  - Interactive **Orders Drawer** with 4-stage fulfillment tracker (`Confirmed → Packed → Shipped → Delivered`), milestone progression, and 1-click Reorder.
- **Customer Auth (`src/context/AuthContext.js`):** Works seamlessly in production via persistent `localStorage` sessions + **1-Click Demo Shopper Login**, or connects to a custom backend when `REACT_APP_API_URL` is provided.

---

## Local Development

```bash
npm install
npm start       # Development server at http://localhost:3000
npm run build   # Production bundle
```
