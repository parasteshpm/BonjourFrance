# IMAGE_STABILITY_PROMPT.md — Image Integrity, Layout Stability & Anti-Wobble Rules

This file is a mandatory part of the BONJOUR, FRANCE. project harness. Read it before selecting, implementing, moving, or animating any image. Its rules apply to every photograph, thumbnail, editorial collage, background image, decorative image, and responsive image on all five pages.

The user has specifically reported images appearing **wobbly / unstable** in a previous website implementation. Treat that as a serious visual defect, not a stylistic preference. The final website must have stable, crisp, correctly proportioned image compositions. Intentional editorial motion is allowed only when it is controlled, smooth, and does not make the image appear to shake, warp, jump, resize unexpectedly, or drift out of its intended frame.

---

## 1. Primary objective

Every image must:

- Render at the intended location and size.
- Preserve its original proportions; never stretch or squash the source image.
- Keep a stable frame while loading, scrolling, resizing, hovering, and transitioning between pages.
- Use a deliberate crop that preserves the important subject.
- Remain aligned with its surrounding typography and other images.
- Stay inside its intended grid / editorial composition at desktop, tablet, and mobile widths.
- Load reliably from a local project asset whenever possible.
- Remain visually sharp at the actual rendered size.
- Avoid unexpected movement caused by CSS, JavaScript, lazy loading, intrinsic-size discovery, or conflicting animations.

**No image may visibly wobble, jitter, pulse, rock, shake, warp, flicker, jump, or drift unless the user explicitly approved that exact effect.** The selected direction is expressive editorial motion, not unstable image motion.

## 2. Diagnose before changing code

Do not randomly add CSS such as `transform: translateZ(0)`, `will-change`, `overflow: hidden`, or arbitrary fixed heights as a guess. First find the actual cause.

For every unstable image or image group:

1. Identify the exact page, viewport size, image asset, and surrounding wrapper.
2. Inspect the image element and all ancestors in the browser's computed styles.
3. Check computed `width`, `height`, `aspect-ratio`, `object-fit`, `object-position`, `transform`, `transition`, `animation`, `position`, `overflow`, and flex / grid sizing.
4. Inspect whether the image's intrinsic dimensions become known only after the page has already laid out.
5. Check whether a lazy-loaded image causes nearby content to jump when it enters the viewport.
6. Check whether JavaScript changes dimensions, classes, inline styles, or image sources after load / scroll / resize.
7. Check whether multiple CSS animations or hover / scroll effects are competing on the image or its ancestors.
8. Check whether a source file is itself animated (GIF / animated WebP / APNG) or has a corrupted / unusual aspect ratio.
9. Check for fractional layout sizes, unstable masonry calculations, percentage heights without a constrained parent, and grid / flex shrink behavior.
10. Reproduce the defect before changing code, then verify that the correction removes its actual cause.

Do not hide an image, replace it with a different photograph, or remove an intended composition simply to conceal the symptom.

## 3. Stable image-frame architecture

Use a stable wrapper for every editorial image whose design requires a fixed visual frame or crop.

Recommended pattern:

```html
<figure class="media-frame media-frame--landscape">
  <img
    src="assets/images/home/provence-hero.jpg"
    alt="A stone village among the hills of Provence"
    width="1800"
    height="1200"
    loading="eager"
    decoding="async"
  >
</figure>
```

```css
.media-frame {
  position: relative;
  display: block;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  isolation: isolate;
}

.media-frame--landscape {
  aspect-ratio: 3 / 2;
}

.media-frame--portrait {
  aspect-ratio: 4 / 5;
}

.media-frame--wide {
  aspect-ratio: 16 / 9;
}

.media-frame > img {
  display: block;
  width: 100%;
  height: 100%;
  max-width: 100%;
  object-fit: cover;
  object-position: center;
}
```

Adapt ratios to the approved design. Do not force every image to the same ratio. The important requirement is that each image's intended frame geometry is declared and reserved before the source finishes loading.

For images that should retain their natural aspect ratio rather than fill a fixed crop, use `width: 100%; height: auto; display: block;` and include valid intrinsic `width` and `height` attributes.

