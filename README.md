# Minro — visual redesign

A redesign of the Minro product-analytics prototype. All screens, data, and
interactions from the original are intact; what changed is the visual system.

**Open `minro.html`** — one self-contained file, no build step, no network. Fonts,
React, the template runtime, and the icon set are all inlined.

## What changed

**Structure**

- A dark navigation rail replaces the white sidebar. The content plane now reads
  as the bright surface it should be, and the app gains a spine.
- A sticky top bar carries the product switcher, search, alerts, and the primary
  "New agent" action — previously these were buried in per-page headers.
- Every page gained an eyebrow + headline + description pattern, so the hierarchy
  is legible before you read a word.

**Surface and depth**

- Flat `1px #ECEEF1` outlines everywhere gave way to a four-step elevation scale.
  Cards sit on the page, hover lifts them, drawers and modals float above.
- Cooler neutral ramp (`#F3F5FA` page, ink `#0F1524`) with a single accent
  (`#2C58F6`) and three signal colors — green / amber / rose — used only for
  meaning, never decoration.

**Components**

- The four KPI cards merged into one divided stat strip.
- Screen cards: taller thumbnails that lift on hover, a hairline-ruled 2×2 metric
  grid, and a retention bar along the bottom edge — the share of users who
  continue past that screen, colored by health.
- Agent rows: contained status accent, real switch, hover-lifting row, sparkline
  with a gradient ramp instead of flat bars.
- Empty states got a mark, a headline, and a way out.

**Motion**

- Cards and rows stagger in on mount; hover, toggle, and bar transitions all run
  on one easing curve. Everything collapses under `prefers-reduced-motion`.

## Working on it

The single file is generated. Edit the sources, then rebuild:

```
python3 build.py     # -> minro.html
```

| Path            | What it is                                                |
| --------------- | --------------------------------------------------------- |
| `src/app.css`   | Design system — tokens, primitives, components            |
| `src/body.html` | Markup (`sc-for` / `sc-if` / `{{ }}` template syntax)      |
| `src/app.js`    | State and view models (`class Component extends DCLogic`) |
| `vendor/`       | Inlined fonts, React, dc-runtime, lucide                  |

Colors that are data-driven (drop-off severity, agent accents, chart bars) live
in `src/app.js`; everything else is a CSS custom property in `src/app.css`. The
`Component.T` token map mirrors the CSS variables so the two stay in step.
