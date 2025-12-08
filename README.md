# Geometric Pattern Generator

A beautiful, interactive web application that generates geometric patterns with customizable shapes, colors, and effects. Built with vanilla JavaScript - no frameworks, no build tools, no dependencies!

## Features

- **5 Shape Types**: Circles, Squares, Triangles, Hexagons, and Stars
- **5 Color Schemes**: Random, Gradient, Monochrome, Complementary, and Pastel
- **Interactive Controls**: Adjust density, size, and spacing in real-time
- **Animation Effects**: Watch patterns fade in smoothly
- **Symmetry Mode**: Create mirror patterns
- **Pattern Presets**: 8 pre-configured beautiful patterns
- **Export**: Save your creations as PNG images

## Getting Started

Simply open `index.html` in your web browser. No installation or build process required!

## How to Use

1. **Choose a Shape**: Select from circles, squares, triangles, hexagons, stars, or mixed
2. **Adjust Settings**: Use the sliders to control density, size, and spacing
3. **Pick Colors**: Choose from various color schemes
4. **Add Effects**: Enable animation or symmetry
5. **Generate**: Click "Generate Pattern" to create your design
6. **Export**: Save your pattern as a PNG image

## Demo Tasks for Claude Code

This project is designed to help you explore Claude Code's capabilities. Try these tasks:

### Beginner Tasks

1. **Add a new color scheme**
   - Task: "Add a 'neon' color scheme with bright, vibrant colors"
   - Files to modify: `js/colors.js`, `index.html`

2. **Fix the gradient bug**
   - Task: "Fix the bug where gradient color scheme sometimes produces all black shapes"
   - File to investigate: `js/colors.js:18-23`

3. **Add keyboard shortcuts**
   - Task: "Add keyboard shortcut 'G' to generate a new pattern and 'C' to clear the canvas"
   - File to modify: `js/controls.js`

### Intermediate Tasks

4. **Add a new shape**
   - Task: "Add a pentagon shape to the shape library"
   - Files to modify: `js/shapes.js`, `index.html`

5. **Implement rotation**
   - Task: "Add the ability to rotate shapes randomly or by a fixed angle"
   - Files to modify: `js/shapes.js`, `js/generator.js`, `index.html`, `js/controls.js`

6. **Add undo functionality**
   - Task: "Implement an undo feature that restores the previous pattern"
   - Files to modify: `js/generator.js`, `js/controls.js`, `index.html`

7. **Fix export bug on retina displays**
   - Task: "Fix the PNG export to have correct dimensions on high-DPI displays"
   - File to investigate: `js/generator.js:82-86`

### Advanced Tasks

8. **Optimize performance**
   - Task: "Fix the performance issue where the entire canvas redraws on every control change"
   - File to investigate: `js/generator.js`

9. **Add pattern mirroring**
   - Task: "Implement a mirroring mode that creates kaleidoscope-like patterns with 4-way symmetry"
   - Files to modify: `js/generator.js`, `index.html`, `js/controls.js`

10. **Refactor generator**
    - Task: "Refactor generator.js to separate concerns - split rendering, animation, and state management"
    - File to refactor: `js/generator.js`

11. **Add SVG export**
    - Task: "Implement SVG export in addition to PNG export"
    - Files to modify: `js/generator.js`, `index.html`, `js/controls.js`

## Project Structure

```
demoincubator/
├── index.html           # Main HTML with canvas and controls
├── css/
│   └── styles.css       # UI styling
├── js/
│   ├── app.js           # Application initialization
│   ├── generator.js     # Pattern generation logic
│   ├── shapes.js        # Shape drawing functions
│   ├── colors.js        # Color scheme generators
│   └── controls.js      # UI event handlers
├── data/
│   └── presets.js       # Pattern presets
└── README.md            # This file
```

## Known Issues (Great for Bug Fixing Practice!)

- **Bug**: Gradient color scheme occasionally produces all-black shapes
- **Bug**: PNG export has incorrect dimensions on retina/high-DPI displays
- **Performance**: Entire canvas redraws on every control change (inefficient)
- **Missing Feature**: No undo/redo functionality
- **Code Smell**: Pattern generation logic could be more modular

## Technologies Used

- HTML5 Canvas API
- Vanilla JavaScript (ES6+)
- CSS3

## License

Free to use for learning and demonstration purposes.
