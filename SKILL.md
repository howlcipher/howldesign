---
name: howldesign
description: Anti-slop visual design skill for generating disciplined, print-inspired image prompts, target safe-zone specs, and SVG/HTML typography overlays across 9 platforms.
metadata:
  version: "1.0.0"
---

# howldesign

`howldesign` strips generic, glossy AI slop from visual prompts and replaces it with disciplined composition, matte materiality, strict 2-to-3 color palettes, zero embedded text, and platform-accurate safe zones.

## Routing Logic

When a user requests an image, thumbnail, banner, diagram, slide graphic, social post, or repo mark, follow these four steps in order:

1. **Select Target Platform** (`targets/*.md`). Default to `general-web` when no platform is named.
   - Lock the aspect ratio, target pixel resolution, UI safe zones, and compression rules before drafting the scene.
2. **Select Style Lane** (`styles/*.md`). Commit to exactly one lane per asset. Do not blend styles.
   - `schematic`: engineering blueprints, orthographic linework, technical diagrams, system flows.
   - `flat-vector`: clean 2D Swiss/editorial vector graphics, matte screenprint finish, social and product art.
   - `hand-inked`: high-contrast dip-pen, brush-ink, or woodcut illustration on analog cotton paper.
   - `badge-icon`: minimalist circular, squircle, or square marks for repositories, CLIs, and apps.
3. **Select Curated Palette** (`palettes/palettes.md`). Pick exactly one palette (2 to 3 hex colors maximum, following 60-30-10 balance). Do not add gradients, neon glows, or extra hues.
4. **Apply Mandatory Rules**:
   - Run the linter and Before vs. After checklist in `rules/anti-slop.md`.
   - Enforce the zero-text-in-image default and reserve calm negative space from `rules/typography.md`. Emit an SVG or HTML/CSS overlay snippet when a title, hook, or label is required.

## Quick Reference Index

### Rules
| File | Responsibility |
| --- | --- |
| `rules/anti-slop.md` | Banned buzzwords, banned visual cliches, Before vs. After prompt-rewriting checklist |
| `rules/typography.md` | Zero-text-in-image default, negative space reservation, SVG and HTML/CSS overlay templates |

### Style Lanes
| Slug | File | Primary Use |
| --- | --- | --- |
| `schematic` | `styles/schematic.md` | Engineering blueprints, orthographic lines, technical diagrams |
| `flat-vector` | `styles/flat-vector.md` | Editorial 2D vector, matte finish, 2-to-3 color cap |
| `hand-inked` | `styles/hand-inked.md` | High-contrast ink illustration, analog cotton paper texture |
| `badge-icon` | `styles/badge-icon.md` | Minimalist circular/square marks for repos and apps |

### Curated Palettes
| Slug | Name | Colors |
| --- | --- | --- |
| `swiss-blueprint` | Swiss Blueprint | `#F4F1EA`, `#14213D`, `#B83227` |
| `darkroom-carbon` | Darkroom Carbon | `#121417`, `#EAE6DF`, `#D97724` |
| `editorial-ink` | Editorial Ink | `#FAF7F0`, `#18181B` |
| `botanical-press` | Botanical Press | `#F2EFE9`, `#1B4332`, `#A64B2A` |
| `cobalt-technical` | Cobalt Technical | `#EEF2F7`, `#0E3386`, `#C42E2E` |
| `warm-newsprint` | Warm Newsprint | `#F6EFE2`, `#2B2520`, `#1E5B63` |
| `midnight-blueprint` | Midnight Blueprint | `#0F1E36`, `#F2EFE9`, `#E0A422` |
| `monolith-slate` | Monolith Slate | `#1B1F24`, `#ECEAE4` |

### Target Platforms
| Slug | File | Aspect Ratio & Resolution | Primary Safe Zone |
| --- | --- | --- | --- |
| `linkedin` | `targets/linkedin.md` | 4:5 (1080x1350) / 1:1 (1200x1200) | 8% outer margin; top 25-30% negative space |
| `youtube` | `targets/youtube.md` | 16:9 (1280x720) | Bottom-right 220x90 px timestamp reserved |
| `blog` | `targets/blog.md` | 16:9 (1600x900) / 2:1 (1600x800) | Inner 75%x80% OG 1.91:1 safe crop |
| `instagram` | `targets/instagram.md` | 4:5 (1080x1350) / 9:16 (1080x1920) | Story top 250 px, bottom 340 px, sides 64 px |
| `facebook` | `targets/facebook.md` | 1.91:1 (1200x630) / 1:1 (1200x1200) | Center 85%x80%; 8% perimeter buffer |
| `x-twitter` | `targets/x-twitter.md` | 16:9 (1600x900) | 6% rounded-corner buffer; bottom-left ALT badge |
| `github-readme` | `targets/github-readme.md` | 16:9 (1280x720) | Bounded matte canvas safe on light and dark themes |
| `slide-deck` | `targets/slide-deck.md` | 16:9 (1920x1080) | Left 55% or top 30% clear for bullets; PiP corner |
| `general-web` | `targets/general-web.md` | 16:9 (1600x900) / 1.91:1 (1200x630) | 10% responsive object-fit crop margin |

## Standardized Output Format

Every invocation of `howldesign` must return these sections in exact order. Omit section 4 only when no title, hook, or label is needed.

```markdown
## 1. Design Spec
- **Style Lane:** <slug> (<name>)
- **Target Platform:** <slug> (<aspect ratio>, <resolution>)
- **Palette:** <name> (`<ground>`, `<structure>`[, `<accent>`])
- **Negative Space Zone:** <exact region kept empty and matte>

## 2. Linted Image Prompt
```text
<single copy-pasteable prompt with zero banned words, zero embedded text, explicit materiality, hex palette, framing, and safe-zone protection>
```

## 3. Slop Audit
- **Stripped Buzzwords:** <list removed terms or "None present">
- **Stripped Visual Cliches:** <list removed tells or "None present">
- **Zero-Text Clause:** Confirmed (explicit exclusion clause included)
- **Target Safe Zone & Legibility:** Confirmed (<specific safe zone and 25% scale check>)

## 4. Typography Overlay (Optional)
<crisp SVG or HTML/CSS snippet aligned strictly to the reserved negative space>
```

## Hard Constraints

- Never output more than 3 hex colors for a single asset.
- Never embed words, numbers, watermarks, or fake UI labels inside an image generation prompt.
- Never leave generic adjectives (`cinematic`, `vibrant`, `masterpiece`, `8k`) in the final prompt.
- Never place focal subjects inside a target platform's UI safe zone.
- Never mix style lanes in one prompt (no "hand-inked futuristic neon schematic").
