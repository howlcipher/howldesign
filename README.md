# howldesign

A portable, Markdown-first anti-slop visual design skill, prompt-linting workflow, Go/CLI manifest, and GitHub Pages install site.

`howldesign` prevents generic, glossy, obviously AI-generated graphics by enforcing concrete rules: zero hype buzzwords, strict 2-to-3 color matte palettes, zero embedded text inside generated images, optional SVG/HTML typography overlays, and exact UI safe-zone specs across nine platforms.

**Live interactive demo & mobile install hub:** https://howlcipher.github.io/howldesign/#demo (includes an interactive Custom Palette Color Picker with a 2-to-3 color cap, duotone toggle, and live WCAG 2.1 contrast plus harsh-neon guardrails).

## Repository Structure

```text
howldesign/
├── SKILL.md                       # Master entrypoint, routing logic, and output format
├── AGENTS.md                      # Universal agent instructions (OpenCode, Codex, Copilot)
├── README.md                      # Overview, install commands, usage, and Pages guide
├── change_log.md                  # Release changelog
├── rules/
│   ├── anti-slop.md               # Banned buzzwords, visual cliches, Before/After checklist
│   └── typography.md              # Zero-text-in-image rule + SVG/HTML overlay templates
├── styles/
│   ├── schematic.md               # Orthographic engineering blueprints and diagrams
│   ├── flat-vector.md             # 2D Swiss editorial vector, matte screenprint finish
│   ├── hand-inked.md              # Dip-pen/woodcut ink illustration on cotton paper
│   └── badge-icon.md              # Minimal circular/square marks for repos and apps
├── palettes/
│   └── palettes.md                # 8 curated 2-to-3 color palettes with exact hex codes
├── targets/
│   ├── linkedin.md                # 4:5 portrait or 1:1 square
│   ├── youtube.md                 # 16:9 (1280x720) with bottom-right timestamp safe zone
│   ├── blog.md                    # 16:9 / 2:1 hero + 1.91:1 OG safe center crop
│   ├── instagram.md               # 4:5 feed + 9:16 story UI safe zones
│   ├── facebook.md                # 1.91:1 preview & 1:1 feed, harsh JPEG resilience
│   ├── x-twitter.md               # 16:9 (1600x900), ALT badge and theme resilience
│   ├── github-readme.md           # 16:9 bounded canvas safe on light and dark modes
│   ├── slide-deck.md              # 16:9 space reserved for bullets + PiP corner
│   └── general-web.md             # Responsive editorial web & generic OG cards
├── scripts/
│   └── build_portable.py          # Stdlib-only compiler for dist/ and docs/assets/
├── dist/
│   ├── howldesign-portable.md     # Full single-file skill (Projects, Gems, Custom GPTs)
│   ├── howldesign-compact.md      # Condensed core skill (<3,500 chars)
│   └── manifest.json              # Machine-readable index for Go/CLI tools
├── docs/                          # Self-contained GitHub Pages site
│   ├── favicon.ico                # Multi-size 16/32/48 favicon (generated)
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   └── assets/
│       ├── howldesign-portable.md # Synced copy fetched by Copy Full Skill
│       ├── howldesign-compact.md  # Synced copy fetched by Copy Compact Skill
│       ├── manifest.json          # Synced copy for direct Go/CLI download
│       ├── favicon-32x32.png      # 32x32 PNG favicon (generated)
│       ├── og-card.png            # 1200x630 Facebook/Discord share card
│       ├── apple-touch-icon.png   # 180x180 iOS/iMessage touch icon
│       └── examples/              # 3 real Before/After generated image pairs
├── tests/
│   └── test_howldesign.py         # Automated validation and contract test suite
└── .github/
    └── workflows/
        └── build-portable.yml     # CI validation + auto-sync of dist/ and docs/assets/
```

## Style Lanes & Palettes

| Style Slug | Aesthetic |
| --- | --- |
| `schematic` | Orthographic blueprints, dashed guides, uniform technical pen strokes on matte paper |
| `flat-vector` | Clean 2D Swiss editorial vector, matte screenprint finish, hard edges, zero gradients |
| `hand-inked` | High-contrast dip-pen and woodcut hatching on warm uncoated cotton paper |
| `badge-icon` | Minimalist circular, squircle, or square marks legible down to 32 px |

