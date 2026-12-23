# Technology Stack & Dependencies Inventory

Verified directly from [package.json](../../../package.json), [tsconfig.json](../../../tsconfig.json), [vite.config.ts](../../../vite.config.ts), and import scans across `src/`.

## 1. Runtime & Environment (Verified)

| Tool / Runtime | Version | Purpose |
|---|---|---|
| Node.js | `v20.19.2` | JavaScript runtime for Vite build & dev tooling |
| npm | `9.2.0` | Package manager |
| TypeScript | `^5.6.3` | Static type checking (`tsc --noEmit`) |
| Vite | `^5.4.11` (lockfile/runtime `v5.4.21`) | Multi-page dev server & Rollup production bundler |
| Browser used for QA | Mozilla Firefox `153.9.0esr` | Headless WebDriver BiDi visual verification |

## 2. Production Dependencies (`package.json`)

| Package | Version Spec | Actually Imported in `src/`? | Usage |
|---|---|---|---|
| `react` | `^18.3.1` | Yes | UI rendering, hooks (`useState`, `useEffect`, `useMemo`, `useRef`, `useCallback`) |
| `react-dom` | `^18.3.1` | Yes | `createRoot()` bootstrap in `src/main.tsx` and `src/guide-main.tsx` |
| `motion` | `^11.11.17` | Yes (`motion/react`) | `motion`, `AnimatePresence`, `layout` transitions, `useReducedMotion` |
| `lucide-react` | `^0.456.0` | Yes | SVG UI iconography across Workbench, Guide, and Tours |
| `@google/genai` | `^0.7.0` | **No** (0 imports) | Unused dependency present in `package.json` |
| `bootstrap` | `^5.3.9` | **No** (0 imports) | Unused dependency present in `package.json` |
| `dotenv` | `^16.4.5` | **No** (0 imports) | Unused dependency present in `package.json` |
| `express` | `^4.21.1` | **No** (0 imports) | Unused dependency present in `package.json` |

## 3. Development Dependencies (`package.json`)

| Package | Version Spec | Purpose |
|---|---|---|
| `@vitejs/plugin-react` | `^4.3.3` | React Fast Refresh & JSX transform |
| `@tailwindcss/vite` | `^4.0.0` | Tailwind CSS v4 Vite integration |
| `tailwindcss` | `^4.0.0` | Utility-first CSS framework with `@theme inline` tokens |
| `typescript` | `^5.6.3` | Type checker (`npm run lint` runs `tsc --noEmit`) |
| `vite` | `^5.4.11` | Build & dev server |
| `@types/react` | `^18.3.12` | React TypeScript definitions |
| `@types/react-dom` | `^18.3.12` | React DOM TypeScript definitions |
| `@types/node` | `^22.9.0` | Node.js TypeScript definitions |
| `@types/express` | `^4.17.21` | Unused Express type definitions |
| `tsx` | `^4.19.2` | TypeScript runner (unused by npm scripts) |

## 4. Typography & Visual Design Tokens

- **Color Palette**: Catppuccin **Latte** (light) and **Mocha** (dark) defined as CSS custom properties in `src/index.css`.
- **Web Fonts** (referenced via Google Fonts `<link>` in HTML entries):
  - Display: `Plus Jakarta Sans` (500, 600, 700, 800)
  - Body: `DM Sans` (400, 500, 600)
  - Monospace: `JetBrains Mono` (400, 500, 600)
  - Fallback stack: `ui-sans-serif, system-ui, sans-serif` / `ui-monospace, SFMono-Regular, Menlo, monospace`
- Note: In offline/isolated environments without external network access, the browser gracefully renders with the system fallback font stack.

## 5. Available npm Scripts (`package.json`)

| Script | Exact Command | Exists? | Status |
|---|---|---|---|
| `npm run dev` | `vite --port=3000 --host=0.0.0.0` | Yes | Verified ready in 900 ms |
| `npm run build` | `vite build` | Yes | Verified exit code 0 (7.24 s) |
| `npm run preview` | `vite preview` | Yes | Not executed |
| `npm run lint` | `tsc --noEmit` | Yes | Verified exit code 0 (0 errors) |
| `npm run clean` | `rm -rf dist server.js` | Yes | Not executed (preserved `dist/`) |
| `npm test` | *N/A* | **No** | Listed in `README.md`, absent in `package.json` |
| `npm run typecheck` | *N/A* | **No** | Listed in `README.md`, absent in `package.json` |
| `npm run format` / `format:check` | *N/A* | **No** | Listed in `README.md`, absent in `package.json` |

## 6. Production Build Artifacts (`vite build`)

Executed on 2026-12-23 (`1941 modules transformed`):

| Output File | Raw Size | Gzip Size |
|---|---|---|
| `dist/guide.html` | 1.76 kB | 0.86 kB |
| `dist/app.html` | 2.11 kB | 0.94 kB |
| `dist/index.html` | 13.94 kB | 3.58 kB |
| `dist/assets/guide-sy9OaxES.css` | 9.41 kB | 2.07 kB |
| `dist/assets/index-CON3TLqf.css` | 35.72 kB | 7.00 kB |
| `dist/assets/index-cNw2dsqn.js` | 1.01 kB | 0.53 kB |
| `dist/assets/main-UsU6gvbW.js` | 2.22 kB | 1.15 kB |
| `dist/assets/guide-DWeMEK10.js` | 14.70 kB | 4.58 kB |
| `dist/assets/app-_x0pnWxI.js` | 75.95 kB | 18.56 kB |
| `dist/assets/TourMenu-BEVkkJMU.js` | 273.05 kB | 88.34 kB |
