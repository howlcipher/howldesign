"use strict";

(function () {
  var SVG_NS = "http://www.w3.org/2000/svg";
  var assetCache = new Map();
  var assetInflight = new Map();

  var BANNED_BUZZWORDS = [
    "trending on artstation",
    "volumetric lighting",
    "hyper-realistic",
    "intricate details",
    "ultra-detailed",
    "photorealistic",
    "unreal engine",
    "octane render",
    "award-winning",
    "breathtaking",
    "glowing neon",
    "holographic",
    "lens flare",
    "masterpiece",
    "futuristic",
    "cinematic",
    "vibrant",
    "8k"
  ];

  var BANNED_TELLS = [
    "purple and blue gradient background",
    "purple/blue tech gradient",
    "bold red underlines",
    "bold red underline",
    "clickbait arrows",
    "clickbait arrow",
    "warped badge text",
    "plastic skin",
    "waxy skin",
    "cluttered pseudo-infographics",
    "pseudo-infographic",
    "glassmorphism",
    "red arrow",
    "fake graphs",
    "neon cyan",
    "neon streams"
  ];

  var STYLES = {
    schematic: {
      label: "schematic",
      opening: "Architectural orthographic schematic drawing",
      craft: "uniform technical pen strokes (>=2.5 px), sparse dashed construction guides, crisp modular geometry",
      finish: "flat matte uncoated drafting finish"
    },
    "flat-vector": {
      label: "flat-vector",
      opening: "Flat 2D Swiss editorial vector illustration",
      craft: "bold geometric silhouettes, hard flat color planes, zero gradients or drop shadows",
      finish: "matte screenprint ink finish"
    },
    "hand-inked": {
      label: "hand-inked",
      opening: "High-contrast hand-inked editorial spot illustration",
      craft: "crisp dip-pen contours with light woodcut cross-hatching and one offset spot-ink plane",
      finish: "uncoated warm cotton paper stock"
    },
    "badge-icon": {
      label: "badge-icon",
      opening: "Minimalist flat 2D geometric emblem icon",
      craft: "single centered iconic mark with uniform thick strokes (>=6% width) and 20% inner padding",
      finish: "completely flat matte vector mark"
    }
  };

  var PALETTES = {
    "swiss-blueprint": {
      name: "Swiss Blueprint",
      ground: "#F4F1EA",
      structure: "#14213D",
      accent: "#B83227",
      colors: ["#F4F1EA", "#14213D", "#B83227"]
    },
    "darkroom-carbon": {
      name: "Darkroom Carbon",
      ground: "#121417",
      structure: "#EAE6DF",
      accent: "#D97724",
      colors: ["#121417", "#EAE6DF", "#D97724"]
    },
    "editorial-ink": {
      name: "Editorial Ink",
      ground: "#FAF7F0",
      structure: "#18181B",
      accent: "#18181B",
      colors: ["#FAF7F0", "#18181B"]
    },
    "botanical-press": {
      name: "Botanical Press",
      ground: "#F2EFE9",
      structure: "#1B4332",
      accent: "#A64B2A",
      colors: ["#F2EFE9", "#1B4332", "#A64B2A"]
    },
    "cobalt-technical": {
      name: "Cobalt Technical",
      ground: "#EEF2F7",
      structure: "#0E3386",
      accent: "#C42E2E",
      colors: ["#EEF2F7", "#0E3386", "#C42E2E"]
    },
    "warm-newsprint": {
      name: "Warm Newsprint",
      ground: "#F6EFE2",
      structure: "#2B2520",
      accent: "#1E5B63",
      colors: ["#F6EFE2", "#2B2520", "#1E5B63"]
    },
    "midnight-blueprint": {
      name: "Midnight Blueprint",
      ground: "#0F1E36",
      structure: "#F2EFE9",
      accent: "#E0A422",
      colors: ["#0F1E36", "#F2EFE9", "#E0A422"]
    },
    "monolith-slate": {
      name: "Monolith Slate",
      ground: "#1B1F24",
      structure: "#ECEAE4",
      accent: "#ECEAE4",
      colors: ["#1B1F24", "#ECEAE4"]
    }
  };

  var TARGETS = {
    youtube: {
      ratio: "16:9",
      res: "1280x720",
      w: 640,
      h: 360,
      negSpace: "Left 42% empty matte zone; bottom-right 220x90 px timestamp reserved.",
      safeNote: "Dashed guides mark YouTube timestamp (BR 220x90), hover icons (TR 110x110), and 16 px bar.",
      overlay: { x: 34, y: 120, maxChars: 13, align: "left", size: 38 },
      subject: { cx: 455, cy: 175, scale: 1.0 },
      zones: [
        { x: 530, y: 315, w: 110, h: 45, label: "TIMESTAMP" },
        { x: 585, y: 0, w: 55, h: 55, label: "UI" },
        { x: 0, y: 352, w: 640, h: 8, label: "" }
      ]
    },
    linkedin: {
      ratio: "4:5",
      res: "1080x1350",
      w: 400,
      h: 500,
      negSpace: "Top 28% clear matte band; 8% outer margin; BR carousel pill clear.",
      safeNote: "Dashed guides mark 8% outer margin, TR slide counter, and BR carousel chevron.",
      overlay: { x: 40, y: 88, maxChars: 18, align: "left", size: 30 },
      subject: { cx: 200, cy: 318, scale: 1.05 },
      zones: [
        { x: 32, y: 40, w: 336, h: 420, label: "8% SAFE FRAME", outlineOnly: true },
        { x: 322, y: 422, w: 46, h: 46, label: "NEXT" },
        { x: 314, y: 40, w: 54, h: 30, label: "1/5" }
      ]
    },
    blog: {
      ratio: "1.91:1",
      res: "1200x630",
      w: 600,
      h: 315,
      negSpace: "Left 46% empty matte zone inside central 75%x80% OG safe crop.",
      safeNote: "Dashed guide marks central 75%x80% crop preserved by Discord, iMessage, and Slack unfurls.",
      overlay: { x: 52, y: 120, maxChars: 14, align: "left", size: 34 },
      subject: { cx: 432, cy: 158, scale: 0.9 },
      zones: [
        { x: 75, y: 31, w: 450, h: 252, label: "OG SAFE CROP", outlineOnly: true }
      ]
    },
    instagram: {
      ratio: "4:5",
      res: "1080x1350",
      w: 400,
      h: 500,
      negSpace: "Upper matte band inside central 1080x1080 profile grid crop.",
      safeNote: "Dashed guide marks the central 1:1 grid crop so profile previews never slice content.",
      overlay: { x: 40, y: 112, maxChars: 18, align: "left", size: 28 },
      subject: { cx: 200, cy: 295, scale: 0.98 },
      zones: [
        { x: 0, y: 50, w: 400, h: 400, label: "1:1 GRID CROP", outlineOnly: true }
      ]
    },
    facebook: {
      ratio: "1.91:1",
      res: "1200x630",
      w: 600,
      h: 315,
      negSpace: "Left 44% calm matte space; 8% perimeter buffer; no pure #FF0000 edges.",
      safeNote: "Dashed guide marks central 85%x80% link-preview crop safe against harsh JPEG reshares.",
      overlay: { x: 64, y: 122, maxChars: 14, align: "left", size: 32 },
      subject: { cx: 432, cy: 158, scale: 0.88 },
      zones: [
        { x: 45, y: 32, w: 510, h: 252, label: "85%x80% SAFE", outlineOnly: true }
      ]
    },
    "x-twitter": {
      ratio: "16:9",
      res: "1600x900",
      w: 640,
      h: 360,
      negSpace: "Left 42% clear above BL ALT badge; 6% rounded-corner buffer.",
      safeNote: "Dashed guides mark X's bottom-left ALT badge (80x44 px) and central 1:1 preview.",
      overlay: { x: 52, y: 118, maxChars: 14, align: "left", size: 36 },
      subject: { cx: 455, cy: 175, scale: 0.95 },
      zones: [
        { x: 16, y: 306, w: 54, h: 30, label: "ALT" },
        { x: 140, y: 0, w: 360, h: 360, label: "1:1 CENTER", outlineOnly: true }
      ]
    },
    "github-readme": {
      ratio: "16:9",
      res: "1280x720",
      w: 640,
      h: 360,
      negSpace: "Bounded matte canvas (8% inner pad) with left 42% empty title zone.",
      safeNote: "Dashed guide marks 8% inner padding inside a light/dark-mode-safe bounded frame.",
      overlay: { x: 68, y: 132, maxChars: 13, align: "left", size: 34 },
      subject: { cx: 460, cy: 180, scale: 0.9 },
      zones: [
        { x: 51, y: 29, w: 538, h: 302, label: "8% INNER PAD", outlineOnly: true }
      ]
    },
    "slide-deck": {
      ratio: "16:9",
      res: "1920x1080",
      w: 640,
      h: 360,
      negSpace: "Left 55% clear matte zone reserved for bullets; TR PiP corner clear.",
      safeNote: "Dashed guides mark 6% projector overscan and top-right 18%x22% video-call PiP zone.",
      overlay: { x: 52, y: 122, maxChars: 15, align: "left", size: 36 },
      subject: { cx: 486, cy: 205, scale: 0.78 },
      zones: [
        { x: 38, y: 22, w: 564, h: 316, label: "6% OVERSCAN", outlineOnly: true },
        { x: 524, y: 0, w: 116, h: 80, label: "PIP ZONE" }
      ]
    },
    "general-web": {
      ratio: "16:9",
      res: "1600x900",
      w: 640,
      h: 360,
      negSpace: "Left 42% matte negative space inside 10% object-fit: cover margin.",
      safeNote: "Dashed guide marks 10% responsive object-fit: cover crop margin on all four edges.",
      overlay: { x: 80, y: 132, maxChars: 13, align: "left", size: 34 },
      subject: { cx: 452, cy: 180, scale: 0.85 },
      zones: [
        { x: 64, y: 36, w: 512, h: 288, label: "10% CROP SAFE", outlineOnly: true }
      ]
    }
  };

  var DEMO_PRESETS = {
    "youtube-slop": {
      style: "flat-vector",
      target: "youtube",
      palette: "swiss-blueprint",
      raw: "Create a cinematic, hyper-realistic 8k glowing neon futuristic server rack with intricate details, volumetric lighting, purple and blue gradient background, clickbait arrows, warped badge text, trending on ArtStation, masterpiece.",
      headline: "Kill glossy AI slop"
    },
    "linkedin-slop": {
      style: "hand-inked",
      target: "linkedin",
      palette: "botanical-press",
      raw: "Vibrant futuristic API reliability diagram with glowing neon brains, photorealistic glassmorphism cards, bold red underlines, cluttered pseudo-infographics, award-winning style.",
      headline: "Calm beats hype"
    },
    "readme-slop": {
      style: "schematic",
      target: "github-readme",
      palette: "darkroom-carbon",
      raw: "Ultra-detailed cinematic 8k GitHub README banner of a packet router with unreal engine lighting, neon cyan streams, lens flare, holographic terminal text, masterpiece.",
      headline: "Ship real specs"
    }
  };

  var SCENARIOS = {
    youtube: {
      meta: "10 banned tokens stripped",
      segments: [
        "Create a ", { slop: "cinematic" }, ", ", { slop: "hyper-realistic" }, " ",
        { slop: "8k" }, " YouTube thumbnail of a ", { slop: "glowing neon" }, " ",
        { slop: "futuristic" }, " server rack with ", { slop: "intricate details" }, ", ",
        { slop: "volumetric lighting" }, ", purple and blue gradient background, floating ",
        { slop: "holographic" }, " graphs, bold red arrow pointing to a warped badge saying \"10X FASTER\", ",
        { slop: "trending on ArtStation" }, ", ", { slop: "masterpiece" }, "."
      ],
      issues: [
        "10 banned hype tokens trigger over-rendered stock sci-fi noise.",
        "Purple/blue tech gradient and floating graphs read immediately as AI slop.",
        "Clickbait red arrow and warped badge text collapse into garbled lettering.",
        "No bottom-right 220x90 px safe zone for the YouTube timestamp pill."
      ],
      spec: "flat-vector / youtube (16:9, 1280x720)",
      palette: ["#F4F1EA", "#14213D", "#B83227"],
      afterPrompt:
        "Flat 2D Swiss editorial vector illustration in a 16:9 composition (1280x720) with a matte screenprint finish on warm uncoated drafting paper (#F4F1EA). Reserve the left 42% as calm empty matte #F4F1EA negative space for an external SVG headline overlay. On the right center, draw a single minimalist orthographic server tower in solid Prussian drafting navy (#14213D) with one clean vertical intake bar highlighted in matte vermilion ink (#B83227). Keep the bottom-right corner (220x90 px), top-right hover zone, and bottom 16 px bar completely clear #F4F1EA paper. Hard flat edges, flat ambient lighting, zero gradients, zero drop shadows, zero glow. No text, no letters, no numbers, no labels, no logos, no arrows, no graphs, no UI chrome, no watermarks.",
      audit: [
        "Stripped all 10 banned buzzwords and replaced them with matte screenprint craft.",
        "Removed purple/blue gradient, red arrow, fake graphs, and warped badge text.",
        "Zero-text clause enforced; supply a 2-to-4 word SVG hook separately.",
        "Bottom-right 220x90 px timestamp zone protected; silhouette legible at 168x94 px."
      ]
    },
    linkedin: {
      meta: "7 banned tokens stripped",
      segments: [
        "Make a ", { slop: "vibrant" }, " ", { slop: "futuristic" },
        " LinkedIn infographic about API reliability with ", { slop: "glowing neon" },
        " brains connected to gears, ", { slop: "intricate details" }, ", ",
        { slop: "photorealistic" }, " ", { slop: "glassmorphism" },
        " cards, bold red underlines, and ", { slop: "award-winning" },
        " corporate tech style."
      ],
      issues: [
        "Cluttered brain-and-gear pseudo-infographic communicates nothing concrete.",
        "Bold red underlines and glassmorphism cards mimic low-trust AI carousel templates.",
        "Thin glowing seams turn blocky under LinkedIn mobile JPEG compression.",
        "No 4:5 mobile-scroll-stop framing or top negative space for an HTML/SVG headline."
      ],
      spec: "flat-vector / linkedin (4:5, 1080x1350)",
      palette: ["#F2EFE9", "#1B4332", "#A64B2A"],
      afterPrompt:
        "Flat 2D Swiss editorial vector illustration in a 4:5 vertical composition (1080x1350) with a matte uncoated screenprint finish on stone linen paper (#F2EFE9). Reserve the top 28% as solid calm #F2EFE9 negative space for an external headline overlay. In the lower two-thirds, centered within an 8% outer margin, show a single clean industrial pressure valve connected to two straight horizontal pipes rendered in deep forest pine (#1B4332) with one closed gate disc in muted terracotta ochre (#A64B2A). Minimum 3 px uniform line weight, flat solid fills, zero gradients, zero shadows, zero glow. Keep the bottom-right 120x120 px corner clear for carousel controls. No text, no letters, no numbers, no labels, no logos, no UI chrome, no watermarks.",
      audit: [
        "Stripped 7 banned tokens including vibrant, glowing neon, and photorealistic.",
        "Replaced brain/gear clutter and red underlines with one clear valve metaphor.",
        "Enforced 4:5 ratio, 8% margin, bottom-right carousel clearance, and >=3 px strokes.",
        "Zero-text clause verified; add concise headline via SVG or HTML overlay."
      ]
    },
    "github-readme": {
      meta: "8 banned tokens stripped",
      segments: [
        "Generate an ", { slop: "ultra-detailed" }, " ", { slop: "cinematic" }, " ",
        { slop: "8k" }, " GitHub README banner with ", { slop: "unreal engine" },
        " lighting, floating dark code windows, ", { slop: "glowing neon" },
        " cyan streams, ", { slop: "lens flare" }, ", ", { slop: "holographic" },
        " terminal text, and ", { slop: "masterpiece" }, " developer vibes."
      ],
      issues: [
        "Floating fake code windows produce unreadable garbled text and scream boilerplate.",
        "Transparent or neon-cyan edges look broken across GitHub light (#FFFFFF) and dark (#0D1117) modes.",
        "Lens flare and unreal engine gloss kill engineering credibility.",
        "No bounded matte canvas or calm title zone for an SVG repository lockup."
      ],
      spec: "schematic / github-readme (16:9, 1280x720)",
      palette: ["#121417", "#EAE6DF", "#D97724"],
      afterPrompt:
        "Architectural orthographic schematic drawing inside a self-contained bounded 16:9 matte charcoal slate canvas (#121417) with a crisp 1.5 px border in uncoated bone white (#EAE6DF) inset slightly from the outer edge so it reads cleanly on both light (#FFFFFF) and dark (#0D1117) page backgrounds. Keep 8% internal padding. Reserve the left 42% as empty solid matte #121417 space for an external SVG repository title lockup. On the right side, draft a single clean orthographic packet router cross-section using uniform technical pen strokes (>=2.5 px) and sparse dashed construction guides in bone white (#EAE6DF), highlighting one active routing switch gate in matte safety amber (#D97724). Flat ambient lighting, zero gradients, zero glow, zero translucency. No text, no letters, no numbers, no labels, no logos, no code windows, no UI chrome, no watermarks.",
      audit: [
        "Stripped 8 banned buzzwords plus fake floating code windows and lens flare.",
        "Bounded matte #121417 frame survives both GitHub light and dark themes cleanly.",
        "Stroke floor (>=2.5 px) prevents aliasing across desktop and mobile README columns.",
        "Zero-text clause enforced; pair with a static self-contained SVG title lockup."
      ]
    }
  };

  var demoState = {
    style: "schematic",
    target: "youtube",
    palette: "swiss-blueprint",
    lastCuratedPalette: "swiss-blueprint"
  };

  var customPalette = {
    ground: "#F4F1EA",
    structure: "#14213D",
    accent: "#B83227",
    useAccent: true,
    touched: false
  };

  function normalizeHex(raw, allowShort) {
    if (typeof raw !== "string") {
      return null;
    }
    var cleaned = raw.trim().replace(/^#/, "");
    if (allowShort && /^[0-9A-Fa-f]{3}$/.test(cleaned)) {
      cleaned =
        cleaned[0] + cleaned[0] +
        cleaned[1] + cleaned[1] +
        cleaned[2] + cleaned[2];
    }
    if (!/^[0-9A-Fa-f]{6}$/.test(cleaned)) {
      return null;
    }
    return "#" + cleaned.toUpperCase();
  }

  function hexToRgb(hex) {
    var norm = normalizeHex(hex, true) || "#000000";
    return {
      r: parseInt(norm.slice(1, 3), 16),
      g: parseInt(norm.slice(3, 5), 16),
      b: parseInt(norm.slice(5, 7), 16)
    };
  }

  function srgbToLinear(channel) {
    var v = channel / 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  }

  function relativeLuminance(hex) {
    var rgb = hexToRgb(hex);
    return (
      0.2126 * srgbToLinear(rgb.r) +
      0.7152 * srgbToLinear(rgb.g) +
      0.0722 * srgbToLinear(rgb.b)
    );
  }

  function contrastRatio(hexA, hexB) {
    var l1 = relativeLuminance(hexA);
    var l2 = relativeLuminance(hexB);
    var hi = Math.max(l1, l2);
    var lo = Math.min(l1, l2);
    return (hi + 0.05) / (lo + 0.05);
  }

  function isHarshNeon(hex) {
    var rgb = hexToRgb(hex);
    var r = rgb.r / 255;
    var g = rgb.g / 255;
    var b = rgb.b / 255;
    var max = Math.max(r, g, b);
    var min = Math.min(r, g, b);
    var l = (max + min) / 2;
    var delta = max - min;
    var s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
    return s >= 0.92 && l >= 0.42 && l <= 0.58;
  }

  function getActivePalette() {
    if (demoState.palette === "custom") {
      var activeAccent = customPalette.useAccent
        ? customPalette.accent
        : customPalette.structure;
      var activeColors = customPalette.useAccent
        ? [customPalette.ground, customPalette.structure, customPalette.accent]
        : [customPalette.ground, customPalette.structure];
      return {
        name: customPalette.useAccent
          ? "Custom Palette (3-Color)"
          : "Custom Palette (2-Color)",
        ground: customPalette.ground,
        structure: customPalette.structure,
        accent: activeAccent,
        colors: activeColors,
        isCustom: true
      };
    }
    return PALETTES[demoState.palette];
  }

  function seedCustomFromCurated(slug) {
    var pal = PALETTES[slug] || PALETTES["swiss-blueprint"];
    customPalette.ground = pal.ground;
    customPalette.structure = pal.structure;
    customPalette.accent = pal.accent;
    customPalette.useAccent = pal.colors.length === 3;
  }

  function appendContrastLine(container, text) {
    var p = document.createElement("p");
    p.className = "custom-contrast-line";
    p.textContent = text;
    container.appendChild(p);
  }

  function syncCustomPaletteUi(forceHexInputs) {
    var panel = document.getElementById("demo-custom-palette");
    var triggerBtn = document.getElementById("custom-palette-btn");
    var isCustom = demoState.palette === "custom";
    if (panel) {
      panel.hidden = !isCustom;
    }
    if (triggerBtn) {
      triggerBtn.setAttribute("aria-expanded", isCustom ? "true" : "false");
    }

    var dotGround = document.getElementById("custom-dot-ground");
    var dotStructure = document.getElementById("custom-dot-structure");
    var dotAccent = document.getElementById("custom-dot-accent");
    if (dotGround) {
      dotGround.style.backgroundColor = customPalette.ground;
    }
    if (dotStructure) {
      dotStructure.style.backgroundColor = customPalette.structure;
    }
    if (dotAccent) {
      dotAccent.style.backgroundColor = customPalette.accent;
      dotAccent.hidden = !customPalette.useAccent;
    }

    var pairs = [
      { role: "ground", picker: "custom-ground-picker", hex: "custom-ground-hex" },
      { role: "structure", picker: "custom-structure-picker", hex: "custom-structure-hex" },
      { role: "accent", picker: "custom-accent-picker", hex: "custom-accent-hex" }
    ];
    pairs.forEach(function (pair) {
      var pickerEl = document.getElementById(pair.picker);
      var hexEl = document.getElementById(pair.hex);
      var value = customPalette[pair.role];
      if (pickerEl) {
        pickerEl.value = value.toLowerCase();
      }
      if (hexEl && (forceHexInputs || hexEl !== document.activeElement)) {
        hexEl.value = value;
        hexEl.removeAttribute("aria-invalid");
      }
    });

    var accentCheck = document.getElementById("custom-accent-enabled");
    var accentRow = document.getElementById("custom-accent-row");
    var accentPicker = document.getElementById("custom-accent-picker");
    var accentHex = document.getElementById("custom-accent-hex");
    if (accentCheck) {
      accentCheck.checked = customPalette.useAccent;
    }
    if (accentRow) {
      accentRow.classList.toggle("is-disabled", !customPalette.useAccent);
    }
    if (accentPicker) {
      accentPicker.disabled = !customPalette.useAccent;
    }
    if (accentHex) {
      accentHex.disabled = !customPalette.useAccent;
    }

    var statusEl = document.getElementById("custom-contrast-status");
    if (!statusEl) {
      return;
    }
    statusEl.textContent = "";

    var structRatio = contrastRatio(customPalette.ground, customPalette.structure);
    var structRating = structRatio >= 7
      ? "WCAG AAA"
      : structRatio >= 4.5
        ? "WCAG AA"
        : "Low contrast < 4.5:1";
    appendContrastLine(
      statusEl,
      "Ground / Structure: " + structRatio.toFixed(1) + ":1 (" + structRating + ")"
    );

    var warn = structRatio < 4.5;
    if (customPalette.useAccent) {
      var accentRatio = contrastRatio(customPalette.ground, customPalette.accent);
      var accentRating = accentRatio >= 4.5
        ? "WCAG AA"
        : accentRatio >= 3.0
          ? "large/graphic >= 3.0:1"
          : "Low contrast < 3.0:1";
      appendContrastLine(
        statusEl,
        "Ground / Accent: " + accentRatio.toFixed(1) + ":1 (" + accentRating + ")"
      );
      if (accentRatio < 3.0) {
        warn = true;
      }
    } else {
      appendContrastLine(
        statusEl,
        "2-color duotone mode active (accent reuses structure)."
      );
    }

    var activeHexes = customPalette.useAccent
      ? [customPalette.ground, customPalette.structure, customPalette.accent]
      : [customPalette.ground, customPalette.structure];
    var neonHexes = activeHexes.filter(isHarshNeon);
    if (neonHexes.length) {
      warn = true;
      appendContrastLine(
        statusEl,
        "Warning: harsh neon hex (" + neonHexes.join(", ") +
        ") degrades under JPEG compression; prefer muted matte ink."
      );
    }
    statusEl.setAttribute("data-level", warn ? "warn" : "pass");
  }

  function svgEl(tag, attrs, text) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        node.setAttribute(key, String(attrs[key]));
      });
    }
    if (typeof text === "string") {
      node.textContent = text;
    }
    return node;
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function lintPromptText(rawText) {
    var stripped = [];
    var cleaned = rawText;

    function stripList(list) {
      list.forEach(function (phrase) {
        var pattern = new RegExp("\\b" + escapeRegExp(phrase) + "\\b", "gi");
        if (pattern.test(cleaned)) {
          stripped.push(phrase);
          cleaned = cleaned.replace(pattern, " ");
        }
      });
    }

    stripList(BANNED_BUZZWORDS);
    stripList(BANNED_TELLS);

    cleaned = cleaned
      .replace(/^(create|make|generate|design)\s+(a|an)\s+/i, "")
      .replace(/[,;:]+(\s*[,;:]+)+/g, ", ")
      .replace(/\s+\./g, ".")
      .replace(/\s{2,}/g, " ")
      .replace(/^[\s,.;:-]+|[\s,.;:-]+$/g, "")
      .replace(/\bwith\s+and\b/gi, " ")
      .replace(/\b(a|an|of|with|and)\s*$/i, "")
      .trim();

    if (!cleaned || cleaned.length < 4) {
      cleaned = "single crisp architectural object representing the core concept";
    }

    return {
      subject: cleaned,
      stripped: stripped
    };
  }

  function wrapHeadlineLines(text, maxChars) {
    var words = text.trim().split(/\s+/).filter(Boolean);
    if (!words.length) {
      return [];
    }
    var lines = [];
    var current = "";
    words.forEach(function (word) {
      if (!current) {
        current = word;
      } else if ((current + " " + word).length <= maxChars) {
        current += " " + word;
      } else if (lines.length < 2) {
        lines.push(current);
        current = word;
      } else {
        current += " " + word;
      }
    });
    if (current) {
      lines.push(current);
    }
    return lines.slice(0, 2);
  }

  function drawStyleArtwork(group, styleKey, pal, cx, cy, scale) {
    group.setAttribute(
      "transform",
      "translate(" + cx + " " + cy + ") scale(" + scale + ")"
    );

    if (styleKey === "schematic") {
      group.appendChild(svgEl("rect", {
        x: -102, y: -96, width: 204, height: 192,
        fill: "none", stroke: pal.structure, "stroke-width": 2.5
      }));
      group.appendChild(svgEl("line", {
        x1: -120, y1: 0, x2: 120, y2: 0,
        stroke: pal.structure, "stroke-width": 1.2, "stroke-dasharray": "5 4", opacity: 0.7
      }));
      group.appendChild(svgEl("line", {
        x1: 0, y1: -114, x2: 0, y2: 114,
        stroke: pal.structure, "stroke-width": 1.2, "stroke-dasharray": "5 4", opacity: 0.7
      }));
      group.appendChild(svgEl("rect", {
        x: -66, y: -62, width: 132, height: 124,
        fill: pal.ground, stroke: pal.structure, "stroke-width": 3
      }));
      group.appendChild(svgEl("rect", {
        x: -44, y: -38, width: 88, height: 22,
        fill: pal.accent
      }));
      group.appendChild(svgEl("line", {
        x1: -44, y1: 4, x2: 44, y2: 4,
        stroke: pal.structure, "stroke-width": 3
      }));
      group.appendChild(svgEl("line", {
        x1: -44, y1: 24, x2: 44, y2: 24,
        stroke: pal.structure, "stroke-width": 3
      }));
      group.appendChild(svgEl("circle", {
        cx: 0, cy: 44, r: 8,
        fill: "none", stroke: pal.structure, "stroke-width": 2.5
      }));
      return;
    }

    if (styleKey === "flat-vector") {
      group.appendChild(svgEl("rect", {
        x: -88, y: -88, width: 118, height: 176,
        fill: pal.structure
      }));
      group.appendChild(svgEl("rect", {
        x: -64, y: -56, width: 70, height: 22,
        fill: pal.ground
      }));
      group.appendChild(svgEl("rect", {
        x: -64, y: -18, width: 70, height: 16,
        fill: pal.accent
      }));
      group.appendChild(svgEl("rect", {
        x: -64, y: 14, width: 70, height: 16,
        fill: pal.ground
      }));
      group.appendChild(svgEl("rect", {
        x: -64, y: 46, width: 42, height: 16,
        fill: pal.ground
      }));
      group.appendChild(svgEl("circle", {
        cx: 56, cy: -34, r: 34,
        fill: pal.accent
      }));
      group.appendChild(svgEl("rect", {
        x: 36, y: 20, width: 48, height: 68,
        fill: pal.structure
      }));
      return;
    }

    if (styleKey === "hand-inked") {
      group.appendChild(svgEl("rect", {
        x: -68, y: -64, width: 132, height: 136,
        fill: pal.accent, opacity: pal.accent === pal.structure ? 0.14 : 0.85,
        transform: "translate(12 10)"
      }));
      group.appendChild(svgEl("path", {
        d: "M-72 -68 L62 -72 L68 68 L-66 72 Z",
        fill: pal.ground, stroke: pal.structure, "stroke-width": 4.2, "stroke-linejoin": "round"
      }));
      var i;
      for (i = -50; i <= 50; i += 14) {
        group.appendChild(svgEl("line", {
          x1: -56, y1: i, x2: 18, y2: i + 10,
          stroke: pal.structure, "stroke-width": 1.8
        }));
      }
      group.appendChild(svgEl("circle", {
        cx: 32, cy: -22, r: 22,
        fill: pal.ground, stroke: pal.structure, "stroke-width": 3.5
      }));
      group.appendChild(svgEl("path", {
        d: "M-42 52 Q2 18 46 48",
        fill: "none", stroke: pal.structure, "stroke-width": 3.2
      }));
      return;
    }

    // badge-icon
    group.appendChild(svgEl("circle", {
      cx: 0, cy: 0, r: 88,
      fill: "none", stroke: pal.structure, "stroke-width": 14
    }));
    group.appendChild(svgEl("rect", {
      x: -44, y: -44, width: 52, height: 52,
      fill: pal.structure
    }));
    group.appendChild(svgEl("rect", {
      x: 10, y: 10, width: 34, height: 34,
      fill: pal.accent
    }));
  }

  function buildDemoSvg(showZones, includeGuides) {
    var tgt = TARGETS[demoState.target];
    var pal = getActivePalette();
    var headline = document.getElementById("demo-headline").value.trim();

    var svg = svgEl("svg", {
      xmlns: SVG_NS,
      viewBox: "0 0 " + tgt.w + " " + tgt.h,
      width: tgt.w,
      height: tgt.h,
      role: "img",
      "aria-label": "howldesign preview for " + demoState.target + " in " + demoState.style + " style"
    });

    svg.appendChild(svgEl("rect", {
      x: 0, y: 0, width: tgt.w, height: tgt.h, fill: pal.ground
    }));

    if (demoState.target === "github-readme") {
      svg.appendChild(svgEl("rect", {
        x: 10, y: 10, width: tgt.w - 20, height: tgt.h - 20,
        fill: "none", stroke: pal.structure, "stroke-width": 2.5
      }));
    }

    if (demoState.style === "schematic") {
      var gridStep = 32;
      var gx;
      var gy;
      var gridGroup = svgEl("g", { opacity: 0.14 });
      for (gx = gridStep; gx < tgt.w; gx += gridStep) {
        gridGroup.appendChild(svgEl("line", {
          x1: gx, y1: 0, x2: gx, y2: tgt.h,
          stroke: pal.structure, "stroke-width": 1
        }));
      }
      for (gy = gridStep; gy < tgt.h; gy += gridStep) {
        gridGroup.appendChild(svgEl("line", {
          x1: 0, y1: gy, x2: tgt.w, y2: gy,
          stroke: pal.structure, "stroke-width": 1
        }));
      }
      svg.appendChild(gridGroup);
    }

    var artGroup = svgEl("g", { "data-layer": "artwork" });
    drawStyleArtwork(
      artGroup,
      demoState.style,
      pal,
      tgt.subject.cx,
      tgt.subject.cy,
      tgt.subject.scale
    );
    svg.appendChild(artGroup);

    // Typography overlay lives cleanly outside raster artwork in reserved space
    if (headline && demoState.style !== "badge-icon") {
      var overlay = tgt.overlay;
      var overlayGroup = svgEl("g", { "data-layer": "overlay" });
      overlayGroup.appendChild(svgEl("rect", {
        x: overlay.x, y: overlay.y - 42, width: 34, height: 4, fill: pal.accent
      }));
      overlayGroup.appendChild(svgEl("text", {
        x: overlay.x,
        y: overlay.y - 50,
        fill: pal.structure,
        "font-family": "IBM Plex Mono, ui-monospace, monospace",
        "font-size": 12,
        "font-weight": 700,
        "letter-spacing": "2"
      }, demoState.target.toUpperCase()));

      var lines = wrapHeadlineLines(headline, overlay.maxChars);
      var textNode = svgEl("text", {
        x: overlay.x,
        y: overlay.y,
        fill: pal.structure,
        "font-family": "IBM Plex Sans, Helvetica Neue, Arial, sans-serif",
        "font-size": overlay.size,
        "font-weight": 700,
        "letter-spacing": "-0.8"
      });
      lines.forEach(function (line, idx) {
        var tspan = svgEl("tspan", {
          x: overlay.x,
          dy: idx === 0 ? 0 : Math.round(overlay.size * 1.1)
        }, line);
        textNode.appendChild(tspan);
      });
      overlayGroup.appendChild(textNode);
      svg.appendChild(overlayGroup);
    }

    if (includeGuides && showZones) {
      var zoneGroup = svgEl("g", { "data-layer": "safezones" });
      tgt.zones.forEach(function (z) {
        zoneGroup.appendChild(svgEl("rect", {
          x: z.x,
          y: z.y,
          width: z.w,
          height: z.h,
          fill: z.outlineOnly ? "none" : "rgba(184, 50, 39, 0.16)",
          stroke: "#B83227",
          "stroke-width": 2,
          "stroke-dasharray": "6 4"
        }));
        if (z.label) {
          zoneGroup.appendChild(svgEl("text", {
            x: z.x + 8,
            y: z.y + 18,
            fill: "#B83227",
            "font-family": "IBM Plex Mono, ui-monospace, monospace",
            "font-size": 11,
            "font-weight": 700
          }, z.label));
        }
      });
      svg.appendChild(zoneGroup);
    }

    return svg;
  }

  function renderDemo() {
    var host = document.getElementById("demo-svg-host");
    if (!host) {
      return;
    }

    var styleObj = STYLES[demoState.style];
    var palObj = getActivePalette();
    var tgtObj = TARGETS[demoState.target];
    var rawText = document.getElementById("demo-input").value;
    var showZones = document.getElementById("demo-safezones").checked;
    var linted = lintPromptText(rawText);

    document.getElementById("demo-preview-meta").textContent =
      demoState.style + " \u00B7 " + tgtObj.ratio + " (" + tgtObj.res + ")";
    document.getElementById("demo-neg-note").textContent = tgtObj.safeNote;

    host.textContent = "";
    host.appendChild(buildDemoSvg(showZones, true));

    document.getElementById("demo-spec-summary").textContent =
      styleObj.label + " / " + demoState.target + " (" + tgtObj.ratio + ", " + tgtObj.res + ")";
    document.getElementById("demo-neg-space").textContent =
      "Reserved Negative Space: " + tgtObj.negSpace;

    var swatchesEl = document.getElementById("demo-spec-swatches");
    swatchesEl.textContent = "";
    palObj.colors.forEach(function (hex) {
      var chip = document.createElement("span");
      chip.className = "swatch-chip";
      var dot = document.createElement("span");
      dot.className = "swatch-dot";
      dot.style.backgroundColor = hex;
      chip.appendChild(dot);
      chip.appendChild(document.createTextNode(hex));
      swatchesEl.appendChild(chip);
    });

    var paletteSentence = palObj.colors.length === 2
      ? "strict 2-color palette (" + palObj.ground + " ground, " + palObj.structure + " structure)"
      : "strict 3-color palette (" + palObj.ground + " ground, " + palObj.structure + " structure, " + palObj.accent + " accent)";

    var builtPrompt =
      styleObj.opening + " in a " + tgtObj.ratio + " composition (" + tgtObj.res + ") with a " +
      styleObj.finish + " and " + paletteSentence + ". Focal subject: " + linted.subject + ". " +
      "Craft rules: " + styleObj.craft + ". Safe zone: " + tgtObj.negSpace + " " +
      "No text, no letters, no numbers, no labels, no logos, no UI chrome, no watermarks.";

    document.getElementById("demo-linted-prompt").textContent = builtPrompt;

    var badge = document.getElementById("demo-audit-badge");
    badge.textContent = linted.stripped.length
      ? linted.stripped.length + " slop tokens stripped"
      : "0 slop tokens detected";

    var auditItems = [
      linted.stripped.length
        ? "Stripped: " + linted.stripped.join(", ") + "."
        : "No banned buzzwords or visual tells found in input.",
      "Zero-text exclusion clause appended automatically.",
      "Safe-zone protected: " + tgtObj.negSpace,
      "Palette locked to " + palObj.name + " (" + palObj.colors.join(", ") + ")."
    ];
    if (palObj.isCustom) {
      var structRatio = contrastRatio(palObj.ground, palObj.structure);
      if (structRatio >= 4.5) {
        auditItems.push(
          "Custom palette WCAG contrast verified: Ground/Structure " +
          structRatio.toFixed(1) + ":1 (AA pass)."
        );
      } else {
        auditItems.push(
          "Contrast warning: Ground/Structure is " +
          structRatio.toFixed(1) + ":1 (< 4.5:1 WCAG AA)."
        );
      }
      var neonHits = palObj.colors.filter(isHarshNeon);
      if (neonHits.length) {
        auditItems.push(
          "Neon guardrail warning: " + neonHits.join(", ") +
          " may halo or clip under JPEG compression."
        );
      }
    }
    renderList(document.getElementById("demo-audit-list"), auditItems);

    var serializer = new XMLSerializer();
    var cleanSvgMarkup = serializer.serializeToString(buildDemoSvg(false, false));
    document.getElementById("demo-svg-code").textContent = cleanSvgMarkup;
  }

  function execCommandCopy(text) {
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      area.style.top = "0";
      area.style.fontSize = "16px";
      document.body.appendChild(area);
      try {
        area.focus({ preventScroll: true });
      } catch (focusErr) {
        area.focus();
      }
      area.select();
      if (area.setSelectionRange) {
        area.setSelectionRange(0, text.length);
      }
      try {
        var ok = document.execCommand("copy");
        document.body.removeChild(area);
        if (ok) {
          resolve();
        } else {
          reject(new Error("Clipboard copy command returned false."));
        }
      } catch (err) {
        document.body.removeChild(area);
        reject(err);
      }
    });
  }

  function writeClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        return execCommandCopy(text);
      });
    }
    return execCommandCopy(text);
  }

  function flashButton(btn, temporaryText, originalText) {
    btn.textContent = temporaryText;
    btn.setAttribute("data-copied", "true");
    if (btn._resetTimer) {
      window.clearTimeout(btn._resetTimer);
    }
    btn._resetTimer = window.setTimeout(function () {
      btn.textContent = originalText;
      btn.removeAttribute("data-copied");
      btn._resetTimer = null;
    }, 2500);
  }

  function fetchAssetText(assetPath) {
    if (assetCache.has(assetPath)) {
      return Promise.resolve(assetCache.get(assetPath));
    }
    if (assetInflight.has(assetPath)) {
      return assetInflight.get(assetPath);
    }
    var req = fetch(assetPath, { cache: "no-store" })
      .then(function (response) {
        if (!response.ok) {
          throw new Error("HTTP " + response.status + " fetching " + assetPath);
        }
        return response.text();
      })
      .then(function (text) {
        assetCache.set(assetPath, text);
        assetInflight.delete(assetPath);
        return text;
      })
      .catch(function (err) {
        assetInflight.delete(assetPath);
        throw err;
      });
    assetInflight.set(assetPath, req);
    return req;
  }

  function preloadAssets() {
    if (typeof fetch !== "function") {
      return;
    }
    [
      "./assets/howldesign-portable.md",
      "./assets/howldesign-compact.md"
    ].forEach(function (path) {
      fetchAssetText(path).catch(function () {
        // Ignore background preload failures (for example offline file:// opens).
      });
    });
  }

  function copyAssetWithGesture(assetPath) {
    if (assetCache.has(assetPath)) {
      var cached = assetCache.get(assetPath);
      return writeClipboard(cached).then(function () {
        return cached.length;
      });
    }
    if (
      navigator.clipboard &&
      navigator.clipboard.write &&
      typeof ClipboardItem !== "undefined" &&
      window.isSecureContext
    ) {
      var resolvedLength = 0;
      var textPromise = fetchAssetText(assetPath).then(function (text) {
        resolvedLength = text.length;
        return new Blob([text], { type: "text/plain" });
      });
      var item = new ClipboardItem({ "text/plain": textPromise });
      return navigator.clipboard.write([item])
        .then(function () {
          return resolvedLength;
        })
        .catch(function () {
          return fetchAssetText(assetPath).then(function (text) {
            return writeClipboard(text).then(function () {
              return text.length;
            });
          });
        });
    }
    return fetchAssetText(assetPath).then(function (text) {
      return writeClipboard(text).then(function () {
        return text.length;
      });
    });
  }

  function setStatus(statusEl, message, isError) {
    if (!statusEl) {
      return;
    }
    statusEl.textContent = message;
    statusEl.style.borderColor = isError ? "#B83227" : "#14213D";
    statusEl.style.color = isError ? "#93251C" : "#14213D";
  }

  function initBundleCopyButtons() {
    var statusEl = document.getElementById("copy-status");
    var buttons = document.querySelectorAll("[data-asset]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var assetPath = btn.dataset.asset;
        var originalLabel = btn.dataset.label || btn.textContent.trim();
        btn.disabled = true;
        copyAssetWithGesture(assetPath)
          .then(function (charCount) {
            var count = charCount.toLocaleString();
            flashButton(btn, "Copied (" + count + " chars)", originalLabel);
            setStatus(
              statusEl,
              "Copied " + count + " characters from " + assetPath + " to clipboard.",
              false
            );
          })
          .catch(function (err) {
            setStatus(
              statusEl,
              "Could not copy automatically (" + err.message + "). Use Download .md instead.",
              true
            );
          })
          .finally(function () {
            btn.disabled = false;
          });
      });
    });
  }

  function initMiniCopyButtons() {
    var buttons = document.querySelectorAll(".mini-copy-btn[data-copy-text]");
    buttons.forEach(function (btn) {
      var original = btn.textContent.trim();
      btn.addEventListener("click", function () {
        writeClipboard(btn.dataset.copyText).then(function () {
          flashButton(btn, "Copied", original);
        }).catch(function () {
          flashButton(btn, "Failed", original);
        });
      });
    });
  }

  function initTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
    if (!tabs.length) {
      return;
    }

    function activateTab(selectedTab, moveFocus) {
      tabs.forEach(function (tab) {
        var isSelected = tab === selectedTab;
        var panelId = tab.getAttribute("aria-controls");
        var panel = document.getElementById(panelId);
        tab.setAttribute("aria-selected", isSelected ? "true" : "false");
        tab.setAttribute("tabindex", isSelected ? "0" : "-1");
        if (panel) {
          panel.hidden = !isSelected;
        }
      });
      if (moveFocus) {
        selectedTab.focus();
      }
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        activateTab(tab, false);
      });
      tab.addEventListener("keydown", function (event) {
        var targetIndex = -1;
        if (event.key === "ArrowRight") {
          targetIndex = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft") {
          targetIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          targetIndex = 0;
        } else if (event.key === "End") {
          targetIndex = tabs.length - 1;
        }
        if (targetIndex !== -1) {
          event.preventDefault();
          activateTab(tabs[targetIndex], true);
        }
      });
    });
  }

  function renderList(listEl, items) {
    listEl.textContent = "";
    items.forEach(function (text) {
      var li = document.createElement("li");
      li.textContent = text;
      listEl.appendChild(li);
    });
  }

  function renderScenario(key) {
    var scenario = SCENARIOS[key];
    if (!scenario) {
      return;
    }

    var beforeMeta = document.getElementById("before-meta");
    var beforePrompt = document.getElementById("before-prompt");
    var beforeIssues = document.getElementById("before-issues");
    var afterSpec = document.getElementById("after-spec");
    var afterSwatches = document.getElementById("after-swatches");
    var afterPrompt = document.getElementById("after-prompt");
    var afterAudit = document.getElementById("after-audit");

    beforeMeta.textContent = scenario.meta;
    beforePrompt.textContent = "";
    scenario.segments.forEach(function (segment) {
      if (typeof segment === "string") {
        beforePrompt.appendChild(document.createTextNode(segment));
      } else {
        var span = document.createElement("span");
        span.className = "slop-token";
        span.textContent = segment.slop;
        beforePrompt.appendChild(span);
      }
    });
    renderList(beforeIssues, scenario.issues);

    afterSpec.textContent = scenario.spec;
    afterSwatches.textContent = "";
    scenario.palette.forEach(function (hex) {
      var chip = document.createElement("span");
      chip.className = "swatch-chip";
      var dot = document.createElement("span");
      dot.className = "swatch-dot";
      dot.style.backgroundColor = hex;
      chip.appendChild(dot);
      chip.appendChild(document.createTextNode(hex));
      afterSwatches.appendChild(chip);
    });

    afterPrompt.textContent = scenario.afterPrompt;
    renderList(afterAudit, scenario.audit);
  }

  function syncPressedButtons(selector, attr, activeValue) {
    document.querySelectorAll(selector).forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute(attr) === activeValue ? "true" : "false");
    });
  }

  function initDemoStudio() {
    var styleBtns = document.querySelectorAll("[data-demo-style]");
    var paletteBtns = document.querySelectorAll("[data-demo-palette]");
    var presetBtns = document.querySelectorAll("[data-demo-preset]");
    var targetSelect = document.getElementById("demo-target-select");
    var rawInput = document.getElementById("demo-input");
    var headlineInput = document.getElementById("demo-headline");
    var safezoneCheck = document.getElementById("demo-safezones");

    if (!targetSelect || !rawInput) {
      return;
    }

    styleBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        demoState.style = btn.dataset.demoStyle;
        syncPressedButtons("[data-demo-style]", "data-demo-style", demoState.style);
        renderDemo();
      });
    });

    paletteBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var slug = btn.dataset.demoPalette;
        if (slug === "custom") {
          if (!customPalette.touched) {
            seedCustomFromCurated(demoState.lastCuratedPalette);
          }
          demoState.palette = "custom";
          syncPressedButtons("[data-demo-palette]", "data-demo-palette", "custom");
          syncCustomPaletteUi(true);
          renderDemo();
          return;
        }
        demoState.lastCuratedPalette = slug;
        demoState.palette = slug;
        syncPressedButtons("[data-demo-palette]", "data-demo-palette", demoState.palette);
        syncCustomPaletteUi(false);
        renderDemo();
      });
    });

    [
      { role: "ground", picker: "custom-ground-picker", hex: "custom-ground-hex" },
      { role: "structure", picker: "custom-structure-picker", hex: "custom-structure-hex" },
      { role: "accent", picker: "custom-accent-picker", hex: "custom-accent-hex" }
    ].forEach(function (entry) {
      var pickerEl = document.getElementById(entry.picker);
      var hexEl = document.getElementById(entry.hex);
      if (pickerEl) {
        pickerEl.addEventListener("input", function () {
          var normalized = normalizeHex(pickerEl.value, false);
          if (!normalized) {
            return;
          }
          customPalette[entry.role] = normalized;
          customPalette.touched = true;
          if (hexEl) {
            hexEl.value = normalized;
            hexEl.removeAttribute("aria-invalid");
          }
          syncCustomPaletteUi(false);
          renderDemo();
        });
      }
      if (hexEl) {
        hexEl.addEventListener("input", function () {
          var normalized = normalizeHex(hexEl.value, false);
          if (!normalized) {
            hexEl.setAttribute("aria-invalid", "true");
            return;
          }
          hexEl.removeAttribute("aria-invalid");
          customPalette[entry.role] = normalized;
          customPalette.touched = true;
          if (pickerEl) {
            pickerEl.value = normalized.toLowerCase();
          }
          syncCustomPaletteUi(false);
          renderDemo();
        });
        hexEl.addEventListener("blur", function () {
          var normalized = normalizeHex(hexEl.value, true);
          if (normalized) {
            customPalette[entry.role] = normalized;
            customPalette.touched = true;
          }
          hexEl.value = customPalette[entry.role];
          hexEl.removeAttribute("aria-invalid");
          syncCustomPaletteUi(true);
          renderDemo();
        });
      }
    });

    var accentToggle = document.getElementById("custom-accent-enabled");
    if (accentToggle) {
      accentToggle.addEventListener("change", function () {
        customPalette.useAccent = accentToggle.checked;
        customPalette.touched = true;
        syncCustomPaletteUi(false);
        renderDemo();
      });
    }

    var swapBtn = document.getElementById("custom-swap-btn");
    if (swapBtn) {
      swapBtn.addEventListener("click", function () {
        var prevGround = customPalette.ground;
        customPalette.ground = customPalette.structure;
        customPalette.structure = prevGround;
        customPalette.touched = true;
        syncCustomPaletteUi(true);
        renderDemo();
      });
    }

    var seedBtn = document.getElementById("custom-seed-btn");
    if (seedBtn) {
      seedBtn.addEventListener("click", function () {
        seedCustomFromCurated(demoState.lastCuratedPalette);
        customPalette.touched = false;
        syncCustomPaletteUi(true);
        renderDemo();
      });
    }

    var copyHexBtn = document.getElementById("custom-copy-hex-btn");
    if (copyHexBtn) {
      copyHexBtn.addEventListener("click", function () {
        var summary = customPalette.useAccent
          ? "Ground: " + customPalette.ground +
            " | Structure: " + customPalette.structure +
            " | Accent: " + customPalette.accent
          : "Ground: " + customPalette.ground +
            " | Structure: " + customPalette.structure;
        writeClipboard(summary).then(function () {
          flashButton(copyHexBtn, "Copied", "Copy Hexes");
        }).catch(function () {
          flashButton(copyHexBtn, "Failed", "Copy Hexes");
        });
      });
    }

    presetBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var preset = DEMO_PRESETS[btn.dataset.demoPreset];
        if (!preset) {
          return;
        }
        demoState.style = preset.style;
        demoState.target = preset.target;
        demoState.palette = preset.palette;
        demoState.lastCuratedPalette = preset.palette;
        targetSelect.value = preset.target;
        rawInput.value = preset.raw;
        headlineInput.value = preset.headline;
        syncPressedButtons("[data-demo-style]", "data-demo-style", demoState.style);
        syncPressedButtons("[data-demo-palette]", "data-demo-palette", demoState.palette);
        syncCustomPaletteUi(false);
        renderDemo();
      });
    });

    targetSelect.addEventListener("change", function () {
      demoState.target = targetSelect.value;
      renderDemo();
    });
    rawInput.addEventListener("input", renderDemo);
    headlineInput.addEventListener("input", renderDemo);
    safezoneCheck.addEventListener("change", renderDemo);

    var copyPromptBtn = document.getElementById("copy-demo-prompt-btn");
    if (copyPromptBtn) {
      copyPromptBtn.addEventListener("click", function () {
        var text = document.getElementById("demo-linted-prompt").textContent;
        writeClipboard(text).then(function () {
          flashButton(copyPromptBtn, "Copied", "Copy Prompt");
        }).catch(function () {
          flashButton(copyPromptBtn, "Failed", "Copy Prompt");
        });
      });
    }

    var copySvgBtn = document.getElementById("copy-demo-svg-btn");
    if (copySvgBtn) {
      copySvgBtn.addEventListener("click", function () {
        var text = document.getElementById("demo-svg-code").textContent;
        writeClipboard(text).then(function () {
          flashButton(copySvgBtn, "Copied", "Copy SVG");
        }).catch(function () {
          flashButton(copySvgBtn, "Failed", "Copy SVG");
        });
      });
    }

    syncCustomPaletteUi(true);
    renderDemo();
  }

  function initScenarios() {
    var targetCopyBtns = document.querySelectorAll(".mini-copy-btn[data-copy-target]");
    targetCopyBtns.forEach(function (btn) {
      var original = btn.textContent.trim();
      btn.addEventListener("click", function () {
        var el = document.getElementById(btn.dataset.copyTarget);
        if (!el) {
          return;
        }
        writeClipboard(el.textContent).then(function () {
          flashButton(btn, "Copied", original);
        }).catch(function () {
          flashButton(btn, "Failed", original);
        });
      });
    });

    var scenarioBtns = Array.prototype.slice.call(document.querySelectorAll(".scenario-btn"));
    if (!scenarioBtns.length) {
      return;
    }
    scenarioBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var selected = btn.dataset.scenario;
        scenarioBtns.forEach(function (other) {
          other.setAttribute("aria-pressed", other === btn ? "true" : "false");
        });
        renderScenario(selected);
      });
    });

    var copyAfterBtn = document.getElementById("copy-after-btn");
    if (copyAfterBtn) {
      copyAfterBtn.addEventListener("click", function () {
        var promptText = document.getElementById("after-prompt").textContent;
        writeClipboard(promptText).then(function () {
          flashButton(copyAfterBtn, "Copied", "Copy Prompt");
        }).catch(function () {
          flashButton(copyAfterBtn, "Failed", "Copy Prompt");
        });
      });
    }

    renderScenario("youtube");
  }

  initDemoStudio();
  initBundleCopyButtons();
  initMiniCopyButtons();
  initTabs();
  initScenarios();
  preloadAssets();
}());
