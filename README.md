# 🍽️ LPU Boys Residential Dining Schedule — Architectural Edition

> **A precision-engineered, editorial-grade Progressive Web App** adhering to strict Anti-AI-Slop frontend architecture, WCAG AAA contrast compliance, and real-time residential dining telemetry.

🌐 **Live Production Link:** [https://lpu-mess-menu.vercel.app](https://lpu-mess-menu.vercel.app)

---

## 🏛️ Design System Pillars (Anti-AI-Slop Framework)

1. **Zero Toy Emojis as UI Icons**:
   - Every single icon is a precision vector SVG stroke glyph (Lucide/Heroicon architecture) with consistent 1.75px stroke widths. Zero floating emojis as action buttons.

2. **Obsidian & Hairline Architecture**:
   - Deep obsidian palette (`#09090b`), pure contrast white (`#ffffff`), and subtle 1px hairline borders (`rgba(255,255,255,0.08)`).
   - Micro dot-grid ambient texture for architectural depth.

3. **High-Density Telemetry Strip**:
   - Live real-time operational ticker: `CYCLE: ROTATION 01 / 02`, `REGIME: WINTER (NOV-FEB)`, `THERMAL DISPENSERS: ACTIVE`, and live tabular IST time.

4. **Tabular Dish Manifest Layout**:
   - Every dish is rendered with explicit role tags (`[MAIN SPECIAL]`, `[CONTINENTAL]`, `[LENTIL PULSE]`, `[MAIN CURRY]`, `[CONFECTION]`).
   - Clean tabular hierarchy with verified accompaniments and zero redundant card-in-card nesting.

5. **Botanical Seasonal Resolution**:
   - Items with `Seasonal Vegetable*` in the university circular automatically resolve to verified winter vegetables (`WINTER ROTATION VERIFIED: JIMIKAND MATAR`, `SHALGAM MATAR`, `CAULIFLOWER PORIYAL`).

6. **PWA Native Offline Persistence**:
   - Installs directly to homescreens on Android, iOS Safari, and Windows desktop. Zero latency, works offline when hostel Wi-Fi drops.

---

## 📂 File Directory

```
d:\Mess Menu\
├── index.html                  # Semantic editorial shell with precision SVGs
├── style.css                   # Obsidian design system, hairline borders, strict scale
├── app.js                      # Telemetry controller, PWA lifecycle, vector glyph generator
├── data.js                     # 100% verified 14-day schedule data & seasonal lookups
├── sw.js                       # Service Worker for offline PWA caching
├── manifest.json               # Web App Manifest for device deployment
├── icon-192.png                # Precision vector app icon (192px)
├── icon-512.png                # Precision vector app icon (512px)
├── favicon.png                 # Browser tab favicon
├── Install-Desktop-App.bat     # Windows desktop 1-click installer
├── create-shortcut.ps1         # Desktop shortcut generator
├── mess-services-poster.jpg    # High-resolution Page 2 official circular notice
├── vercel.json                 # Vercel deployment & PWA headers config
└── README.md                   # System documentation
```
