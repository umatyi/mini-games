# Play & Learn! 🎮

A colorful, kid-friendly mini-game hub hosted on GitHub Pages with two games on the main menu: **Memory Card Flip** and **Little Words**!

## Games Included

### 🃏 Memory Card Flip
Built right into [`index.html`](index.html) — no external images or sound files needed.
- **3 Difficulty Levels:**
  - **Easy:** 6 cards (3 pairs) — great for toddlers
  - **Medium:** 12 cards (6 pairs)
  - **Hard:** 16 cards (8 pairs)
- **6 Emoji Themes:** Animals 🐾, Vehicles 🚗, Space 🚀, Fruit 🍓, Dinosaurs 🦕, and Ocean 🐠 — each with its own colors and card backs.
- **Smooth 3D Card Flips:** Big, easy-to-tap cards that work well on computers, tablets, and phones.
- **Progress & Celebration:** Live **Moves** and **Pairs** counters, confetti celebration, a **"You did it!"** popup, **Play Again!**, and **Back to Menu** buttons.
- **Gentle Sound Effects:** Soft flip pop, happy match chime, quiet mismatch boop, and a celebration tune — with a clear **Sound On / Muted** toggle.

### 🐻 Little Words
Stored in [`little-words/`](little-words/) with 283 picture assets in [`little-words/images/`](little-words/images/).
- **Listening Word Game:** Hear English words and tap the matching picture.
- **Word Packs & Topics:** Choose round length (5, 10, 20, or All), optional Hungarian audio hints, and browse earned stars in the Word Book.
- **Parent Settings:** Hold the gear icon for 2 seconds to adjust voices, speech speed, written word display, and session limits.
- **Seamless Menu Return:** Includes a **← Back to Menu** button that returns straight to the main menu (both embedded inside `index.html` and when opened directly).
- **Offline Preview Support:** `index.html` loads `./little-words/index.html` with all real photos when served over HTTP/HTTPS (GitHub Pages), and automatically falls back to an embedded copy with emoji artwork when opened in a standalone single-file preview.

### 🦔 Mini Path-Clearing Maze
Stored in [`path-maze/`](path-maze/) as a single self-contained page — no external images or sound files needed.
- **9 Hand-Crafted, Solver-Verified Levels:**
  - **Easy (Levels 1–3, 4×4):** Tap boulders and crates to push them into empty grass pockets.
  - **Medium (Levels 4–6, 5×5):** Slide horizontal and vertical wooden logs with clear arrow hints in order.
  - **Hard (Levels 7–9, 5×5):** Spin rotatable straight and corner bridges over the stream (plus obstacles!) to reach the berry/star.
- **Safe Failure & Gentle Sounds:** Pressing **Go! ▶️** when blocked plays a gentle boing, shakes, and steps back so kids can adjust and try again.
- **Seamless Menu Return:** Includes **← Back to Menu** and works both on GitHub Pages and inside standalone previews.

## How to Host on GitHub Pages
1. Open this repository on GitHub.
2. Click **Settings** (top tab), then **Pages** (left sidebar).
3. Under **Build and deployment → Branch**, choose **`main`** and **`/ (root)`**, then click **Save**.
4. Wait about a minute, then refresh the Pages screen — your live link will appear right at the top:
   `https://umatyi.github.io/mini-games/`

## How to Customize Memory Card Flip (No Coding Needed!)
Open `index.html` and scroll down to:

```text
⭐ CUSTOMIZE YOUR GAME HERE! ⭐
```

- **Change titles or speed (`GAME_SETTINGS`):** Update `title`, `subtitle`, `winTitle`, `defaultTheme`, `defaultDifficulty`, `soundOnByDefault`, or `mismatchFlipBackDelayMs`.
- **Add a new theme (`THEMES`):** Copy any theme block, paste it at the bottom of `THEMES` (with a comma between blocks), change the name, icon, colors, and paste at least **8 emojis** into `emojis: [...]`. The new theme button appears automatically!
- Save (or commit) your changes, then refresh your browser.
