# MyCipherFlow — Formal Screenshot Catalog

Complete visual evidence inventory for the **MyCipherFlow** (*CipherFlow — Animated Algorithm Pipeline Workbench*) repository on branch `deploy/stable-to-upstream` (commit `4bcc633`).

- **Total Valid Screenshots**: **46**
- **Capture Browser**: Mozilla Firefox `153.9.0esr` (headless via WebDriver BiDi, zero dev tools / browser chrome)
- **Viewports**: Desktop `1920×1080` (39 viewport captures + 3 full-page captures), Tablet `768×1024` (1), Mobile `390×844` (3)
- **Browser Console Errors**: `0`
- **Demonstration Data**: Synthetic/educational strings only (`HELLO LAB`, `Packet42`, `CIPHER`, `CipherFlow`, `Lab Demo Chain`). No personal data, API keys, or credentials.

---

## 1. Summary by Section

| Section Directory | Count | Resolution(s) | Coverage |
|---|---|---|---|
| `01_Landing/` | 4 | 1920×1080, 1908×1384 (full page) | Hero (light/dark), full overview, operations section + TOC scroll-spy |
| `02_Workbench/` | 7 | 1920×1080, 1908×1276 (full page) | Default interface, full page, input config, sidebar filter & collapse, hex output, empty state |
| `03_Algorithms/` | 8 | 1920×1080 | All 4 built-in algorithms (execution + complete), Base64 decode & invalid input error |
| `04_Recipe_Pipeline/` | 6 | 1920×1080 | 3-step chain, live param tuning, step bypass, Decrypt round-trip, Save form & saved state |
| `05_Presets/` | 4 | 1920×1080 | Built-in presets list, Reverse + XOR, Caesar + Reverse, Add mode multi-step append |
| `06_Guide/` | 8 | 1920×1080, 1908×3430 (full page) | Guide overview, full page, algorithms, FAQ/CTA, TourMenu & 3 active spotlight steps |
| `07_Interface/` | 5 | 1920×1080 | Light/dark theme comparisons (Workbench, Guide, TourMenu) & playback deck at 0.5x |
| `08_Responsive/` | 4 | 390×844, 768×1024 | Mobile (Landing, Workbench, Guide) & Tablet (Workbench) |
| **Total** | **46** | — | — |

---

## 2. Complete Screenshot Inventory

### 01 — Landing Page (`screenshots/01_Landing/`)

| ID | Filename | Application Section | Description | Demonstrated Feature |
|---|---|---|---|---|
| L-01 | `FIG_01_LANDING_01_HOMEPAGE_LIGHT.png` | Landing (`index.html`) | Hero section with example pipeline card (`HELLO LAB → S0hPT1IgT0RF`), CTAs, and side TOC in Catppuccin Latte (`1920×1080`) | Landing entry point & light theme |
| L-02 | `FIG_01_LANDING_02_FULL_PAGE_LIGHT.png` | Landing (`index.html`) | Full-page vertical capture from sticky header to educational disclaimer footer (`1908×1384`) | Complete page layout & structure |
| L-03 | `FIG_01_LANDING_03_OPERATIONS_SECTION.png` | Landing (`index.html`) | Scrolled to Built-in operations 4-card grid showing updated TOC scroll-spy bar (`1920×1080`) | `IntersectionObserver` TOC scroll-spy |
| L-04 | `FIG_01_LANDING_04_HOMEPAGE_DARK.png` | Landing (`index.html`) | Hero section in Catppuccin Mocha dark mode with subtle falling Matrix glyph canvas (`1920×1080`) | Dark theme & Matrix Canvas2D background |

### 02 — Interactive Workbench (`screenshots/02_Workbench/`)

