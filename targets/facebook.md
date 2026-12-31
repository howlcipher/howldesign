# Target: Facebook

- **Slug:** `facebook`
- **Aspect Ratio:** `1.91:1` (link preview) / `1:1` (feed post)
- **Resolution:** `1200x630` px / `1200x1200` px
- **Safe Zone Summary:** 8% outer perimeter buffer; center 85%x80% crop safe for link cards and mobile previews

## 1. Aspect Ratio & Resolution
- Link preview / shared article standard: **1.91:1 landscape (`1200x630` px)**.
- Native feed post format: **1:1 square (`1200x1200` px)** for consistent rendering across desktop, mobile, and Messenger embeds.
- Export sRGB PNG for clean solid fills or JPEG (quality 90+) when subtle matte texture is required; stay well under 1 MB for faster mobile loads.

## 2. UI Safe Zones
- Keep an **8% perimeter buffer** (`96 px` horizontal, `50 px` vertical on `1200x630`; `96 px` all around on `1200x1200`) completely empty of critical focal details or text overlays.
- Protect the **center `85% x 80%` rectangle** because Facebook frequently re-crops link cards across desktop right-rail, group feeds, and Messenger link bubbles.
- Leave the bottom rim clean on mobile link previews where domain attribution bars sit close to the image edge.

## 3. Compression & Legibility Rules
- Facebook applies some of the **harshest JPEG compression** of any major platform (especially `4:2:0` chroma subsampling on repeated reshares).
- **Ban pure `#FF0000` edges, neon cyan seams, and sub-3 px hairlines.** They ring, halo, and turn into pixelated blocks within one reshare cycle.
- Prefer broad flat matte shapes, bold silhouettes, muted archival hex codes (like `#B83227` or `#A64B2A` rather than pure `#FF0000`), and high luminance contrast.

## 4. Composition Guidance
- Maintain at least **35% open matte negative space** so harsh compression artifacts have zero clutter to amplify around focal edges.
- Keep one clear focal object off-center (right third on `1.91:1`, centered lower-half on `1:1`), leaving an unobstructed solid zone for optional overlaid SVG/HTML typography.
- Avoid dense text banners or small comparison tables that become illegible on small phone cards; point readers to the linked post instead.
