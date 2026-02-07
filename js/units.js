document.addEventListener("DOMContentLoaded", () => {
  // Initialize Icons
  lucide.createIcons();

  // DOM Elements
  const pxInput = document.getElementById("px-input");
  const remInput = document.getElementById("rem-input");
  const baseSizeInput = document.getElementById("base-size");

  // Animations
  gsap.from(".unit-row", {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
  });

  gsap.from(".blackhole", {
    scale: 0.8,
    opacity: 0,
    duration: 2,
    ease: "power2.out",
  });

  // Conversion Logic
  function getBaseSize() {
    return parseFloat(baseSizeInput.value) || 16;
  }

  function convertPxToRem(px) {
    const base = getBaseSize();
    return (px / base).toFixed(4).replace(/\.?0+$/, "");
  }

  function convertRemToPx(rem) {
    const base = getBaseSize();
    return (rem * base).toFixed(2).replace(/\.?0+$/, "");
  }

  // Event Listeners
  pxInput.addEventListener("input", () => {
    const px = parseFloat(pxInput.value);
    if (!isNaN(px)) {
      remInput.value = convertPxToRem(px);
    } else {
      remInput.value = "";
    }
  });

  remInput.addEventListener("input", () => {
    const rem = parseFloat(remInput.value);
    if (!isNaN(rem)) {
      pxInput.value = convertRemToPx(rem);
    } else {
      pxInput.value = "";
    }
  });

  baseSizeInput.addEventListener("input", () => {
    // Trigger update based on last edited field (or default to PX)
    // For simplicity, just update REM from PX
    const px = parseFloat(pxInput.value);
    if (!isNaN(px)) {
      remInput.value = convertPxToRem(px);
    }
  });
});
