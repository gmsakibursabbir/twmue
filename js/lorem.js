document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();

  const typeSelect = document.getElementById("lorem-type");
  const countInput = document.getElementById("lorem-count");
  const generateBtn = document.getElementById("generate-btn");
  const copyBtn = document.getElementById("copy-lorem");
  const output = document.getElementById("lorem-output");

  // Animations
  gsap.from(".panel", { y: 20, opacity: 0, duration: 0.6, ease: "power2.out" });

  // Lorem Ipsum Word Bank
  const words = [
    "lorem",
    "ipsum",
    "dolor",
    "sit",
    "amet",
    "consectetur",
    "adipiscing",
    "elit",
    "sed",
    "do",
    "eiusmod",
    "tempor",
    "incididunt",
    "ut",
    "labore",
    "et",
    "dolore",
    "magna",
    "aliqua",
    "enim",
    "ad",
    "minim",
    "veniam",
    "quis",
    "nostrud",
    "exercitation",
    "ullamco",
    "laboris",
    "nisi",
    "aliquip",
    "ex",
    "ea",
    "commodo",
    "consequat",
    "duis",
    "aute",
    "irure",
    "in",
    "reprehenderit",
    "voluptate",
    "velit",
    "esse",
    "cillum",
    "fugiat",
    "nulla",
    "pariatur",
    "excepteur",
    "sint",
    "occaecat",
    "cupidatat",
    "non",
    "proident",
    "sunt",
    "culpa",
    "qui",
    "officia",
    "deserunt",
    "mollit",
    "anim",
    "id",
    "est",
    "laborum",
    "vitae",
    "elementum",
    "curabitur",
    "blandit",
    "tempus",
    "porttitor",
    "lacus",
    "quam",
    "viverra",
    "orci",
    "sagittis",
    "eu",
    "volutpat",
    "odio",
    "facilisis",
    "mauris",
    "massa",
  ];

  function getRandomWord() {
    return words[Math.floor(Math.random() * words.length)];
  }

  function generateSentence(wordCount = null) {
    const count = wordCount || Math.floor(Math.random() * 10) + 8; // 8-18 words
    let sentence = [];
    for (let i = 0; i < count; i++) {
      sentence.push(getRandomWord());
    }
    // Capitalize first word
    sentence[0] = sentence[0].charAt(0).toUpperCase() + sentence[0].slice(1);
    return sentence.join(" ") + ".";
  }

  function generateParagraph() {
    const sentenceCount = Math.floor(Math.random() * 4) + 4; // 4-7 sentences
    let paragraph = [];
    for (let i = 0; i < sentenceCount; i++) {
      paragraph.push(generateSentence());
    }
    return paragraph.join(" ");
  }

  function generate() {
    const type = typeSelect.value;
    const count = parseInt(countInput.value) || 1;
    let result = [];

    if (type === "paragraphs") {
      for (let i = 0; i < count; i++) {
        result.push(`<p>${generateParagraph()}</p>`);
      }
    } else if (type === "sentences") {
      for (let i = 0; i < count; i++) {
        result.push(generateSentence());
      }
      result = [`<p>${result.join(" ")}</p>`];
    } else if (type === "words") {
      let wordsArr = [];
      for (let i = 0; i < count; i++) {
        wordsArr.push(getRandomWord());
      }
      // Capitalize first
      wordsArr[0] = wordsArr[0].charAt(0).toUpperCase() + wordsArr[0].slice(1);
      result = [`<p>${wordsArr.join(" ")}</p>`];
    }

    output.innerHTML = result.join("");
    gsap.from(output.querySelectorAll("p"), {
      y: 10,
      opacity: 0,
      duration: 0.3,
      stagger: 0.1,
      ease: "power2.out",
    });
  }

  generateBtn.addEventListener("click", generate);

  copyBtn.addEventListener("click", () => {
    const text = output.innerText;
    navigator.clipboard.writeText(text).then(() => {
      const span = copyBtn.querySelector("span");
      span.textContent = "Copied!";
      copyBtn.style.color = "var(--success)";
      setTimeout(() => {
        span.textContent = "Copy";
        copyBtn.style.color = "";
      }, 1000);
    });
  });

  // Generate initial content
  generate();
});
