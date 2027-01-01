"""Validation and contract tests for the howldesign repository."""

import ast
import hashlib
import json
from pathlib import Path
import re
import shutil
import struct
import subprocess
import sys
import tempfile
import unittest

REPO_ROOT = Path(__file__).resolve().parent.parent
SCRIPTS_DIR = REPO_ROOT / "scripts"
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))

import build_portable  # noqa: E402


EXPECTED_STYLES = ("schematic", "flat-vector", "hand-inked", "badge-icon")
EXPECTED_TARGETS = (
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
EXPECTED_PALETTES = (
    "swiss-blueprint",
    "darkroom-carbon",
    "editorial-ink",
    "botanical-press",
    "cobalt-technical",
    "warm-newsprint",
    "midnight-blueprint",
    "monolith-slate",
)
SHOWCASE_IMAGES = (
    "docs/assets/examples/youtube-before.jpg",
    "docs/assets/examples/youtube-after.jpg",
    "docs/assets/examples/linkedin-before.jpg",
    "docs/assets/examples/linkedin-after.jpg",
    "docs/assets/examples/readme-before.jpg",
    "docs/assets/examples/readme-after.jpg",
)
MANDATORY_BUZZWORDS = (
    "cinematic",
    "8k",
    "hyper-realistic",
    "futuristic",
    "vibrant",
    "glowing neon",
    "intricate details",
    "trending on ArtStation",
    "volumetric lighting",
    "masterpiece",
)
MANDATORY_VISUAL_TELLS = (
    "bold red underlines",
    "clickbait arrows",
    "warped badge text",
    "plastic or waxy skin",
    "cluttered pseudo-infographics",
    "generic purple/blue/cyan tech gradients",
)


class TestHowlDesignCore(unittest.TestCase):
    """Validate SKILL.md, AGENTS.md, anti-slop rules, and typography."""

    def test_required_top_level_files_exist(self) -> None:
        required = (
            "SKILL.md",
            "AGENTS.md",
            "README.md",
            "change_log.md",
            ".howlproject",
            "rules/anti-slop.md",
            "rules/typography.md",
            "palettes/palettes.md",
            "scripts/build_portable.py",
            "dist/howldesign-portable.md",
            "dist/howldesign-compact.md",
            "dist/manifest.json",
            "docs/index.html",
            "docs/styles.css",
            "docs/app.js",
            "docs/assets/howldesign-portable.md",
            "docs/assets/howldesign-compact.md",
            "docs/favicon.ico",
            "docs/assets/manifest.json",
            "docs/assets/favicon-32x32.png",
            "docs/assets/og-card.png",
            "docs/assets/apple-touch-icon.png",
            ".github/workflows/build-portable.yml",
        ) + SHOWCASE_IMAGES
        for rel in required:
            with self.subTest(path=rel):
                self.assertTrue((REPO_ROOT / rel).is_file(), f"Missing {rel}")

    def test_skill_defines_routing_and_output_format(self) -> None:
        text = (REPO_ROOT / "SKILL.md").read_text(encoding="utf-8")
        self.assertIn("name: howldesign", text)
        self.assertIn("## 1. Design Spec", text)
        self.assertIn("## 2. Linted Image Prompt", text)
        self.assertIn("## 3. Slop Audit", text)
        self.assertIn("## 4. Typography Overlay (Optional)", text)
        for slug in EXPECTED_STYLES + EXPECTED_TARGETS + EXPECTED_PALETTES:
            with self.subTest(slug=slug):
                self.assertIn(slug, text)

    def test_anti_slop_rules_cover_required_bans_and_checklist(self) -> None:
        anti_slop_path = REPO_ROOT / "rules" / "anti-slop.md"
        text = anti_slop_path.read_text(encoding="utf-8")
        lowered = text.lower()
        for word in MANDATORY_BUZZWORDS:
            with self.subTest(buzzword=word):
                self.assertIn(word.lower(), lowered)
        for tell in MANDATORY_VISUAL_TELLS:
            with self.subTest(tell=tell):
                self.assertIn(tell.lower(), lowered)
        self.assertIn(
            "## Mandatory Before vs. After Prompt-Rewriting Checklist", text
        )
        self.assertIn("### Before (Raw Slop)", text)
        self.assertIn("### After (Linted `howldesign` Prompt)", text)

    def test_typography_rules_enforce_zero_text_and_overlays(self) -> None:
        typography_path = REPO_ROOT / "rules" / "typography.md"
        text = typography_path.read_text(encoding="utf-8")
        self.assertIn("No text, no letters, no numbers, no labels", text)
        self.assertIn("<svg", text)
        self.assertIn("<figure", text)
        self.assertIn("viewBox", text)
        self.assertIn("WCAG 2.1 AA", text)


class TestTargetsAndPalettes(unittest.TestCase):
    """Validate styles, palettes, and strict 4-section target schemas."""

    def test_all_four_styles_parse(self) -> None:
        style_files = sorted((REPO_ROOT / "styles").glob("*.md"))
        parsed = [
            build_portable.parse_style_file(path, REPO_ROOT)
            for path in style_files
        ]
        ids = {item["id"] for item in parsed}
        self.assertEqual(ids, set(EXPECTED_STYLES))

    def test_all_nine_targets_match_strict_schema(self) -> None:
        target_files = sorted((REPO_ROOT / "targets").glob("*.md"))
        parsed = [
            build_portable.parse_target_file(path, REPO_ROOT)
            for path in target_files
        ]
        ids = {item["id"] for item in parsed}
        self.assertEqual(ids, set(EXPECTED_TARGETS))
        for item in parsed:
            with self.subTest(target=item["id"]):
                self.assertTrue(item["aspect_ratio"])
                self.assertTrue(item["resolution"])
                self.assertTrue(item["safe_zone_summary"])

    def test_target_parser_rejects_missing_section(self) -> None:
        bad_target = (
            "# Target: Broken\n\n"
            "- **Slug:** `broken`\n"
            "- **Aspect Ratio:** `16:9`\n"
            "- **Resolution:** `1280x720`\n"
            "- **Safe Zone Summary:** Test safe zone\n\n"
            "## 1. Aspect Ratio & Resolution\n- 16:9\n\n"
            "## 2. UI Safe Zones\n- Margin\n\n"
            "## 4. Composition Guidance\n- Empty left\n"
        )
        with tempfile.TemporaryDirectory() as tmpdir:
            bad_path = Path(tmpdir) / "broken.md"
            bad_path.write_text(bad_target, encoding="utf-8")
            with self.assertRaises(ValueError):
                build_portable.parse_target_file(bad_path)

    def test_palettes_have_eight_entries_and_two_to_three_hex_colors(
        self,
    ) -> None:
        palettes = build_portable.parse_palettes_file(
            REPO_ROOT / "palettes" / "palettes.md", REPO_ROOT
        )
        self.assertEqual(
            [item["id"] for item in palettes], list(EXPECTED_PALETTES)
        )
        for palette in palettes:
            colors = palette["colors"]
            assert isinstance(colors, list)
            with self.subTest(palette=palette["id"]):
                self.assertGreaterEqual(len(colors), 2)
                self.assertLessEqual(len(colors), 3)
                for color in colors:
                    self.assertRegex(str(color["hex"]), r"^#[0-9A-F]{6}$")

    def test_palette_parser_rejects_four_colors(self) -> None:
        bad_palette = (
            "# Bad Palettes\n\n"
            "## Too Many (`too-many`)\n"
            "Invalid four-color palette.\n"
            "- **Ground:** `#F4F1EA` (Paper, 50%)\n"
            "- **Structure:** `#14213D` (Navy, 30%)\n"
            "- **Accent:** `#B83227` (Red, 10%)\n"
            "- **Extra:** `#1B4332` (Green, 10%)\n"
        )
        with tempfile.TemporaryDirectory() as tmpdir:
            bad_path = Path(tmpdir) / "palettes.md"
            bad_path.write_text(bad_palette, encoding="utf-8")
            with self.assertRaises(ValueError):
                build_portable.parse_palettes_file(bad_path)


class TestBundlerAndManifest(unittest.TestCase):
    """Validate stdlib-only bundler, parity, compact cap, and manifest."""

    def test_build_portable_uses_stdlib_only(self) -> None:
        script_path = REPO_ROOT / "scripts" / "build_portable.py"
        source = script_path.read_text(encoding="utf-8")
        tree = ast.parse(source)
        imported: set[str] = set()
        for node in ast.walk(tree):
            if isinstance(node, ast.Import):
                for alias in node.names:
                    imported.add(alias.name.split(".")[0])
            elif isinstance(node, ast.ImportFrom) and node.module:
                imported.add(node.module.split(".")[0])
        non_stdlib = imported - sys.stdlib_module_names
        self.assertEqual(
            non_stdlib, set(), f"Non-stdlib imports found: {non_stdlib}"
        )

    def test_portable_bundle_contains_all_modules(self) -> None:
        portable_path = REPO_ROOT / "dist" / "howldesign-portable.md"
        portable = portable_path.read_text(encoding="utf-8")
        self.assertGreater(len(portable), 10000)
        self.assertIn("# Anti-Slop Ruleset & Prompt Linter", portable)
        self.assertIn("# Typography & Overlay Strategy", portable)
        for slug in EXPECTED_STYLES + EXPECTED_TARGETS + EXPECTED_PALETTES:
            with self.subTest(slug=slug):
                self.assertIn(slug, portable)

    def test_compact_bundle_under_3500_chars_and_valid_table(self) -> None:
        compact_path = REPO_ROOT / "dist" / "howldesign-compact.md"
        compact = compact_path.read_text(encoding="utf-8")
        self.assertLess(len(compact), build_portable.COMPACT_MAX_CHARS)
        for slug in EXPECTED_STYLES + EXPECTED_TARGETS + EXPECTED_PALETTES:
            with self.subTest(slug=slug):
                self.assertIn(slug, compact)
        table_rows = [
            line for line in compact.splitlines()
            if line.startswith("| ") and not line.startswith("| --- ")
        ]
        for row in table_rows:
            with self.subTest(row=row):
                self.assertEqual(
                    row.count("|"), 4, f"Malformed Markdown table row: {row}"
                )

    def test_dist_and_docs_assets_are_byte_identical_and_non_empty(
        self,
    ) -> None:
        for name in (
            "howldesign-portable.md",
            "howldesign-compact.md",
            "manifest.json",
        ):
            dist_bytes = (REPO_ROOT / "dist" / name).read_bytes()
            docs_bytes = (REPO_ROOT / "docs" / "assets" / name).read_bytes()
            with self.subTest(bundle=name):
                self.assertGreater(len(dist_bytes), 0)
                self.assertEqual(dist_bytes, docs_bytes)

    def test_manifest_schema_paths_and_hashes(self) -> None:
        manifest_path = REPO_ROOT / "dist" / "manifest.json"
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        self.assertEqual(manifest["name"], "howldesign")
        self.assertEqual(
            manifest["manifest_docs_path"], "docs/assets/manifest.json"
        )
        self.assertTrue((REPO_ROOT / manifest["manifest_docs_path"]).is_file())
        self.assertEqual(len(manifest["rules"]), 2)
        self.assertEqual(len(manifest["styles"]), 4)
        self.assertEqual(len(manifest["targets"]), 9)
        self.assertEqual(len(manifest["palettes"]), 8)

        for section in ("rules", "styles", "targets", "palettes"):
            for entry in manifest[section]:
                with self.subTest(section=section, entry=entry["id"]):
                    self.assertTrue((REPO_ROOT / entry["path"]).is_file())

        for key in ("portable", "compact"):
            bundle = manifest["bundles"][key]
            data = (REPO_ROOT / bundle["path"]).read_bytes()
            self.assertEqual(
                bundle["sha256"], hashlib.sha256(data).hexdigest()
            )
            self.assertTrue((REPO_ROOT / bundle["docs_path"]).is_file())

    def test_check_flag_passes_and_detects_drift(self) -> None:
        script = REPO_ROOT / "scripts" / "build_portable.py"
        ok = subprocess.run(
            [sys.executable, "-B", str(script), "--check"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(ok.returncode, 0, ok.stderr)

        with tempfile.TemporaryDirectory() as tmpdir:
            clone = Path(tmpdir) / "howldesign"
            for name in (
                "SKILL.md",
                "rules",
                "styles",
                "targets",
                "palettes",
                "dist",
                "docs",
            ):
                src = REPO_ROOT / name
                dst = clone / name
                if src.is_dir():
                    shutil.copytree(src, dst)
                else:
                    clone.mkdir(parents=True, exist_ok=True)
                    shutil.copy2(src, dst)
            drifted = clone / "docs" / "assets" / "howldesign-compact.md"
            drifted.write_text(
                drifted.read_text(encoding="utf-8") + "\nDRIFT\n",
                encoding="utf-8",
            )
            drifted_manifest = clone / "docs" / "assets" / "manifest.json"
            drifted_manifest.write_text(
                drifted_manifest.read_text(encoding="utf-8") + "\n",
                encoding="utf-8",
            )
            fail = subprocess.run(
                [
                    sys.executable,
                    "-B",
                    str(script),
                    "--root",
                    str(clone),
                    "--check",
                ],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertNotEqual(fail.returncode, 0)
            self.assertIn(
                "stale: docs/assets/howldesign-compact.md", fail.stderr
            )
            self.assertIn(
                "stale: docs/assets/manifest.json", fail.stderr
            )


class TestDocsSite(unittest.TestCase):
    """Validate self-contained GitHub Pages HTML, CSS, JS, and assets."""

    def test_index_references_local_bundles_and_no_external_scripts(
        self,
    ) -> None:
        html = (REPO_ROOT / "docs" / "index.html").read_text(encoding="utf-8")
        og_url = "https://howlcipher.github.io/howldesign/"
        og_image = (
            "https://howlcipher.github.io/howldesign/assets/og-card.png"
        )
        zip_url = (
            "https://github.com/howlcipher/howldesign/"
            "archive/refs/heads/main.zip"
        )
        self.assertIn("./assets/howldesign-portable.md", html)
        self.assertIn("./assets/howldesign-compact.md", html)
        self.assertIn("./assets/manifest.json", html)
        self.assertIn("./favicon.ico", html)
        self.assertIn("./assets/favicon-32x32.png", html)
        for img_rel in SHOWCASE_IMAGES:
            short_rel = "./" + img_rel.removeprefix("docs/")
            with self.subTest(showcase=short_rel):
                self.assertIn(short_rel, html)
                raw_jpg = (REPO_ROOT / img_rel).read_bytes()
                self.assertEqual(raw_jpg[:3], b"\xff\xd8\xff")
        for pal_slug in EXPECTED_PALETTES:
            with self.subTest(palette=pal_slug):
                self.assertIn(pal_slug, html)
        ico_raw = (REPO_ROOT / "docs" / "favicon.ico").read_bytes()
        self.assertEqual(ico_raw[:4], b"\x00\x00\x01\x00")
        self.assertIn(zip_url, html)
        self.assertIn(f'property="og:url" content="{og_url}"', html)
        self.assertIn('property="og:site_name" content="howldesign"', html)
        self.assertIn(f'property="og:image" content="{og_image}"', html)
        self.assertIn(
            f'property="og:image:secure_url" content="{og_image}"', html
        )
        self.assertIn('property="og:image:type" content="image/png"', html)
        self.assertIn(f'name="twitter:image" content="{og_image}"', html)
        icon_url = (
            "https://howlcipher.github.io/howldesign/"
            "assets/apple-touch-icon.png"
        )
        self.assertIn(
            f'rel="apple-touch-icon" sizes="180x180" href="{icon_url}"', html
        )
        og_path = REPO_ROOT / "docs" / "assets" / "og-card.png"
        icon_path = REPO_ROOT / "docs" / "assets" / "apple-touch-icon.png"
        fav_path = REPO_ROOT / "docs" / "assets" / "favicon-32x32.png"
        for img_path, expected_dims in (
            (og_path, (1200, 630)),
            (icon_path, (180, 180)),
            (fav_path, (32, 32)),
        ):
            with self.subTest(image=img_path.name):
                raw = img_path.read_bytes()
                self.assertEqual(raw[:8], b"\x89PNG\r\n\x1a\n")
                self.assertEqual(raw[12:16], b"IHDR")
                width, height = struct.unpack(">II", raw[16:24])
                self.assertEqual((width, height), expected_dims)
        for element_id in (
            "demo",
            "demo-style-group",
            "demo-target-select",
            "demo-palette-group",
            "custom-palette-btn",
            "demo-custom-palette",
            "custom-ground-picker",
            "custom-ground-hex",
            "custom-structure-picker",
            "custom-structure-hex",
            "custom-accent-enabled",
            "custom-accent-picker",
            "custom-accent-hex",
            "custom-swap-btn",
            "custom-seed-btn",
            "custom-copy-hex-btn",
            "custom-contrast-status",
            "demo-input",
            "demo-headline-note",
            "demo-svg-host",
            "stage-yt-after",
            "stage-li-after",
            "stage-gh-after",
            "copy-full-btn",
            "copy-compact-btn",
            "copy-status",
        ):
            with self.subTest(element_id=element_id):
                self.assertIn(f'id="{element_id}"', html)
        for platform in (
            "chatgpt",
            "claude",
            "gemini",
            "claude-code",
            "opencode",
            "codex",
            "agy",
            "go",
        ):
            with self.subTest(platform=platform):
                self.assertIn(f'id="tab-{platform}"', html)
                self.assertIn(f'id="panel-{platform}"', html)
        self.assertIn("showcase-svg-overlay", html)
        self.assertIn("data-toggle-overlay", html)
        self.assertNotIn("\u2014", html)
        self.assertNotIn("4 palettes", html)
        self.assertNotRegex(html, r'<script[^>]+src=["\']https?://')
        self.assertNotRegex(
            html, r'<link[^>]+rel=["\']stylesheet["\'][^>]+href=["\']https?://'
        )

    def test_styles_contain_no_css_gradients_and_keep_palette(self) -> None:
        css = (REPO_ROOT / "docs" / "styles.css").read_text(encoding="utf-8")
        self.assertIsNone(re.search(r"gradient\s*\(", css, re.IGNORECASE))
        self.assertIn("#F4F1EA", css)
        self.assertIn("#14213D", css)
        self.assertIn("#B83227", css)

    def test_app_js_uses_no_inner_html_and_supports_fallback_copy(
        self,
    ) -> None:
        js = (REPO_ROOT / "docs" / "app.js").read_text(encoding="utf-8")
        self.assertNotIn("innerHTML", js)
        self.assertIn("createElementNS", js)
        self.assertIn("lintPromptText", js)
        self.assertIn("BANNED_BUZZWORDS", js)
        self.assertIn("customPalette", js)
        self.assertIn("contrastRatio", js)
        self.assertIn("isHarshNeon", js)
        self.assertIn("getActivePalette", js)
        self.assertIn("getGuidePalette", js)
        self.assertIn("initShowcaseOverlayToggles", js)
        self.assertNotIn("renderScenario", js)
        self.assertNotIn("var SCENARIOS", js)
        self.assertIn("ClipboardItem", js)
        self.assertIn("setSelectionRange", js)
        self.assertIn("preloadAssets", js)
        self.assertIn("navigator.clipboard", js)
        self.assertIn("execCommand", js)
        self.assertIn("ArrowRight", js)
        self.assertIn("ArrowLeft", js)


if __name__ == "__main__":
    unittest.main()
