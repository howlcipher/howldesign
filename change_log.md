# Changelog

All notable changes to `howldesign` are recorded in this file.

## 1.2.3 (2027-01-01)

### Added
- **Art-directed showcase base illustrations (`docs/assets/examples/*-after.jpg`):** Replaced flat/sparse placeholder After images with rich editorial print illustrations across all 3 pairs: isometric Swiss modernist server monolith cutaway (`youtube-after.jpg`, `flat-vector`), hand-inked industrial pressure valve (`linkedin-after.jpg`, `hand-inked` so all 3 showcase pairs now demonstrate distinct style lanes), and bold isometric modular network router cutaway (`readme-after.jpg`, `schematic`).
- **Live toggleable SVG typography overlays (`docs/index.html`, `docs/styles.css`, `docs/app.js`):** Added pixel-aligned inline SVG overlays over each After card's reserved negative space (`#stage-yt-after`, `#stage-li-after`, `#stage-gh-after`) paired with `Hide SVG Overlay` / `Show SVG Overlay` toggles (`initShowcaseOverlayToggles`) so visitors see both the finished graphic and the raw zero-text raster base.
- **Tests (`tests/test_howldesign.py`):** Asserted overlay stage IDs, `showcase-svg-overlay`, `data-toggle-overlay`, and `initShowcaseOverlayToggles`.

## 1.2.2 (2027-01-01)

### Fixed
- **SVG safe-zone & `badge-icon` geometry (`docs/app.js`):** Adjusted `linkedin` and `blog` overlay/subject framing so zero overlay or artwork elements spill outside safe-crop frames or touch `NEXT` hazard pills; centered `badge-icon` artwork automatically and disabled `#demo-headline` with `#demo-headline-note` when `badge-icon` is active.
- **Headline wrapping (`docs/app.js`):** Replaced silent 2-line truncation in `wrapHeadlineLines` with up to 3 lines, chunking for overlong words, and proportional font scaling so 42-char headlines stay intact and inside reserved negative space.
- **Prompt linter & grammar (`docs/app.js`):** Expanded multi-word `BANNED_TELLS` (sorted longest-first before `BANNED_BUZZWORDS`, deduplicated) to strip leaked phrases from all 3 presets (`brains`, `cards`, `style`, `lighting`, `streams`, `terminal text`) cleanly, removed dangling `with` clauses, and fixed `"a uncoated"` to `"an uncoated"` for `hand-inked`.
- **Safe-zone guide contrast (`docs/app.js`):** Added `getGuidePalette(groundHex)` so dashed UI guides adapt with readable contrast on dark (`darkroom-carbon`, `midnight-blueprint`) and vermilion custom grounds.
- **Custom palette UX & audit parity (`docs/app.js`):** Seeded a distinct matte accent (`#D97724` dark / `#B83227` light) when opening from 2-color palettes, added `Enter`-key commit for 3-digit hex expansion, and mirrored Ground/Accent `< 3.0:1` warnings inside the Live Slop Audit.
- **Dead code & 360px mobile overflow (`docs/app.js`, `docs/styles.css`, `docs/index.html`):** Removed orphaned `SCENARIOS` / `renderScenario`, renamed `initScenarios` to `initTargetCopyButtons`, wrapped long inline `p code, li code` to eliminate `360px` overflow in `tab-opencode` and `tab-codex`, removed em-dashes from `docs/index.html`, and bumped eyebrow to `SPEC 1.2.2`.
- **Tests (`tests/test_howldesign.py`):** Asserted `demo-headline-note`, zero `\u2014` em-dashes, zero stale `4 palettes` copy, `getGuidePalette`, and removal of `SCENARIOS` / `renderScenario`.

## 1.2.1 (2027-01-01)

