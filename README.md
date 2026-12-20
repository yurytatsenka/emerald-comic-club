# Emerald Comic Club

**[Read the comics online](https://yurytatsenka.github.io/emerald-comic-club/)**

An interactive illustrated English–Russian comic reader. Four series share one site and one navigation bar:

| Series | Page | Audience |
| --- | --- | --- |
| Emerald Comic Club (main series) | `index.html` | Children |
| The Tbilisi Paradox | `tbilisi.html` | Adults |
| Super Ordinary | `super-ordinary.html` | Learners, A2–B1 |
| Daily Comics | `daily-comics.html` | Learners, A2–B1 |

Shared features:

- Tap a caption or speech bubble to switch between English and Russian, and use Listen to play the last selected English line. Speech synthesis may need support from the device.
- Reading position is saved locally on each device, separately for each series and episode. No account is required.
- Installable PWA: after one successful online visit, every series is cached for offline use.

## Run locally

Use a static server in the repository directory (for example, `python3 -m http.server 8000`) and open `http://localhost:8000`. No build step is required. On GitHub Pages, deployments run automatically from `main`.

On iPhone, open the site in Safari, choose Share, then Add to Home Screen. To use it offline, open the app online at least once first.

## Source layout

Shared:

- `style.css`: styles for all pages.
- `comic-vocab.js`: the context glossary (English–Russian word list) used by the Tbilisi, Super Ordinary and Daily Comics readers.
- `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`: PWA installation and offline support.

### Emerald Comic Club (children)

- Phone: a vertical, full-width sequence of original comic frames. Desktop: the original comic page with zoom and an optional frame mode.
- `index.html`, `app.js`: reader UI and interactions.
- `chapters.js`: all 30 bilingual text pairs, source-image text areas and mobile frame coordinates.
- `chapter-1.png`, `chapter-2.png`: unmodified original 1536 × 1024 comic art.

### The Tbilisi Paradox (adults)

- `tbilisi.html`, `tbilisi.js`: reader UI.
- `tbilisi-content.js`: crop coordinates and bilingual captions for every frame. Append new entries for future frames.
- `tbilisi-1.png`, `tbilisi-2.png`, `tbilisi-3.png`: the illustrated pages, stored unmodified and presented as responsive frames.
- `tbilisi-vocab.js`: an earlier copy of the glossary. No page loads it any more; `comic-vocab.js` replaced it.

### Super Ordinary and Daily Comics

Both series use the same reader, `super-ordinary.js`. The page's `data-series` attribute picks the series. Each episode is one image split into a grid of frames, with an episode picker and a per-episode rating.

- Super Ordinary: `super-ordinary.html`, episodes in `super-episodes.js`, art in `super-01.webp`, `super-02.webp`.
- Daily Comics: `daily-comics.html`, episodes in `daily-episodes.js`, art in `daily-01.webp`.

To add an episode, append an object to the series' episode array (`id`, `title`, `level`, `minutes`, `image`, grid `columns`/`rows`, and a `frames` list with `en`/`ru` text). Open it with `?episode=<id>`.

## Updating the offline cache

`sw.js` caches the exact URLs that the pages request, including their `?v=` query. When you add a file, or change a `?v=` version in an HTML page:

1. Update the matching entry in `FILES` in `sw.js` and remove the old one.
2. Bump `CACHE` (for example, `emerald-comic-v12` to `emerald-comic-v13`), so installed copies download the new files and delete the old cache.
