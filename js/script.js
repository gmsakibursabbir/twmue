document.addEventListener("DOMContentLoaded", () => {
  // Initialize Icons
  lucide.createIcons();

  // DOM Elements
  const inputArea = document.getElementById("tw-input");
  const outputArea = document.getElementById("css-output");
  const copyBtn = document.getElementById("copy-btn");
  const clearBtn = document.getElementById("clear-btn");
  const statusText = document.getElementById("status-text");
  const copyFeedback = document.getElementById("copy-feedback");

  // Debounce Timer
  let debounceTimer;

  // Initialize GSAP Animations
  const tl = gsap.timeline();

  tl.from("header", {
    y: -30,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
  })
    .from(
      ".panel",
      {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
      },
      "-=0.4",
    )
    .from(
      ".bg-glow",
      {
        scale: 0.8,
        opacity: 0,
        duration: 1.5,
        ease: "power2.out",
      },
      "-=1",
    );

  // Conversion Logic
  function convertTailwindToCSS(twClasses) {
    if (!twClasses.trim()) return "/* CSS will appear here */";

    try {
      // Check for global 'twi' function from the CDN
      if (typeof window.twi === "function") {
        let css = window.twi(twClasses, { minify: false });

        // Convert RGB to Hex for cleaner output
        css = css.replace(
          /rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/g,
          (match, r, g, b) => {
            return (
              "#" +
              (
                (1 << 24) +
                (parseInt(r) << 16) +
                (parseInt(g) << 8) +
                parseInt(b)
              )
                .toString(16)
                .slice(1)
            );
          },
        );

        // Convert RGBA to cleaner format if needed, but usually Hex is preferred

        return css || "/* No valid Tailwind classes found */";
      } else {
        console.error("Library loaded but window.twi is not a function");
        return "/* Error: Converter library issue - Reload page */";
      }
    } catch (error) {
      console.error(error);
      return `/* Error converting classes: ${error.message} */`;
    }
  }

  function showConvertingState() {
    // Show "Converting..." with animated dots
    outputArea.innerHTML =
      '<span class="converting-text">Converting<span class="dot">.</span><span class="dot">.</span><span class="dot">.</span></span>';
    statusText.textContent = "Processing...";

    // Animate dots
    gsap.to(".dot", {
      y: -5,
      stagger: 0.1,
      repeat: -1,
      yoyo: true,
      duration: 0.4,
      ease: "power1.inOut",
    });
  }

  function updateOutput() {
    const input = inputArea.value;

    if (input.trim().length === 0) {
      outputArea.textContent = "/* CSS will appear here */";
      statusText.textContent = "Ready to convert";
      return;
    }

    const css = convertTailwindToCSS(input);
    outputArea.textContent = css;
    statusText.textContent = "Converted successfully";

    // precise syntax highlighting or formatting could go here

    // animate status update
    gsap.fromTo(statusText, { opacity: 0.5 }, { opacity: 1, duration: 0.3 });
  }

  // Event Listeners
  inputArea.addEventListener("input", () => {
    clearTimeout(debounceTimer);

    if (inputArea.value.trim().length > 0) {
      showConvertingState();

      // Debounce for 600ms to show the animation and avoid UI thrashing
      debounceTimer = setTimeout(() => {
        updateOutput();
      }, 600);
    } else {
      updateOutput();
    }
  });

  clearBtn.addEventListener("click", () => {
    clearTimeout(debounceTimer);
    inputArea.value = "";
    updateOutput();
    inputArea.focus();

    gsap.to(clearBtn, { rotation: 360, duration: 0.5, clearProps: "rotation" });
  });

  copyBtn.addEventListener("click", () => {
    const textToCopy = outputArea.textContent;
    if (textToCopy.startsWith("/*") || textToCopy.includes("Converting"))
      return;

    navigator.clipboard.writeText(textToCopy).then(() => {
      // Show feedback
      copyFeedback.style.display = "inline-block";
      // Small delay to ensure display:block applies before propery transition
      requestAnimationFrame(() => {
        copyFeedback.classList.add("show");
      });

      // Button animation
      gsap.to(copyBtn, { scale: 1.05, duration: 0.1, yoyo: true, repeat: 1 });

      setTimeout(() => {
        copyFeedback.classList.remove("show");
        // Wait for transition to finish before hiding
        setTimeout(() => {
          copyFeedback.style.display = "none";
        }, 300);
      }, 2000);
    });
  });

  // Panel Hover Effects
  const panels = document.querySelectorAll(".panel");

  panels.forEach((panel) => {
    panel.addEventListener("mousemove", (e) => {
      const rect = panel.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const xPct = x / rect.width;
      const yPct = y / rect.height;
      const tiltX = (yPct - 0.5) * 2;
      const tiltY = (xPct - 0.5) * -2;

      gsap.to(panel, {
        transform: `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
        duration: 0.5,
      });
    });

    panel.addEventListener("mouseleave", () => {
      gsap.to(panel, {
        transform: "perspective(1000px) rotateX(0) rotateY(0)",
        duration: 0.5,
      });
    });
  });
});
