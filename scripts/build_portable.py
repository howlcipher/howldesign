#!/usr/bin/env python3
"""Compile howldesign Markdown modules into portable bundles and manifest."""

import argparse
import hashlib
import json
from pathlib import Path
import re
import sys


COMPACT_MAX_CHARS = 3500

REQUIRED_TARGET_SECTIONS = (
    "## 1. Aspect Ratio & Resolution",
    "## 2. UI Safe Zones",
    "## 3. Compression & Legibility Rules",
    "## 4. Composition Guidance",
)

RULE_ORDER = (
    "anti-slop",
    "typography",
)

STYLE_ORDER = (
    "schematic",
    "flat-vector",
    "hand-inked",
    "badge-icon",
)

TARGET_ORDER = (
    "linkedin",
    "youtube",
    "blog",
    "instagram",
    "facebook",
    "x-twitter",
    "github-readme",
    "slide-deck",
    "general-web",
)

HEX_COLOR_RE = re.compile(r"^#[0-9A-Fa-f]{6}$")
PALETTE_HEADER_RE = re.compile(r"^##\s+(.+?)\s+\(`([a-z0-9-]+)`\)\s*$")
PALETTE_COLOR_RE = re.compile(
    r"^-\s+\*\*([^*:]+):\*\*\s+`(#[0-9A-Fa-f]{6})`"
    r"\s+\(([^,)]+),\s*([^)]+)\)\s*$"
)
PALETTE_COLOR_LOOSE_RE = re.compile(
    r"^-\s+\*\*([^*:]+):\*\*\s+`(#[0-9A-Fa-f]+)`"
)
META_FIELD_RE = re.compile(r"^-\s+\*\*([^*:]+):\*\*\s+(.+?)\s*$")


def _strip_frontmatter(text: str) -> tuple[dict[str, str], str]:
    """Strip simple YAML frontmatter and return metadata plus body."""
    if not text.startswith("---\n"):
        return {}, text
    end_idx = text.find("\n---\n", 4)
    if end_idx == -1:
        return {}, text
    raw_meta = text[4:end_idx]
    body = text[end_idx + 5:].lstrip("\n")
    meta: dict[str, str] = {}
    for line in raw_meta.splitlines():
        stripped = line.strip()
        if not stripped or ":" not in stripped:
            continue
        key, value = stripped.split(":", 1)
        meta[key.strip()] = value.strip().strip('"').strip("'")
    return meta, body


def _ordered_markdown_files(
    directory: Path, preferred_order: tuple[str, ...]
) -> list[Path]:
    """Return Markdown files ordered by preferred stems, then sorted extras."""
    files = {
        path.stem: path for path in directory.glob("*.md") if path.is_file()
    }
    ordered: list[Path] = []
    for stem in preferred_order:
        if stem in files:
            ordered.append(files.pop(stem))
    for stem in sorted(files):
        ordered.append(files[stem])
    return ordered


def _extract_metadata(text: str) -> tuple[str, dict[str, str]]:
    """Extract H1 title and '- **Key:** value' header bullets."""
    title = ""
    fields: dict[str, str] = {}
    for line in text.splitlines():
        if line.startswith("# ") and not title:
            title = line[2:].strip()
            continue
        if line.startswith("## "):
            break
        match = META_FIELD_RE.match(line.strip())
        if match:
            key = match.group(1).strip()
            value = match.group(2).strip()
            fields[key] = value
    return title, fields


def _strip_backticks(value: str) -> str:
    """Remove wrapping backticks from a metadata field."""
    cleaned = value.strip()
    if cleaned.startswith("`") and cleaned.endswith("`") and len(cleaned) >= 2:
        return cleaned[1:-1]
    return cleaned


def _relative_posix(path: Path, root: Path) -> str:
    """Return a repo-relative POSIX path string if possible."""
    try:
        return path.resolve().relative_to(root.resolve()).as_posix()
    except ValueError:
        return path.as_posix()


def _sha256_text(text: str) -> str:
    """Return the hex SHA-256 digest of UTF-8 text."""
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def parse_rule_file(path: Path, root: Path | None = None) -> dict[str, str]:
    """Parse summary metadata from a rules/*.md file."""
    text = path.read_text(encoding="utf-8")
    title, _ = _extract_metadata(text)
    if not title:
        raise ValueError(f"{path}: missing H1 title")
    rel_path = _relative_posix(path, root) if root is not None else path.name
    return {
        "id": path.stem,
        "title": title,
        "path": rel_path,
    }


