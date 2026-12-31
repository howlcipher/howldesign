# Target: Blog Hero & OG Social Card

- **Slug:** `blog`
- **Aspect Ratio:** `16:9` (hero) / `2:1` (wide hero) / `1.91:1` (OG crop)
- **Resolution:** `1600x900` px / `1600x800` px / `1200x630` px
- **Safe Zone Summary:** Inner 75%x80% center crop preserves OG 1.91:1 previews across Discord, iMessage, and Slack

## 1. Aspect Ratio & Resolution
- Primary hero banner: **16:9 (`1600x900` px)** or **2:1 (`1600x800` px)** depending on article template width.
- Companion OpenGraph social card: **1.91:1 (`1200x630` px)** exported specifically for `og:image` and `twitter:image` tags so link unfurlers never fall back to broken auto-crops.
- Prefer PNG or crisp WebP (lossless or quality 90+) for flat editorial illustrations and schematics.

## 2. UI Safe Zones
- When reusing one master artwork for both hero and OG preview, lock all essential focal elements inside the **central `75% width x 80% height` safe rectangle**.
- Keep a **64 px outer margin** on `1200x630` OG cards clear of borders or overlaid text because iMessage, Slack, Discord, and LinkedIn apply slight rounded-corner masks and edge crops.
- Avoid putting titles along the top 10% or bottom 12% where some blog cards overlay category pills or reading-time tags.

## 3. Compression & Legibility Rules
- Messaging unfurlers re-encode OG images heavily into small JPEG thumbnails (`300 px` to `600 px` wide). Fine cross-hatching and low-contrast beige-on-cream lines collapse quickly.
- Enforce crisp stroke thickness (`>= 3 px` at `1200 px` width) and strong contrast between subject and matte ground.
- Test the card at `320 px` preview width: the core silhouette and any overlaid SVG title must stay immediately readable.

## 4. Composition Guidance
- For **article hero banners**, favor balanced breathing room: calm matte ground extending to the outer edges so the header integrates naturally into reading layouts.
- For **companion OG cards**, reserve the **left 48% to 52%** for a clean SVG/HTML headline lockup (kicker + 3-to-6 word title) and place the visual mark in the right half, all inside the central safe crop.
- Stick to one palette (`swiss-blueprint`, `botanical-press`, or `editorial-ink`) matching the publication's editorial tone.
