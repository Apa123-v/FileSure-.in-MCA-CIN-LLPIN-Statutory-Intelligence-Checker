# Video Script & Live Round Preparation Guide
### FileSure Tech Assignment: CIN & LLPIN Checker

This guide is designed to help you record the **10-minute video walkthrough** with maximum confidence and prepare for the **30-minute live coding round**.

---

## Part 1: The 10-Minute Video Walkthrough Script

### Video Requirements Checklist:
- [ ] Screen recording + webcam (face visible) + clear microphone audio
- [ ] Duration: **Under 10 minutes** (aim for 7–8 minutes)
- [ ] Must cover:
  1. Show the page working with various inputs (valid, invalid, 500 lines).
  2. Explain **one design decision** you are proud of.
  3. Walk through the core code architecture.
  4. Highlight **at least one place the AI got something wrong** and how you caught and corrected it.

---

### Step-by-Step Recording Timeline (Target: ~8 Minutes)

#### 0:00 – 1:00 | Introduction & Overview
- **Visual:** Your face + Browser showing the running web page (at `localhost:5173` or your live URL).
- **Say:**
  > *"Hi team FileSure, I'm [Your Name]. Today I'm presenting my submission for the FileSure CIN & LLPIN Statutory Intelligence Checker.
  > FileSure is the gold standard for official records of Indian companies and LLPs. When building this, my goal wasn't just to write a regex validator; I wanted to build an enterprise-grade tool that a Chartered Accountant, corporate lawyer, or diligence team could use tomorrow morning on filesure.in with zero friction and total trust."*

#### 1:00 – 2:45 | Live Demonstration & Edge Cases
- **Visual:** Browser screen.
- **Actions:**
  1. **Show Default Mix:** Point out Reliance, TCS, Infosys, Zomato, HDFC Bank, and LLPs already loaded on first visit.
  2. **Click "⚠️ Error Edge Cases" Preset:**
     - Show the table updating instantly.
     - Highlight: A 20-character truncated CIN, an invalid listing status `'M'`, a non-existent state code `'ZZ'`, a future year `'2099'`, and an impossible early year `'1810'`.
     - Point out the red badge showing the exact number of errors and the pinpointed failure message.
  3. **Click "⚡ 500 Bulk Test" Preset:**
     - Show the KPI card: *Total Analyzed: 500 in 6 ms*.
     - Demonstrate real-time search: type `"Maharashtra"` or `"PLC"` or `"Invalid"` to show instantaneous filtering.
     - Show pagination: flip through pages (10, 25, 50, 100, All) with silky smooth 60fps performance and zero DOM lag.
  4. **Export Demonstration:**
     - Click **Export CSV**: show the downloaded file with all decomposed columns ready for Excel.

#### 2:45 – 4:30 | The Proud Design Decision
- **Visual:** Click on any row (e.g. Reliance `L17110MH1973PLC019786`) to trigger the **Interactive 21-Character Visual Inspector Modal**.
- **Say:**
  > *"The design decision I am proudest of is this **Interactive 21-Character Visual Segment Inspector**.
  > Most validation tools simply output a generic 'Invalid format' or a flat list of strings. But for CAs and legal associates, every character in a CIN has specific statutory significance under the Companies Act, 2013.
  > In this inspector:
  > - Each character group is visually isolated into distinct color-coded chips with exact string slice ranges.
  > - We decode the 5-digit NIC code into the official National Industrial Classification sector (e.g. 17110 = Textiles).
  > - We display the exact statutory clause, such as Companies Act § 2(71) for Public Limited Companies.
  > - And if an input fails, only the specific corrupted segment is highlighted in red with an actionable legal explanation.
  > This bridges the gap between raw data validation and true regulatory intelligence."*

#### 4:30 – 6:15 | Code Architecture Walkthrough
- **Visual:** VS Code / Editor.
- **Show & Explain:**
  1. `src/utils/parser.ts`:
     - Show `parseBulkInputs` and `parseCIN`: explain how it does a single-pass O(N) evaluation with native string slicing for maximum throughput.
     - Show `parseLLPIN`: explain how it detects domestic LLPs (`AAA-1234`) and foreign LLPs (`FAA-1234`), and automatically tolerates/normalizes missing hyphens (`AAA1234`) with an advisory notice.
  2. `src/data/mcaConstants.ts`:
     - Show the comprehensive mapping of all 36 Indian States and Union Territories (including historical/gazette codes like `TG`/`TS`, `CT`/`CG`, `OR`/`OD`, `UT`/`UK`/`UR`).
     - Show the 12 MCA company classifications (`PTC`, `PLC`, `OPC`, `GOI`, `SGC`, `FTC`, `NPL`, `GAP`, `GAT`, `ULL`, `ULT`, `FLC`).
     - Show the NIC 2-digit divisions for economic activities.