def parse_style_file(path: Path, root: Path | None = None) -> dict[str, str]:
    """Parse metadata from a styles/*.md file."""
    text = path.read_text(encoding="utf-8")
    title, fields = _extract_metadata(text)
    slug = _strip_backticks(fields.get("Slug", ""))
    summary = fields.get("Summary", "").strip()
    if not slug:
        raise ValueError(f"{path}: missing '- **Slug:**' metadata")
    if not summary:
        raise ValueError(f"{path}: missing '- **Summary:**' metadata")
    clean_title = title.removeprefix("Style:").strip() or slug
    rel_path = _relative_posix(path, root) if root is not None else path.name
    return {
        "id": slug,
        "title": clean_title,
        "summary": summary,
        "path": rel_path,
    }


def parse_target_file(path: Path, root: Path | None = None) -> dict[str, str]:
    """Validate 4-section schema and extract metadata from targets/*.md."""
    text = path.read_text(encoding="utf-8")
    title, fields = _extract_metadata(text)
    slug = _strip_backticks(fields.get("Slug", ""))
    aspect_ratio = fields.get("Aspect Ratio", "").strip()
    resolution = fields.get("Resolution", "").strip()
    safe_zone_summary = fields.get("Safe Zone Summary", "").strip()

    if not slug:
        raise ValueError(f"{path}: missing '- **Slug:**' metadata")
    if not aspect_ratio:
        raise ValueError(f"{path}: missing '- **Aspect Ratio:**' metadata")
    if not resolution:
        raise ValueError(f"{path}: missing '- **Resolution:**' metadata")
    if not safe_zone_summary:
        raise ValueError(
            f"{path}: missing '- **Safe Zone Summary:**' metadata"
        )

    lines = text.splitlines()
    found_indices: list[tuple[str, int]] = []
    for idx, line in enumerate(lines):
        if line.startswith("## "):
            found_indices.append((line.strip(), idx))

    expected = list(REQUIRED_TARGET_SECTIONS)
    actual_headings = [heading for heading, _ in found_indices]
    if actual_headings != expected:
        raise ValueError(
            f"{path}: expected exact sections {expected}, "
            f"found {actual_headings}"
        )

    for pos, (heading, start_idx) in enumerate(found_indices):
        end_idx = (
            found_indices[pos + 1][1]
            if pos + 1 < len(found_indices)
            else len(lines)
        )
        body = "\n".join(lines[start_idx + 1:end_idx]).strip()
        if not body:
            raise ValueError(f"{path}: section '{heading}' must not be empty")

    clean_title = title.removeprefix("Target:").strip() or slug
    rel_path = _relative_posix(path, root) if root is not None else path.name
    return {
        "id": slug,
        "title": clean_title,
        "aspect_ratio": aspect_ratio.replace("`", ""),
        "resolution": resolution.replace("`", ""),
        "safe_zone_summary": safe_zone_summary,
        "path": rel_path,
    }


def parse_palettes_file(
    path: Path, root: Path | None = None
) -> list[dict[str, object]]:
    """Parse curated palettes and enforce the 2-to-3 valid hex color cap."""
    text = path.read_text(encoding="utf-8")
    rel_path = _relative_posix(path, root) if root is not None else path.name
    palettes: list[dict[str, object]] = []
    current: dict[str, object] | None = None
    summary_lines: list[str] = []

    def _finalize(entry: dict[str, object], desc_lines: list[str]) -> None:
        colors = entry["colors"]
        assert isinstance(colors, list)
        if not (2 <= len(colors) <= 3):
            raise ValueError(
                f"{path}: palette '{entry['id']}' must have 2 to 3 colors, "
                f"found {len(colors)}"
            )
        entry["summary"] = " ".join(desc_lines).strip()
        palettes.append(entry)

    for raw_line in text.splitlines():
        line = raw_line.strip()
        header_match = PALETTE_HEADER_RE.match(line)
        if header_match:
            if current is not None:
                _finalize(current, summary_lines)
            current = {
                "id": header_match.group(2),
                "name": header_match.group(1).strip(),
                "colors": [],
                "path": rel_path,
            }
            summary_lines = []
            continue

        if current is None:
            continue

        if line.startswith("## "):
            _finalize(current, summary_lines)
            current = None
            summary_lines = []
            continue

        color_match = PALETTE_COLOR_RE.match(line)
        if color_match:
            role, hex_code, color_name, share = color_match.groups()
            if not HEX_COLOR_RE.match(hex_code):
                raise ValueError(
                    f"{path}: invalid hex color '{hex_code}' "
                    f"in '{current['id']}'"
                )
            colors = current["colors"]
            assert isinstance(colors, list)
            colors.append({
                "role": role.strip().lower(),
                "hex": hex_code.upper(),
                "name": color_name.strip(),
                "share": share.strip(),
            })
            continue

        loose_match = PALETTE_COLOR_LOOSE_RE.match(line)
        if loose_match:
            bad_hex = loose_match.group(2)
            raise ValueError(
                f"{path}: invalid hex color '{bad_hex}' in '{current['id']}'"
            )

        if line and not line.startswith("#") and not line.startswith("-"):
            summary_lines.append(line)

    if current is not None:
        _finalize(current, summary_lines)

    if not palettes:
        raise ValueError(f"{path}: no palettes parsed")
    return palettes