| Palette Slug | Name | Hex Codes (60-30-10) |
| --- | --- | --- |
| `swiss-blueprint` | Swiss Blueprint | `#F4F1EA`, `#14213D`, `#B83227` |
| `darkroom-carbon` | Darkroom Carbon | `#121417`, `#EAE6DF`, `#D97724` |
| `editorial-ink` | Editorial Ink | `#FAF7F0`, `#18181B` |
| `botanical-press` | Botanical Press | `#F2EFE9`, `#1B4332`, `#A64B2A` |
| `cobalt-technical` | Cobalt Technical | `#EEF2F7`, `#0E3386`, `#C42E2E` |
| `warm-newsprint` | Warm Newsprint | `#F6EFE2`, `#2B2520`, `#1E5B63` |
| `midnight-blueprint` | Midnight Blueprint | `#0F1E36`, `#F2EFE9`, `#E0A422` |
| `monolith-slate` | Monolith Slate | `#1B1F24`, `#ECEAE4` |

## Target Platforms

| Slug | Aspect Ratio | Resolution | Primary Safe Zone |
| --- | --- | --- | --- |
| `linkedin` | 4:5 / 1:1 | 1080x1350 / 1200x1200 | 8% outer margin; bottom-right carousel control; top 25-30% clear |
| `youtube` | 16:9 | 1280x720 | Bottom-right 220x90 px timestamp; top-right icons; bottom 16 px bar |
| `blog` | 16:9 / 2:1 / 1.91:1 | 1600x900 / 1200x630 | Inner 75%x80% center crop preserves OG previews |
| `instagram` | 4:5 / 9:16 | 1080x1350 / 1080x1920 | Feed 1080x1080 grid crop; Story T250 px, B340 px, S64 px |
| `facebook` | 1.91:1 / 1:1 | 1200x630 / 1200x1200 | 8% perimeter buffer; center 85%x80% crop; harsh JPEG rules |
| `x-twitter` | 16:9 | 1600x900 | 6% rounded corners; bottom-left 80x44 px ALT badge; center 1:1 |
| `github-readme` | 16:9 | 1280x720 | Bounded matte canvas with 8% inner pad; light and dark safe |
| `slide-deck` | 16:9 | 1920x1080 | Left 55% or top 30% matte zone for bullets; 6% rim; TR PiP corner |
| `general-web` | 16:9 / 4:3 / 1.91:1 | 1600x900 / 1200x630 | 10% responsive `object-fit: cover` crop margin |

## Installation

Use the mobile-friendly install hub at https://howlcipher.github.io/howldesign/#install for one-tap copy buttons, direct downloads (`howldesign-portable.md`, `howldesign-compact.md`, `manifest.json`, and repo `.zip`), or use the platform commands below:

### ChatGPT (Mobile & Web)

- **Custom Instructions:** Paste `howldesign-compact.md` (under 3,500 characters) into **Settings &rarr; Personalization &rarr; Custom Instructions**.
- **Custom GPT / Projects:** Upload `howldesign-portable.md` under **Knowledge / Project Files**.

### Claude (Mobile & Web)

- **Claude Projects:** Paste `howldesign-portable.md` (or attach the `.md` file) under **Project Knowledge**.
- **Single chat:** Paste `howldesign-compact.md` before your request.

### Gemini (Mobile, Web & CLI)

- **Gemini Gems:** Open **Gem Manager &rarr; New Gem** and paste or attach `howldesign-portable.md`.
- **Gemini CLI:**
  ```bash
  git clone https://github.com/howlcipher/howldesign.git ~/.gemini/skills/howldesign
  ```
  Reference `SKILL.md` inside `GEMINI.md`.

### Claude Code

Global install:

```bash
git clone https://github.com/howlcipher/howldesign.git ~/.claude/skills/howldesign
```

Project symlink (from an existing project directory):

```bash
mkdir -p .claude/skills && ln -s /path/to/howldesign .claude/skills/howldesign
```

