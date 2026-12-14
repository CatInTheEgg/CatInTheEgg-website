---
name: cat-in-the-egg-ui
description: Design system, Svelte 5 motion language, and Playful Neo-Brutalism + Creative Coding guidelines for the "Cat in the Egg" creative studio website.
---

# Cat in the Egg — SvelteKit Brand & Motion Skill

## 1. Visual Identity & Color Tokens
Strictly adhere to the brand palette extracted from `static/images/main-logo.png`:
- **Primary Canvas (Electric Cyan):** `#1CD4FF` (Main hero background, active accents, bold section blocks)
- **Surface / Shell (Warm Cream):** `#FFF8E7` (Cards, egg shells, modals, readable containers)
- **Ink / Stroke (Deep Charcoal Black):** `#141414` (Thick 3px borders, hard offset shadows, primary text, SVG line art)
- **Secondary Pop Accents:** `#FF5E5B` (Coral Red for interactive triggers/stickers), `#FFE600` (Acid Yellow for badges/highlights)

## 2. Neo-Brutalist Geometry & Typography
- **Borders:** `3px solid #141414` on all interactive cards, buttons, and containers.
- **Hard Shadows:** Zero-blur offset shadows (`box-shadow: 6px 6px 0px #141414;`).
  - `:hover` state: `transform: translate(-2px, -2px); box-shadow: 8px 8px 0px #141414;`
  - `:active` state: `transform: translate(4px, 4px); box-shadow: 2px 2px 0px #141414;`
- **Typography Pairing (Google Fonts):**
  - **Display / Headings:** `'Fredoka'`, weight `700` (chunky, rounded, organic strokes matching the hand-drawn logo).
  - **Body / Technical / Code:** `'Space Grotesk'` for readable UI copy and `'JetBrains Mono'` for code tags, metadata, and creative-coding parameters.

## 3. Svelte 5 & Native Motion Architecture
- **Reactivity:** Use Svelte 5 Runes (`$state`, `$derived`, `$effect`) for tracking cursor coordinates, egg-crack state, draggable sticker positions, and active category filters.
- **Spring Physics (`svelte/motion`):** Use `spring()` stores (e.g., `{ stiffness: 0.15, damping: 0.45 }`) for the hatching eggshell tilt/lift, peeking cat pop-out, and draggable hero stickers.
- **Custom Brand Transitions (`svelte/transition`):** Write a custom `eggCrackWipe` transition function that animates two `#FFF8E7` zigzag-edged panels snapping shut and splitting open between views/modals.
- **Scoped Styles:** Keep component CSS clean and scoped inside `<style>` blocks using CSS custom properties (`--cyan`, `--cream`, `--ink`).

## 4. Signature Component: `HatchingCat.svelte`
Reconstruct the logo mark as an inline multi-layer `<svg>` component (never a static `<img>` tag):
- **Layer 1 (Bottom Shell):** Warm cream (`#FFF8E7`) lower half of the egg with a sharp 5-peak zigzag top edge.
- **Layer 2 (The Cat):** Minimalist `#141414` line-art cat (two pointed ears, curved side cheeks, horizontal mouth line, and two dot eyes).
  - *Eye Tracking:* The two dot eyes (`<circle>`) smoothly track the user's cursor coordinates within a `4px` bounding radius using a Svelte `spring`.
  - *Spring Reveal:* When the egg cracks open, the cat pops upward from the gap and blinks periodically.
- **Layer 3 (Top Shell):** Warm cream (`#FFF8E7`) upper half with matching zigzag bottom edge.
  - *Crack Mechanic:* On initial click/tap, the top shell tilts (`rotate(-22deg)`) and lifts upward (`translateY(-28px)`) with spring physics while the bottom shell wobbles.