# 3sixty — Design System

Foundations for **3sixty Degree Salon & Aesthetic Clinic** (Kolkata). Luxury, feminine, warm — *"360° beauty under one roof."* Derived from the brand PRD and logo.

> **Status:** Foundations only — tokens, type, buttons, cards, spacing, motion. No pages yet.

## Files

| File | Purpose |
|------|---------|
| `tokens.css` | **Source of truth.** All design tokens as CSS custom properties. |
| `tokens.json` | Same tokens for JS / Tailwind / Style Dictionary pipelines. |
| `typography.css` | Type styles (`.ds-*`) + font-loading note. |
| `buttons.css` | `.btn` + variants / sizes. |
| `cards.css` | `.card` + variants. |
| `animations.css` | Motion utilities, keyframes & guidelines. |
| `styleguide.html` | Living visual reference — open in a browser. |

## Setup

Load fonts, then the stylesheets (tokens first):

```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..700&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="design-system/tokens.css">
<link rel="stylesheet" href="design-system/typography.css">
<link rel="stylesheet" href="design-system/buttons.css">
<link rel="stylesheet" href="design-system/cards.css">
<link rel="stylesheet" href="design-system/animations.css">
```

---

## 1. Design Tokens
Everything references semantic tokens in `tokens.css`, organized in layers: **primitives** (raw ramps — never used directly in UI) → **semantic** (`--surface-*`, `--text-*`, `--border-*` — use these) → **component** locals. Change a brand value once at the primitive level and it cascades everywhere.

## 2. Color Palette
Brand: black `#231F20` · gold `#DBBB5F` · citron base `#E6E560`, each extended into a usable ramp plus warm cream surfaces.

| Role | Token | Value |
|------|-------|-------|
| Brand gold | `--color-brand` | `#DBBB5F` |
| Gold (text on light, AA) | `--text-brand` | `#A9863A` |
| Citron accent | `--color-accent` | `#E6E560` |
| Ink / black | `--text-primary` | `#231F20` |
| Page canvas | `--surface-canvas` | `#FAF8F1` |
| Dark sections | `--surface-inverse` | `#231F20` |

**Contrast guidance:** brand gold `#DBBB5F` does **not** meet AA for normal text on white — use `--text-brand` (`gold-600`) for gold *text*, and reserve `#DBBB5F` for fills, borders, large display accents, and gold-on-black. Ink-on-cream and cream-on-ink both pass AA.

## 3. Typography Scale
Playfair Display (display/headings) + Manrope (sub-headings, body, UI). Sizes are **fluid** via `clamp()`, interpolating between the PRD's mobile and desktop endpoints.

| Class | Desktop → Mobile | Font |
|-------|------------------|------|
| `.ds-display` / `.ds-h1` | 64 → 42 | Playfair |
| `.ds-h2` | 48 → 32 | Playfair |
| `.ds-h3` | 36 → 26 | Playfair |
| `.ds-subhead` | 20 → 18 | Manrope |
| `.ds-body-lg` / `.ds-body` | 18 / 16 | Manrope |
| `.ds-small` / `.ds-caption` | 14 / 12 | Manrope |
| `.ds-eyebrow` | 14, uppercase, tracked | Manrope |

Extras: `.ds-gilded` (metallic gold gradient text), `.ds-h1--italic` (editorial Playfair italic), `.ds-measure` (65ch line length), `.ds-balance`.

## 4. Button Styles
Pill-shaped, generous padding. Base class `.btn` + one variant + optional size.

- **Variants:** `--primary` (gold fill, the booking CTA), `--secondary` (ink outline → fills on hover), `--ghost` (tertiary), `--accent` (citron).
- **Sizes:** `--sm`, default, `--lg`; plus `--icon`, `--block`.
- **On dark:** add `--on-inverse` to secondary/ghost for hero & footer.

```html
<button class="btn btn--primary btn--lg">Book now</button>
<button class="btn btn--secondary btn--on-inverse">View services</button>
```

All buttons have `:hover` lift, `:active` press, visible `:focus-visible` ring, and disabled states.

## 5. Card Styles
Base `.card` with `.card__media`, `.card__body`, `.card__title`, `.card__text`, `.card__footer`.

- `--service` — gold top accent (for Salon / Aesthetic / Wellness).
- `--interactive` — lifts, zooms image, gold border on hover/focus.
- `--elevated` — borderless, floating.
- `--inverse` — dark with gilded hairline (featured offers).
- `--overlay` — text over a darkened photo.
- `--quiet` — flat sunken surface for stats/features.

## 6. Spacing System
4px base grid: `--space-1` (4px) … `--space-32` (128px). Semantic helpers: `--padding-card`, `--section-y` (fluid section rhythm), `--container-px`, `--container-max` (1200px), `--container-narrow` (760px). Radius `xs→2xl` + `pill`; warm-tinted shadows `xs→xl` + `--shadow-gold`.

## 7. Animation Guidelines
**Purposeful, elegant, restrained.** Quick to respond (hover/press 150–250ms), unhurried for reveals (400–600ms). Translate 8–24px, scale 1.02–1.05 — no elastic overshoot.

- **Durations:** `--duration-instant` 80ms → `--duration-slower` 600ms.
- **Easings:** `standard`, `out` (enter), `in` (exit), `emphasis` (luxe lifts/CTAs).
- **Utilities:** `.ds-animate-rise/-fade/-scale`, `.ds-stagger` (set `--i` per child), `.ds-hover-lift`, `.ds-underline`, `.ds-reveal` (+`.is-visible`), `.ds-shimmer`.
- **Accessibility:** all motion tokens collapse to `0ms` and decorative loops stop under `prefers-reduced-motion`.

Scroll-reveal observer (pair with `.ds-reveal`):

```js
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => e.isIntersecting && e.target.classList.add('is-visible'));
}, { threshold: 0.15 });
document.querySelectorAll('.ds-reveal').forEach(el => io.observe(el));
```
