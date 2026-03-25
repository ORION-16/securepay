# SecurePay Homepage — Competition Submission

> **Deadline:** 26 March 2026 | **Prize:** ₹20,000 + Internship

## Quick Start

```bash
npm install
npm run dev        # → http://localhost:5173
npm run build      # production build
```

## Stack

| Layer | Library |
|---|---|
| Bundler | Vite 5 |
| UI | React 18 |
| 3D | Three.js r166 + @react-three/fiber |
| Animation | Framer Motion |
| Smooth scroll | Lenis |

## Sections (all in one page — competition-optimised)

1. **Hero** — WebGL particle field + interactive 3D tilt card + floating UPI/payment badges + live toast notifications
2. **Trust Ticker** — scrolling compliance strip (PCI-DSS, RBI, ISO 27001…)
3. **Partners** — "Powered by Giants" — NPCI, RBI, Visa, Mastercard, RuPay, HDFC, SBI, ICICI…
4. **Stats** — Animated counters: 2,500+ merchants · ₹1,200 Cr+ · 4.7★ · 99.9% uptime *(real PDF data)*
5. **Products** — Tabbed ecosystem: Payments & Collections / Banking & Core / Devices (all 9 products from PDF)
6. **Payment Flow** — 3D pipeline with 4 switchable modes: UPI / Fraud Attempt / NEFT / Bulk Payout
7. **Devices** — 3D Soundbox model (Three.js) + QR + Payment App descriptions
8. **Security** — Spinning 3D vault (click features to recolour) + RBI/PCI-DSS compliance badges
9. **Developers** — Syntax-highlighted code block + API/Dev Studio/Integrations feature list
10. **Why Us** — 8-feature grid (from PDF: 24×7 support, fast onboarding, measurable results…)
11. **Contact Form** — Full Name, State (dropdown), City, Services (dropdown), Message — *exact PDF spec*
12. **FAQ** — All 16 questions from PDF, categorised (Onboarding / Usage / Pricing / Security / APIs)
13. **Footer** — Full navigation, compliance badges, social links

## Design System

- **Primary:** `#c4891f` → `#f8cf6e` (warm gold)
- **Accent:** `#00f0cc` (electric teal)
- **Display font:** Syne 800
- **Body font:** DM Sans 300–600
- **BG:** `#03080f` (deep navy-black)

## 200-Word Submission Description

SecurePay's homepage is built around one concept: **"Payments for everyone, everywhere."** The design
uses a deep navy-black base with warm gold and electric teal accents — communicating premium trust
without cold corporate distance.

**3D & motion highlights:**
- WebGL particle field (Three.js) in the hero responds to cursor movement with repulsion physics
- Interactive credit card tilts in real time following the cursor — shows UPI logo, card details, and
  floating payment method badges (UPI, QR, POS, BBPS, WALLETS)
- A 3D Soundbox device animates in the Devices section with rotating speaker rings
- A spinning icosahedron/torus vault in Security changes colour when features are clicked
- A live 3D transaction pipeline shows money moving through 6 nodes — switchable between UPI,
  Fraud detection, NEFT, and Bulk Payout modes

**Content accuracy:** All stats (2,500+ merchants, ₹1,200 Cr+, 4.7★), all 9 product descriptions,
the full 16-question FAQ, and the exact contact form fields are sourced directly from SecurePay's
homepage brief.

**Trust signals:** RBI, NPCI, PCI-DSS, ISO 27001, SOC 2 compliance visible in 3 sections + footer.
