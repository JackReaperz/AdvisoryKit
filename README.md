# AdvisorKit MY — Takaful & Life Protection Visual Toolkit

A mobile- & iPad-first web app built for Malaysian Dual-License (Takaful + Life) and Takaful-Only advisors.

## Features
- **Zero-Login, PDPA-Safe Onboarding**: Profile (Name, WhatsApp, Agency, License Type, Language) saved strictly in `localStorage`.
- **Dual-License vs Takaful-Only Mode**: Takaful-only colleagues lock their workspace to Shariah-compliant Takaful terminology (*Hibah, Faraid, Sumbangan/Contribution*); Dual-License advisors can toggle Takaful ↔ Conventional Life per client.
- **Bilingual (`EN` / `BM`)**: Full English and Bahasa Melayu UI, charts, summaries, and WhatsApp scripts.
- **3 Interactive Visual Calculators**:
  1. **Income Replacement & Hibah / Estate Gap** (with Hibah vs Faraid / Frozen Estate visual)
  2. **Medical Inflation & Company Medical Card Reality Check** (12–15% inflation curve + out-of-pocket shortfall)
  3. **Cost of Waiting** (illustrative age step-up + health insurability risk)
- **WhatsApp Outreach & Objection Playbook**: Categorized icebreakers, objection handlers, and follow-up scripts with Casual/Formal tone toggle, 1-tap WhatsApp launch (`wa.me`), and **"Show Visual Proof"** buttons linking straight to the matching chart.
- **Client Presentation Mode & Shareable Client Links**: Hide scripts during live meetings, share URL-encoded client-only links, copy WhatsApp summaries, or download PNG visual cards.

## Run Locally
Requires [Node.js 18+](https://nodejs.org/).

```bash
npm install
npm run dev
```

## Publish for Free (Recommended)
1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) or [netlify.com](https://app.netlify.com) and import the repository.
3. Build command: `npm run build` | Output directory: `dist`.
4. Share your live HTTPS link with colleagues and prospects!
