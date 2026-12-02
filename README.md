# Word Search (v1.0.0)

An installable, offline-first, single-player **Word Search** Progressive Web App (PWA) crafted for mobile and desktop browsers with zero servers, zero subscriptions, and UK English spelling throughout.

## Key Features

- **On-Demand Puzzle Generation:** Four grid presets — **Small** (10×10, 10 words), **Medium** (14×14, 15 words), **Large** (18×18, 22 words), and **Jumbo** (22×22, 30 words).
- **All 8 Word Directions:** Words run forwards, backwards, upwards, downwards, and across all four diagonals, with an optional **Relaxed (Forward-Only)** toggle in New Puzzle.
- **Four Puzzle Modes:**
  - **Themed Categories:** 30 curated offline UK English categories (~1,500+ words) plus automatic fresh-category discovery when online.
  - **Mixed UK English:** Draws across the full offline and discovered vocabulary pool.
  - **Daily Puzzle:** Deterministic daily Medium 14×14 challenge with streak tracking.
  - **Custom Word List:** Enter or paste your own words (auto-expands the grid if needed).
- **Freshness & Anti-Repetition:** Tracks word usage history and recent puzzle signatures locally so untouched and least-recently-used words are prioritised first. When online, discovers 1 brand-new themed category every 24 hours (or on demand via **Discover Fresh Category**) using zero-key open APIs, normalises to UK English, and caches it permanently offline.
- **Zoomable Grid & Touch Ergonomics:** Every puzzle opens fitted cleanly to the full grid. Zoom smoothly from `1.0x` to `3.2x` via 2-finger pinch, mouse wheel, keyboard (`+` / `-` / `0`), or the floating Zoom Bar. Select words with either **1-finger swipe** or **Tap-Start → Tap-End**, and pan with 2 fingers or 1-tap **Pan Mode (`✋`)**.
- **Visual Cross-Off & Highlighter Pills:** Found words render semi-transparent rounded pills behind crisp letter glyphs and cross off automatically while sinking to the bottom of the word list.
- **Two-Stage Hints, Auto-Pausing Timer & Resettable Statistics:** First hint pulses the starting letter (panning into view if zoomed); second hint reveals the word. Statistics persist over time and can be reset anytime via confirmation.
- **Appearance, Audio & Haptics:** Light and Dark modes across 4 solid-opaque colour palettes (*Botanical Emerald*, *Broadsheet Ink*, *Slate & Cobalt*, *Warm Parchment*), plus independent Web Audio and mobile haptics toggles.

## Deploying to GitHub Pages

1. Create a GitHub repository (for example, `word-search`).
2. Upload the contents of this bundle (`index.html`, `wordlists.js`, `manifest.json`, `sw.js`, `README.md`, and the `icons/` folder) to the repository root.
3. Open **Settings → Pages**, set **Source** to **Deploy from a branch** (`main`, `/ (root)`), and save.
4. Visit your live GitHub Pages URL on phone or desktop and use **Menu → Install App** (or your browser's Add to Home Screen prompt) for full-screen offline play.

## Keyboard Shortcuts (Desktop)

- `+` / `=` — Zoom in
- `-` — Zoom out
- `0` — Fit full grid to view
- `H` — Two-stage Hint
- `P` — Toggle Pan mode
- `Esc` — Cancel tap selection or close the open dialog
