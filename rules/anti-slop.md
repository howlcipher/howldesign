# Anti-Slop Ruleset & Prompt Linter

Generic AI graphics fail for the same reason: prompts ask the model for "quality" adjectives instead of craft decisions. Models respond by pulling from the statistical average of glossy stock renders, cyberpunk posters, and clickbait thumbnails.

Strip every banned token and visual tell before emitting a prompt.

## Banned Prompt Buzzwords

Replace vague hype words with concrete medium, lighting, line-weight, and framing choices.

| Banned Token | Why It Triggers Slop | Concrete Craft Replacement |
| --- | --- | --- |
| `cinematic` | Over-saturated teal/orange grading, lens haze | Specify flat orthographic lighting, overcast daylight, or raking hard light |
| `8k` | Meaningless token that encourages noisy micro-texture | Specify output aspect ratio, clean silhouettes, and low-frequency surfaces |
| `hyper-realistic` | Wax-like skin, uncanny specular glare, fake HDR | Commit to print, vector, ink, or matte photographic craft explicitly |
| `futuristic` | Cluttered glowing arcs, random sci-fi greebles | Name exact industrial or architectural forms (chassis, dial, truss, grid) |
| `vibrant` | Oversaturated neon primaries that clip in JPEG | Name 2 to 3 muted or archival hex codes with 60-30-10 balance |
| `glowing neon` | Purple/cyan light bloom that obscures structure | Use flat solid spot ink or one restrained matte accent color |
| `intricate details` | Visual soup that collapses at mobile scale | Cap detail at one primary silhouette and two secondary structural cues |
| `trending on ArtStation` | Fantasy concept-art tropes and dramatic fog | Name the real physical tradition (Swiss poster, technical blueprint, woodcut) |
| `volumetric lighting` | Muddy god-rays that destroy negative space | Use flat ambient light or crisp hard-edged cast shadows with no haze |
| `masterpiece` | Correlated with over-rendered anime and stock tropes | Delete entirely; specify composition, margin, and surface finish instead |
| `ultra-detailed` | Cluttered micro-textures that turn to mud on resize | Specify crisp uniform strokes and deliberate empty breathing room |
| `photorealistic` | Sterile 3D render artifacts and uncanny reflections | Specify uncoated stock, flat screenprint ink, or matte physical paper |
| `unreal engine` | Plastic specular sheen and dark rim-lit pedestals | Replace with 2D drafting, risograph, editorial vector, or dip-pen ink |
| `octane render` | Glossy studio orbs, floating chrome, ray-traced puddles | Specify matte flat fills and crisp orthographic edges |
| `award-winning` | Empty filler token with zero visual meaning | Delete entirely; describe focal placement and contrast hierarchy |
| `breathtaking` | Pushes toward cliche sunsets and epic mountain cliffs | Describe exact camera height, crop, and negative space ratio |
| `holographic` | Iridescent rainbow gradients and translucent UI junk | Use solid archival ink colors with zero translucency |
| `lens flare` | Cheap specular streaks that fight overlaid typography | Keep highlights flat and matte; forbid optical glare |

## Banned Graphic-Design AI Tells

Reject any concept that relies on these signatures:

- **Bold red underlines and jagged marker highlights:** Fake emphasis compensating for weak hierarchy. Use calm spacing, scale, and clean typographic overlays instead.
- **Clickbait arrows, red circles, and shocked-face framing:** Cheap urgency signals that scream low-trust content. Build curiosity from a sharp, isolated visual metaphor.
- **Warped badge text, fake UI chrome, and garbled faux-Latin labels:** Models hallucinate letters and curved banners. Default strictly to zero embedded text and add real type via SVG or HTML/CSS.
- **Plastic or waxy skin and airbrushed specular highlights:** Uncanny glossy surfaces destroy credibility. Prefer stylized editorial illustration, silhouettes, or tactile ink hatching.
- **Cluttered pseudo-infographics:** Meaningless floating nodes, unreadable miniature bar charts, glowing brains, gears, and random circuit traces masquerading as insight. Show one real structural relationship or omit the diagram.
- **Generic purple/blue/cyan tech gradients, glowing glassmorphism orbs, and floating neon streams:** The loudest AI-slop tell on LinkedIn, X, and GitHub. Replace with matte paper/charcoal grounds and 2 to 3 disciplined solid colors.

## Mandatory Before vs. After Prompt-Rewriting Checklist

Run all eight checks silently before returning a prompt. Any `FAIL` blocks output until rewritten.

1. **Zero Banned Tokens:** Does the prompt contain zero words from the Banned Prompt Buzzwords table?
2. **Single Focal Subject:** Does the scene commit to one clear hero form rather than a collage of metaphors?
3. **Tactile or Matte Finish Named:** Are materiality and lighting explicitly flat, matte, uncoated, inked, or screenprinted with zero glossy sheen?
4. **2-to-3 Color Palette Cap:** Are exact hex codes from one curated palette listed with 60-30-10 dominance?
5. **Zero Embedded Text:** Does the prompt exclude all words, letters, numbers, labels, logos, watermarks, and UI chrome?
6. **Target Safe Zones Protected:** Are the platform's UI overlay regions kept quiet and empty?
7. **Thumbnail Legibility at 25% Scale:** Does the core silhouette read cleanly when shrunk to one quarter size (or `168x94` px for YouTube)?
8. **Explicit Slop Diff Recorded:** Does the Slop Audit explicitly list every buzzword and cliche stripped from the user's raw request?

## Worked Before vs. After Example

### Before (Raw Slop)
> Create a cinematic, hyper-realistic 8k YouTube thumbnail of a glowing neon futuristic server rack with intricate details, volumetric lighting, purple and blue gradient background, floating holographic graphs, bold red arrow pointing to a warped badge saying "10X FASTER", trending on ArtStation, masterpiece.

**Failures:** 10 banned tokens (`cinematic`, `hyper-realistic`, `8k`, `glowing neon`, `futuristic`, `intricate details`, `volumetric lighting`, `holographic`, `trending on ArtStation`, `masterpiece`), purple/blue tech gradient, clickbait red arrow, cluttered fake graphs, warped badge text, no timestamp safe zone.

### After (Linted `howldesign` Prompt)
```text
Flat 2D editorial vector illustration in a 16:9 composition (1280x720) with a matte screenprint finish on warm uncoated drafting paper (#F4F1EA). On the left third, a calm empty matte #F4F1EA negative space zone is reserved for an external headline overlay. On the right center, a single minimalist orthographic server tower drawn in solid Prussian drafting navy (#14213D) shows one clean vertical intake bar highlighted in matte vermilion ink (#B83227). Bottom-right corner (220x90 px) stays completely empty #F4F1EA paper to protect the YouTube timestamp. Uniform crisp edges, flat ambient lighting, zero gradients, zero drop shadows, zero glow. No text, no letters, no numbers, no labels, no arrows, no graphs, no badges, no UI chrome, no watermarks.
```
