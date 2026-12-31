# Target: Instagram

- **Slug:** `instagram`
- **Aspect Ratio:** `4:5` (feed) / `9:16` (story)
- **Resolution:** `1080x1350` px / `1080x1920` px
- **Safe Zone Summary:** Feed focal inside central 1080x1080 grid crop; Story top 250 px, bottom 340 px, sides 64 px clear

## 1. Aspect Ratio & Resolution
- Feed post standard: **4:5 portrait (`1080x1350` px)** to maximize mobile feed clarity.
- Story and Reel cover format: **9:16 vertical (`1080x1920` px)**.
- Upload sRGB PNG or JPEG (quality 92+) sized exactly to `1080 px` wide so Instagram's uploader does not perform soft multi-pass resampling.

## 2. UI Safe Zones
- **Feed (`1080x1350` px):** Keep the hero subject and any critical overlaid typography inside the **central `1080x1080` square** so profile grid previews never slice heads, marks, or headlines.
- **Story (`1080x1920` px):**
  - **Top `250 px`:** Clear of profile avatar, username, progress bars, and close button.
  - **Bottom `340 px`:** Clear of reply bar, DM input, share button, and link sticker area.
  - **Left & Right `64 px`:** Clear of curved phone display masks and edge tap zones.

## 3. Compression & Legibility Rules
- Cellular feeds aggressively apply JPEG chroma subsampling (`4:2:0`), causing saturated red-on-blue or red-on-green edges to bleed badly. Prefer high-luminance-contrast matte ink pairs (`#14213D` on `#F4F1EA` or `#EAE6DF` on `#121417`).
- Keep analog paper grain subtle so Instagram's re-encoder does not introduce blocky noise artifacts across calm background areas.
- Maintain linework at **3 px minimum** (`1080 px` canvas width) and skip ultra-dense ink hatching.

## 4. Composition Guidance
- For **4:5 feed posts**, frame a balanced central focal vignette with generous top/bottom matte paper margins (12% to 15%) inside the `1080x1080` safe zone, letting carousel slides breathe smoothly when swiped.
- For **9:16 stories**, reserve the **upper-middle band** (just below `y=260 px`) as calm negative space for an overlaid title, keeping the focal object cleanly centered above `y=1540 px`.
- Commit to cohesive multi-slide palettes (`hand-inked` + `editorial-ink` or `flat-vector` + `botanical-press`) so a grid profile looks intentionally art-directed.
