---
name: Dante Rognoni — Engineering Monograph
description: Architectural engineering folio pairing mineral paper, carbon ink, blueprint cobalt, and obsidian exhibition frames.
colors:
  paper: "#f4f5f3"
  elevated: "#ffffff"
  tonal: "#e9ece8"
  tonal-hover: "#dde2dc"
  plate: "#0f1317"
  plate-elevated: "#161c22"
  ink-primary: "#111417"
  ink-secondary: "#39424a"
  ink-muted: "#525d66"
  ink-on-plate: "#f2f5f7"
  accent: "#1d4ed8"
  accent-hover: "#1e40af"
  accent-soft: "#e6eeff"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "5.2rem"
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.64
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
rounded:
  sm: "6px"
  md: "12px"
  lg: "16px"
spacing:
  sm: "0.5rem"
  md: "1rem"
  lg: "2rem"
  xl: "4rem"
components:
  button-primary:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.elevated}"
    rounded: "{rounded.sm}"
    padding: "11px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.elevated}"
  button-tonal:
    backgroundColor: "{colors.tonal}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "11px 20px"
    height: "44px"
  button-tonal-hover:
    backgroundColor: "{colors.tonal-hover}"
    textColor: "{colors.ink-primary}"
---

# Design System: Dante Rognoni — Engineering Monograph

## Overview

**Creative North Star: "The Architectural Engineering Folio"**

This design system frames full-stack production software as an architectural monograph rather than a generic SaaS landing page or dark-mode developer template. Cool mineral paper, carbon ink, and hairline structural registers keep technical reading effortless in daylight while giving dark-mode production captures high-contrast exhibition framing.

Every layout rhythm responds to content priority instead of repeating uniform cards: the opening pairs a typographic masthead with a linked system register, flagship SaaS systems receive dedicated full-width and asymmetric split spreads, and bespoke platforms share a balanced editorial diptych.

**Key Characteristics:**
- High-contrast daylight mineral paper ground (`#f4f5f3`) with obsidian exhibition frames (`#0f1317`) reserved exclusively for verified product captures and editorial plates.
- Self-hosted variable typography pairing Bricolage Grotesque, Public Sans, and JetBrains Mono strictly for real specs, URLs, and code identifiers.
- Hairline structural rules (`1px` and `2px` carbon dividers) and borderless tonal secondary controls.
- Progressive enhancement: complete visual fidelity, navigation, and media visibility without JavaScript.

## Colors

A restrained daylight editorial palette anchored in cool stone neutrals, one high-contrast blueprint cobalt accent, and deep obsidian exhibition frames.

### Primary
- **Blueprint Cobalt** (`#1d4ed8`): Reserved for primary hover promotion, inline text actions, technical list markers, focus rings, and text selection (contrast 6.6:1 on mineral paper).
- **Deep Blueprint** (`#1e40af`): Hover and active state for blueprint text accents and highlighted architectural flow nodes.
- **Blueprint Wash** (`#e6eeff`): Subtle structural highlight for focal nodes in architectural flow diagrams.

### Neutral
- **Mineral Paper** (`#f4f5f3`): Primary page canvas; cool off-white stone surface free of warm-cream clichés.
- **Crisp Sheet** (`#ffffff`): Elevated specification cards such as the Pointly flow wrapper and direct email strip.
- **Tonal Stone** (`#e9ece8`, hover `#dde2dc`): Borderless secondary button fills and hover surfaces for ruled index rows.
- **Carbon Ink** (`#111417`): Headings, primary actions, primary prose, and strong `2px` structural section headers.
- **Slate Ink** (`#39424a`) & **Muted Slate** (`#525d66`): Secondary descriptions and technical metadata maintaining WCAG AA contrast (>= 4.5:1).
- **Obsidian Plate** (`#0f1317`, elevated `#161c22`) with **Ice Ink** (`#f2f5f7`): Dedicated exhibition housing for dark-themed live captures and editorial plates.

### Named Rules
**The One-Accent Discipline.** Blueprint Cobalt marks interaction, structure, and focus—never decorative background gradients or glowing shadows.

## Typography

**Display Font:** Bricolage Grotesque (self-hosted variable WOFF2, weights 500–700, fallback `system-ui, sans-serif`)
**Body Font:** Public Sans (self-hosted variable WOFF2, weights 400–600, fallback `system-ui, sans-serif`)
**Label/Mono Font:** JetBrains Mono (self-hosted variable WOFF2, weights 400–500, fallback `ui-monospace, monospace`)

