"use strict";

(function () {
  var assetCache = new Map();

  var SCENARIOS = {
    youtube: {
      meta: "10 banned tokens stripped",
      segments: [
        "Create a ",
        { slop: "cinematic" },
        ", ",
        { slop: "hyper-realistic" },
        " ",
        { slop: "8k" },
        " YouTube thumbnail of a ",
        { slop: "glowing neon" },
        " ",
        { slop: "futuristic" },
        " server rack with ",
        { slop: "intricate details" },
        ", ",
        { slop: "volumetric lighting" },
        ", purple and blue gradient background, floating ",
        { slop: "holographic" },
        " graphs, bold red arrow pointing to a warped badge saying \"10X FASTER\", ",
        { slop: "trending on ArtStation" },
        ", ",
        { slop: "masterpiece" },
        "."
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
        "Make a ",
        { slop: "vibrant" },
        " ",
        { slop: "futuristic" },
        " LinkedIn infographic about API reliability with ",
        { slop: "glowing neon" },
        " brains connected to gears, ",
        { slop: "intricate details" },
        ", ",
        { slop: "photorealistic" },
        " ",
        { slop: "glassmorphism" },
        " cards, bold red underlines, and ",
        { slop: "award-winning" },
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
        "Generate an ",
        { slop: "ultra-detailed" },
        " ",
        { slop: "cinematic" },
        " ",
        { slop: "8k" },
        " GitHub README banner with ",
        { slop: "unreal engine" },
        " lighting, floating dark code windows, ",
        { slop: "glowing neon" },
        " cyan streams, ",
        { slop: "lens flare" },
        ", ",
        { slop: "holographic" },
        " terminal text, and ",
        { slop: "masterpiece" },
        " developer vibes."
      ],
      issues: [
        "Floating fake code windows produce unreadable garbled text and screams boilerplate.",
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

  function writeClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      area.style.top = "0";
      document.body.appendChild(area);
      area.focus();
      area.select();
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
    return fetch(assetPath, { cache: "no-store" }).then(function (response) {
      if (!response.ok) {
        throw new Error("HTTP " + response.status + " fetching " + assetPath);
      }
      return response.text().then(function (text) {
        assetCache.set(assetPath, text);
        return text;
      });
    });
  }

  function setStatus(statusEl, message, isError) {
    statusEl.textContent = message;
    statusEl.style.borderColor = isError ? "#B83227" : "#14213D";
    statusEl.style.color = isError ? "#93251C" : "#14213D";
  }

  function initBundleCopyButtons() {
    var statusEl = document.getElementById("copy-status");
    var buttons = document.querySelectorAll("#copy-full-btn, #copy-compact-btn");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var assetPath = btn.dataset.asset;
        var originalLabel = btn.dataset.label || btn.textContent.trim();
        btn.disabled = true;
        fetchAssetText(assetPath)
          .then(function (text) {
            return writeClipboard(text).then(function () {
              var count = text.length.toLocaleString();
              flashButton(btn, "Copied (" + count + " chars)", originalLabel);
              setStatus(
                statusEl,
                "Copied " + count + " characters from " + assetPath + " to clipboard.",
                false
              );
            });
          })
          .catch(function (err) {
            setStatus(
              statusEl,
              "Could not copy automatically (" + err.message + "). Use the Download .md link instead.",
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

  function initScenarios() {
    var scenarioBtns = Array.prototype.slice.call(document.querySelectorAll(".scenario-btn"));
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

  initBundleCopyButtons();
  initMiniCopyButtons();
  initTabs();
  initScenarios();
}());