### Added
- **Custom 2-to-3 Color Palette Picker (`docs/index.html`, `docs/styles.css`, `docs/app.js`):** Added an interactive custom palette panel inside the Live Demo Studio with bidirectional native `<input type="color">` and uppercase hex text inputs, 2-color duotone toggle (3rd accent checkbox), Swap Ground / Structure, Seed From Last Curated, and Copy Hexes actions.
- **Live WCAG 2.1 Contrast & Anti-Neon Guardrails (`docs/app.js`):** Added `contrastRatio`, `isHarshNeon`, and `getActivePalette` checks powering a live `aria-live="polite"` contrast status bar and Live Slop Audit warnings when Ground/Structure falls below `4.5:1`, Ground/Accent falls below `3.0:1`, or harsh pure-neon hexes are chosen.
- **Docs & Tests (`README.md`, `tests/test_howldesign.py`):** Documented the custom palette picker, corrected stale palette count references (`4 palettes` -> `8 palettes`), and asserted all custom picker element IDs and JS helper symbols while keeping zero CSS `gradient()` and zero `innerHTML`.

## 1.2.0 (2027-01-01)

### Added
- **8 Curated WCAG-AA Palettes (`palettes/palettes.md`, `SKILL.md`, `AGENTS.md`, `dist/`, `docs/`):** Added `cobalt-technical`, `warm-newsprint`, `midnight-blueprint`, and `monolith-slate` alongside the original 4 palettes. Compact bundle remains strictly under 3,500 chars (`3,059/3,500`).
- **Tool-Generated Branding & Share Card (`docs/favicon.ico`, `docs/assets/favicon-32x32.png`, `docs/assets/apple-touch-icon.png`, `docs/assets/og-card.png`):** Generated the Swiss Blueprint emblem and orthographic precision drafting schematic with `image-generator`, exporting multi-size `favicon.ico`, `32x32` PNG favicon, `180x180` Apple touch icon, and a `1200x630` Facebook/Discord OpenGraph share card.
- **3 Real Before/After Visual Showcase Pairs (`docs/assets/examples/*.jpg`, `docs/index.html`):** Rendered all three complete side-by-side pairs simultaneously on the page (`youtube`, `linkedin`, `github-readme` = 6 generated images comparing raw slop prompts against `howldesign`-linted outputs with copyable prompts and Slop Audits).
- **Tests (`tests/test_howldesign.py`):** Expanded palette expectations to 8 and verified ICO magic bytes, `32x32` / `180x180` / `1200x630` PNG headers, JPEG SOI headers across all 6 showcase images, and HTML references.

## 1.1.1 (2027-01-01)

### Fixed
- **iOS Safari & restricted-WebView clipboard copy (`docs/app.js`):** Added eager background preload of `howldesign-portable.md` and `howldesign-compact.md` with inflight deduplication so taps copy synchronously inside the user gesture; added `ClipboardItem` Promise support when uncached on WebKit/Safari; hardened the textarea fallback with `font-size: 16px`, `preventScroll`, and `setSelectionRange(0, text.length)` plus automatic fallback when `writeText` rejects.
- **Apple / OpenGraph unfurl polish (`docs/index.html`, `docs/assets/apple-touch-icon.png`):** Added `og:site_name`, `og:image:secure_url`, `og:image:type`, inline SVG favicon, and a rendered `180x180` Swiss Blueprint `apple-touch-icon.png`.
- **Tests (`tests/test_howldesign.py`):** Added stdlib PNG header/IHDR dimension checks (`1200x630` `og-card.png`, `180x180` `apple-touch-icon.png`), Apple/OG meta tag assertions, and `ClipboardItem`/`setSelectionRange`/`preloadAssets` assertions.

## 1.1.0 (2026-12-30)

