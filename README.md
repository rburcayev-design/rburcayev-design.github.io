# SITE 1101 Portfolio

A minimal, responsive personal portfolio built with plain HTML, CSS, and JavaScript. No frameworks or build step are required.

## Pages and structure

- `index.html` — home page with profile photo and summary
- `about.html` — keyboard- and touch-playable Ramal's City canvas game with seven buildable spots, a gallery door that unlocks after four are built, and a plain-reading version
- `projects.html` — responsive project gallery
- `css/` — base, layout, shared-component, and game styles
- `js/nav.js` — shared navigation and footer
- `js/content.js` — home-page content and city-spot data
- `js/projects.js` — project-card data and rendering
- `js/secret.js` — hidden-room photo paths, alt text, and captions
- `js/game/` — canvas map, movement engine, game UI, and secret-room gallery
- `assets/img/` — original city-block favicon, profile photo and fallback illustration, project photos, and hidden-room photos
- `assets/img/secret/` — hidden-room photos

Edit the portfolio text in `js/content.js` and project entries in `js/projects.js`.
Edit hidden-room photos, alt text, and captions in `js/secret.js`.

## Run locally

Open `index.html` directly in a browser, or serve this folder with any local static file server.

## Publish with GitHub Pages

This repository is named `rburcayev-design.github.io`, so GitHub Pages can serve the site from the repository’s root branch. In the repository settings, open **Pages** and select the `main` branch and `/ (root)` as the publishing source. Once published, the site is available at `https://rburcayev-design.github.io/`.