Use `object-fit: contain` for logos, diagrams, or assets that must remain fully visible. Use `object-fit: cover` only when cropping is intended. Never stretch an image to fill a frame without an appropriate `object-fit` rule.

## 4. Prevent layout shift and loading jumps

- Add accurate intrinsic `width` and `height` attributes to every content image.
- Reserve the final frame using `aspect-ratio` or explicit dimensions before the image loads.
- Do not calculate image heights only after `load` using JavaScript.
- Do not insert images into the layout in a way that pushes neighboring content down after load.
- Do not use lazy loading on the primary above-the-fold hero image. Load it eagerly and use `fetchpriority="high"` where appropriate.
- Use `loading="lazy"` for genuinely below-the-fold images.
- Use `decoding="async"` for normal content imagery where appropriate.
- Ensure lazy-loaded images still have reserved dimensions / aspect ratios.
- Avoid switching between low-resolution and high-resolution sources if their aspect ratios or crops differ.
- If a temporary blur-up / placeholder treatment is used, it must preserve the exact final image frame and must not resize the page when the full image arrives.
- Avoid CSS backgrounds for important editorial photographs when a semantic `<img>` or `<picture>` is more suitable. If a background image is necessary, its container must reserve its size before the asset loads.

## 5. Responsive images and crop control

Images must be art-directed for each viewport, not squeezed into desktop proportions.

- Use `<picture>`, `srcset`, and `sizes` when different source sizes or crops are useful.
- Use a stable wrapper ratio at each breakpoint.
- Define deliberate `object-position` values for images whose subject is not centered.
- Keep the important subject visible at 1536px, 1440px, 1280px, 768px, and 390px viewport widths.
- Avoid changing the crop unpredictably during small viewport changes.
- Ensure CSS Grid and Flexbox children containing images have `min-width: 0` where needed.
- Do not let images overflow their intended columns or overlap unrelated text.
- Preserve intentional editorial overlap, but make its geometry predictable and responsive.
- Do not use arbitrary viewport-height image sizing that causes dramatic crop changes between common desktop aspect ratios.
- Test landscape and portrait assets separately; do not assume one rule works for all.

If a desktop composition intentionally overlaps two images, define the overlap using a clear positioning context and responsive constraints. At smaller widths, recompose the overlap deliberately; do not allow the images to collide, jump, or cover text.

## 6. Anti-wobble animation rules

The website has expressive motion, but image geometry must remain stable.

**Never use these effects on images or their wrappers:**

- Infinite `translateX` / `translateY` oscillation.
- Infinite rotation / rocking / wobble keyframes.
- Repeating scale pulses.
- Randomized transform values.
- Scroll handlers that update transforms every frame without `requestAnimationFrame` or a stable scroll-timeline strategy.
- JavaScript that repeatedly reads and writes layout dimensions in the same scroll / resize loop.
- Multiple competing transforms on nested image elements.
- `transition: all` on image wrappers or layout containers.
- Animating `width`, `height`, `top`, `left`, margin, padding, or grid dimensions to reveal an image.
- Hover transforms that change the wrapper's layout footprint.

**Allowed motion:**

- A one-time, controlled `clip-path` reveal inside a wrapper whose dimensions are already reserved.
- A short opacity reveal.
- A very subtle one-time scale reveal that settles exactly at `transform: none` / neutral scale.
- A restrained hover zoom applied to the `<img>` inside a fixed, clipped wrapper, without changing the wrapper's size or position.
- Carefully controlled parallax only where it is visually intentional, very subtle, stable during scroll, disabled for reduced motion, and does not compete with other transforms.

Motion must never cause surrounding text, columns, captions, or neighboring images to move. Do not animate the dimensions or placement of the image frame. Do not use perpetual motion on still photographs.

Use separate wrapper and image layers when an entrance reveal and hover zoom both need transforms. Avoid multiple scripts writing to the same `transform` property. Prefer CSS classes / CSS variables with one clear owner per animated property.

Use `prefers-reduced-motion: reduce` to remove or substantially reduce image motion.