#### 6:15 – 7:45 | Where the AI Got It Wrong & How I Caught It
- **Visual:** Camera on face + screen pointing to `mcaConstants.ts` or `parser.ts`.
- **Say:**
  > *"FileSure asked to show where AI got something wrong and how I caught it. During this build, AI made two critical legal and administrative errors that required human domain expertise to catch:
  >
  > **First: The Telangana State Code (`TG` vs. `TS`).**
  > When I asked the AI to validate Indian state codes, it strictly validated against `TS` and marked `TG` as invalid. But knowing Indian corporate registry history, Telangana initially used `TG`, later used `TS`, and just this past year in 2024, the state officially reverted back to `TG`. Thousands of active MCA corporate filings still use `TG`. If we had accepted the AI's first regex, real Indian companies would have been falsely marked invalid. I caught this and expanded the state dictionary to support both.
  >
  > **Second: The LLPIN State and Year Hallucination.**
  > The AI initially tried to extract state codes and incorporation years from LLPINs as if they were mini-CINs. I caught this fundamental misunderstanding: under the Limited Liability Partnership Act, 2008, LLPs are registered centrally through a nationwide sequential allotment (`AAA-0001` upwards). They do not encode state or year. I corrected the AI's parser, properly marked listing status as 'Unlisted' by statute, and added explicit legal notes explaining why state and year are not in the identifier."*

#### 7:45 – 8:30 | Conclusion & Wrap-up
- **Say:**
  > *"To summarize: the app is fully type-safe, built with React and Tailwind, parses 500 lines in milliseconds, exports to CSV and JSON, and is ready for deployment.
  > I've included the live link, GitHub repo, unedited AI transcripts, and this video. Thank you for your time, and I look forward to the live round!"*

---

## Part 2: Preparing for the 30-Minute Live Round

In the live round, FileSure will ask you to share your screen and make a live modification to your codebase using AI tools.

### Key Things Interviewers Test:
1. **How you prompt:** Do you give clear context, constraints, and edge cases to the AI?
2. **How you verify:** Do you test the AI's output immediately or blindly copy-paste?
3. **Your command of the codebase:** Do you know exactly which file to touch?

### Anticipated Live Changes & How to Solve Them:

#### Scenario 1: "Add a new company type, e.g., IFSC Companies or Producer Companies (`FTC` / `PRC`)"
- **File to touch:** `src/data/mcaConstants.ts`
- **What to do:**
  Add a new entry to `MCA_COMPANY_TYPES`:
  ```ts
  'PRC': {
    code: 'PRC',
    name: 'Producer Company',
    description: 'Companies formed by primary agricultural producers under Part IXA of the Companies Act.',
    legalAct: 'Companies Act, 2013 § 378A',
    isPublic: false,
    category: 'Private Limited',
  }
  ```
  The parser, table, modal, and export will immediately reflect this automatically!

#### Scenario 2: "Add an extra filter button or summary metric (e.g., Section 8 / Non-Profit count)"
- **File to touch:** `src/components/ResultsTable.tsx` and `src/components/StatsCards.tsx`
- **What to do:**
  Filter results where `item.companyTypeCode === 'NPL'`.

#### Scenario 3: "Add copy-to-clipboard for the entire table as Markdown or TSV"
- **File to touch:** `src/utils/export.ts`
- **What to do:**
  Map the results array into tab-separated values (`\t`) and call `navigator.clipboard.writeText(tsvContent)`.

#### Scenario 4: "Add client-side sorting by Year or Serial"
- **File to touch:** `src/components/ResultsTable.tsx`
- **What to do:**
  Add a `sortField` state (`'year' | 'name' | 'line'`) and sort before pagination.

### Live Round Mindset:
- Speak your thoughts out loud.
- Prompt the AI with: *"We have a TypeScript Vite React project. In `src/...`, modify X so that Y behaves like Z. Ensure type safety."*
- Review the diff before saving.
- Check the terminal (`npm run build`) or browser to confirm it works.
