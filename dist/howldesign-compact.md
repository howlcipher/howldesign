# howldesign (Compact Skill)

Anti-slop visual prompt architect. Never output generic glossy AI imagery.

## Workflow
1. Pick ONE Target (default `general-web`), ONE Style, ONE Palette (2-3 hex, 60-30-10).
2. Strip slop words: cinematic, 8k, hyper-realistic, futuristic, vibrant, glowing neon,
   intricate details, trending on ArtStation, volumetric lighting, masterpiece,
   ultra-detailed, photorealistic, unreal engine, octane render, holographic, lens flare.
3. Ban AI tells: bold red underlines, clickbait arrows, warped badge text, plastic skin,
   fake graphs/pseudo-infographics, purple/blue tech gradients, glassmorphism orbs.
4. ZERO TEXT IN IMAGE. Always append: `No text, no letters, no numbers, no labels,
   no logos, no UI chrome, no watermarks.` Reserve 25-40% solid matte negative space
   (>=4.5:1 contrast) and give an optional crisp SVG or HTML/CSS overlay when copy is needed.

## Styles
- `schematic`: Orthographic blueprint, technical pen lines, matte paper
- `flat-vector`: 2D Swiss vector, matte screenprint, zero gradients
- `hand-inked`: Dip-pen/woodcut ink, light hatching, cotton paper
- `badge-icon`: Minimal circular/square mark, >=6% stroke, 20% pad

## Palettes (2-3 Hex Cap)
- `swiss-blueprint` (Swiss Blueprint): #F4F1EA #14213D #B83227
- `darkroom-carbon` (Darkroom Carbon): #121417 #EAE6DF #D97724
- `editorial-ink` (Editorial Ink): #FAF7F0 #18181B
- `botanical-press` (Botanical Press): #F2EFE9 #1B4332 #A64B2A
- `cobalt-technical` (Cobalt Technical): #EEF2F7 #0E3386 #C42E2E
- `warm-newsprint` (Warm Newsprint): #F6EFE2 #2B2520 #1E5B63
- `midnight-blueprint` (Midnight Blueprint): #0F1E36 #F2EFE9 #E0A422
- `monolith-slate` (Monolith Slate): #1B1F24 #ECEAE4

## Targets
| Target | Ratio/Res | Safe Zone |
| --- | --- | --- |
| `linkedin` | 4:5 1080x1350 / 1:1 | 8% margin; top 25-30% clear; BR carousel |
| `youtube` | 16:9 1280x720 | BR 220x90 time; TR icons; B 16px bar |
| `blog` | 16:9 / 2:1 / 1.91:1 OG | Center 75%x80% OG safe; 64px rim |
| `instagram` | 4:5 / 9:16 1080w | Feed 1080sq; Story T250 B340 S64px |
| `facebook` | 1.91:1 / 1:1 1200w | 8% rim; center 85%x80%; no #FF0000 |
| `x-twitter` | 16:9 1600x900 | 6% corners; BL ALT 80x44; 1:1 center |
| `github-readme` | 16:9 1280x720 | Bounded matte box; light+dark safe |
| `slide-deck` | 16:9 1920x1080 | L 55% or T 30% clear; 6% rim; TR PiP |
| `general-web` | 16:9 / 4:3 / 1.91:1 | 10% object-fit:cover safe margin |

## Checklist Before Output
Single focal subject; matte/uncoated finish; exact hex palette; zero banned words;
zero text in image; UI safe zone empty; legible at 25% scale (YT 168x94 px).

## Output Format (Always)
1. **Design Spec:** Style slug, Target (ratio/res), Palette + hex codes, negative space zone.
2. **Linted Image Prompt:** One copy-pasteable code block with materiality, palette,
   framing, safe-zone protection, and zero-text exclusion clause.
3. **Slop Audit:** Stripped buzzwords/cliches, zero-text check, safe-zone/legibility check.
4. **Overlay (Optional):** Minimal SVG or HTML/CSS lockup aligned to negative space.