| ID | Filename | Application Section | Description | Demonstrated Feature |
|---|---|---|---|---|
| W-01 | `FIG_02_WORKBENCH_01_MAIN_INTERFACE_LIGHT.png` | Workbench (`app.html`) | Initial loaded state (`Caesar + Base64`, `HELLO LAB`, Frame 1/11) with Library sidebar & top bar (`1920×1080`) | Default Workbench workspace |
| W-02 | `FIG_02_WORKBENCH_02_FULL_PAGE_LIGHT.png` | Workbench (`app.html`) | Full-page capture showing Input, Recipe, Animation Stage, and Output panel together (`1908×1276`) | Full vertical Workbench layout |
| W-03 | `FIG_02_WORKBENCH_03_INPUT_CONFIGURATION.png` | Workbench (`app.html`) | Custom input `'CipherFlow'` entered with updated char/byte counters and live output (`1920×1080`) | Reactive input panel & byte counter |
| W-04 | `FIG_02_WORKBENCH_04_SIDEBAR_FILTER.png` | Workbench (`app.html`) | Operations library filtered by query `'xor'`, showing matching entry only (`1920×1080`) | Live sidebar operation search/filter |
| W-05 | `FIG_02_WORKBENCH_05_SIDEBAR_COLLAPSED.png` | Workbench (`app.html`) | Library sidebar retracted into compact icon rail maximizing main stage width (`1920×1080`) | Retractable sidebar rail mode |
| W-06 | `FIG_02_WORKBENCH_06_OUTPUT_HEX_FORMAT.png` | Workbench (`app.html`) | Output panel switched from Text to Hexadecimal byte view (`1920×1080`) | Output Text/Hex format toggle |
| W-07 | `FIG_02_WORKBENCH_07_EMPTY_PIPELINE.png` | Workbench (`app.html`) | Cleared recipe showing empty dropzone prompt and disabled Start Recipe button (`1920×1080`) | Empty-state UX & disabled guard |

### 03 — Algorithms & Error Handling (`screenshots/03_Algorithms/`)

| ID | Filename | Application Section | Description | Demonstrated Feature |
|---|---|---|---|---|
| A-01 | `FIG_03_ALGORITHMS_01_CAESAR_EXECUTION.png` | Animation Stage | Caesar Cipher (shift +3) mid-execution Frame 4/11 highlighting `'L' → 'O'` on lookup ruler (`1920×1080`) | Character tape & sliding lookup ruler |
| A-02 | `FIG_03_ALGORITHMS_02_CAESAR_COMPLETE.png` | Animation Stage | Caesar Cipher completion Frame 11/11 showing full mapped result `'KHOOR ODE'` (`1920×1080`) | Stage completion state |
| A-03 | `FIG_03_ALGORITHMS_03_BASE64_ENCODE.png` | Animation Stage | Base64 Encode Frame 4/11 revealing 4×6-bit indices mapped to `'S0hP'` (`1920×1080`) | Multi-phase bit regrouping (encode) |
| A-04 | `FIG_03_ALGORITHMS_04_BASE64_DECODE.png` | Animation Stage | Base64 Decode mode converting valid `'S0hPT1IgT0RF'` back to `'KHOOR ODE'` (`1920×1080`) | Base64 decode visualization |
| A-05 | `FIG_03_ALGORITHMS_05_BASE64_INVALID_ERROR.png` | Animation Stage | Invalid input `'!!!NOT_VALID_BASE64***'` displaying red inline error message (`1920×1080`) | Validation & error handling |
| A-06 | `FIG_03_ALGORITHMS_06_REVERSE_SWAPPING.png` | Animation Stage | Reverse Text mid-swap highlighting `Left` and `Right` pointers with Invert Case (`1920×1080`) | Two-pointer array swap (`layout`) |
| A-07 | `FIG_03_ALGORITHMS_07_REVERSE_COMPLETE.png` | Animation Stage | Reverse Text completion Frame 6/6 showing `'24TEKCAp'` (`1920×1080`) | Array reversal completion state |
| A-08 | `FIG_03_ALGORITHMS_08_XOR_EXECUTION.png` | Animation Stage | XOR Cipher Frame 3/10 showing full 8-bit gate matrix (`0x34 ^ 0x53 = 0x67`) with green diff highlights (`1920×1080`) | Bitwise 8-bit XOR gate matrix |