def build_portable_markdown(root: Path) -> str:
    """Compile modular Markdown files into a single portable skill."""
    skill_text = (root / "SKILL.md").read_text(encoding="utf-8")
    meta, skill_body = _strip_frontmatter(skill_text)
    version = meta.get("version", "1.0.0")

    rule_files = _ordered_markdown_files(root / "rules", RULE_ORDER)
    style_files = _ordered_markdown_files(root / "styles", STYLE_ORDER)
    target_files = _ordered_markdown_files(root / "targets", TARGET_ORDER)
    palettes_text = (
        (root / "palettes" / "palettes.md").read_text(encoding="utf-8").strip()
    )

    parts: list[str] = [
        "# howldesign (Portable Full Skill)",
        "",
        (
            f"Version: `{version}` | Single-file distribution compiled by "
            "`scripts/build_portable.py` for Claude Projects, Gemini Gems, "
            "Custom GPTs, and portable LLM system prompts."
        ),
        "",
        "---",
        "",
        skill_body.strip(),
    ]

    sections = [
        ("Rules", rule_files),
        ("Style Lanes", style_files),
    ]
    for section_title, files in sections:
        parts.extend(["", "---", "", f"# {section_title}"])
        for file_path in files:
            parts.extend(["", file_path.read_text(encoding="utf-8").strip()])

    parts.extend(["", "---", "", "# Palettes", "", palettes_text])

    parts.extend(["", "---", "", "# Target Platform Specs"])
    for file_path in target_files:
        parts.extend(["", file_path.read_text(encoding="utf-8").strip()])

    return "\n".join(parts).rstrip() + "\n"


def _shorten_style_hint(style_id: str) -> str:
    """Return a concise one-line cue for each style lane."""
    hints = {
        "schematic": (
            "Orthographic blueprint, technical pen lines, matte paper"
        ),
        "flat-vector": "2D Swiss vector, matte screenprint, zero gradients",
        "hand-inked": "Dip-pen/woodcut ink, light hatching, cotton paper",
        "badge-icon": "Minimal circular/square mark, >=6% stroke, 20% pad",
    }
    return hints.get(style_id, "")


def _shorten_target_spec(target: dict[str, str]) -> tuple[str, str]:
    """Return compact ratio/resolution and safe-zone labels for each target."""
    compact_specs = {
        "linkedin": (
            "4:5 1080x1350 / 1:1",
            "8% margin; top 25-30% clear; BR carousel",
        ),
        "youtube": (
            "16:9 1280x720",
            "BR 220x90 time; TR icons; B 16px bar",
        ),
        "blog": (
            "16:9 / 2:1 / 1.91:1 OG",
            "Center 75%x80% OG safe; 64px rim",
        ),
        "instagram": (
            "4:5 / 9:16 1080w",
            "Feed 1080sq; Story T250 B340 S64px",
        ),
        "facebook": (
            "1.91:1 / 1:1 1200w",
            "8% rim; center 85%x80%; no #FF0000",
        ),
        "x-twitter": (
            "16:9 1600x900",
            "6% corners; BL ALT 80x44; 1:1 center",
        ),
        "github-readme": (
            "16:9 1280x720",
            "Bounded matte box; light+dark safe",
        ),
        "slide-deck": (
            "16:9 1920x1080",
            "L 55% or T 30% clear; 6% rim; TR PiP",
        ),
        "general-web": (
            "16:9 / 4:3 / 1.91:1",
            "10% object-fit:cover safe margin",
        ),
    }
    slug = target["id"]
    if slug in compact_specs:
        return compact_specs[slug]
    return (target["aspect_ratio"], target["safe_zone_summary"][:40])


