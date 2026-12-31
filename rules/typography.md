# Typography & Overlay Strategy

Image generation models are unreliable typesetters. Kerning warps, letters mutate, badge text bends, and platform compression turns thin fake serif strokes into JPEG noise.

## Hard Default: Zero Text in Generated Images

Never ask an image model to render headlines, badges, numbers, charts, code snippets, or UI labels.

Always append this exclusion clause to the end of every generated prompt:

```text
No text, no letters, no numbers, no labels, no captions, no logos, no UI chrome, no watermarks.
```

Exception: Only depart from this rule if the user explicitly overrides `howldesign` to test native model typography. Even then, warn that curved badges and small labels remain failure-prone.

## Negative Space Reservation Protocol

Before generating the image, carve out a dedicated matte zone for real vector typography:

- Reserve **25% to 40%** of the canvas as a calm, solid, low-frequency area aligned to the target platform's composition guidance.
- Keep the reserved zone free of busy textures, diagonal edges, cast shadows, or accent bursts.
- Enforce **WCAG 2.1 AA contrast** (`>= 4.5:1` for body/kicker text, `>= 3.0:1` for large headlines) between overlaid text and the underlying ground color.
  - `#14213D` on `#F4F1EA` exceeds 13:1.
  - `#EAE6DF` on `#121417` exceeds 14:1.
  - `#18181B` on `#FAF7F0` exceeds 16:1.
  - `#1B4332` on `#F2EFE9` exceeds 9:1.
- Never compensate for busy backgrounds with muddy drop shadows or semi-transparent black rectangles. Fix the composition instead.

## Type Hierarchy Cap

Keep overlaid typography disciplined and scannable on mobile screens:

- **Maximum 2 font families:** one crisp geometric sans (`Inter`, `IBM Plex Sans`, `Helvetica Neue`, `system-ui`) for headlines, plus one monospace (`IBM Plex Mono`, `JetBrains Mono`, `ui-monospace`) for kickers or metadata.
- **Maximum 3 text elements:**
  1. Optional uppercase kicker (1 to 3 words, wide tracking)
  2. Primary headline (3 to 6 words, bold, tight leading `1.05` to `1.12`)
  3. Optional single-line subtitle (8 to 14 words, regular weight)
- Never outline headlines in thick contrasting strokes or slap red marker underlines beneath words.

## Ready-to-Adapt SVG Overlay Template

Use this self-contained template for YouTube thumbnails, blog hero graphics, GitHub README banners, and X/Twitter cards. Adjust `viewBox`, dimensions, and safe-zone coordinates to match the target spec.

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-labelledby="card-title">
  <title id="card-title">Short descriptive title</title>
  <image href="./background.png" x="0" y="0" width="1280" height="720" preserveAspectRatio="xMidYMid slice" />

  <!-- Kicker aligned to reserved left negative space -->
  <rect x="72" y="186" width="44" height="4" fill="#B83227" />
  <text x="72" y="170"
        font-family="IBM Plex Mono, ui-monospace, monospace"
        font-size="22" font-weight="600" letter-spacing="3"
        fill="#14213D">FIELD NOTE 01</text>

  <!-- Primary headline: 2 short lines max, zero drop shadow -->
  <text x="72" y="274"
        font-family="IBM Plex Sans, Helvetica Neue, Arial, sans-serif"
        font-size="76" font-weight="700" letter-spacing="-1.5"
        fill="#14213D">
    <tspan x="72" dy="0">Kill glossy</tspan>
    <tspan x="72" dy="84">AI templates</tspan>
  </text>

  <!-- Optional single-line subtitle -->
  <text x="72" y="424"
        font-family="IBM Plex Sans, Helvetica Neue, Arial, sans-serif"
        font-size="28" font-weight="400"
        fill="#14213D">Strict rules for clean editorial graphics.</text>
</svg>
```

## Ready-to-Adapt HTML/CSS Overlay Template

Use this pattern for web hero banners, slide decks, and OpenGraph screenshot cards where responsive browser rendering is available.

```html
<figure class="hd-card">
  <img src="./background.png" alt="Minimalist orthographic illustration on warm drafting paper" />
  <figcaption class="hd-overlay">
    <span class="hd-kicker">Field Note 01</span>
    <h2 class="hd-title">Kill glossy AI templates</h2>
    <p class="hd-subtitle">Strict rules for clean editorial graphics.</p>
  </figcaption>
</figure>

<style>
  .hd-card {
    position: relative;
    margin: 0;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    background: #F4F1EA;
    border: 1.5px solid #14213D;
  }
  .hd-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .hd-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    max-width: 48%;
    padding: clamp(20px, 5.5%, 64px);
    color: #14213D;
  }
  .hd-kicker {
    font: 600 clamp(11px, 1.3vw, 15px)/1.2 "IBM Plex Mono", ui-monospace, monospace;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    padding-bottom: 10px;
    border-bottom: 3px solid #B83227;
    width: fit-content;
    margin-bottom: 18px;
  }
  .hd-title {
    margin: 0 0 12px;
    font: 700 clamp(24px, 4.4vw, 56px)/1.06 "IBM Plex Sans", system-ui, sans-serif;
    letter-spacing: -0.02em;
  }
  .hd-subtitle {
    margin: 0;
    font: 400 clamp(14px, 1.8vw, 22px)/1.35 "IBM Plex Sans", system-ui, sans-serif;
  }
</style>
```
