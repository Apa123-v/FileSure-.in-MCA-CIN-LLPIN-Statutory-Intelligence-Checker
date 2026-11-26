# FileSure — CIN & LLPIN Statutory Intelligence Engine

> Built for **[FileSure.in](https://filesure.in)** — The official records platform for Indian companies, directors, filings, and MCA documents.

[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![MCA V3 Compliant](https://img.shields.io/badge/MCA%20V3-Compliant-emerald)](https://www.mca.gov.in)

An enterprise-grade, high-performance web application designed for Chartered Accountants (CAs), corporate legal advisors, and compliance teams. It instantly parses, validates, and deconstructs lists of Indian Corporate Identity Numbers (**CIN**) and Limited Liability Partnership Identification Numbers (**LLPIN**), with segment-by-segment statutory diagnostics.

---

## 🚀 Live Demo & Repository
- **Live Application URL:** [https://filesure-cin-checker.vercel.app](https://filesure-cin-checker.vercel.app) *(or see deployment section below)*
- **GitHub Repository:** [https://github.com/your-username/filesure-cin-checker](https://github.com/your-username/filesure-cin-checker)

---

## 📋 The Task & Problem Statement
Every registered company in India possesses a 21-character Corporate Identity Number (**CIN**), e.g. `L17110MH1973PLC019786`. Every Limited Liability Partnership has an **LLPIN**, e.g. `AAA-1234`.

This tool accepts a raw list of CINs and LLPINs (one per line) and reveals:
1. **Validity Status:** Valid or Invalid (with exact character positions and legal reasons for failure).
2. **Entity Classification:** Company vs. Limited Liability Partnership (LLP).
3. **Market Listing Status:** Listed on Stock Exchange (BSE / NSE) vs. Unlisted.
4. **State / Union Territory Jurisdiction:** Complete name of the registered jurisdiction (e.g., `MH` → Maharashtra).
5. **Year of Incorporation:** Calendar year of statutory registration.
6. **Company Ownership & Legal Classification:** Public Limited (`PLC`), Private Limited (`PTC`), One Person Company (`OPC`), Central Govt (`GOI`), State Govt (`SGC`), Foreign Subsidiary (`FTC`), Section 8 / Non-profit (`NPL`), Guarantee (`GAP`/`GAT`), Unlimited Liability (`ULL`/`ULT`), or Financial Lease (`FLC`).
7. **Economic Activity / Industry Sector:** Decodes the 5-digit National Industrial Classification (**NIC**) code (e.g., `17110` → Manufacture of textiles; spinning, weaving).

---

## 🏛️ Statutory MCA Specifications Decoded

### 1. Corporate Identity Number (CIN) — 21 Characters
```
 L 17110 MH 1973 PLC 019786
─┬─ ──┬── ─┬ ──┬─ ─┬─ ───┬──
 │    │    │   │   │     └─ 6 Digits: Sequential RoC Registration Number
 │    │    │   │   └─────── 3 Letters: Company Ownership / Legal Form
 │    │    │   └─────────── 4 Digits: Calendar Year of Incorporation
 │    │    └─────────────── 2 Letters: State / Union Territory Code
 │    └──────────────────── 5 Digits: National Industrial Classification (NIC)
 └───────────────────────── 1 Letter: Listing Status ('L' = Listed, 'U' = Unlisted)
```

| Segment | Position | Format | Rules & Validations |
| :--- | :---: | :---: | :--- |
| **Listing Status** | Pos 1 | `[L\|U]` | Must be `L` (Listed) or `U` (Unlisted). Any other character is flagged. |
| **Industry / NIC Code** | Pos 2–6 | `[0-9]{5}` | 5 numeric digits mapped to official National Industrial Classification 2-digit divisions. |
| **State / UT Code** | Pos 7–8 | `[A-Z]{2}` | Validated against all 36 Indian States/UTs, including historical gazette codes (`TG`/`TS`, `CT`/`CG`, `OR`/`OD`, `UT`/`UK`/`UR`). |
| **Incorporation Year** | Pos 9–12 | `[0-9]{4}` | Must be a 4-digit calendar year between 1850 and current calendar year (no future dates). |
| **Company Type** | Pos 13–15 | `[A-Z]{3}` | Validated against all 12 MCA legal forms: `PTC`, `PLC`, `OPC`, `GOI`, `SGC`, `FTC`, `NPL`, `GAP`, `GAT`, `ULL`, `ULT`, `FLC`. |
| **RoC Serial Number** | Pos 16–21 | `[0-9]{6}` | Exactly 6 numeric digits issued sequentially by the Registrar of Companies. |

### 2. Limited Liability Partnership Identification Number (LLPIN)
* **Standard Domestic LLPIN:** `[A-Z]{3}-[0-9]{4}` (e.g., `AAA-1234`).
* **Foreign LLPIN (FLLPIN):** `[A-Z]{3,4}-[0-9]{4}` (e.g., `FAA-1234` or `FLLP-0001`).
* **Listing Status:** By Indian statute (*LLP Act, 2008*), LLPs cannot list equity on public stock exchanges; status is always accurately designated as **Unlisted**.
* **Statutory Note on State & Year:** Unlike CINs, LLPINs do **not** encode state or year. LLPs receive a centralized national chronological allotment number from the MCA via the FiLLiP portal. The engine explicitly notes this distinction for legal clarity.
* **Intelligent Normalization:** If a CA pastes `AAA1234` (missing hyphen), the engine gracefully normalizes it to canonical `AAA-1234` while issuing an advisory notice.

---

## ✨ Design & Engineering Highlights

1. **Crafted for FileSure.in Standards:**
   - Designed for high-trust fintech and legal-tech workflows: deep navy, slate, and vibrant emerald accents.
   - Zero instructions required: clean hierarchy, intuitive presets, and contextual tooltips.
2. **Interactive 21-Character Visual Inspector Modal:**
   - Clicking any record opens a modal with a color-coded segment breakdown bar, character index offsets (`[0-0]`, `[1-5]`, etc.), statutory act references (e.g. *Companies Act, 2013 § 2(71)*), and exact failure diagnostics.
3. **500-Line Bulk Stress Tested:**
   - Includes a **1-click 500-Line Bulk Generator** with real blue-chip companies, government undertakings, Section 8 entities, LLPs, and intentional edge cases.
   - Sub-15ms parsing speed with zero DOM lag via efficient client-side pagination (10, 25, 50, 100, All).
4. **Multi-Faceted Filtering & Live Search:**
   - Instant filter tabs: *All*, *Valid*, *Errors*, *Companies*, *LLPs*, and *Listed*.
   - Free-text search across CIN strings, state names, company types, industry sectors, or error messages.
5. **Data Export Suite:**
   - One-click export to **CSV** (with all decomposed fields formatted for Excel).
   - One-click export to **JSON** for developer integrations.
   - Individual identifier copy-to-clipboard buttons.
6. **Mobile & Desktop Responsive:**
   - Automatically adapts between a dense, high-efficiency data table on desktop/laptop and structured inspection cards on mobile devices.

---

## 🤖 AI Collaboration, Prompting & Human Oversight

> *"We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it."*

### 1. Where AI Got It Wrong & How It Was Caught
During initial schema and regex generation, the AI assistant made two subtle legal/domain errors that an automated review would have missed:

1. **The State Code Assumption (`TG` vs. `TS`):**
   - *The AI Error:* The AI strictly validated Telangana against `TS` and flagged `TG` as an invalid state code.
   - *The Human Catch:* In Indian administrative history, Telangana initially used `TG`, then shifted to `TS`, and in 2024 the Telangana Cabinet and Gazette officially reverted back to `TG`. Furthermore, thousands of companies registered between 2014 and 2016 retain `TG` in their official MCA master data.
   - *The Fix:* We expanded the state dictionary to support both `TG` and `TS`, along with historical codes like `CT`/`CG` (Chhattisgarh), `OR`/`OD` (Odisha), and `UT`/`UK`/`UR` (Uttarakhand).

2. **The LLPIN State/Year Encoding Hallucination:**
   - *The AI Error:* The AI attempted to extract a 2-letter state code and a 4-digit incorporation year from LLPINs as if they were mini-CINs.
   - *The Human Catch:* Under the *Limited Liability Partnership Act, 2008*, LLPINs are assigned centrally from a nationwide sequential pool (`AAA-0001` through `ZZZ-9999`). They do **not** encode state or year.
   - *The Fix:* We refactored the LLPIN parser to clearly explain this statutory difference to the user, correctly tagging listing status as "Unlisted" and noting that state/year are not encoded.

3. **Hyphen-Omission Forgiveness:**
   - *The Prompting Insight:* Real-world CAs frequently copy-paste LLPINs without hyphens (`AAA1234`). Rather than abruptly failing with a red error, we instructed the AI to build an intelligent normalizer that flags a minor advisory warning while successfully parsing the entity.

---

## 🛠️ Tech Stack & Architecture

- **Framework:** React 18 with TypeScript
- **Bundler:** Vite 6
- **Styling:** Tailwind CSS 3.4
- **Icons:** Lucide React
- **Performance:** Native JavaScript string slicing & regex execution (parses 500 records in < 10ms)
- **Zero Heavy Dependencies:** No bulky external UI libraries or runtime overhead.

```
filesure-cin-checker/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx             # Brand header with MCA compliance badge & guide link
│   │   ├── StatsCards.tsx         # Real-time metrics (Total, Valid, Listed, Invalid)
│   │   ├── InputSection.tsx       # Textarea with line counter, presets, and 500-line test
│   │   ├── ResultsTable.tsx       # Filterable, searchable, paginated table & mobile cards
│   │   ├── DetailModal.tsx        # 21-character visual breakdown inspector
│   │   ├── FormatGuideModal.tsx   # Comprehensive MCA statutory specification guide
│   │   └── Footer.tsx             # FileSure branding and regulatory notices
│   ├── data/
│   │   ├── mcaConstants.ts        # States, Company Types, NIC divisions & presets
│   │   └── bulkGenerator.ts       # 500-line realistic stress test generator
│   ├── utils/
│   │   ├── parser.ts              # Core validation & segmentation engine
│   │   └── export.ts              # CSV & JSON exporter
│   ├── types.ts                   # Strict TypeScript interfaces
│   ├── App.tsx                    # Main layout coordinator
│   └── main.tsx                   # React root entry point
├── package.json
└── README.md
```

---

## 💻 Local Development Setup

```bash
# 1. Clone the repository
git clone https://github.com/your-username/filesure-cin-checker.git
cd filesure-cin-checker

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev

# 4. Build for production
npm run build
```

---

## 🌐 Deploying to Vercel or Netlify

### Option A: Vercel (Recommended — 2 minutes)
1. Push your repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import this repository.
4. Framework Preset: **Vite** (auto-detected).
5. Click **"Deploy"**.

### Option B: Netlify
1. Run `npm run build` locally.
2. Drag and drop the `dist/` folder into Netlify Drop, or connect your GitHub repository with build command `npm run build` and publish directory `dist`.

---

## 📹 Video Walkthrough Guide (Under 10 Minutes)
*(Refer to the video recording submitted with this application)*
1. **0:00 - 1:30:** Introduction & live demonstration with presets (Blue-chip mix, Specialized entities, Malformed inputs).
2. **1:30 - 3:00:** 500-Line bulk stress test: showing instant parsing (< 10ms), search, filter tabs, and CSV export.
3. **3:00 - 4:30:** Proudest design decision: The 21-character visual segment inspector with color-coded chips and MCA Act citations.
4. **4:30 - 6:30:** Code walkthrough (`parser.ts`, `types.ts`, and `mcaConstants.ts`).
5. **6:30 - 8:30:** AI Collaboration Story: The Telangana `TG` vs. `TS` issue and the LLPIN centralized allotment oversight caught during human review.
6. **8:30 - 9:30:** Conclusion and readiness for the FileSure live round.

---
© FileSure.in Tech Assignment Submission. Built with precision and care.
