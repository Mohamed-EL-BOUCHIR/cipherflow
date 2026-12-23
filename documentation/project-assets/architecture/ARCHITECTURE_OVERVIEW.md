# MyCipherFlow — Technical Architecture Overview

## 1. Executive Summary

**MyCipherFlow** (*CipherFlow — Animated Algorithm Pipeline Workbench*) is a client-side educational web application built with **React 18**, **TypeScript**, **Vite 5**, **Tailwind CSS 4**, and **Motion**. Rather than presenting cryptographic and encoding transformations as opaque black-box outputs, it executes chains ("recipes") of operations purely in the browser and renders frame-by-frame animated traces for every intermediate stage.

> [!NOTE]
> All documentation in this repository reflects the **actual verified source code** on branch `deploy/stable-to-upstream` (commit `4bcc633`). Several features described in the root `README.md` (additional algorithms, French/English localization, Vitest/ESLint/Prettier) are **not present** in this branch and are documented explicitly in [FEATURE_INVENTORY.md](../evidence/FEATURE_INVENTORY.md).

---

## 2. Multi-Page Application (MPA) Architecture

Vite compiles three independent HTML entry points defined in `vite.config.ts`:

| Entry Point | Source Bootstrap | Framework | Responsibility |
|---|---|---|---|
| `index.html` | `src/landing.ts` | Vanilla TypeScript | Static presentation page with Canvas2D Matrix glyph background, Notion-style scroll-spy Table of Contents, example pipeline card, workflow overview, and navigation CTAs |
| `app.html` | `src/main.tsx` → `src/App.tsx` | React 18 SPA | Interactive Workbench: retractable Library sidebar, Input panel, draggable Recipe Pipeline, Animation Stage with visualizers & playback controls, Output panel, and Interactive Guided Tours |
| `guide.html` | `src/guide-main.tsx` → `src/GuideApp.tsx` | React 18 SPA | Standalone Application Guide with 6 chapters, sticky side TOC, algorithm summary, FAQ accordion, and direct tour launcher (`app.html?tour=<id>`) |

Each HTML entry includes a synchronous inline `<head>` script that reads `localStorage.getItem('cipherflow-theme')` (falling back to `prefers-color-scheme: dark`) and sets `<html data-theme="light|dark">` before first paint to prevent a flash of unstyled theme.

See editable diagram: [system_architecture.mmd](../diagrams/system_architecture.mmd)

---

## 3. Directory Structure

```text
MyCipherFlow/
├── index.html                    # Landing page entry point
├── app.html                      # Interactive Workbench entry point
├── guide.html                    # Standalone Guide entry point
├── vite.config.ts                # Vite MPA config & Tailwind plugin
├── tsconfig.json                 # TypeScript configuration (ES2022, react-jsx)
├── package.json                  # Dependencies & npm scripts
├── public/                       # Static favicon assets (ICO, SVG)
├── docs/
│   └── interactive-guide.md      # Interactive tour author documentation
├── report/                       # Academic progress reports (LaTeX / PDF)
└── src/
    ├── main.tsx                  # Workbench React root
    ├── guide-main.tsx            # Guide React root
    ├── App.tsx                   # Workbench state container & layout (400 LOC)
    ├── GuideApp.tsx              # Guide page shell (11 LOC)
    ├── landing.ts                # Landing page theme, TOC spy & Matrix canvas (117 LOC)
    ├── theme.ts                  # Shared theme get/set/toggle helpers (23 LOC)
    ├── index.css                 # Tailwind v4 + Catppuccin Latte/Mocha tokens (142 LOC)
    ├── algorithms/
    │   ├── types.ts              # Algorithm, Trace, Frame, Recipe & Preset contracts
    │   ├── registry.ts           # ALGORITHMS registry, PRESET_RECIPES, executePipeline()
    │   ├── caesar.tsx            # Caesar Cipher trace & lookup ruler visualizer
    │   ├── base64.tsx            # Base64 Encode/Decode trace & bit regrouping visualizer
    │   ├── xor.tsx               # XOR Cipher trace & 8-bit gate matrix visualizer
    │   └── reverse.tsx           # Reverse Text trace & two-pointer array swap visualizer
    ├── components/
    │   ├── TopBar.tsx            # Workbench header (brand, Guide trigger, theme, play)
    │   ├── SiteHeader.tsx        # Minimal Guide header (brand, theme)
    │   ├── ThemeToggle.tsx       # Shared light/dark toggle button
    │   ├── WorkbenchSidebar.tsx  # Retractable Library (Operations & Recipes, DnD source)
    │   ├── IOPanels.tsx          # InputPanel & OutputPanel (Text/Hex, Send to Input, Copy)
    │   ├── RecipePipeline.tsx    # Draggable step cards, Decrypt toggle, Save form
    │   ├── AnimationStage.tsx    # Stage header, transfer strip, visualizer host, playback
    │   ├── AddOperationModal.tsx # Unwired/legacy modal (not imported by App.tsx)
    │   └── PresetsView.tsx       # Unwired/legacy view (not imported by App.tsx)
    ├── pages/Guide/
    │   ├── GuidePage.tsx         # 6-chapter guide, FAQ accordion & tour launcher
    │   └── guide.css             # Guide-specific responsive styles & TOC layout
    └── tour/
        ├── index.ts              # Public barrel exports
        ├── tours.ts              # 6 goal-oriented tour definitions & URL helpers
        ├── TourMenu.tsx          # Topic selection modal dialog
        └── TourOverlay.tsx       # Spotlight overlay, popover placement & keyboard nav
```

