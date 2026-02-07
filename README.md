# TWMUE - Tools We Must Use Everyday

A collection of essential developer tools packaged in a beautiful, space-themed interface.

## Live Preview

Run locally to see:

- **Tailwind Converter**: Instant Tailwind to CSS conversion.
- **Unit Converter**: Pixel <-> REM adjustments.
- **SVG Editor**: Real-time SVG editing with live preview and syntax highlighting.
- **Color Converter**: Advanced Hex <-> RGB <-> HSL <-> RGBA conversion.

## Features

- **Modern UI**: "Star Wars" deep space theme with parallax stars and glassmorphism.
- **Privacy First**: All processing happens client-side. No data leaves your browser.
- **Developer Focused**:
  - **CodeMirror Integration** for robust code editing.
  - **Lucide Icons** for a clean look.
  - **GSAP Animations** for smooth interactions.

## Installation / Usage

This is a static web site. No build process required for development.

1.  **Clone the repo**
2.  **Open `index.html`** in your browser.
    - _Note: Some clipboard features may require a local server or HTTPS context._
3.  **Run with Python (Optional)**
    ```bash
    python3 -m http.server 8081
    ```
    Open `http://localhost:8081`

## Project Structure

- `index.html`: Main Tailwind Converter
- `units.html`: Unit Converter
- `svg.html`: SVG Editor
- `colors.html`: Color Converter
- `style.css`: Global styles and theming
- `script.js` / `units.js` / `svg.js` / `colors.js`: Functionality for each tool

## Credits

- Icons by [Lucide](https://lucide.dev)
- Animations supported by [GSAP](https://gsap.com)
- Syntax Highlighting by [CodeMirror](https://codemirror.net)
