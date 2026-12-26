# Neon Synthwave Wallpaper

Animated synthwave-style desktop wallpaper built with HTML Canvas. It features a moving neon grid, a sliced cyberpunk sun, twinkling stars, shooting stars, and subtle mouse interaction that shifts the horizon and perspective.

![Neon Synthwave Wallpaper](https://github.com/Giuricx/Neon-Synthwave-Wallpaper-HACKCLUB/blob/main/Screenshot%202026-12-06%20180527.png)

## Demo
- Live: https://giuricx.github.io/Neon-Synthwave-Wallpaper-HACKCLUB/

## Run it
No build step or dependencies. It is pure HTML + CSS + JavaScript.

1. Clone the repository

   git clone https://github.com/Giuricx/Neon-Synthwave-Wallpaper-HACKCLUB.git
   cd Neon-Synthwave-Wallpaper-HACKCLUB
   
3. Open `index.html` in any modern browser (double-click the file or drag it into the browser window).

### Use as wallpaper
- **Static**: open the page, press F11 for fullscreen, take a screenshot, and set it as your desktop background.
- **Animated**:
  - Windows: use [Lively Wallpaper](https://www.rocksdanister.com/lively/) and point it at `index.html`.
  - macOS: use something like [Plash](https://github.com/sindresorhus/Plash).

## How it works
The whole scene is drawn on a single `<canvas>` using the 2D context. On every frame it clears the canvas, draws a vertical sky gradient, a layer of twinkling stars, occasional shooting stars, a large sun with horizontal cut-outs (classic synthwave look), and then a perspective grid whose lines move toward the viewer. Cyan particles travel along the grid to give a sense of speed.
The mouse position slightly influences the horizon height and the vanishing point so the scene reacts a little when you move the cursor. Everything is calculated in real time; there are no external assets or libraries.
The perspective grid is the most important part: horizontal lines get closer together as they approach the horizon, and diagonal lines converge to a vanishing point that shifts slightly with the mouse. This creates the classic infinite road effect without needing any 3D library.

## Built with
- HTML
- CSS
- JavaScript

## AI use
Used AI only to translate this README from Italian to English and to reorder/format the code so it looks cleaner visually.