### 04 — Recipe Pipeline Workflows (`screenshots/04_Recipe_Pipeline/`)

| ID | Filename | Application Section | Description | Demonstrated Feature |
|---|---|---|---|---|
| P-01 | `FIG_04_PIPELINE_01_CHAIN_WORKFLOW.png` | Recipe Pipeline | 3-step chain (`Caesar → Base64 → Reverse Text`) with inline pass-through previews (`1920×1080`) | Multi-step pipeline composition |
| P-02 | `FIG_04_PIPELINE_02_PARAMETER_TUNING.png` | Recipe Pipeline | Caesar shift adjusted from `+3` to `+7`, updating cards & output live (`1920×1080`) | Real-time parameter reconfiguration |
| P-03 | `FIG_04_PIPELINE_03_STEP_BYPASSED.png` | Recipe Pipeline | Middle step (Base64) bypassed via EyeOff toggle; card dimmed & input passed through (`1920×1080`) | Non-destructive step bypass |
| P-04 | `FIG_04_PIPELINE_04_DECRYPT_MODE.png` | Recipe Pipeline | Decrypt mode after `Send to Input`: reversed step order recovering `'HELLO LAB'` (`1920×1080`) | Round-trip decryption & param inversion |
| P-05 | `FIG_04_PIPELINE_05_SAVE_RECIPE_FORM.png` | Recipe Pipeline | Inline Save as Recipe form populated with `'Lab Demo Chain'` (`1920×1080`) | Custom recipe creation UI |
| P-06 | `FIG_04_PIPELINE_06_RECIPE_SAVED_SIDEBAR.png` | Recipe Pipeline / Sidebar | Green `'Saved "Lab Demo Chain"'` confirmation badge & persisted entry in sidebar (`1920×1080`) | `localStorage` recipe persistence |

### 05 — Presets (`screenshots/05_Presets/`)

| ID | Filename | Application Section | Description | Demonstrated Feature |
|---|---|---|---|---|
| PR-01 | `FIG_05_PRESETS_01_BUILTIN_SIDEBAR.png` | Sidebar Recipes | All 3 built-in starter recipes visible in default **Replace** mode (`1920×1080`) | Built-in preset library |
| PR-02 | `FIG_05_PRESETS_02_REVERSE_XOR_PRESET.png` | Workbench | Loaded `'Reverse + XOR'` preset with `'Packet42'`, Invert Case & XOR key `'CS'` (`1920×1080`) | Preset loading (Replace mode) |
| PR-03 | `FIG_05_PRESETS_03_CAESAR_REVERSE_PRESET.png` | Workbench | Loaded `'Caesar + Reverse'` preset with `'CIPHER'` and shift `+5` (`1920×1080`) | Preset loading (Replace mode) |
| PR-04 | `FIG_05_PRESETS_04_ADD_MODE_APPENDED.png` | Recipe Pipeline / Sidebar | Mode toggled to **Add**, appending `'Caesar + Base64'` into a 4-step pipeline (`1920×1080`) | Replace vs. Add recipe insertion |

### 06 — Application Guide & Interactive Tours (`screenshots/06_Guide/`)

