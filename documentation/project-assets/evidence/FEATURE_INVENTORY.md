# Feature, Algorithm & Verification Inventory

All entries below were verified directly against the local source code on branch `deploy/stable-to-upstream` (commit `4bcc633`).

## 1. Built-in Algorithms (`src/algorithms/`)

| ID | Name | Category | Complexity | Animation Pattern | Parameters | Supports `invertParams`? |
|---|---|---|---|---|---|---|
| `caesar-cipher` | Caesar Cipher | Cipher | `O(n)` | Character Tape + Lookup Ruler | `shift` (number, -25..25, default `3`), `decode` (boolean, default `false`) | Yes (flips `decode`) |
| `base64-encode` | Base64 | Encoding | `O(n)` | Multi-Phase Bit Regrouping | `decode` (boolean, default `false`) | Yes (flips `decode`) |
| `xor-cipher` | XOR Cipher | Bitwise | `O(n)` | 8-Bit Gate Matrix | `key` (text, default `'K'`), `hexOutput` (boolean, default `true`), `decode` (boolean, default `false`) | Yes (flips `decode`) |
| `reverse-text` | Reverse Text | Text | `O(n)` | Array Swap (`layout`) | `swapCase` (boolean, default `false`) | Yes (self-inverse copy) |

### Preview Truncation Limits (Animation Visualizers)
To keep frames readable, the animated visualizers render bounded previews while always computing `finalOutput` over the **full input**:
- **Caesar Cipher**: Animates up to `18` characters (`input.slice(0, 18)`).
- **Base64 Encode**: Animates up to `9` characters (3 blocks of 3 bytes).
- **Base64 Decode**: Animates up to `12` Base64 characters (3 blocks of 4 symbols).
- **XOR Cipher**: Animates up to `10` bytes (`inputBytes.slice(0, 10)`).
- **Reverse Text**: Animates up to `16` characters (`input.slice(0, 16)`).

## 2. Built-in Preset Recipes (`src/algorithms/registry.ts`)

| Preset ID | Name | Sample Input | Mode | Steps |
|---|---|---|---|---|
| `secret-envelope` | Caesar + Base64 | `HELLO LAB` | `forward` | `caesar-cipher (shift: 3)` → `base64-encode` |
| `obfuscate-xor` | Reverse + XOR | `Packet42` | `forward` | `reverse-text (swapCase: true)` → `xor-cipher (key: "CS", hexOutput: true)` |
| `caesar-roundtrip` | Caesar + Reverse | `CIPHER` | `forward` | `caesar-cipher (shift: 5)` → `reverse-text (swapCase: false)` |

## 3. Interactive Guided Tours (`src/tour/tours.ts`)

| Tour ID | Title | Goal Sentence | Steps | Est. Time |
|---|---|---|---|---|
| `first-transformation` | First transformation | Run my first transformation | 6 | ~2 min |
| `pipeline` | Build a pipeline | Chain and reorder several operations | 5 | ~2 min |
| `animations` | Animations | Understand the animations | 5 | ~1 min |
| `recipes` | Recipes | Save and reuse a recipe | 4 | ~1 min |
| `decrypt` | Decrypt a message | Decode a message (round trip) | 5 | ~1 min |
| `full` | Full tour | See everything, step by step | 15 | ~4 min |

Launchable from both:
- Workbench top bar **Guide** button (`TourMenu` modal)
- Standalone Guide page **Launch interactive guide** button (`app.html?tour=<id>`)

## 4. Validation & Error-Handling Mechanisms

| Mechanism | File | Verified Behavior |
|---|---|---|
| Base64 decode validation | `src/algorithms/base64.tsx` | Wraps `atob` / `TextDecoder` in `try/catch`; returns error frame `"Invalid Base64 input"` with red message `"Input is not valid Base64 text."` and empty `finalOutput` |
| Empty input handling | All 4 algorithms | Renders clean empty-state prompt inside the Animation Stage |
| Empty XOR key fallback | `src/algorithms/xor.tsx` | Defaults empty key to `'K'` (`String(params.key \|\| 'K')`) to prevent modulo-by-zero |
| XOR hex input parsing | `src/algorithms/xor.tsx` | Only parses whitespace-separated hex tokens when `decode && hexOutput` and every token matches `/^[0-9a-fA-F]{1,2}$/`; otherwise falls back to raw character codes |
| LocalStorage fault tolerance | `src/App.tsx`, `src/theme.ts` | Wraps reads/writes in `try/catch` (handles quota errors or blocked private-mode storage) |
| Safe array/frame clamping | `src/App.tsx`, `src/components/AnimationStage.tsx` | Clamps `safeStepIndex` and `safeFrameIndex` to avoid out-of-bounds access when steps/frames shrink |
| Unknown tour query param | `src/tour/tours.ts` | `TOUR_MAP[id] ?? null` safely ignores unrecognized `?tour=` values |
| History API fallback | `src/tour/tours.ts` | `clearTourFromUrl()` wraps `replaceState` in `try/catch` |
| Clipboard API fallback | `src/components/IOPanels.tsx` | Wraps `navigator.clipboard.writeText` in `try/catch` |
| Step bypass / disable | `src/algorithms/registry.ts` | Disabled steps produce a `"<Name> bypassed"` frame and forward input unchanged |

