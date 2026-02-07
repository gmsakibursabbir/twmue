document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();

  const preview = document.getElementById("gradient-preview");
  const typeSelect = document.getElementById("gradient-type");
  const angleSlider = document.getElementById("gradient-angle");
  const angleValue = document.getElementById("angle-value");
  const angleControl = document.getElementById("angle-control");
  const color1 = document.getElementById("color1");
  const color2 = document.getElementById("color2");
  const color3 = document.getElementById("color3");
  const useColor3 = document.getElementById("use-color3");
  const output = document.getElementById("gradient-output");
  const copyBtn = document.getElementById("copy-gradient");

  // Animations
  gsap.from(".panel", { y: 20, opacity: 0, duration: 0.6, ease: "power2.out" });

  function updateGradient() {
    const type = typeSelect.value;
    const angle = angleSlider.value;
    const c1 = color1.value;
    const c2 = color2.value;
    const c3 = useColor3.checked ? color3.value : null;

    let gradient;

    if (type === "linear") {
      gradient = c3
        ? `linear-gradient(${angle}deg, ${c1}, ${c2}, ${c3})`
        : `linear-gradient(${angle}deg, ${c1}, ${c2})`;
      angleControl.style.display = "flex";
    } else if (type === "radial") {
      gradient = c3
        ? `radial-gradient(circle, ${c1}, ${c2}, ${c3})`
        : `radial-gradient(circle, ${c1}, ${c2})`;
      angleControl.style.display = "none";
    } else if (type === "conic") {
      gradient = c3
        ? `conic-gradient(from ${angle}deg, ${c1}, ${c2}, ${c3})`
        : `conic-gradient(from ${angle}deg, ${c1}, ${c2})`;
      angleControl.style.display = "flex";
    }

    preview.style.background = gradient;
    output.value = `background: ${gradient};`;
  }

  // Event Listeners
  typeSelect.addEventListener("change", updateGradient);
  angleSlider.addEventListener("input", () => {
    angleValue.textContent = `${angleSlider.value}°`;
    updateGradient();
  });
  color1.addEventListener("input", updateGradient);
  color2.addEventListener("input", updateGradient);
  color3.addEventListener("input", updateGradient);
  useColor3.addEventListener("change", updateGradient);

  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(output.value).then(() => {
      copyBtn.style.color = "var(--success)";
      setTimeout(() => (copyBtn.style.color = ""), 1000);
    });
  });

  // Initialize
  updateGradient();
});