## 7. Image selection and asset integrity

- Select each image for the exact section content and reference composition.
- Never reuse one image repeatedly just to fill sections.
- Prefer high-quality, appropriately sized local assets in `assets/images/`.
- Use descriptive lowercase filenames with hyphens.
- Verify file type and dimensions before use.
- Reject corrupt, zero-byte, tiny, stretched, watermarked, or badly cropped files.
- Do not rename an image extension without converting the actual file format.
- Record source URLs, photographer / creator when available, and license / attribution information in `ASSET_SOURCES.md`.
- Keep unused candidate imagery outside the final project.
- Do not use CSS filters that significantly blur, distort, or degrade photographs. Subtle consistent color treatment is acceptable only if it preserves realism and matches the approved palette.

## 8. CSS implementation checks

Review the full stylesheet for rules that could make images unstable:

- Global `img { height: 100%; }` without a reserved parent frame.
- Global `img { position: absolute; }` without an intentional wrapper.
- Conflicting `width`, `height`, `max-width`, and `aspect-ratio` rules.
- Unscoped selectors that unintentionally affect nested images.
- Transforms applied to every image by broad selectors.
- `transition: all` on cards, frames, or image wrappers.
- Hover selectors that scale the entire layout item rather than the image itself.
- Media queries that abruptly change image dimensions without preserving the intended composition.
- Grid tracks or flex items that shrink below their intended width.
- Absolute positioning whose containing block is not explicit.

Keep image styles component-scoped and predictable. Use clear classes for landscape, portrait, full-bleed, and editorial collage frames instead of one fragile global rule.

## 9. Mandatory image QA workflow

Run the real website through a local HTTP server and inspect all five pages at these viewport sizes:

- 1536 × 1024
- 1440 × 900
- 1280 × 800
- 768 × 1024
- 390 × 844

For each page and viewport:

1. Inspect the page immediately after navigation.
2. Wait for fonts and eager images to load.
3. Scroll through the entire page so lazy-loaded images are triggered.
4. Check the top, middle, and bottom sections for image jumps or crop changes.
5. Resize the viewport across breakpoints and check for sudden image shifts.
6. Hover images and cards; confirm the hover effect does not change surrounding layout.
7. Trigger page transitions and scroll reveals; confirm image frames remain stable.
8. Check that no image is stretched, distorted, blurry, or unexpectedly cropped.
9. Check for broken network requests and failed image loads.
10. Inspect the console for JavaScript errors related to image handling.

Where browser automation / DevTools is available, verify:

- Every `<img>` has a successful load and non-zero `naturalWidth` / `naturalHeight`.
- `img.complete` is true after the relevant load wait.
- The image's bounding box does not unexpectedly change after loading.
- The wrapper's bounding box remains stable while the source loads and while the page scrolls.
- No image or image wrapper has an unintended infinite animation.
- There is no meaningful cumulative layout shift caused by image loading.
- All responsive image candidates return successfully.

Take before / after screenshots when correcting a reported defect. Do not claim that the image stability tests passed unless they were actually run.

## 10. Image-stability acceptance criteria

The image implementation is accepted only when all of the following are true:

- No visible image wobble, jitter, shake, flicker, or unintentional drift.
- No image distortion or non-proportional stretching.
- No layout jump when images load or lazy-load.
- No unexpected image size change on hover or page transition.
- No image overlap that obscures text or unrelated content.
- No subject cropped out at tested responsive widths.
- No broken or missing images.
- No accidental animation loop on still photographs.
- All intended image motion is smooth, brief, and contained within a stable frame.
- The final desktop and mobile full-page JPGs show stable, correctly composed photographs.

If any criterion fails, the project is not ready for delivery. Fix the root cause and repeat the relevant tests.

---

## Agent instruction

Read and follow this file before implementing or modifying images. When the user reports that images are “wobbly,” “shaky,” “moving,” “jumping,” “warping,” or visually unstable, use this document as the mandatory diagnostic and repair protocol. Do not merely add a generic CSS patch. Identify the failing image, reproduce the defect, isolate the root cause, fix it, and verify the fix at all required viewports.
