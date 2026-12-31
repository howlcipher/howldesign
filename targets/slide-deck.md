# Target: Slide Deck

- **Slug:** `slide-deck`
- **Aspect Ratio:** `16:9`
- **Resolution:** `1920x1080` px
- **Safe Zone Summary:** Left 55% or top 30% matte space for bullets; 6% projector overscan; top-right 18% video-call PiP corner

## 1. Aspect Ratio & Resolution
- Widescreen presentation standard: **16:9 (`1920x1080` px)** Full HD canvas.
- Export PNG for clean flat-vector and schematic slide graphics so PowerPoint, Keynote, Google Slides, and Reveal.js render sharp text-adjacent lines without halos.
- Keep embedded file sizes lean (under 1.5 MB per slide image) so decks stay fast to share and present.

## 2. UI Safe Zones
- **6% projector overscan margin** (`115 px` horizontal, `65 px` vertical on `1920x1080`) clear of visual anchors, footers, or slide numbers.
- **Top-right video-call PiP safe zone (`18% width x 22% height`):** Leave free of essential diagram nodes because Zoom, Meet, and Teams frequently overlay speaker thumbnails there.
- **Lower 64 px edge:** Keep quiet for caption bars, live subtitles, and slide deck page-number chrome.

## 3. Compression & Legibility Rules
- Conference projectors wash out low-contrast pastels and subtle off-white-on-white shading. Screen-sharing codecs (H.264/VP9) crush thin `1 px` gray lines.
- Use bold matte contrast (`#14213D` on `#F4F1EA`, or `#EAE6DF` on `#121417`) and **3 px+ stroke weights** on `1920 px` slides.
- Test legibility from the back of a room: keep visual detail sparse and avoid busy wallpaper textures behind live text bullets.

## 4. Composition Guidance
- Reserve either the **left 55%** (content/split slide) OR the **top 30%** (section divider/hero slide) as a completely empty matte band strictly reserved for real overlaid slide bullets and headlines.
- Anchor a single clean diagram or editorial visual metaphor in the remaining **40% right column** or **lower half**.
- Keep background calm and consistent across slides so presenters can swap palettes only between major sections (`swiss-blueprint` for body slides, `darkroom-carbon` for section breaks).
