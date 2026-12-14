# AGENTS.md — Richard K Yusuf Website Rules

These rules come directly from Sections 1 to 4 of the master brief and must be followed in every phase.

## 1. Who and why
- **Name (use everywhere):** Richard K Yusuf
- **Experience:** 12 years
- **Offer:** leadership development, team building (including outbound training), corporate wellness
- **Promise:** what people practise in the session shows up at work
- **Audience:** founders, HR leaders, L&D decision makers
- **Goal:** get them to enquire
- A visitor must understand all of this within five seconds of the hero.
- Never invent clients, credentials, numbers or real testimonials.

## 2. Voice and text
- Richard speaks to the visitor: **"I"** and **"you" / "your team"**. Never "he", "his" or "Richard helps". (Quotes from reviewers stay as they are.)
- Minimal text: Headline up to 12 words; section intro up to 20 words; card text up to 18 words. One idea per screen. Details open on click.
- Plain English. Never use: "unlock potential", "transform", "empower", "world-class", "guaranteed".
- All copy lives in `/src/content/*.json`, none hard-coded in components.

## 3. Art direction: "Training ground"
- Futuristic, confident and **grounded**. Think a performance arena drawn by an aeronautical engineer: playing-field lines, a precise grid, big type that stretches, real people.
- **Grounded means:** full-width solid bands, a strict 12-column grid, elements aligned to edges and baselines, visible 1px structure lines. **No** floating cards, drifting blobs, particles, glassmorphism, soft shadows, parallax drift or custom cursor.
- **Also avoid:** purple gradients, a grid of identical rounded cards, tracked all-caps eyebrow labels, monospace "tech" labels, 01/02/03 numbering where there is no sequence.
- **Colour tokens (Dark default if system is dark, plus Light):**
  - `--bg`: `#081426` (dark) / `#F5F7FA` (light)
  - `--surface`: `#0F2140` (dark) / `#FFFFFF` (light)
  - `--text`: `#EEF4FF` (dark) / `#0B1F3A` (light)
  - `--muted`: `#A9B8D0` (dark) / `#4A5A75` (light)
  - `--line`: `#22365C` (dark) / `#CDD6E4` (light)
  - `--cobalt` (actions): `#1F6BFF` (dark) / `#0B5CC4` (light)
  - `--signal` (highlights): `#FFC62E` (both themes). Text on yellow is always `#0B1F3A`. Verify AA contrast in both themes.
- **Type: one variable family, Mona Sans (`@fontsource-variable/mona-sans`, `standard.css`). Self-host only. Do not add a second font.**
  - Display: weight 800, width 125%, line-height 0.95, `clamp(2.75rem, 7vw, 6.5rem)`
  - Section heading: weight 750, width 115%, `clamp(2rem, 4vw, 3.5rem)`
  - Body: weight 420, width 100%, `1.125rem / 1.6`
  - Buttons and nav: weight 650, width 105%, sentence case
  - Signature type effect: headings expand from width 80% to 125% once as they enter. Reserve space so nothing shifts.
- **Images: never a plain rectangle:**
  - Cut-out breaking the frame (cobalt block, head and shoulders cross top edge, headline runs partly behind him)
  - Outline echo (2px `#FFC62E` silhouette outline draws behind the cut-out)
  - Angled reveal (12° `clip-path` wipe)
  - Field-line mask (photo split by court lines closing on scroll)
  - Duotone to colour (cobalt duotone at rest, true colour on hover, focus, or centred)
  - Images of Richard: `richard-blazer-cutout.png` (hero), `richard-mic-notes-cutout.png` (About), `richard-mic-notes-photo.jpg` (Contact), `richard-speaking-cutout.png` (under 220px wide only). Do not upscale or generate new images of him.

## 4. Tech
- Astro + React islands + TypeScript
- `gsap`, `@gsap/react`; plugins: ScrollTrigger, SplitText, DrawSVG, Flip, Draggable, Inertia. Use `useGSAP` with scope and cleanup, and `gsap.matchMedia()` for desktop, mobile and reduced motion.
- Native scrolling. No ScrollSmoother, no scroll hijacking.
- Theme: toggle in the nav and footer, follows system on first visit, remembers choice (`localStorage` in try/catch), no flash on load (inline script in head). Animate switch with View Transitions API (circle from the button), instant where unsupported.
