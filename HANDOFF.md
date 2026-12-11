# AdvisorKit MY — Project Handoff & Context for Antigravity

> **How to resume on another PC:** Open this folder as your active workspace in Antigravity, then tell the agent:
> *"Read `HANDOFF.md` and let's continue building AdvisorKit MY from where we left off."*

---

## 1. Who This App Is For & Core Goal
- **Primary User**: A Malaysian **Dual-License** Great Eastern Takaful (GETB) + Great Eastern Life (GELM) advisor.
- **Colleagues**: Mix of **Dual-License** agents and **Takaful-Only** agents.
- **Core Problem Solved**:
  1. Bridges the gap *between* cold/warm WhatsApp outreach (biggest pain point: starting conversations with strangers/warm contacts on WhatsApp) and Great Eastern's official iPad quotation app (which already calculates exact premiums once coverage is chosen).
  2. Uses **interactive visual calculators** + **emotional 5-act visual stories** + **human WhatsApp scripts** to visualize the need, handle objections, and move smoothly into an official GE quotation.
- **Compliance & Privacy (BNM / PDPA)**:
  - **Zero login / zero backend** — agent profile (Name, WhatsApp, Agency, License Type, Language) is stored only in `localStorage`.
  - Independent advisor brand (not impersonating official GE software) with clear educational disclaimer in footer.
  - Shareable client links encode profile + calculator inputs in URL query params (`?client=1&...`) and lock strictly into Client View (hiding all agent scripts).

---

## 2. Locked-In Design & UX Decisions
1. **License Modes**:
   - **Takaful-Only**: Locks the entire workspace to Shariah-compliant Takaful terminology (*Sumbangan / Contribution, Hibah Takaful, Faraid, Manfaat, Peserta*).
   - **Dual-License**: Per-client switcher in header (`Takaful` ↔ `Life`).
2. **Bilingual (`EN` / `BM`)**: Full English + natural Malaysian Bahasa Melayu toggle across calculators, stories, and WhatsApp scripts.
3. **Standardized 60-30-10 Color System (Material Design 3 + Refactoring UI)** (`src/index.css`, `src/utils/theme.ts`):
   - **Light Mode + Dark Mode** toggle (`dark` class on `<html>`).
   - **4 Harmonized Color Schemes** (`data-scheme` on `<html>`):
     - `classic`: Forest Emerald (Primary) + Heritage Crimson (Accent)
     - `royal`: Royal Navy (Primary) + Warm Gold (Accent)
     - `ocean`: Deep Teal (Primary) + Warm Coral (Accent)
     - `velvet`: Royal Plum (Primary) + Champagne Rose (Accent)
   - **Important Rule**: BOTH Primary and Companion Accent colors of the selected scheme must always appear harmoniously together across Light & Dark Mode (never hide one color behind a mode toggle).
4. **3 Visual Calculators**:
   - **Income Replacement & Hibah / Estate Gap** (`IncomeHibahCalc.tsx`) — sliders, runway, 5–10% comfort budget, Hibah vs. Faraid / Frozen Estate visual.
   - **Medical Inflation & Company Medical Card Reality Check** (`MedicalInflationCalc.tsx`) — 12–15% MY inflation curve vs. company limit + out-of-pocket shortfall.
   - **Cost of Waiting** (`CostOfWaitingCalc.tsx`) — **Age 0 to Age 70** (with Age 0 baby presets + parent tip) and **RM 15,000 to RM 4,000,000** coverage range (with quick chips + direct RM input).
   - All 3 calculators support **Copy WhatsApp Summary**, **Open in WhatsApp**, **Save PNG Card**, **Print/PDF**, and **Share Client Link** (`ActionBar.tsx`).
5. **5-Act Visual Story Player (`VisualStories.tsx`, `stories.ts`, `SketchScene.tsx`)**:
   - Uses **Freytag's 5-Act Pyramid** (*1. Start → 2. Incident → 3. Climax → 4. Resolution → 5. Ending*) + **StoryBrand** (*Client = Hero, Risk = Villain, Advisor/Plan = Guide*).
   - **Path View Selector with Auto-Resizing**: `Path A` (full-width) | `Show Both` (2-col split) | `Path B` (full-width) on Acts 3, 4, and 5.
   - **Art Style Preference**: Genuine, slightly imperfect semi-pro **hand-drawn / indie Malaysian sketchbook** style (Carl Richards *Behavior Gap* emotional charm—warm, human, not sterile corporate stock art).
   - Currently implemented with 24 bespoke hand-inked SVG sketchbook scenes (`SketchScene.tsx`) across 3 flagship stories (1. *Breadwinner's Sudden Exit*, 2. *The Rented Company Umbrella*, 3. *Young, Single & Invincible at 27*).
   - *(Note: 4 AI-generated watercolor sketch `.jpg`s for Story 1 were created earlier before hitting a temporary 4h47m image-gen quota; can optionally upgrade all 24 scenes to richer hand-drawn watercolor raster illustrations later if desired!)*
6. **Human Malaysian WhatsApp Scripts (`ScriptsHub.tsx`, `scripts.ts`)**:
   - Natural, conversational Malaysian EN & BM (no stiff corporate jargon).
   - 2-step warm openers (Msg 1 short check-in → Msg 2 soft pivot), honest permission-first cold outreach, life-milestone hook, empathetic objection handlers, and 1-tap **"Show Visual Proof"** buttons jumping straight to matching calculators.

---

## 3. Tech Stack & Local Commands
- **Stack**: Vite 6 + React 18 + TypeScript + Tailwind CSS 3 + Recharts + Lucide Icons + `html-to-image`
- **Setup on Home PC** (requires Node.js 18+):
  ```bash
  npm install
  npm run dev -- --host
  ```
- **Production Build**:
  ```bash
  npm run build
  ```
- **Free Publishing**: Push to GitHub and connect to **Vercel**, **Netlify**, or **Cloudflare Pages** (Build: `npm run build`, Output: `dist`).

---

## 4. Potential Next Steps to Explore on Home PC
- Review the 24 hand-drawn SVG scenes vs. generating richer watercolor sketchbook raster artwork for each beat once image quota resets.
- Add more Everyday / Extraordinary scenarios (e.g., *Surviving Cancer / CI Income Freeze*, *Baby's 2 AM Fever / Age 0 Medical Shield*).
- Test on phone/iPad in Present Mode and refine any copy, sliders, or script categories.
- Publish live to Vercel/Netlify so colleagues can test it on their own phones!
