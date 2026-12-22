# bonjour, france.

A five-page French travel guide with the feel of an independent travel magazine: places,
experiences, food and culture, and a practical guide for planning a trip.
Plain HTML, CSS and JavaScript — no framework, no build step, no dependencies.

## Run it

The shared navigation and footer are loaded with `fetch()`, so the site has to be served over
HTTP. (Opened straight from disk, the pages still work but show a notice in place of the menu.)

**VS Code** — open this folder and run *Live Server* (“Open with Live Server”).

**Or any static server**, from this folder:

```bash
python3 -m http.server 5500
```

Then open <http://localhost:5500/>. The folder can be deployed to any static host as it is.

## Pages

| Page | File | What it is |
|---|---|---|
| Home | `index.html` | The cover: a headline, a dominant photograph, three places to wander, a lifestyle feature and two journal notes |
| Destinations | `destinations.html` | The atlas: Provence in bloom, then Paris, the French Alps, the Riviera, the Loire Valley and Normandy |
| Experiences | `experiences.html` | A collage: local life, heritage, the outdoors, coastal walks, art and architecture |
| Food & Culture | `culture.html` | A journal: four dishes, café culture and a small French phrase list |
| The Guide | `guide.html` | Planning: the four seasons, getting around by train and by car, a five-day example and a packing checklist |

## Structure

```text
bonjour-france/
├── index.html  destinations.html  experiences.html  culture.html  guide.html
├── components/
│   ├── navbar.html          the only place the menu markup and labels exist
│   └── footer.html          the shared footer
├── css/style.css            one stylesheet: fonts, tokens, components, each page's grids
├── js/main.js               the bootstrap: components, current-page marking, menu, motion, checklist
├── assets/
│   ├── fonts/               self-hosted Newsreader, Cormorant Garamond and DM Sans
│   ├── icons/               the favicon
│   └── images/<page>/       photographs, two sizes each (-1600.jpg and -800.jpg)
├── previews/desktop/        full-page screenshots at 1440px (one per page)
├── previews/mobile/         full-page screenshots at 390px (one per page)
├── AGENTS.md                start here for any future change to the site
├── HARNESS.md               engineering and quality rules
├── PREFERENCES.md           the approved design preferences
├── IMAGE_STABILITY_PROMPT.md  the image stability contract (release gate)
├── ASSET_SOURCES.md         source, author and licence of every photograph and font
└── .gitignore
```

## How it is put together

- **One menu, one footer.** Each page holds only empty mounts (`#site-header`, `#site-footer`);
  `js/main.js` loads `components/navbar.html` and `components/footer.html` into them. Edit a
  label in `navbar.html` and all five pages show the change on reload. There is no second copy
  of the links in any page or script.
- **The current page is marked from the URL** (`aria-current="page"`), so nothing has to be
  kept in sync by hand.
- **Stable images.** Every photograph sits in a frame whose aspect ratio is reserved before
  the file loads (`width`/`height` attributes plus CSS `aspect-ratio`), the files are pre-cropped
  to that ratio, and no frame is ever transformed by scrolling. The full contract, and the
  checks to run after touching an image, are in `IMAGE_STABILITY_PROMPT.md`.
- **Motion.** A short cross-document View Transition between pages where the browser supports
  it (ordinary navigation everywhere else), one-time reveals with `IntersectionObserver`, and
  nothing that intercepts a link or changes browser history. All of it is switched off by
  `prefers-reduced-motion`, and content is fully visible without JavaScript.
- **The packing checklist** on The Guide uses native checkboxes and remembers its state in
  `localStorage` on that device; *Reset* clears it.
- **Accessible by default:** semantic landmarks, a skip link, a keyboard-operable menu that
  closes on Escape, visible focus, and body text at AA contrast on every background.

## Credits

The photographs come from Wikimedia Commons under CC0, CC BY, CC BY-SA or public-domain terms;
the fonts are under the SIL Open Font License. Every source, author and licence is listed in
`ASSET_SOURCES.md`. If you reuse a photograph elsewhere, keep its attribution.

The screenshots in `previews/` are real browser captures of the finished site, not mockups.