### Added
- **Interactive Live Skill Demo Studio (`docs/index.html`, `docs/app.js`, `docs/styles.css`):** Added a mobile-first live studio where visitors switch between all 4 style lanes, 9 targets, and 4 palettes, test quick slop presets or paste raw prompts, toggle per-target UI safe-zone guides on a live SVG preview, inspect stripped slop tokens and standardized output, and copy either the linted prompt or clean SVG overlay markup.
- **8-Platform Mobile Install & Download Hub:** Expanded the ARIA tablist to dedicated guides for **ChatGPT**, **Claude**, **Gemini**, **Claude Code**, **OpenCode**, **Codex**, **AGY (Antigravity)**, and **Go**, alongside direct downloads for `howldesign-portable.md`, `howldesign-compact.md`, `manifest.json`, and the repository `.zip`.
- **Synced manifest asset (`scripts/build_portable.py`):** Added `manifest_docs_path` to `manifest.json` and synced byte-identical `docs/assets/manifest.json` with `--check` drift verification.
- **Validation tests (`tests/test_howldesign.py`):** Added assertions for `docs/assets/manifest.json` parity, drift detection, live demo controls, download links, all 8 platform tabs/panels, and `createElementNS` SVG rendering.

## 1.0.1 (2026-12-30)

### Fixed
- **OpenGraph & Twitter Card metadata (`docs/index.html`):** Switched `og:image` and `twitter:image` to absolute URLs (`https://howlcipher.github.io/howldesign/assets/og-card.png`) and added `<link rel="canonical">` plus `og:url` so Discord, iMessage, LinkedIn, Slack, and X unfurlers render the preview card reliably.
- **Mobile layout polish (`docs/styles.css`):** Prevented mid-slug wrapping in the first column of the targets table (`white-space: nowrap`) and tightened header navigation spacing/size below `480px` so all four nav links sit cleanly on one row at `390px` width.
- **Site tests (`tests/test_howldesign.py`):** Verified absolute OG/Twitter URLs, non-empty `og-card.png`, and zero external script/stylesheet references (while allowing `rel="canonical"`).

## 1.0.0 (2026-12-30)

Initial release covering all four tracked HowlProject milestones:

### Added
- **Core skill and rules (`m1_core_skill_and_targets`):**
  - `SKILL.md` master entrypoint, routing logic, and standardized output format.
  - `rules/anti-slop.md` with 18 banned hype buzzwords, 6 banned visual AI tells, an 8-point Before vs. After checklist, and worked rewrite example.
  - `rules/typography.md` enforcing zero embedded text in generated images, negative-space contrast targets, and SVG + HTML/CSS overlay templates.
  - Four style lanes (`schematic`, `flat-vector`, `hand-inked`, `badge-icon`).
  - Four curated 2-to-3 color palettes (`swiss-blueprint`, `darkroom-carbon`, `editorial-ink`, `botanical-press`).
  - Nine strict 4-section target specs (`linkedin`, `youtube`, `blog`, `instagram`, `facebook`, `x-twitter`, `github-readme`, `slide-deck`, `general-web`).
- **Cross-agent portability and bundler (`m2_portability_and_bundler`):**
  - `AGENTS.md` universal instructions for Claude Code, OpenCode, Codex, Copilot, and Gemini CLI.
  - `scripts/build_portable.py` (Python standard library only) compiling `dist/howldesign-portable.md`, `dist/howldesign-compact.md` (under 3,500 chars), `dist/manifest.json`, and byte-identical `docs/assets/` copies with `--check` drift detection.
- **GitHub Pages site (`m3_github_pages_site`):**
  - Zero-framework, zero-gradient Swiss Blueprint site (`docs/index.html`, `docs/styles.css`, `docs/app.js`).
  - One-tap copy buttons fetching from `./assets/`, direct `.md` downloads, keyboard-accessible Mobile vs. Desktop install tabs, interactive Before/After prompt linter across 3 platforms, visual system index, and `docs/assets/og-card.png` preview card.
- **Docs, CI, and verification (`m4_docs_tests_and_release`):**
  - `README.md` with install commands, Go `manifest.json` example, usage walkthrough, and GitHub Pages setup steps.
  - `.github/workflows/build-portable.yml` running bundle generation, unit tests, `flake8`, `--check` parity, and automatic `dist/` + `docs/assets/` sync on push to `main`.
  - `tests/test_howldesign.py` validating schemas, negative cases, stdlib-only imports, bundle size/parity, manifest integrity, and site constraints.
