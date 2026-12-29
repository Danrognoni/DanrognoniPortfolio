---
name: Dante Rognoni — Cinematic Architectural Exhibition
description: Alternating obsidian and mineral-paper chapters showcasing real desktop and mobile product captures with zero-bloat CSS scroll choreography.
colors:
  obsidian: "#090b0f"
  clinical: "#061012"
  gallery: "#12110e"
  bycode: "#0a0c13"
  paper: "#f4f5f2"
  elevated: "#ffffff"
  tonal: "#e6e9e4"
  ink-light: "#f4f6f8"
  ink-primary: "#101317"
  accent-clinical: "#5eead4"
  accent-cobalt: "#1d4ed8"
  accent-gallery: "#e5d2b5"
  accent-bycode: "#818cf8"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "6rem"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.038em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "4.15rem"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.032em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.66
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
rounded:
  sm: "8px"
  md: "14px"
  lg: "20px"
  phone: "28px"
spacing:
  sm: "0.5rem"
  md: "1rem"
  lg: "2rem"
  xl: "4rem"
components:
  button-light:
    backgroundColor: "{colors.ink-light}"
    textColor: "{colors.obsidian}"
    rounded: "{rounded.sm}"
    padding: "12px 22px"
    height: "46px"
  button-primary-light:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.elevated}"
    rounded: "{rounded.sm}"
    padding: "12px 22px"
    height: "46px"
  button-tonal-light:
    backgroundColor: "{colors.tonal}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "12px 22px"
    height: "46px"
---

# Design System: Dante Rognoni — Cinematic Architectural Exhibition

## Overview

**Creative North Star: "The Cinematic Architectural Exhibition"**

This system treats real shipped software products as curated exhibition chapters rather than uniform cards. Each major project inhabits a dedicated atmospheric chapter tuned to its own real visual identity—obsidian stage for the hero, deep clinical slate for DoctorChart & TurnosMédicos, luminous daylight paper for Pointly, fine-art darkroom for Julieta Photography, graphite for ByCode Software, and mineral paper for capabilities and contact.

Motion is native, compositor-only, and zero-dependency: masked display entrance in the hero, CSS Scroll-Driven Animations (`animation-timeline: scroll()` and `view()`) for the reading progress hairline, panoramic cinema reveal, and subtle mobile device parallax, with full visibility and graceful degradation when reduced motion or no-JS applies.

**Key Characteristics:**
- Real desktop, workflow-crop, and mobile captures from live production applications framed in clean desktop screens and realistic mobile bezels.
- Alternating dark/light chapter cadence with dedicated WCAG AA accents per product (`#5eead4` clinical mint, `#1d4ed8` blueprint cobalt, `#e5d2b5` fine-art sand, `#818cf8` ByCode indigo).
- Self-hosted variable WOFF2 typography (`Bricolage Grotesque`, `Public Sans`, `JetBrains Mono`) and ~1 KB gzip total native TypeScript.

## Colors

Each chapter owns its surface polarity and one disciplined accent token verified for WCAG AA contrast.

### Primary
- **Clinical Mint** (`#5eead4` with `#04221f` ink): DoctorChart primary CTA, active tabs, and verifiable database metrics.
- **Blueprint Cobalt** (`#1d4ed8`): Pointly transactional accent, light-chapter button hover, and focus rings.
- **Fine-Art Sand** (`#e5d2b5` with `#171410` ink): Julieta Photography live CTA and technical specification highlights.
- **ByCode Indigo** (`#818cf8`): Experience role emphasis and architectural track markers.

### Neutral
- **Obsidian Stage** (`#090b0f`), **Clinical Slate** (`#061012`), **Gallery Umber** (`#12110e`), **ByCode Graphite** (`#0a0c13`) paired with **Ice Light** (`#f4f6f8`) and **Mist Secondary** (`#b9c3ce`).
- **Mineral Paper** (`#f4f5f2`), **Crisp White** (`#ffffff`), and **Tonal Stone** (`#e6e9e4`) paired with **Carbon Ink** (`#101317`) and **Slate Ink** (`#374049`).

### Named Rules
**The Chapter Polarity Rule.** Alternate dark exhibition stages with crisp daylight architectural chapters so visual hierarchy resets naturally across scroll without decorative dividers.

## Typography

**Display Font:** Bricolage Grotesque (self-hosted variable WOFF2, weights 500–700)
**Body Font:** Public Sans (self-hosted variable WOFF2, weights 400–600)
**Spec Font:** JetBrains Mono (self-hosted variable WOFF2, weights 400–500)

## Layout

Mobile-first composition from `320px` to `80rem` (`1280px`) max container width. Desktop chapters combine overlapping desktop+mobile captures with zero text occlusion; phones re-compose each chapter into legible vertical flows with `>= 44×44px` touch targets and zero horizontal overflow.

## Elevation & Depth

Depth lives strictly on real product frames (`0 26px 70px rgba(0,0,0,0.44)` on dark stages, `0 28px 64px rgba(16,19,23,0.18)` on daylight chapters) and floating phone bezels.

## Shapes

`8px` buttons and tabs, `14px` desktop browser frames and track bands, `28px` mobile device bezels.

## Components

- **Hero Layered Exhibition Deck:** 3-layer perspective stack of DoctorChart, Pointly, and Julieta desktop captures with keyboard/pointer tab controls (`0.99 KB` gzip total script).
- **Clinical 3-Screen Switcher + Floating Phone:** Switches between DoctorChart OMS curves, clinical consultation flow, and TurnosMédicos desktop alongside a floating TurnosMédicos mobile device.
- **Pointly Two-Tier Stage:** Desktop wallet + floating mobile bezel above, cropped POS transaction (`$7.000 → +70 pts → 250 pts`) paired with a responsive transactional pipeline below.
- **Julieta Cinema Gallery:** Full-width panoramic hero reveal above a curated warm-cream gallery paired with its mobile capture.

## Do's and Don'ts

### Do:
- **Do** animate only compositor-friendly `transform`, `opacity`, and subtle `clip-path`, respecting `prefers-reduced-motion`.
- **Do** keep all real content visible by default without JavaScript.

### Don't:
- **Don't** overlap floating devices over key headings or UI text of sibling captures.
- **Don't** introduce heavy JS animation libraries, eyebrow kickers, or fake interfaces.
