# SecurePay Homepage 


## Quick Start

```bash
npm install
npm run dev        # → http://localhost:5173
npm run build      # production build
npm run preview    # preview production build
```

---

## Tech Stack

| Layer         | Library / Tool                          |
|---------------|-----------------------------------------|
| Bundler       | Vite 5                                  |
| UI Framework  | React 18                                |
| 3D Engine     | Three.js r166 + @react-three/fiber      |
| Animations    | Framer Motion + CSS keyframes           |
| Smooth Scroll | Lenis                                   |
| Fonts         | Syne (display) + DM Sans (body)         |
| Styling       | Inline styles + CSS custom properties   |


---

## Page Sections (top → bottom)

| # | Section | Description |
|---|---------|-------------|
| 1 | **Hero** | Particle field + 3D tilt card + floating payment badges + live toasts |
| 2 | **Ticker** | Scrolling compliance strip — PCI-DSS, RBI, ISO 27001, SOC 2… |
| 3 | **Partners** | "Powered by Giants" — NPCI, Visa, Mastercard, RuPay, HDFC, SBI… |
| 4 | **Stats** | 2,500+ merchants · ₹1,200 Cr+ · 4.7★ · 99.9% uptime (real data) |
| 5 | **Products** | Tabbed: Payments & Collections / Banking & Core / Devices |
| 6 | **Transaction Flow** | 3D pipeline — UPI / Fraud Attempt / NEFT / Bulk Payout |
| 7 | **Devices** | 3D Soundbox model + QR Codes + Payment App |
| 8 | **Security** | Spinning 3D vault — click features to recolour the object |
| 9 | **Developers** | Syntax-highlighted code + API Reference / Dev Studio / Integrations |
| 10 | **Why Us** | 8-feature grid from brief — 24×7 support, fast onboarding, etc. |
| 11 | **Contact Form** | Full Name · State · City · Services · Message (exact brief spec) |
| 12 | **FAQ** | All 16 questions from brief across 5 categories |
| 13 | **Footer** | Full nav + RBI Registered PSP legal line + compliance badges |

---

## Design System

```css
--gold:   #c4891f → #f8cf6e   /* Primary — warm, premium, trust */
--cyan:   #00f0cc             /* Accent — speed, technology */
--blue:   #2463eb             /* Secondary accent */
--bg:     #03080f             /* Deep navy-black base */

--disp:   'Syne', sans-serif  /* Display — 800 weight headings */
--body:   'DM Sans', sans-serif /* Body — 300–600 weight */
```

---

## 3D Objects & Interactions

| Component | What it does |
|-----------|-------------|
| **Hero particle field** | 130 WebGL particles react to mouse with repulsion physics |
| **3D tilt card** | Credit card rotates on rotateX/Y following cursor in real time |
| **Payment method badges** | 8 floating labels (UPI, QR, POS, BBPS…) animate in on load |
| **Transaction Flow pipeline** | 6-node 3D pipeline — glowing orb travels between nodes; 4 switchable modes |
| **3D Soundbox** | Custom Three.js mesh — box body, speaker grille, screen, sound wave arcs — auto-animates |
| **Security vault** | Dual rotating toruses + icosahedron wireframe; clicking each security feature recolours the entire 3D object |

---

## Description 

**Design approach:**
The homepage is built around SecurePay's actual brand positioning — "Payments Solution For Everyone." The visual language uses deep navy-black with warm gold and electric teal accents to communicate premium trust without cold corporate distance. Every section directly maps to the homepage brief: real stats (2,500+ merchants, ₹1,200 Cr+, 4.7★), all 9 product descriptions, the exact contact form fields, and all 16 FAQs.

**Key highlights:**
A single-page, scroll-driven experience with 13 sections covering the full buyer journey — from product discovery and trust signals to developer onboarding and lead capture. The "Powered by Giants" partners strip, compliance ticker, and RBI/NPCI/PCI-DSS badges across three sections establish immediate trust. The tabbed product ecosystem lets users explore all three categories without leaving the page.

**Use of 3D/animations:**
Six distinct Three.js 3D objects are interactive: a particle field with mouse-repulsion physics, a credit card that tilts following the cursor, a custom Soundbox mesh with animated speaker rings, a Transaction Flow pipeline where a glowing orb travels through 6 payment nodes across 4 switchable modes (UPI, Fraud, NEFT, Bulk), and a spinning icosahedron-torus vault that changes colour when security features are clicked.

---

## Content Sources

All content is sourced directly from the official SecurePay homepage brief PDF:

- **Stats:** 2,500+ active merchants, ₹1,200 Cr+ transactions, 4.7 app rating
- **Products:** Payment Gateway, QR, POS, Auto Collect, Payout, BBPS, UPI Switch, Soundbox, Payment App
- **FAQs:** All 16 questions across Onboarding, Usage, Pricing, Security, APIs
- **Form fields:** Full Name, State, City, Services, Message

---