| ID | Filename | Application Section | Description | Demonstrated Feature |
|---|---|---|---|---|
| G-01 | `FIG_06_GUIDE_01_OVERVIEW_LIGHT.png` | Guide (`guide.html`) | Guide header, welcome card, example pipeline, and Notion-style chapter TOC (`1920×1080`) | Standalone user guide page |
| G-02 | `FIG_06_GUIDE_02_FULL_PAGE_LIGHT.png` | Guide (`guide.html`) | Full-page capture of all 6 chapters, FAQ accordion, and Workbench CTA (`1908×3430`) | Complete documentation structure |
| G-03 | `FIG_06_GUIDE_03_ALGORITHMS_SECTION.png` | Guide (`guide.html`) | Chapter `03 / OPERATIONS` displaying all 4 built-in algorithms (`1920×1080`) | Algorithm guide & TOC active state |
| G-04 | `FIG_06_GUIDE_04_FAQ_AND_CTA.png` | Guide (`guide.html`) | Expanded FAQ accordion and bottom `'Try it in the Workbench'` CTA card (`1920×1080`) | Interactive FAQ & cross-page CTA |
| G-05 | `FIG_06_GUIDE_05_TOUR_MENU.png` | Workbench Modal | `'What do you want to do?'` interactive guide topic menu listing all 6 tours (`1920×1080`) | Tour selection modal (`TourMenu`) |
| G-06 | `FIG_06_GUIDE_06_TOUR_SPOTLIGHT_INPUT.png` | Tour Overlay | `'First transformation'` step 1/6 spotlighting Input panel with popover (`1920×1080`) | Spotlight overlay & popover layout |
| G-07 | `FIG_06_GUIDE_07_TOUR_SPOTLIGHT_OPERATIONS.png` | Tour Overlay | `'First transformation'` step 2/6 spotlighting Operations sidebar library (`1920×1080`) | Dynamic target tracking & step nav |
| G-08 | `FIG_06_GUIDE_08_TOUR_SPOTLIGHT_STAGE.png` | Tour Overlay | Tour launched via `?tour=animations` spotlighting the Animation Stage (`1920×1080`) | URL query-param tour deep-linking |

### 07 — Interface, Themes & Playback Controls (`screenshots/07_Interface/`)

| ID | Filename | Application Section | Description | Demonstrated Feature |
|---|---|---|---|---|
| I-01 | `FIG_07_INTERFACE_01_WORKBENCH_LIGHT_THEME.png` | Workbench (`app.html`) | Workbench Frame 4/11 in **Catppuccin Latte** light theme (baseline comparison) (`1920×1080`) | Light theme token palette |
| I-02 | `FIG_07_INTERFACE_02_WORKBENCH_DARK_THEME.png` | Workbench (`app.html`) | Workbench Frame 4/11 in **Catppuccin Mocha** dark theme (`1920×1080`) | Dark theme toggle parity |
| I-03 | `FIG_07_INTERFACE_03_PLAYBACK_DECK_DARK.png` | Animation Stage | Detailed dark-mode stage & playback deck with `0.5x` speed selected (`1920×1080`) | Scrubber, controls & speed selector |
| I-04 | `FIG_07_INTERFACE_04_GUIDE_DARK_THEME.png` | Guide (`guide.html`) | Standalone Guide page rendered in **Catppuccin Mocha** dark theme (`1920×1080`) | Cross-page persisted dark theme |
| I-05 | `FIG_07_INTERFACE_05_TOUR_MENU_DARK_THEME.png` | Workbench Modal | Interactive Guide modal dialog rendered in dark theme (`1920×1080`) | Modal theming consistency |

### 08 — Responsive Layouts (`screenshots/08_Responsive/`)

| ID | Filename | Application Section | Description | Demonstrated Feature |
|---|---|---|---|---|
| R-01 | `FIG_08_RESPONSIVE_01_LANDING_MOBILE.png` | Landing (`index.html`) | Mobile layout at `390×844` showing responsive single-column hero & CTAs | Mobile landing responsiveness |
| R-02 | `FIG_08_RESPONSIVE_02_WORKBENCH_MOBILE.png` | Workbench (`app.html`) | Mobile layout at `390×844` showing stacked Library sidebar above Input | Mobile Workbench responsiveness |
| R-03 | `FIG_08_RESPONSIVE_03_GUIDE_MOBILE.png` | Guide (`guide.html`) | Mobile layout at `390×844` with horizontal wrapped chapter TOC | Mobile Guide responsiveness |
| R-04 | `FIG_08_RESPONSIVE_04_WORKBENCH_TABLET.png` | Workbench (`app.html`) | Tablet portrait layout at `768×1024` | Tablet breakpoint responsiveness |

