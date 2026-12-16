# Emerald Comic Club

**[Read the comic online](https://yurytatsenka.github.io/emerald-comic-club/)**

An interactive illustrated English–Russian comic reader for children.

- Phone: a vertical, full-width sequence of original comic frames.
- Desktop: the original comic page with zoom and an optional frame mode.
- Tap each caption or speech bubble to switch between English and Russian, and use Listen to play the last selected English line.
- Reading position is saved locally on each device. No account is required.
- Installable PWA; after one successful online visit the reader and both chapters are cached for offline use. Speech synthesis may require support from the device.

## Run locally

Use a static server in the repository directory (for example, `python3 -m http.server 8000`) and open `http://localhost:8000`. No build step is required. On GitHub Pages, deployments run automatically from `main`.

## Source layout

- `index.html`, `style.css`, `app.js`: reader UI and interactions.
- `chapters.js`: all 30 bilingual text pairs, source-image text areas and mobile frame coordinates.
- `chapter-1.png`, `chapter-2.png`: unmodified original 1536 × 1024 comic art.
- `manifest.webmanifest`, `sw.js`, app icons: PWA installation and offline support.

On iPhone, open the site in Safari, choose Share, then Add to Home Screen. When using offline, open the app at least once online first.

## Adult graphic novel — The Tbilisi Paradox
Open `tbilisi.html` from the series navigation. The first illustrated page is stored unmodified in `tbilisi-1.png` and presented as six responsive frames. `tbilisi-content.js` contains crop coordinates and bilingual captions; append new entries for future frames. Tapping a caption toggles English/Russian, and the speaker button reads the original English. Reading position is independent from the children's series.
