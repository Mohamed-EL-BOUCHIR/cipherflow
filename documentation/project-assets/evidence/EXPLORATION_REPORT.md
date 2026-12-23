# Exploration Process & Limitations Report

## 1. Objective

This report documents the inspection, verification, and visual evidence collection conducted for **MyCipherFlow** (*CipherFlow — Animated Algorithm Pipeline Workbench*) to support academic presentations, project defense, and technical reporting.

## 2. Methodology

1. **Static Source Audit** — Inspected directory layout, `git log`, `package.json`, `vite.config.ts`, `tsconfig.json`, all 3 HTML entry points (`index.html`, `app.html`, `guide.html`), `src/App.tsx`, `src/GuideApp.tsx`, `src/landing.ts`, `src/theme.ts`, `src/index.css`, all algorithm modules (`src/algorithms/`), all UI components (`src/components/`), the Guide page (`src/pages/Guide/`), and the interactive tour engine (`src/tour/`).
2. **Build & Type Verification** — Executed `npm run lint` (`tsc --noEmit`), `npm run build` (`vite build`), and verified `npm run dev` startup.
3. **Interactive Headless Browser Exploration** — Served the production `dist/` bundle locally and automated **Mozilla Firefox 153.9.0esr** via WebDriver BiDi (clean profile, zero DevTools/UI chrome) at `1920×1080` (desktop), `768×1024` (tablet), and `390×844` (mobile). Every page, algorithm, preset, error state, modal, tour, theme, and key pipeline workflow was triggered programmatically and verified against live DOM state.
4. **Visual QA Review** — Inspected captured PNGs to check readability, layout integrity, contrast, and animation settle state. An initial visual pass caught two mid-transition animation frames (Base64 and XOR Result bits fading in); affected frames were re-captured with a `1.15s–1.25s` settle delay and re-verified.
5. **Supporting Technical Artifacts** — Created architecture documentation, five editable Mermaid diagrams (`.mmd`), a verified tech stack inventory, a feature/algorithm/validation inventory, a build/test verification summary, and the formal 46-screenshot catalog.

## 3. Key Findings & Limitations

### 3.1 `README.md` vs. Active Branch Discrepancy
The most important finding from source inspection is that branch `deploy/stable-to-upstream` (commit `4bcc633`: *"fix: restore stable CipherFlow implementation"*) contains the earlier stable 4-algorithm implementation while retaining a newer `README.md`. Consequently, this evidence repository strictly documents what **actually runs in this local project**:
- **Present**: Caesar Cipher, Base64, XOR Cipher, Reverse Text, 3 built-in presets, 6 interactive tours, Catppuccin Latte/Mocha themes, retractable drag-and-drop sidebar, `localStorage` custom recipe saving, Decrypt round-trip inversion, standalone Guide page.
- **Absent on this branch**: ROT13, Vigenère, Atbash, Hex/Binary/URL ops, SHA-256, FR/EN switcher, URL hash recipe sharing (`#recipe=`), JSON export/import, Vitest suite, ESLint/Prettier scripts.

### 3.2 Unwired Code & Unused Dependencies
- `src/components/AddOperationModal.tsx` and `src/components/PresetsView.tsx` remain in the repository but are not imported anywhere in active code.
- `@google/genai`, `bootstrap`, `dotenv`, and `express` are listed in `package.json` but have zero imports in `src/` or HTML entry points.

### 3.3 Capture Environment Limitations
- **Offline Fonts**: Because external network requests were unavailable in the isolated verification environment, Google Fonts (`Plus Jakarta Sans`, `DM Sans`, `JetBrains Mono`) fell back cleanly to local system fonts. Typography spacing, hierarchy, and readability remained crisp.
- **Drag-and-Drop Ghost Preview**: Browser-native HTML5 drag ghost overlays cannot be rendered reliably in headless WebDriver BiDi; the resulting pipeline states (appended operations, Replace vs. Add insertion, reordered/bypassed cards) were captured instead.
- **Full-Page Capture Width**: Firefox BiDi's `origin: "document"` full-page captures subtract the 12px vertical scrollbar width (`1908px` instead of `1920px`). All 39 viewport screenshots are exact `1920×1080`.
- **Automated Tests**: No unit test runner exists on this branch; functional verification relied on `tsc --noEmit`, `vite build`, and live end-to-end assertions inside Firefox BiDi (zero console errors).

## 4. Deliverables Tree

```text
documentation/project-assets/
├── architecture/
│   └── ARCHITECTURE_OVERVIEW.md
├── diagrams/
│   ├── algorithm_execution_pipeline.mmd
│   ├── component_interaction.mmd
│   ├── navigation_flow.mmd
│   ├── recipe_processing_workflow.mmd
│   └── system_architecture.mmd
├── evidence/
│   ├── BUILD_AND_TEST_VERIFICATION.md
│   ├── EXPLORATION_REPORT.md
│   ├── FEATURE_INVENTORY.md
│   ├── TECH_STACK_INVENTORY.md
│   └── capture_report.json
├── inventory/
│   └── SCREENSHOT_CATALOG.md
└── screenshots/
    ├── 01_Landing/         (4 PNGs)
    ├── 02_Workbench/       (7 PNGs)
    ├── 03_Algorithms/      (8 PNGs)
    ├── 04_Recipe_Pipeline/ (6 PNGs)
    ├── 05_Presets/         (4 PNGs)
    ├── 06_Guide/           (8 PNGs)
    ├── 07_Interface/       (5 PNGs)
    └── 08_Responsive/      (4 PNGs)
```