Total active application source size: **5,537 lines** across 31 source/HTML files (including 276 lines in the two unwired legacy components).

---

## 4. Component Hierarchy & State Management

`src/App.tsx` acts as the single centralized state container for the Workbench using React hooks (`useState`, `useEffect`, `useMemo`) with **no external state manager**:

| State Slice | Type | Persistence | Purpose |
|---|---|---|---|
| `input` | `string` | In-memory | Source plaintext/ciphertext (defaults to `PRESET_RECIPES[0].sampleInput` = `"HELLO LAB"`) |
| `recipeSteps` | `RecipeStep[]` | In-memory | Ordered list of configured operation instances |
| `isDecryptMode` | `boolean` | In-memory | Reverses step execution order & invokes `invertParams` |
| `recipeDropMode` | `'replace' \| 'add'` | In-memory | Controls whether clicking/dropping a recipe replaces or inserts |
| `savedRecipes` | `PresetRecipe[]` | `localStorage` (`cipherflow_saved_recipes_v1`) | User-created reusable pipelines |
| `activeStepIndex` | `number` | In-memory | Currently inspected stage inside `AnimationStage` |
| `frameIndex` | `number` | In-memory | Current animation frame within the active stage |
| `isPlaying` | `boolean` | In-memory | Drives `window.setInterval` auto-advance loop |
| `speed` | `0.5 \| 1 \| 2` | In-memory | Interval duration (`Math.round(900 / speed)` ms per frame) |
| `activeTour` | `TourDefinition \| null` | URL `?tour=<id>` | Active spotlighted walkthrough |
| `tourMenuOpen` | `boolean` | In-memory | Controls visibility of `TourMenu` dialog |

See editable diagram: [component_interaction.mmd](../diagrams/component_interaction.mmd)

---

## 5. Algorithm Plugin Contract & Execution Pipeline

Every operation implements the generic `AlgorithmDefinition<TState>` interface in `src/algorithms/types.ts`:

- **Metadata**: `id`, `name`, `category` (`'Cipher' | 'Encoding' | 'Bitwise' | 'Text'`), `summary`, `animationPattern`, `complexity`.
- **Dynamic UI Schema**: `paramSchema: ParamField[]` (`'number' | 'text' | 'boolean'`) and `defaultParams` allow `RecipePipeline.tsx` to render parameter sliders, text inputs, and checkboxes automatically without algorithm-specific UI code.
- **Pure Trace Computation**: `computeTrace(input, params)` returns `{ frames: AnimationFrame<TState>[], finalOutput: string }`.
- **Optional Inversion**: `invertParams(params)` enables automatic reversal when **Decrypt** mode is toggled.
- **Dedicated Visualizer**: `Visualizer: ComponentType<VisualizerProps<TState>>` renders any single `AnimationFrame` using `motion/react`.

