# Style: Badge Icon

- **Slug:** `badge-icon`
- **Summary:** Minimalist circular, squircle, or square marks built for repositories, CLI tools, and app avatars.

## Best For
- GitHub repository avatars and organization profile marks
- CLI tool emblems, browser extensions, favicon bases, and mobile app icons
- Discord, Slack, and developer-tool square or circular thumbnails

## Visual DNA
- Single bold iconic geometric mark centered inside a circular, squircle, or square frame
- Uniform thick stroke weights (minimum 6% of canvas width) and clean optical centering
- Strict 2-color or 3-color flat fill with zero letters, monograms, or tiny decorative rings
- Memorable silhouette recognizable instantaneously in monochrome

## Surface, Line & Lighting
- Completely flat solid matte ink surfaces; zero 3D extrusions, zero metallic bevels, zero glossy bubbles
- Sharp anti-aliased vector edges with high internal counter space (negative gaps inside the symbol >= 8% of canvas width)
- Designed to survive both light and dark UI chrome around the mark

## Composition Rules
- Keep 18% to 22% padding inside the outer edge so circular avatar crops never clip corners
- Zero micro-details, gradients, drop shadows, or texture noise; if it fails at `32x32` px, simplify further
- Test mentally as a pure silhouette inside a tiny `16x16` favicon and a `512x512` app store tile

## Prompt Directives
- Open with: `Minimalist flat 2D geometric emblem icon centered on a solid matte <ground> square canvas`
- Specify: `single bold <structure> symbol with thick uniform strokes (at least 6% of canvas width), optional single small geometric accent in <accent>, wide inner padding for circular avatar cropping`
- Close with the `rules/typography.md` zero-text exclusion clause and explicitly forbid letters, words, crests, banners, bevels, and 3D sheen

## Recommended Palettes
- `darkroom-carbon` (high-contrast developer marks)
- `swiss-blueprint` (clean engineering marks)
- `botanical-press` (distinctive indie app marks)
- `editorial-ink` (pure monochrome repo marks)
