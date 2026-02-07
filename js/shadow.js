document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();

  const preview = document.getElementById("shadow-preview");
  const offsetX = document.getElementById("offset-x");
  const offsetY = document.getElementById("offset-y");
  const blur = document.getElementById("blur");
  const spread = document.getElementById("spread");
  const shadowColor = document.getElementById("shadow-color");
  const opacity = document.getElementById("opacity");
  const inset = document.getElementById("inset");
  const output = document.getElementById("shadow-output");
  const copyBtn = document.getElementById("copy-shadow");

  // Value displays
  const offsetXVal = document.getElementById("offset-x-val");
  const offsetYVal = document.getElementById("offset-y-val");
  const blurVal = document.getElementById("blur-val");
  const spreadVal = document.getElementById("spread-val");
  const opacityVal = document.getElementById("opacity-val");

  // Animations
  gsap.from(".panel", { y: 20, opacity: 0, duration: 0.6, ease: "power2.out" });

  function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function updateShadow() {
    const x = offsetX.value;
    const y = offsetY.value;
    const b = blur.value;
    const s = spread.value;
    const color = hexToRgba(shadowColor.value, opacity.value / 100);
    const insetVal = inset.checked ? "inset " : "";

    const shadow = `${insetVal}${x}px ${y}px ${b}px ${s}px ${color}`;

    preview.style.boxShadow = shadow;
    output.value = `box-shadow: ${shadow};`;

    // Update labels
    offsetXVal.textContent = `${x}px`;
    offsetYVal.textContent = `${y}px`;
    blurVal.textContent = `${b}px`;
    spreadVal.textContent = `${s}px`;
    opacityVal.textContent = `${opacity.value}%`;
  }

  // Event Listeners
  [offsetX, offsetY, blur, spread, shadowColor, opacity, inset].forEach(
    (el) => {
      el.addEventListener("input", updateShadow);
    },
  );

  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(output.value).then(() => {
      copyBtn.style.color = "var(--success)";
      setTimeout(() => (copyBtn.style.color = ""), 1000);
    });
  });

  // Initialize
  updateShadow();
});
