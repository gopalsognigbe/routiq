---
name: Routiq
description: Dark B2B logistics marketing system — confident, minimal, conversion-led
colors:
  canvas: "#000000"
  surface: "#09090b"
  surface-elevated: "#18181b"
  surface-card: "#27272a"
  text-primary: "#ffffff"
  text-secondary: "#9ca3af"
  text-tertiary: "#d1d5db"
  border: "#3f3f46"
  border-subtle: "#1f2937"
  action: "#ffffff"
  action-text: "#000000"
  focus: "#ffffff"
typography:
  display:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 3vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.2
  title:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2vw, 1.875rem)"
    fontWeight: 400
    lineHeight: 1.3
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  xl: "1.5rem"
  full: "9999px"
spacing:
  section-x: "1rem / 2rem / 4rem"
  section-y: "3rem / 5rem / 6rem"
  stack: "1rem"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-text}"
    rounded: "{rounded.full}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "#e5e7eb"
  input:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
  card:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.xl}"
    padding: "24px"
---

# Design System: Routiq

## Overview

**Creative North Star: "Night Control Tower"**

Routiq’s marketing surface is a dark, high-contrast control environment: black canvas, zinc elevated panels, and white primary actions. The personality is confident B2B product English — spare, operational, and conversion-oriented rather than playful.

Depth comes from tonal layering (black → zinc-950 → zinc-900 → zinc-800), not decorative shadows. Motion is purposeful (marquee, count-up, globe, solution demos) and must respect `prefers-reduced-motion`.

**Key Characteristics:**
- Near-black canvas with zinc surface elevation
- White primary CTAs as the only high-emphasis action color
- Inter as the single type family across display → body
- Soft rounded rectangles and full-pill CTAs
- Responsive section padding: `px-4 md:px-8 lg:px-16`

## Colors

A restrained dark palette: black canvas, zinc surfaces, gray secondary text, white action.

### Primary
- **Signal White** (#ffffff): Primary CTAs, focus rings, primary headlines, logo mark fill
- **Action Ink** (#000000): Text on primary buttons

### Neutral
- **Void Black** (#000000): Page canvas, sticky nav, hero
- **Deep Zinc** (#09090b / zinc-950): Alternating sections (stats, contact, footer)
- **Panel Zinc** (#18181b / zinc-900): Solution text blocks, modals
- **Card Zinc** (#27272a / zinc-800): Stat cards, form fields, elevated UI demos
- **Secondary Mist** (#9ca3af / gray-400): Body support copy, labels, legal — AA on black
- **Border Steel** (#3f3f46 / zinc-700): Input borders, subtle rules

### Named Rules
**The White Action Rule.** White is reserved for primary conversion controls and focus. Do not scatter white fills as decoration.

**The Readable Mist Rule.** Secondary text on dark surfaces uses gray-400 or lighter (≥4.5:1). Never gray-600 for content.

## Typography

**Display Font:** Inter  
**Body Font:** Inter  
**Label/Mono Font:** Inter (UI) · system mono for transaction IDs

**Character:** Neutral product sans. Hierarchy is carried by size and weight, not by a second display face.

### Hierarchy
- **Display** (600, clamp ~2.25–4.5rem, tight tracking): Hero H1
- **Headline** (400, clamp ~1.875–3rem): Section H2s
- **Title** (400, ~1.5–1.875rem): Solution block titles
- **Body** (400, 1rem / 1.625): Supporting paragraphs, max ~max-w-xl
- **Label** (500, 0.875rem): Form labels, nav, meta

## Layout

Single-column marketing page. Section horizontal padding scales `1rem → 2rem → 4rem`. Content widths: hero ~max-w-5xl, stats ~max-w-6xl, solutions/industries/testimonials/footer ~max-w-7xl, contact ~max-w-2xl.

Grids collapse to one column under `md`, then 2 (solutions) or 3 (stats/industries). Vertical rhythm favors generous section gaps (`py-12` mobile → `py-20/24` desktop).

## Elevation & Depth

**Flat-by-default with tonal elevation.** No soft drop-shadow vocabulary on core surfaces. Depth is expressed by stacking darker/lighter zinc panels and occasional backdrop blur on overlays (modals, ticker).

Dropdowns use a light shadow for float context only (`shadow-xl` on nav menus).

## Shapes

- Pills (`rounded-full`) for primary CTAs and announcement chips
- Large soft cards (`rounded-2xl` / `rounded-3xl`) for solutions, stats, testimonials, industries
- Inputs and modals at `rounded-xl`
- Video frames match card rounding (`rounded-2xl`)

## Components

### Buttons
- **Primary:** White fill, black text, pill, min touch height ~44px, visible `focus-visible` ring
- **Hover:** Lighten to gray-100/200; optional `motion-safe` scale
- **Ghost/text:** White/gray text links with opacity or color hover

### Cards / Containers
- Zinc-800/900 fills, no border required, generous internal padding (`p-6 md:p-10`)
- Industry cards are interactive (`role=button`) with hover surface lift to zinc-800

### Inputs / Fields
- Zinc-800 fill, zinc-700 border, gray-400 placeholders
- Focus: brighter border + white ring with zinc-950 offset
- Always paired with a visible label

### Navigation
- Sticky black bar; desktop dropdowns mount only when open
- Mobile fullscreen dialog with focus trap, Escape, and scroll lock

### Modals
- Dimmed backdrop, zinc-900 panel, dialog semantics, Escape closes, close control focused on open

## Do's and Don'ts

### Do
- Keep conversion CTAs white-on-black and obvious
- Preserve Track / Ship / Route / Deliver as the capability language
- Honor `prefers-reduced-motion` for marquee, canvas, count-ups, and video autoplay
- Use gray-400+ for secondary text on dark surfaces

### Don't
- Invent additional brand accents (no purple/indigo SaaS defaults)
- Use placeholder-only form fields without labels
- Leave closed menus in the tab order
- Fabricate new customers, metrics, or funding claims beyond confirmed product evidence
