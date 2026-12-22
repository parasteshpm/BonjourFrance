# PREFERENCES.md — BONJOUR, FRANCE. Design & Build Preferences

This is the project's durable preference sheet. Apply it consistently to every page and future revision.

## Brand and concept

- Name: **bonjour, france.**
- Concept: a sophisticated, creative French travel publication / digital travel zine.
- Mood: French countryside meets contemporary fashion/editorial magazine; elegant, expressive, warm, chic, and slightly playful.
- It must not look like a generic tourism template, a SaaS landing page, or a stock-photo directory.
- The five pages should feel like distinct editorial spreads from one coherent publication.

## Creative direction

- Chosen direction: **Creative French magazine**.
- Motion level: **Expressive**.
- Keep the five-page structure and pastel sage / beige palette.
- Use asymmetrical grids, layered / overlapping photographs, unexpected but disciplined alignment, oversized serif headlines, editorial captions, numbered sections only when meaningful, and a varied visual rhythm.
- The pages must have substantial, complete, full-length content—not a short hero followed by a few generic cards.
- Distinguish each page's composition. Do not repeat the same grid and section template five times.

## Palette

Use this palette as the core system:

| Token | Hex | Role |
|---|---|---|
| Warm ivory | `#F3EFE4` | Primary page background |
| Soft pistachio | `#E4E6D9` | Secondary background |
| Pastel sage | `#CDD6C4` | Feature panels / large accents |
| Muted olive | `#B5C0A9` | Small accents / rules |
| Warm sand | `#E9DDC9` | Warm neutral / image-adjacent surfaces |
| Deep forest ink | `#454A3F` | Main text / dark controls |

Warm ivory and beige should dominate. Sage must be an actual layout color, not merely a tiny button accent. Use deep forest ink for legible contrast. Do not introduce unrelated saturated color accents.

## Typography

- **Newsreader:** primary display / editorial serif for headings and feature statements.
- **Cormorant Garamond:** occasional decorative italic / quotation / expressive moments.
- **DM Sans:** navigation, body copy, labels, interface text, and captions.
- Use deliberate scale, line breaks, weight, tracking, and line-height. The serif headings are a core part of the identity.
- Do not substitute Poppins, Roboto, Arial, or a generic geometric sans-serif as the primary brand voice.

## Photography

Photography must be curated to match both the page content and the palette.

Preferred subjects:

- Provence stone villages, lavender and olive groves.
- Parisian streets, rooftops, and architecture.
- French Riviera villages and muted Mediterranean coastlines.
- Loire Valley castles, gardens, and historic estates.
- Normandy countryside and coastline.
- French cafés, markets, pastries, traditional food, linen, ceramics, and natural table settings.
- French Alps, lakes, railway journeys, and scenic roads.

Preferred treatment:

- Natural daylight / soft light.
- Warm limestone, cream, beige, muted green, pale sage, olive, and restrained coastal tones.
- Authentic photographic texture, understated saturation, cohesive color grading.
- Mix landscape and portrait crops intentionally; choose the image for the composition, not the reverse.

Reject oversaturated or HDR visuals, bright artificial colors, irrelevant people / stock posing, repeated images, and image selections that clash with the rest of the page.

**Image stability is non-negotiable.** The user has previously experienced photographs that looked wobbly / unstable in a website implementation. Never allow accidental image wobble, jitter, flicker, shaking, drift, warping, stretching, or layout jumping. Reserve each image frame before loading; include intrinsic dimensions; keep a stable aspect ratio; set intentional `object-fit` / `object-position`; and make responsive crop changes deliberate. Any reveal, hover zoom, or parallax effect must be contained inside a fixed, stable frame and must not move surrounding layout. Do not apply infinite rocking, oscillating transforms, repeated scale pulses, or competing transforms to still photographs. Diagnose the root cause rather than masking it. Follow `IMAGE_STABILITY_PROMPT.md` and test every page at all required viewport sizes.

## Five pages and their identity

### 1. Home — Editorial magazine cover

A distinctive, immersive introduction. Large expressive headline (the proposed line is **“A slower kind of somewhere.”**), a visually dominant landscape photograph, intentional headline / image relationship, destination previews for Provence, Paris, and the French Riviera, a sage lifestyle feature panel, a compact “Notes from France” journal section, and a branded footer.

### 2. Destinations — Contemporary travel atlas

