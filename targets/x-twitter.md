# Target: X / Twitter

- **Slug:** `x-twitter`
- **Aspect Ratio:** `16:9` (single image)
- **Resolution:** `1600x900` px
- **Safe Zone Summary:** 6% rounded-corner buffer; bottom-left 80x44 px ALT badge clear; center 1:1 carries key interest

## 1. Aspect Ratio & Resolution
- Primary timeline format: **16:9 landscape (`1600x900` px)** so single images render full width without awkward vertical cropping in the main timeline.
- Optional card format for link previews (`summary_large_image`): `1200x630` px (`1.91:1`) mirroring the `blog` OG card spec.
- Export PNG (under 5 MB) for sharp solid-color editorial graphics and schematics so X preserves crisp vector-like edges.

## 2. UI Safe Zones
- Maintain a **6% rounded-corner buffer** (`96 px` horizontal, `54 px` vertical on `1600x900`) to avoid clipping by X's rounded timeline card corners.
- Keep the **bottom-left corner (`80x44` px)** completely empty matte ground to protect the native `ALT` accessibility badge from covering artwork or captions.
- Keep the primary visual anchor inside the **central `1:1` horizontal window** so tight mobile summary crops and quoted-post previews keep the focal point intact.

## 3. Compression & Legibility Rules
- Artwork must survive **all three X timeline themes**: Light (`#FFFFFF`), Dim (`#15202B`), and Lights Out (`#000000`). Never rely on transparent backgrounds with dark ink.
- High-contrast matte grounds (`#F4F1EA` with a subtle hairline frame, or `#121417` with `#EAE6DF` structure) hold crisp separation on every theme.
- Avoid subtle 1 px micro-grids or dense cross-hatching that alias into moire patterns at timeline width (`500 px` to `600 px`).

## 4. Composition Guidance
- Reserve the **left 40% to 45%** (offset above the bottom-left `ALT` badge) for a short overlaid SVG headline lockup, keeping the bottom-left corner strictly bare.
- Place one sharp, immediately decipherable focal diagram or silhouette on the right half so fast timeline scrollers grasp the idea in under one second.
- Pair crisp flat visuals (`flat-vector` or `schematic`) with real text in the post itself rather than stuffing paragraphs into the image.