The pipeline engine `executePipeline(initialInput, recipeSteps, isDecryptMode)` in `src/algorithms/registry.ts` is memoized inside `App.tsx` via `useMemo`. For each step it:
1. Orders steps left-to-right (forward) or reversed (decrypt).
2. Computes `effectiveParams` using `invertParams` when decrypting.
3. Generates a single passthrough frame if `step.enabled === false`.
4. Otherwise calls `algorithm.computeTrace(currentText, effectiveParams)` and passes `trace.finalOutput` as the next step's input.

See editable diagrams:
- [algorithm_execution_pipeline.mmd](../diagrams/algorithm_execution_pipeline.mmd)
- [recipe_processing_workflow.mmd](../diagrams/recipe_processing_workflow.mmd)

---

## 6. Drag-and-Drop Architecture

Three custom HTML5 Drag-and-Drop MIME types coordinate drag interactions without external DnD libraries:

| MIME Type | Source | Drop Target | Action |
|---|---|---|---|
| `application/x-cipherflow-op` | `WorkbenchSidebar` (Operations) | `RecipePipeline` container or card | Appends or inserts a new step instance |
| `application/x-cipherflow-recipe` | `WorkbenchSidebar` (Recipes) | `RecipePipeline` container or card | Replaces pipeline or inserts preset steps (per `recipeDropMode`) |
| `application/x-cipherflow-step` | `RecipePipeline` (Step card) | Another step card / container | Reorders step index (disabled during Decrypt preview) |

---

## 7. Interactive Tour System (`src/tour/`)

The guided tour architecture decouples step definitions from React components via `data-tour="<name>"` DOM attributes:

- `tours.ts` defines 6 goal-oriented tours (`first-transformation`, `pipeline`, `animations`, `recipes`, `decrypt`, `full`) and query helpers (`getTourFromUrl`, `clearTourFromUrl`).
- `TourOverlay.tsx` tracks the target bounding box using `requestAnimationFrame`, applies a giant `box-shadow` spotlight cutout, auto-places the popover (`bottom`, `top`, `right`, `left`, or mobile bottom dock), supports `ArrowLeft`, `ArrowRight`, and `Escape`, and respects `useReducedMotion()`.
- `TourMenu.tsx` works both directly inside the Workbench (`app.html`) and from the Guide page (`guide.html`), where selecting a topic navigates to `app.html?tour=<id>`.

See editable diagram: [navigation_flow.mmd](../diagrams/navigation_flow.mmd)

---

## 8. Theming Architecture

- Light mode uses **Catppuccin Latte** (`:root[data-theme="light"]`).
- Dark mode uses **Catppuccin Mocha** (`:root[data-theme="dark"]`).
- Semantic CSS variables (`--ctp-base`, `--ctp-mantle`, `--ctp-text`, `--ctp-blue`, etc.) are mapped to Tailwind CSS v4 utilities using `@theme inline` so switching `data-theme` updates colors live with zero stylesheet rebuild.
- Reduced motion media queries (`@media (prefers-reduced-motion: reduce)`) clamp CSS animation/transition durations globally and disable the landing Matrix canvas animation loop.

---

## 9. Unwired / Legacy Components & Observations

During source inspection, two React components were found in `src/components/` that are **not imported** by `App.tsx`, `GuideApp.tsx`, or any other active module:

1. `src/components/AddOperationModal.tsx` (138 lines) — Modal dialog for searching/filtering algorithms by category (`All`, `Cipher`, `Encoding`, `Bitwise`, `Text`). Superseded by `WorkbenchSidebar.tsx`.
2. `src/components/PresetsView.tsx` (138 lines) — Dedicated grid view for browsing saved and built-in recipes. Superseded by the Recipes section in `WorkbenchSidebar.tsx`.

Additionally, `package.json` includes template dependencies (`@google/genai`, `bootstrap`, `dotenv`, `express`) that are **not imported** anywhere in `src/` or HTML entry points.