def build_compact_markdown(
    styles: list[dict[str, str]],
    palettes: list[dict[str, object]],
    targets: list[dict[str, str]],
) -> str:
    """Build condensed core skill strictly under COMPACT_MAX_CHARS."""
    lines: list[str] = [
        "# howldesign (Compact Skill)",
        "",
        (
            "Anti-slop visual prompt architect. Never output generic glossy "
            "AI imagery."
        ),
        "",
        "## Workflow",
        (
            "1. Pick ONE Target (default `general-web`), ONE Style, ONE "
            "Palette (2-3 hex, 60-30-10)."
        ),
        (
            "2. Strip slop words: cinematic, 8k, hyper-realistic, futuristic, "
            "vibrant, glowing neon,"
        ),
        (
            "   intricate details, trending on ArtStation, volumetric "
            "lighting, masterpiece,"
        ),
        (
            "   ultra-detailed, photorealistic, unreal engine, octane render, "
            "holographic, lens flare."
        ),
        (
            "3. Ban AI tells: bold red underlines, clickbait arrows, warped "
            "badge text, plastic skin,"
        ),
        (
            "   fake graphs/pseudo-infographics, purple/blue tech gradients, "
            "glassmorphism orbs."
        ),
        (
            "4. ZERO TEXT IN IMAGE. Always append: `No text, no letters, no "
            "numbers, no labels,"
        ),
        (
            "   no logos, no UI chrome, no watermarks.` Reserve 25-40% solid "
            "matte negative space"
        ),
        (
            "   (>=4.5:1 contrast) and give an optional crisp SVG or HTML/CSS "
            "overlay when copy is needed."
        ),
        "",
        "## Styles",
    ]

    for style in styles:
        hint = _shorten_style_hint(style["id"]) or style["summary"]
        lines.append(f"- `{style['id']}`: {hint}")

    lines.extend(["", "## Palettes (2-3 Hex Cap)"])
    for palette in palettes:
        colors = palette["colors"]
        assert isinstance(colors, list)
        hexes = " ".join(str(color["hex"]) for color in colors)
        lines.append(f"- `{palette['id']}` ({palette['name']}): {hexes}")

    lines.extend([
        "",
        "## Targets",
        "| Target | Ratio/Res | Safe Zone |",
        "| --- | --- | --- |",
    ])
    for target in targets:
        ratio_res, safe_zone = _shorten_target_spec(target)
        lines.append(f"| `{target['id']}` | {ratio_res} | {safe_zone} |")

    lines.extend([
        "",
        "## Checklist Before Output",
        (
            "Single focal subject; matte/uncoated finish; exact hex palette; "
            "zero banned words;"
        ),
        (
            "zero text in image; UI safe zone empty; legible at 25% scale "
            "(YT 168x94 px)."
        ),
        "",
        "## Output Format (Always)",
        (
            "1. **Design Spec:** Style slug, Target (ratio/res), Palette + "
            "hex codes, negative space zone."
        ),
        (
            "2. **Linted Image Prompt:** One copy-pasteable code block with "
            "materiality, palette,"
        ),
        "   framing, safe-zone protection, and zero-text exclusion clause.",
        (
            "3. **Slop Audit:** Stripped buzzwords/cliches, zero-text check, "
            "safe-zone/legibility check."
        ),
        (
            "4. **Overlay (Optional):** Minimal SVG or HTML/CSS lockup "
            "aligned to negative space."
        ),
        "",
    ])

    compact = "\n".join(lines)
    if len(compact) >= COMPACT_MAX_CHARS:
        raise ValueError(
            f"compact bundle length {len(compact)} exceeds limit "
            f"(< {COMPACT_MAX_CHARS} chars)"
        )
    return compact


def build_manifest(
    root: Path,
    version: str,
    description: str,
    portable_text: str,
    compact_text: str,
    rules: list[dict[str, str]],
    styles: list[dict[str, str]],
    targets: list[dict[str, str]],
    palettes: list[dict[str, object]],
) -> dict[str, object]:
    """Build machine-readable JSON manifest for Go binaries and CLI routers."""
    return {
        "schema_version": "1.0.0",
        "name": "howldesign",
        "version": version,
        "description": description,
        "entrypoint": "SKILL.md",
        "agents_file": "AGENTS.md",
        "manifest_docs_path": "docs/assets/manifest.json",
        "bundles": {
            "portable": {
                "path": "dist/howldesign-portable.md",
                "docs_path": "docs/assets/howldesign-portable.md",
                "chars": len(portable_text),
                "bytes": len(portable_text.encode("utf-8")),
                "sha256": _sha256_text(portable_text),
            },
            "compact": {
                "path": "dist/howldesign-compact.md",
                "docs_path": "docs/assets/howldesign-compact.md",
                "chars": len(compact_text),
                "max_chars": COMPACT_MAX_CHARS,
                "bytes": len(compact_text.encode("utf-8")),
                "sha256": _sha256_text(compact_text),
            },
        },
        "rules": rules,
        "styles": styles,
        "targets": targets,
        "palettes": palettes,
    }