## 5. Active UI Features Matrix

| Category | Feature | Status in Source |
|---|---|---|
| Landing (`index.html`) | Hero, example pipeline card, workflow cards, operations grid | Implemented & captured |
| Landing (`index.html`) | Subtle Canvas2D Matrix glyph background (respects reduced motion) | Implemented & captured |
| Landing (`index.html`) | Notion-style side Table of Contents with `IntersectionObserver` scroll-spy | Implemented & captured |
| Workbench (`app.html`) | Retractable Library sidebar (expand/collapse to icon rail) | Implemented & captured |
| Workbench (`app.html`) | Retractable **Operations** & **Recipes** sidebar sections | Implemented & captured |
| Workbench (`app.html`) | Live search/filter for operations | Implemented & captured |
| Workbench (`app.html`) | Drag-and-drop operations/recipes onto pipeline & drag-to-reorder cards | Implemented in source (HTML5 DnD API) |
| Workbench (`app.html`) | **Replace / Add** recipe load mode toggle | Implemented & captured |
| Workbench (`app.html`) | Input panel with char/byte counters & 3 sample input chips | Implemented & captured |
| Workbench (`app.html`) | Auto-generated parameter controls (`range`, `text`, `checkbox`) | Implemented & captured |
| Workbench (`app.html`) | Encrypt / Decrypt mode toggle with auto-reversed execution & inverted params | Implemented & captured |
| Workbench (`app.html`) | Reverse Order button, Move Up/Down arrows, Enable/Disable (bypass), Remove, Clear | Implemented & captured |
| Workbench (`app.html`) | Save as Recipe inline form persisted to `localStorage` + Delete custom recipe | Implemented & captured |
| Workbench (`app.html`) | Animation Stage with entering/leaving transfer strip, frame scrubber, Reset/Back/Play/Pause/Forward | Implemented & captured |
| Workbench (`app.html`) | Playback speed selector (`0.5x`, `1x`, `2x`) & multi-stage Prev/Next navigation | Implemented & captured |
| Workbench (`app.html`) | Output panel with Text/Hex format toggle, Send to Input, Copy button, active-stage comparison | Implemented & captured |
| Guide (`guide.html`) | 6-chapter guide, Notion-style side TOC, algorithm list, FAQ accordion, end CTA | Implemented & captured |
| Interactive Tour | 6 spotlighted walkthroughs with keyboard nav (`←`, `→`, `Esc`) & URL launch | Implemented & captured |
| Theme | Catppuccin Latte (light) / Mocha (dark) with `localStorage` persistence & OS default | Implemented & captured |
| Responsive | Mobile stacked layout, responsive Guide TOC, mobile bottom-docked tour popover | Implemented & captured |

## 6. Discrepancies: `README.md` vs. Actual Local Source Code

> [!IMPORTANT]
> The repository's root `README.md` describes features from a different revision than the active branch (`deploy/stable-to-upstream`, commit `4bcc633` — *"fix: restore stable CipherFlow implementation"*). **None of the items below exist in the local source code and no screenshots were fabricated for them:**

| Feature Claimed in `README.md` | Actual Local Source Status |
|---|---|
| ROT13, Vigenère Cipher, Atbash, Hex, Binary, URL Encode/Decode, SHA-256 | **Not present** — only Caesar, Base64, XOR, and Reverse exist in `src/algorithms/` |
| French / English language switcher | **Not present** — UI is English-only |
| Shareable recipe link (`app.html#recipe=...`) | **Not present** — only `?tour=<id>` URL param exists |
| Recipe JSON export / import | **Not present** — saved recipes use `localStorage` only |
| Vitest unit test suite (`npm test`) | **Not present** — no test files or `test` script in `package.json` |
| ESLint & Prettier (`format`, `format:check`, `.github/workflows/ci.yml`) | **Not present** — `npm run lint` executes `tsc --noEmit` only |
| Workbench playback keyboard shortcuts (`Space`, `Shift+←/→`, `Home`) | **Not present** — keyboard listeners exist only inside `TourMenu` (`Esc`) and `TourOverlay` (`←`, `→`, `Esc`) |
| ARIA live region announcements for output/frame explanations | **Not present** in `AnimationStage.tsx` or `IOPanels.tsx` (only `TourOverlay.tsx` sets `aria-live="polite"`) |