A strong regional introduction (**“Six regions. A thousand ways to fall in love.”**), a dominant Provence feature, then an asymmetrical photographic collection for Paris, the French Alps, the French Riviera, Loire Valley, and Normandy. Use variable image proportions and clear location labels. It should feel curated, not like six identical cards.

### 3. Experiences — Creative editorial collage

An expressive composition with staggered text and photographs, overlapping imagery where appropriate, and varied section layouts. Cover local markets / everyday life, heritage and castles, outdoor adventures, coastal walks, and art / architecture. Avoid mechanically repeating a single two-column pattern.

### 4. Food & Culture — French lifestyle journal

A warmer, more atmospheric page. Introduce **“The French art of living.”** Include relevant photography and concise editorial sections for croissants, ratatouille, French onion soup, pâtisserie / fruit tart, café culture, and a small useful French phrase glossary. Use a sage feature panel for café culture. It must not look like a restaurant menu.

### 5. The Guide — Sophisticated travel-planning journal

A more structured but still editorial page. Include seasonal guidance for spring, summer, autumn, and winter; getting around by train and car; a sample five-day France itinerary; and a genuinely interactive packing checklist. The checklist must use accessible controls and visibly update when items are checked.

## Navigation and architecture preferences

- Exactly five main HTML pages: `index.html`, `destinations.html`, `experiences.html`, `culture.html`, `guide.html`.
- Use `components/navbar.html` as the **single source of truth** for all navigation markup and labels.
- Use `components/footer.html` as the shared footer source.
- Load the shared components from `js/main.js`.
- Every page must use a mount point; never duplicate the navbar's labels or HTML in pages or a second JS list.
- Renaming, adding, or removing a menu item in `navbar.html` must update all five pages on reload.
- The logo and a clearly visible Home link must always return to `index.html`.
- Desktop navigation is horizontal. Mobile navigation is an accessible, smoothly opening / closing hamburger menu.
- Preserve true multi-page URLs and normal browser Back / Forward. Use CSS View Transitions when supported, with a fallback.
- As component loading uses `fetch()`, run via HTTP (VS Code Live Server or `python3 -m http.server`), not `file://`.

## Motion preferences

Expressive, varied editorial choreography—not motion for motion's sake.

Use a considered combination of:

- Staggered heading line / word reveals.
- Masked / clip-path image entrances.
- Different image entrance directions across sections.
- Subtle scale reveals.
- Layered / parallax movement where it improves depth.
- Scroll-triggered sequences with Intersection Observer.
- Varied timing and transitions per section.
- Polished hover states.
- Smooth cross-page transitions where supported.

Do not apply an identical fade-up to everything. Keep all motion short, composed, performant, and accessible. Respect reduced-motion preferences.

## Anti-AI-slop rules

Avoid generic templates and default AI tells:

- Repetitive identical cards or grids.
- Card inside card inside card.
- Arbitrary blobs, circles, stars, bubbles, meaningless lines, or random geometric decoration.
- Pointless icon tiles and badges.
- Excessive pill shapes, rounded corners, gradients, glassmorphism, or shadows.
- Generic people posing in unrelated stock photos.
- Empty whitespace without compositional purpose.
- Long filler copy, clichés, invented testimonials, fake reviews, fake booking or pricing features.
- Repeated animations with no connection to the content.

Minimalism does not mean under-designing. Use deliberate asymmetry, visual richness, strong image selection, typography, and varied layout while keeping the overall system coherent.

## Responsive priorities

- Desktop is the primary visual target and must be designed deliberately at wide widths.
- Preserve the desktop reference composition; don't shrink a mobile layout upward or stretch mobile into desktop.
- Tablet and mobile require their own considered rearrangements.
- Preserve image prominence, typography hierarchy, and editorial identity at all sizes.
- Prevent horizontal overflow, clipped text, awkward overlaps, and tiny touch targets.

## Delivery preferences

The final build must include:

- Full working source code and local assets.
- Five independent HTML pages.
- Shared navbar and footer files.
- CSS and vanilla JavaScript.
- Clean, GitHub-ready folder structure.
- `README.md`, `ASSET_SOURCES.md`, and `.gitignore`.
- A copy of `AGENTS.md` and `PREFERENCES.md` in the final project root.
- Actual full-page JPG screenshots of all five pages at desktop and mobile widths (ten JPGs total).
- A ZIP of the complete website project.

The JPG screenshots must be captures of the actual running website, not AI-generated mockups. The desktop set should be captured at approximately 1440px viewport width; the mobile set at approximately 390px. Include all sections through the footer.
