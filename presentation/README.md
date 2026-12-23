# CipherFlow — Academic Project Presentation (HTML)

Interactive 20-slide HTML presentation built with the **Model B: Clear & Human** design system (`1920 × 1080 px` fixed slide canvases, strict 6-color palette, `Bricolage Grotesque` + `Nunito Sans`).

## Quick Start

Open [`index.html`](./index.html) directly in any modern browser, **or** serve the directory locally:

```bash
cd presentation
python3 -m http.server 8080
```

Then visit `http://localhost:8080/`.

## Keyboard & Viewer Controls

| Key / Button | Action |
|---|---|
| `→` / `Space` / `PageDown` / **Next →** | Next slide |
| `←` / `PageUp` / **← Prev** | Previous slide |
| `Home` / `End` | Jump to first / last slide |
| `O` / **Overview** | Toggle 20-slide overview grid |
| `F` / **Fullscreen** | Toggle fullscreen presentation mode |
| `Esc` | Close overview grid |

URL hashes (`#1`–`#20`) deep-link directly to any slide.

## Items Marked `[TO BE COMPLETED]`

Two items could not be verified from local repository assets and are intentionally left transparent rather than fabricated:

1. **Slide 04 — CyberChef screenshot**: Add an authentic capture of `https://gchq.github.io/CyberChef` at `presentation/assets/screenshots/09-cyberchef-reference.png` and replace the placeholder frame in `slides/04-existing-tools.html`.
2. **Slide 12 — Team IDE / Code Editor**: Fill in the preferred editor(s) used by the team inside `slides/12-development-tools.html`.

## Design Palette (Model B: Clear & Human)

- `--paper`: `#FAF6EF`
- `--ink`: `#2A2620`
- `--terra`: `#C4553B`
- `--sage`: `#7A8B6F`
- `--ink-soft`: `#6E675C`
- `--card`: `#F1EBE0`

## Structure

- `index.html` — Presentation viewer (responsive scaling, progress bar, overview, fullscreen)
- `manifest.json` — Slide metadata & deck configuration
- `assets/theme.css` — Shared design system & 1920×1080 canvas rules
- `assets/screenshots/` — Authentic CipherFlow & GitHub captures (22 PNGs)
- `assets/logos/` — Institutional logos (`logo-fstm.png`, `logo-uca.png`)
- `slides/01-cover.html` … `slides/20-conclusion.html` — 20 standalone slide documents