Single-file fetch:

```bash
curl -fsSL https://howlcipher.github.io/howldesign/assets/howldesign-portable.md -o howldesign.md
```

### OpenCode

Project install:

```bash
git clone https://github.com/howlcipher/howldesign.git .agents/skills/howldesign
```

Global install:

```bash
mkdir -p ~/.config/opencode/skills && git clone https://github.com/howlcipher/howldesign.git ~/.config/opencode/skills/howldesign
```

### Codex

Global install:

```bash
git clone https://github.com/howlcipher/howldesign.git ~/.codex/skills/howldesign
```

Repo-local discovery: clone into `.agents/skills/howldesign` and reference `AGENTS.md`.

### AGY (Antigravity)

Workspace progressive discovery (loaded on demand from `.agents/skills/`):

```bash
git clone https://github.com/howlcipher/howldesign.git .agents/skills/howldesign
```

Or global install:

```bash
git clone https://github.com/howlcipher/howldesign.git ~/.agents/skills/howldesign
```

### Go & CLI Integration (`manifest.json`)

External tools discover rules, styles, targets, palettes, and SHA-256 bundle hashes from local `dist/manifest.json` or live https://howlcipher.github.io/howldesign/assets/manifest.json:

```go
package main

import (
	"encoding/json"
	"fmt"
	"os"
)

type Manifest struct {
	Name    string `json:"name"`
	Version string `json:"version"`
	Styles  []struct {
		ID   string `json:"id"`
		Path string `json:"path"`
	} `json:"styles"`
	Targets []struct {
		ID          string `json:"id"`
		AspectRatio string `json:"aspect_ratio"`
		Resolution  string `json:"resolution"`
	} `json:"targets"`
}

func main() {
	data, err := os.ReadFile("dist/manifest.json")
	if err != nil {
		panic(err)
	}
	var m Manifest
	if err := json.Unmarshal(data, &m); err != nil {
		panic(err)
	}
	fmt.Printf("%s v%s: %d styles, %d targets\n", m.Name, m.Version, len(m.Styles), len(m.Targets))
}
```

Or inspect quickly with `jq`:

```bash
jq '.targets[] | "\(.id): \(.aspect_ratio) (\(.resolution))"' dist/manifest.json
```

## Usage Example

**Raw user request:**
> Make a cinematic, hyper-realistic 8k YouTube thumbnail of a glowing neon futuristic server rack with floating holographic charts and a bold red arrow saying "10X FASTER".

**Standardized `howldesign` output:**
1. **Design Spec:** `flat-vector` / `youtube` (16:9, 1280x720) / `swiss-blueprint` (`#F4F1EA`, `#14213D`, `#B83227`) / left 42% matte negative space.
2. **Linted Image Prompt:** Flat 2D Swiss editorial vector illustration with matte screenprint finish, single orthographic server tower in `#14213D` with one `#B83227` intake bar, bottom-right `220x90 px` timestamp zone kept empty `#F4F1EA`, explicit zero-text exclusion clause.
3. **Slop Audit:** Confirms removal of `cinematic`, `hyper-realistic`, `8k`, `glowing neon`, `futuristic`, `holographic`, red arrow, fake charts, and warped badge text.
4. **Typography Overlay (Optional):** Crisp SVG lockup aligned to the empty left third (never baked into the raster image).

## Build & Verification

Requires Python 3 standard library only to build bundles (no external packages):

```bash
python3 scripts/build_portable.py
python3 scripts/build_portable.py --check
flake8 scripts tests
python3 -B -m unittest discover -s tests -v
```

## Publishing GitHub Pages from `/docs`

1. Create the repository `howlcipher/howldesign` on GitHub and push `main`:
   ```bash
   git remote add origin https://github.com/howlcipher/howldesign.git
   git push -u origin main
   ```
2. In the GitHub repository UI, open **Settings &rarr; Pages**.
3. Under **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main`
   - **Folder:** `/docs`
4. Click **Save**. GitHub Pages will serve `docs/index.html`, `./styles.css`, `./app.js`, and `./assets/*` at `https://howlcipher.github.io/howldesign/`.