def _expected_outputs(
    root: Path,
) -> tuple[dict[Path, str], dict[str, object]]:
    """Compute all generated file contents and manifest from repo sources."""
    skill_text = (root / "SKILL.md").read_text(encoding="utf-8")
    meta, _ = _strip_frontmatter(skill_text)
    version = meta.get("version", "1.0.0")
    description = meta.get(
        "description",
        (
            "Anti-slop visual design skill for prompts, target safe zones, "
            "and overlays."
        ),
    )

    rules = [
        parse_rule_file(path, root)
        for path in _ordered_markdown_files(root / "rules", RULE_ORDER)
    ]
    styles = [
        parse_style_file(path, root)
        for path in _ordered_markdown_files(root / "styles", STYLE_ORDER)
    ]
    targets = [
        parse_target_file(path, root)
        for path in _ordered_markdown_files(root / "targets", TARGET_ORDER)
    ]
    palettes = parse_palettes_file(root / "palettes" / "palettes.md", root)

    portable_text = build_portable_markdown(root)
    compact_text = build_compact_markdown(styles, palettes, targets)
    manifest = build_manifest(
        root=root,
        version=version,
        description=description,
        portable_text=portable_text,
        compact_text=compact_text,
        rules=rules,
        styles=styles,
        targets=targets,
        palettes=palettes,
    )
    manifest_text = json.dumps(manifest, indent=2, sort_keys=False) + "\n"

    outputs = {
        root / "dist" / "howldesign-portable.md": portable_text,
        root / "dist" / "howldesign-compact.md": compact_text,
        root / "dist" / "manifest.json": manifest_text,
        root / "docs" / "assets" / "howldesign-portable.md": portable_text,
        root / "docs" / "assets" / "howldesign-compact.md": compact_text,
        root / "docs" / "assets" / "manifest.json": manifest_text,
    }
    return outputs, manifest


def build_all(root: Path, check_only: bool = False) -> dict[str, object]:
    """Generate dist/ and docs/assets/ outputs or verify they match disk."""
    outputs, manifest = _expected_outputs(root)

    if check_only:
        mismatches: list[str] = []
        for out_path, expected_content in outputs.items():
            if not out_path.is_file():
                mismatches.append(
                    f"missing: {_relative_posix(out_path, root)}"
                )
                continue
            actual_bytes = out_path.read_bytes()
            expected_bytes = expected_content.encode("utf-8")
            if actual_bytes != expected_bytes:
                mismatches.append(f"stale: {_relative_posix(out_path, root)}")
        if mismatches:
            details = "\n".join(mismatches)
            raise SystemExit(
                "Generated artifacts are out of sync. "
                "Run python3 scripts/build_portable.py\n"
                f"{details}"
            )
        return manifest

    for out_path, content in outputs.items():
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(content, encoding="utf-8", newline="\n")
    return manifest


def main(argv: list[str] | None = None) -> int:
    """CLI entrypoint for building or checking portable bundles."""
    parser = argparse.ArgumentParser(
        description=(
            "Build howldesign portable bundles, manifest.json, "
            "and docs/assets copies."
        )
    )
    parser.add_argument(
        "--root",
        type=Path,
        default=Path(__file__).resolve().parent.parent,
        help="Repository root directory (defaults to parent of scripts/).",
    )
    parser.add_argument(
        "--check",
        action="store_true",
        help="Verify existing dist/ and docs/assets/ match fresh output.",
    )
    args = parser.parse_args(argv)
    manifest = build_all(args.root.resolve(), check_only=args.check)
    bundles = manifest["bundles"]
    assert isinstance(bundles, dict)
    portable_info = bundles["portable"]
    compact_info = bundles["compact"]
    assert isinstance(portable_info, dict)
    assert isinstance(compact_info, dict)
    mode = "verified" if args.check else "built"
    print(
        f"howldesign {mode}: "
        f"portable={portable_info['chars']} chars, "
        f"compact={compact_info['chars']}/{compact_info['max_chars']} chars, "
        f"styles={len(manifest['styles'])}, "
        f"targets={len(manifest['targets'])}, "
        f"palettes={len(manifest['palettes'])}"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
