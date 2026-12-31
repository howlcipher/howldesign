# Target: General Web & Editorial Cards

- **Slug:** `general-web`
- **Aspect Ratio:** `16:9` (default) / `4:3` (card) / `1.91:1` (generic OG)
- **Resolution:** `1600x900` px / `1200x900` px / `1200x630` px
- **Safe Zone Summary:** 10% responsive object-fit: cover crop margin around all four sides

## 1. Aspect Ratio & Resolution
- Default editorial hero or feature illustration: **16:9 (`1600x900` px)**.
- Alternate responsive card slot: **4:3 (`1200x900` px)**.
- Generic OpenGraph link card: **1.91:1 (`1200x630` px)**.
- Ship WebP or AVIF for fast page loads with a clean PNG fallback for legacy unfurlers and vector-sharp diagrams.

## 2. UI Safe Zones
- Reserve a **10% responsive crop margin** along all four edges (`160 px` horizontal, `90 px` vertical on `1600x900`) because responsive CSS containers using `object-fit: cover` trim edges differently across desktop, tablet, and phone breakpoints.
- Never place focal subjects flush against corners or rely on corner-to-corner hairline borders that break unevenly when clipped.
- Leave clean padding if pairing the image with HTML/CSS overlay captions (`rules/typography.md`).

## 3. Compression & Legibility Rules
- Lossy WebP and AVIF smooth out noisy film grain and create subtle banding on gradients. Use pure flat solid matte fills (`2 to 3` hex colors max) for small file sizes and spotless edges.
- Maintain clean separation from both light page surfaces (`#FFFFFF`/`#F4F1EA`) and dark surfaces (`#0D1117`/`#121417`) by using an explicit matte ground tone and optional crisp border.
- Verify the image reads crisply at both `1600 px` desktop hero width and `320 px` mobile card thumbnail width.

## 4. Composition Guidance
- Give editorial illustrations **30% to 40% open matte breathing room** so adjacent page copy never feels cramped or noisy.
- Commit to one coherent visual anchor centered or aligned to a disciplined left/right third depending on where the HTML heading sits.
- Default to `flat-vector` + `swiss-blueprint` for technical/product pages, `hand-inked` + `editorial-ink` for essays, and `botanical-press` for calm editorial storytelling.
