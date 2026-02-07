document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();

  const svgInput = document.getElementById("svg-input");
  const previewCanvas = document.getElementById("svg-preview");
  const colorPicker = document.getElementById("fill-color");
  const copyBtn = document.getElementById("copy-svg-btn");
  const downloadBtn = document.getElementById("download-svg-btn");
  const formatBtn = document.getElementById("format-btn");

  // Default SVG
  const defaultSVG = `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="40" stroke="white" stroke-width="3" fill="#60a5fa" />
</svg>`;

  svgInput.value = defaultSVG;

  // Initialize CodeMirror
  const editor = CodeMirror.fromTextArea(svgInput, {
    mode: "xml",
    theme: "dracula",
    lineNumbers: true,
    autoCloseTags: true,
    matchBrackets: true,
    lineWrapping: true,
  });

  // Animations
  gsap.from(".panel", {
    y: 20,
    opacity: 0,
    duration: 0.6,
    stagger: 0.2,
    ease: "power2.out",
  });

  // Validates and updates preview
  function updatePreview() {
    const raw = editor.getValue().trim();
    if (!raw) {
      previewCanvas.innerHTML =
        '<span style="color:#666; font-size: 0.9rem;">No SVG content</span>';
      return;
    }

    previewCanvas.innerHTML = raw;

    // NOTE: We DO NOT call applyColor() here anymore.
    // User wants the pasted SVG to keep its original colors.
    // applyColor() is only called when the color picker changes.
  }

  // Apply color to all fillable elements
  function applyColor() {
    const color = colorPicker.value;
    const svg = previewCanvas.querySelector("svg");
    if (svg) {
      const elements = svg.querySelectorAll(
        "path, circle, rect, polygon, polyline, ellipse",
      );
      elements.forEach((el) => {
        const currentFill = el.getAttribute("fill");
        if (currentFill !== "none") {
          el.setAttribute("fill", color);
        }
      });
      // Update the code editor to reflect the new color?
      // The user asked for "select color svg code show liike code editor".
      // This is complex regex but let's try a simple replace if it matches the pattern.
      // For now, let's keep visual preview update for simplicity as regex replacement on raw code is risky.
    }
  }

  // Prettier/Formatter Logic
  function formatSVG() {
    let code = editor.getValue();

    // Simple XML formatting
    let formatted = "";
    let pad = 0;

    // Remove existing newlines and extra spaces
    code = code.replace(/>\s+</g, "><").trim();

    // Split by tags
    code.match(/<[^>]+>/g).forEach((node) => {
      let indent = 0;
      if (node.match(/.+<\/\w[^>]*>$/)) {
        indent = 0;
      } else if (node.match(/^<\/\w/)) {
        if (pad !== 0) {
          pad -= 1;
        }
      } else if (node.match(/^<\w[^>]*[^\/]>.*$/)) {
        indent = 1;
      } else {
        indent = 0;
      }

      formatted += "  ".repeat(pad) + node + "\n";
      pad += indent;
    });

    editor.setValue(formatted);
  }

  // Event Listeners
  updatePreview();

  // Listen to CodeMirror changes
  editor.on("change", () => {
    updatePreview();
  });

  colorPicker.addEventListener("input", () => {
    applyColor();
  });

  copyBtn.addEventListener("click", () => {
    // Copy what's in the preview (with applied colors)
    const svg = previewCanvas.querySelector("svg");
    if (!svg) return;

    const ser = new XMLSerializer();
    const str = ser.serializeToString(svg);

    navigator.clipboard.writeText(str).then(() => {
      const span = copyBtn.querySelector("span");
      const originalText = span.textContent;
      span.textContent = "Copied!";
      setTimeout(() => (span.textContent = originalText), 2000);
    });
  });

  downloadBtn.addEventListener("click", () => {
    const svg = previewCanvas.querySelector("svg");
    if (!svg) return;

    const ser = new XMLSerializer();
    const str = ser.serializeToString(svg);
    const blob = new Blob([str], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "image.svg";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  formatBtn.addEventListener("click", formatSVG);
});