---

## 3. Missing, Unwired, or Inaccessible Features

1. **Features listed in `README.md` but absent from branch `deploy/stable-to-upstream` (`4bcc633`)**:
   - Additional algorithms (ROT13, Vigenère, Atbash, Hex, Binary, URL Encode/Decode, SHA-256)
   - French / English language switcher
   - Shareable URL recipe links (`app.html#recipe=...`) and JSON export/import
   - Automated unit test runner (`Vitest`), ESLint, and Prettier
   - Workbench playback keyboard shortcuts (`Space`, `Shift+←/→`, `Home`)
2. **Legacy components not wired into the running UI**:
   - `src/components/AddOperationModal.tsx` and `src/components/PresetsView.tsx` are present in source but not imported by `src/App.tsx`; superseded by `WorkbenchSidebar.tsx`.
3. **Interactive states not visually captured as static PNGs**:
   - Mid-drag HTML5 Drag-and-Drop ghost preview (browser-native drag image cannot be captured reliably in headless WebDriver BiDi).
   - Live auto-play frame progression (inherently temporal; represented via Frame 1, mid-execution, and completion snapshots plus `0.5x` playback deck detail).
   - Google Fonts webfont rendering (`Plus Jakarta Sans`, `DM Sans`, `JetBrains Mono`) — offline environment gracefully fell back to local system sans/mono fonts.

---

## 4. Recommended Screenshots for Academic Presentation (10 Slides)

1. `FIG_01_LANDING_04_HOMEPAGE_DARK.png` — Visually striking opening / project overview slide
2. `FIG_02_WORKBENCH_01_MAIN_INTERFACE_LIGHT.png` — Core workspace layout introduction
3. `FIG_03_ALGORITHMS_01_CAESAR_EXECUTION.png` — Classical cipher & lookup ruler animation
4. `FIG_03_ALGORITHMS_03_BASE64_ENCODE.png` — Binary-to-6-bit encoding regrouping
5. `FIG_03_ALGORITHMS_08_XOR_EXECUTION.png` — Bitwise XOR 8-bit gate matrix
6. `FIG_03_ALGORITHMS_06_REVERSE_SWAPPING.png` — Two-pointer array reversal visualization
7. `FIG_04_PIPELINE_04_DECRYPT_MODE.png` — Round-trip encryption → decryption pipeline proof
8. `FIG_06_GUIDE_05_TOUR_MENU.png` — Interactive onboarding UX
9. `FIG_06_GUIDE_06_TOUR_SPOTLIGHT_INPUT.png` — In-app guided spotlight demonstration
10. `FIG_07_INTERFACE_02_WORKBENCH_DARK_THEME.png` — Dark theme polish & accessibility

---

## 5. Recommended Screenshots for Technical Report (16 Figures)

All 10 presentation picks above, plus:
- `FIG_01_LANDING_02_FULL_PAGE_LIGHT.png` (Landing page architecture)
- `FIG_02_WORKBENCH_05_SIDEBAR_COLLAPSED.png` (Ergonomic sidebar rail mode)
- `FIG_03_ALGORITHMS_05_BASE64_INVALID_ERROR.png` (Input validation & error handling)
- `FIG_04_PIPELINE_03_STEP_BYPASSED.png` (Non-destructive pipeline debugging)
- `FIG_04_PIPELINE_06_RECIPE_SAVED_SIDEBAR.png` (`localStorage` custom recipe persistence)
- `FIG_05_PRESETS_04_ADD_MODE_APPENDED.png` (Replace vs. Add composition mode)
- `FIG_06_GUIDE_02_FULL_PAGE_LIGHT.png` (Standalone documentation architecture)
- `FIG_08_RESPONSIVE_02_WORKBENCH_MOBILE.png` & `FIG_08_RESPONSIVE_04_WORKBENCH_TABLET.png` (Responsive design validation)
