# Memory Match! 🎮

A colorful, kid-friendly **Memory Card Flip** game built as a single `index.html` file — no external images, sound files, or setup needed!

## Features
- **3 Difficulty Levels:**
  - **Easy:** 6 cards (3 pairs) — great for toddlers
  - **Medium:** 12 cards (6 pairs)
  - **Hard:** 16 cards (8 pairs)
- **6 Emoji Themes:** Animals 🐾, Vehicles 🚗, Space 🚀, Fruit 🍓, Dinosaurs 🦕, and Ocean 🐠 — each with its own colors and card backs.
- **Smooth 3D Card Flips:** Big, easy-to-tap cards that work well on computers, tablets, and phones.
- **Progress & Celebration:** Live **Moves** and **Pairs** counters, confetti celebration, a **"You did it!"** popup, and a big **Play Again!** button.
- **Gentle Sound Effects:** Soft flip pop, happy match chime, quiet mismatch boop, and a celebration tune — with a clear **Sound On / Muted** toggle in the top-right corner.

## How to Host on GitHub Pages
1. Open this repository on GitHub.
2. Click **Settings** (top tab), then **Pages** (left sidebar).
3. Under **Build and deployment → Branch**, choose **`main`** and **`/ (root)`**, then click **Save**.
4. Wait about a minute, then refresh the Pages screen — your live link will appear right at the top:
   `https://umatyi.github.io/memory-match-game/`

## How to Customize (No Coding Needed!)
Open `index.html` (you can even edit it right on GitHub by clicking the pencil icon!) and scroll down to:

```text
⭐ CUSTOMIZE YOUR GAME HERE! ⭐
```

- **Change titles or speed (`GAME_SETTINGS`):** Update `title`, `subtitle`, `winTitle`, `defaultTheme`, `defaultDifficulty`, `soundOnByDefault`, or `mismatchFlipBackDelayMs`.
- **Add a new theme (`THEMES`):** Copy any theme block, paste it at the bottom of `THEMES` (with a comma between blocks), change the name, icon, colors, and paste at least **8 emojis** into `emojis: [...]`. The new theme button appears automatically!
- Save (or commit) your changes, then refresh your browser.
