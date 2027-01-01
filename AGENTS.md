# Universal Agent Instructions (AGENTS.md)

This file configures coding agents (Claude Code, OpenCode, Codex, GitHub Copilot, and Gemini CLI) working inside or consuming `howldesign`.

## Using the Skill

1. Read `SKILL.md` before producing any visual design spec, image prompt, or typography overlay.
2. Follow the routing sequence strictly: select one target (`targets/*.md`), one style lane (`styles/*.md`), and one palette (`palettes/palettes.md`), then apply `rules/anti-slop.md` and `rules/typography.md`.
3. Return the standardized output format from `SKILL.md` (Design Spec, Linted Image Prompt, Slop Audit, and optional Typography Overlay).
4. Default to zero embedded text inside generated image prompts. Always supply an SVG or HTML/CSS overlay when copy is needed.

## Machine-Readable Discovery (Go & CLI Tools)

External Go binaries, agent routers, and CLI wrappers should read `dist/manifest.json` instead of scraping Markdown directly. The manifest indexes every rule, style lane, palette (including exact hex codes and roles), target platform (aspect ratio, resolution, safe-zone summary), bundle path, character count, and SHA-256 digest.

## Repository Invariants

- `scripts/build_portable.py` must use Python standard library modules only (zero third-party dependencies).
- Every file in `targets/*.md` must contain these four H2 sections in exact order:
  1. `## 1. Aspect Ratio & Resolution`
  2. `## 2. UI Safe Zones`
  3. `## 3. Compression & Legibility Rules`
  4. `## 4. Composition Guidance`
- Every palette in `palettes/palettes.md` must contain 2 or 3 valid `#RRGGBB` hex colors.
- `dist/howldesign-compact.md` must stay strictly under `3,500` characters while indexing all 4 styles, 8 palettes, and 9 targets.
- `docs/assets/howldesign-portable.md` and `docs/assets/howldesign-compact.md` must remain byte-identical copies of their counterparts in `dist/`.
- `docs/` must remain self-contained (zero external CDN scripts, zero CSS gradient washes, clean WCAG 2.1 AA contrast).

## Required Workflow After Edits

Whenever you edit `SKILL.md`, `rules/`, `styles/`, `targets/`, or `palettes/`:

```bash
python3 scripts/build_portable.py
python3 scripts/build_portable.py --check
flake8 scripts tests
python3 -B -m unittest discover -s tests -v
```

Update `README.md` and `change_log.md` when behavior, schemas, or bundles change, and keep commits signed using Conventional Commits (`feature`, `fix`, `docs`, `refactor`, `chore`).
