# bonjour, france.

A five-page French travel guide with the feel of an independent travel magazine —
places, experiences, food and culture, plus a practical trip-planning guide.
Built with plain HTML, CSS and vanilla JavaScript. No frameworks, no build step.

**Live:** https://parasteshpm.github.io/BonjourFrance/

## Pages

| Page | What it covers |
|---|---|
| [Home](https://parasteshpm.github.io/BonjourFrance/) | The cover — a headline, three places to wander, a lifestyle feature, journal notes |
| [Destinations](https://parasteshpm.github.io/BonjourFrance/destinations.html) | Provence, Paris, the Alps, the Riviera, the Loire Valley, Normandy |
| [Experiences](https://parasteshpm.github.io/BonjourFrance/experiences.html) | Markets, heritage, the outdoors, coastal walks, art & architecture |
| [Food & Culture](https://parasteshpm.github.io/BonjourFrance/culture.html) | Four classic dishes, café culture, a small French phrase list |
| [The Guide](https://parasteshpm.github.io/BonjourFrance/guide.html) | The four seasons, train vs car, a five-day example itinerary, a packing checklist |

## Run locally

The shared navigation loads with `fetch()`, so serve the folder over HTTP:

```bash
python3 -m http.server 5500
```

Then open <http://localhost:5500/>. Any static server (e.g. VS Code Live Server) works too.

## How it's built

- One shared navbar and footer (`components/`), loaded by `js/main.js` into empty mounts on each page — edit the menu once, all five pages update
- One stylesheet (`css/style.css`); self-hosted fonts; stable image frames with reserved aspect ratios
- Cross-page View Transitions where supported, scroll reveals via `IntersectionObserver`, `prefers-reduced-motion` respected; the packing checklist persists locally
- Full-page screenshots live in `previews/` (desktop 1440px, mobile 390px)

## Credits

All photographs are locally stored and individually credited in
[ASSET_SOURCES.md](ASSET_SOURCES.md) — Wikimedia Commons, CC0 / CC BY / CC BY-SA /
public domain. Fonts are self-hosted under the SIL Open Font License.

Deployment: GitHub Actions (`.github/workflows/deploy-pages.yml`) publishes `main` to GitHub Pages on every push.
