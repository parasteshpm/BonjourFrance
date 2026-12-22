<!-- Copied from the BONJOUR, FRANCE. handoff kit (HARNESS.md) so the project rules travel with the site.
     Where it refers to MASTER_PROMPT.md and to reference images, it means the handoff kit this site was
     built from. HARNESS.md, PREFERENCES.md and IMAGE_STABILITY_PROMPT.md sit next to this file. -->

# AGENTS.md — BONJOUR, FRANCE. Project Harness

This file is the persistent instruction set for every AI agent working on this project. Read it together with `PREFERENCES.md`, `MASTER_PROMPT.md`, and `IMAGE_STABILITY_PROMPT.md` before making changes. The full image diagnosis / repair protocol is mandatory for every page and every viewport.

## 1. Project mission

Build **BONJOUR, FRANCE.**, a polished five-page French travel guide with the visual language of a creative independent travel magazine. It is a real, working, multi-page website—not a static mockup.

## 2. Priority order

When instructions appear to conflict, follow this order:

1. Explicit user instructions in the current task.
2. Supplied approved visual reference images.
3. `PREFERENCES.md` and this harness.
4. `MASTER_PROMPT.md` acceptance criteria.
5. Your own design or implementation preferences.

Never silently override the approved design.

## 3. Required technology

Use only HTML5, CSS3, and vanilla JavaScript for the website. Do not introduce React, Next.js, Vue, Angular, Svelte, Bootstrap, Tailwind, jQuery, or a component framework. No backend or database is required.

## 4. Required pages

Maintain exactly five primary HTML pages:

- `index.html` — Home
- `destinations.html` — Destinations
- `experiences.html` — Experiences
- `culture.html` — Food & Culture
- `guide.html` — The Guide

Each must be independently addressable and contain its own semantic content. Do not turn the site into a single-page application.

## 5. Shared navigation is mandatory

The sole source of truth for the navigation markup and labels is `components/navbar.html`.

Every page must contain only a navbar mount point. `js/main.js` must load the shared file into that mount point. Never copy the menu markup or labels into individual pages or a second JavaScript menu definition.

A single edit to a menu label, link, or item in `components/navbar.html` must propagate to all five pages on reload. The brand logo must always link to `index.html`; Home must be clearly accessible from desktop and mobile navigation. Browser Back and Forward must work normally.

The shared footer belongs in `components/footer.html` and is loaded from the same shared JavaScript bootstrap. Do not duplicate footer markup across pages.

Because component loading uses `fetch()`, the site must run from a local HTTP server, not `file://`. Handle loading errors visibly and use graceful fallbacks where appropriate.

## 6. Design and anti-slop rules

The aesthetic is creative editorial / French travel journal, not generic travel-template design. Follow `PREFERENCES.md` and supplied reference images.

Avoid generic AI slop: repetitive card grids, nested cards, arbitrary blobs, meaningless circles or lines, pointless icon tiles, excessive gradients, excessive rounded corners, glassmorphism, neon, random decorations, generic stock-people photos, repetitive fade-and-slide animation, placeholder copy, and empty sections added just to lengthen a page.

Use asymmetrical composition, intentional overlap, expressive serif type, carefully curated photography, and a coherent visual rhythm. Every element must communicate, organize, or contribute to the visual composition.

Do not simplify a visually distinctive reference composition merely because it is harder to code.

## 7. Photography rules

Images must be relevant to the actual subject and match the warm, muted palette: French stone architecture, sage vegetation, Provence, Parisian streets, the Riviera, French food, cafés, gardens, castles, countryside, and railway journeys.

Avoid oversaturated, harsh-HDR, bright artificial, mismatched, irrelevant, or repeatedly reused photos. Prefer local assets in the final project. Use intentional crop and `object-position`. Record source URLs and license / attribution details in `ASSET_SOURCES.md`. Never leave broken image URLs or uncredited assets where attribution is required.

## 8. Responsive design

Desktop is the primary visual target. Do not treat it as a stretched mobile layout. Match desktop reference proportions and compositions at approximately 1536×1024, 1440×900, and 1280×800. Then art-direct tablet and mobile layouts rather than merely shrinking the desktop page.

Test at 768×1024 and 390×844. Prevent horizontal overflow, unreadable typography, broken overlaps, cramped navigation, and unusable touch targets. Preserve the identity and image prominence on smaller screens.

## 9. Motion

The chosen motion direction is expressive editorial motion. Use purposeful, varied choreography: headline line / word reveals, masked image reveals, different entrance directions, image-scale reveals, layered movement, staggered timelines, and considered page transitions. Do not apply one identical fade-and-slide animation to every element.

Use native CSS and vanilla JavaScript (including Intersection Observer where useful). Use CSS View Transitions for cross-document navigation where supported, with a no-drama fallback. Never break ordinary anchor navigation, browser history, or direct page URLs. Do not scroll-jack. Respect `prefers-reduced-motion`.

## 10. Quality and truthfulness

Run the actual site in a browser and inspect every page. Fix real problems before delivery. Do not claim that navigation, responsiveness, image loading, or screenshot generation was tested unless it was.

Full-page JPG previews must be real browser captures of the implemented website. Do not substitute AI mockups, crops, composites, or hand-built approximations.

## 11. Clean project / GitHub readiness

Build the website inside `bonjour-france/` so the handoff pack remains separate. Keep the website source tree clean and predictable. Include only selected assets used by the site, source credits, a concise README, and a suitable `.gitignore`. Exclude temporary dumps, duplicate files, unused image candidates, caches, and `node_modules` unless the project genuinely requires them.

Copy this `AGENTS.md` and `PREFERENCES.md` into the final website project root so the design and maintenance constraints persist for future agents. Do not copy one-time handoff materials or reference-image dumps into the deployable project unless there is a clear reason.

## 12. Definition of done

The work is not complete until:

- All five pages work independently.
- All pages use the single shared `components/navbar.html` source.
- A menu label edit propagates to all five pages.
- The logo and Home item always return to `index.html`.
- Back / Forward and direct links work.
- The design matches the supplied references as closely as the evidence permits.
- Desktop, tablet, and mobile layouts have been inspected.
- No broken images, missing assets, dead links, or avoidable console errors remain.
- All images are crisp, correctly proportioned, stable while loading / scrolling / hovering / resizing, and pass `IMAGE_STABILITY_PROMPT.md`.
- Ten full-page JPGs have been captured from the real browser implementation: five desktop and five mobile.
- A complete source ZIP is delivered.

If the reference images or a required environment capability are missing, state the limitation clearly. Never pretend to have matched or tested something that could not be inspected.