**Character:** Optical neo-grotesque display authority paired with an institutional sans engineered for long-form technical clarity and tabular numbers.

### Hierarchy
- **Display** (700, `clamp(2.65rem, 6.6vw, 5.2rem)`, `0.96` line-height, `-0.035em` tracking): Hero identity name only.
- **Headline** (700, `clamp(1.85rem, 3.4vw, 2.75rem)`, `1.08` line-height): Major section titles, standing on their own with zero eyebrow kickers.
- **Title** (600–700, `1.15rem`–`2.35rem`, `1.08`–`1.2` line-height): Case study titles, experience tracks, and capability domains.
- **Body** (400–500, `1rem`–`1.156rem`, `1.6`–`1.66` line-height, max `62ch`): Narrative prose, architectural decisions, and context.
- **Mono Spec** (400–500, `0.78rem`–`0.875rem`, `1.6`–`1.75` line-height): Stack readouts, versions, dates, URLs, and schema counts (`tabular-nums`).

### Named Rules
**The No-Kicker Rule.** Headings carry their own hierarchy without uppercase eyebrow pills or decorative section numbering (`01`, `02`).

## Layout

Single-column mobile-first flow from `320px` scaling into asymmetric multi-column spreads (`76rem` max container width, fluid gutter `clamp(1rem, 3.5vw, 2.25rem)`). Content leads in DOM order so mobile phones and screen readers always encounter project headings before media plates. Generous vertical separation (`clamp(3.25rem, 7vw, 5.75rem)`) divides major bands along `1px` hairlines while tight `4px`–`12px` steps keep grouped metadata cohesive.

## Elevation & Depth

Flat architectural hierarchy by default. Depth is reserved strictly for exhibition plates housing real screenshots and the mobile navigation drawer shadow (`0 20px 44px rgba(17, 20, 23, 0.14)`).

### Shadow Vocabulary
- **Exhibition Plate** (`box-shadow: 0 18px 42px rgba(15, 19, 23, 0.14)`): Anchors dark obsidian screenshot frames above mineral paper.
- **Mobile Drawer** (`box-shadow: 0 20px 44px rgba(17, 20, 23, 0.14)`): Separates the expanded mobile `<details>` menu panel from underlying prose.

## Shapes

Sharp architectural restraint: `6px` radius for controls and flow steps, `12px` radius for exhibition plates and elevated strips, and hairline `1px`/`2px` horizontal rules for ledgers and registers.

## Components

### Buttons
- **Shape:** Subtle architectural corners (`6px` radius), minimum `44px` (`2.75rem`) height across all viewports.
- **Primary:** Carbon Ink (`#111417`) fill with Crisp Sheet (`#ffffff`) text, shifting to Blueprint Cobalt (`#1d4ed8`) on hover.
- **Secondary (Tonal):** Borderless Tonal Stone (`#e9ece8`) fill shifting to `#dde2dc` on hover, reserving visible outlines strictly for `:focus-visible`.

### Navigation
- Sticky translucent paper bar (`rgba(244, 245, 243, 0.92)` + `10px` blur) with brand anchor, four desktop section links, and direct CV download.
- Below `50rem`, switches to a native `<details>`/`<summary>` mobile drawer (`>= 44×44px` toggle and `>= 50px` menu rows) operable with zero JavaScript and enhanced with Escape and outside-click dismissal.

### Exhibition Plates & Editorial Plates
- **Exhibition Plates** (`#0f1317`): Frame verified production captures (DoctorChart, TurnosMédicos, Pointly) with an accessible tab switcher (progressively enhanced; side-by-side fallback without JS) and honest caption metadata.
- **Editorial Plates** (`#161311` warm charcoal / `#111418` monochrome darkroom): Explicitly labeled architectural compositions with pure geometric SVG motifs used where live screenshots are unavailable or intentionally omitted.

## Do's and Don'ts

### Do:
- **Do** keep body prose at `>= 16px`, headings balanced with `text-wrap: balance`, and all interactive targets at `>= 44×44px`.
- **Do** use `font-variant-numeric: tabular-nums` on GPA, table counts, dates, and timezones.
- **Do** keep all essential content visible and navigable when JavaScript is disabled or `prefers-reduced-motion: reduce` is active.

### Don't:
- **Don't** add eyebrow kickers, pulsing status dots, gradient text, decorative section numerals, or harsh `1px` wireframe borders around secondary buttons.
- **Don't** hide horizontal overflow with `overflow-x: hidden` on `html` or `body`.
- **Don't** fabricate screenshots of unavailable interfaces or duplicate uniform project cards across the four case studies.
