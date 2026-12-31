# Target: YouTube Thumbnail

- **Slug:** `youtube`
- **Aspect Ratio:** `16:9`
- **Resolution:** `1280x720` px
- **Safe Zone Summary:** Bottom-right 220x90 px timestamp reserved; top-right hover buttons; bottom 16 px progress bar

## 1. Aspect Ratio & Resolution
- Mandatory format: **16:9 widescreen (`1280x720` px)**, maximum upload size under 2 MB.
- For ultra-crisp flat graphics, master at `2560x1440` and downscale cleanly to `1280x720` PNG (switching to high-quality JPEG only if PNG exceeds 2 MB).
- Never design in vertical or square ratios; YouTube pads or crops non-16:9 artwork unpredictably across home, TV, and mobile surfaces.

## 2. UI Safe Zones
- **Bottom-right timestamp zone (`220x90` px):** Keep completely empty matte ground. Never place focal subjects, icons, or overlaid text behind the duration pill.
- **Top-right hover controls (`110x110` px):** Leave clear of hooks so "Watch Later" and queue icons never obscure meaning.
- **Bottom edge (`16` px tall full width):** Keep clear of key details because the red watch-progress bar cuts across the lower rim.
- Outer margin of **48 px** on left and top edges prevents rounded-corner clipping on mobile and smart TV grids.

## 3. Compression & Legibility Rules
- Test readability mentally at **`168x94` px** (sidebar/mobile suggested video scale). Any shape smaller than ~8% of frame height vanishes into mush.
- Use bold simplified silhouettes, hard figure-ground contrast, and zero thin hatching lines or tiny multi-color textures.
- Strictly avoid pure glowing `#FF0000` neon halos or red arrows that compete visually with YouTube's own UI chrome and scream clickbait slop.

## 4. Composition Guidance
- Split horizontally on thirds: reserve the **left 40% to 45%** as solid matte negative space for a crisp 2-to-4 word SVG hook, and anchor one dramatic isolated subject on the **right center**.
- Never stack multiple competing subjects, fake charts, or shocked faces. One clean object plus one restrained accent color stops the scroll faster than clutter.
- Check contrast in both YouTube light mode (`#FFFFFF`) and dark mode (`#0F0F0F`); a strong matte perimeter or distinct ground prevents the thumbnail edge from bleeding into the feed.
