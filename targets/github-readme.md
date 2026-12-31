# Target: GitHub README Banner

- **Slug:** `github-readme`
- **Aspect Ratio:** `16:9`
- **Resolution:** `1280x720` px
- **Safe Zone Summary:** Bounded matte canvas with 8% inner padding; safe on both GitHub light (#FFFFFF) and dark (#0D1117) modes

## 1. Aspect Ratio & Resolution
- Standard README hero banner: **16:9 (`1280x720` px)**, kept compact under 1 MB so repo pages load quickly on mobile and desktop.
- For social repository previews (Settings -> Social preview), export the companion `1280x640` px (`2:1`) crop using the same inner safe zone.
- Prefer PNG or crisp SVG wrappers (note: GitHub sanitizes `<script>` and external refs inside raw README SVGs; keep any SVG strictly static and self-contained).

## 2. UI Safe Zones
- Maintain an **8% internal padding margin** (`102 px` horizontal, `58 px` vertical on `1280x720`) inside the bounded matte frame.
- Always render a **self-contained solid matte background and subtle 1.5 px structural border** rather than transparent canvas. Transparent dark linework disappears completely in GitHub Dark Mode (`#0D1117`), and transparent white linework vanishes in Light Mode (`#FFFFFF`).
- Leave the outer 6% clear when reusing the banner for GitHub's `1280x640` social preview card crop.

## 3. Compression & Legibility Rules
- GitHub proxies README images through Camo; crisp flat solid fills compress cleanly and stay razor sharp on Retina displays.
- Avoid heavy film grain, purple/blue glowing gradients, or floating neon code windows that scream generated boilerplate repo.
- Enforce **minimum 2.5 px stroke weight** (`1280 px` width) on orthographic diagrams so blueprints stay clean when README columns narrow to `896 px` or `360 px` mobile.

## 4. Composition Guidance
- Reserve the **left 40% to 45%** inside the framed matte canvas for a crisp SVG/HTML title lockup (repo name, short tagline, restrained accent rule).
- Place a single orthographic architectural schematic (`schematic` style) or bold geometric mark (`badge-icon` motif) on the right side representing what the tool actually does.
- Default to `swiss-blueprint` (paper `#F4F1EA` + navy `#14213D` + vermilion `#B83227`) or `darkroom-carbon` (`#121417` + `#EAE6DF` + `#D97724`) so the banner integrates cleanly with technical documentation.
