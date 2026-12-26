# Play & Learn! 🎮

A colorful, kid-friendly mini-game hub hosted on GitHub Pages with 10 games on the main menu!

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
- **100 Unique, Solver-Verified Levels (Ages 3–8, 5 Worlds × 20 Levels):**
  - **🌱 World 1 — Sunny Meadow (1–20, Age 3–4, 4×4–5×5):** Tap boulders and crates to push them into empty grass pockets.
  - **🪵 World 2 — Whispering Woods (21–40, Age 4–5, 5×5–6×6):** Slide horizontal and vertical wooden logs with arrow hints (including sequential cross-log gates).
  - **🌊 World 3 — Sparkling Creek (41–60, Age 5–6, 5×5–6×6):** Spin rotatable straight and corner bridges over the blue stream.
  - **🌻 World 4 — Forest Crossroads (61–80, Age 6–7, 6×6):** Combines pushables, sliding logs, and rotatable bridges.
  - **⭐ World 5 — Starlight Adventure (81–100, Age 7–8, 6×6–7×7):** Larger master puzzles culminating in the **Level 100 Grand Finale** (`🏆`).
- **Safe Failure & Gentle Sounds:** Pressing **Go! ▶️** when blocked plays a gentle boing, shakes, and steps back so kids can adjust and try again.
- **Seamless Menu Return:** Includes **← Back to Menu** and works both on GitHub Pages and inside standalone previews.

### 🔷 Odd One Out & Pattern Finder
Stored in [`logic-finder/`](logic-finder/) as three neat, organized files (`index.html`, `svg-engine.js`, and `puzzles.js`) — zero emojis for puzzles, zero external image downloads!
- **Custom Vector SVG Engine (`svg-engine.js`):** Hand-crafted shapes, colors, sizes, stripes/dots/hollow/half patterns, missing corners, exact 0°/90°/180°/270° rotations, dominoes, ladybugs, counting clusters, and 20 illustrated category icons (vehicles, weather, tools, food, animals).
- **200 Unique, Verified Puzzles (`puzzles.js`):**
  - **4 Difficulty Tiers (50 puzzles each):** **1 · Starter** (Age 2.5–3), **2 · Explorer** (Age 3–4), **3 · Thinker** (Age 4–5), **4 · Master** (Age 5+).
  - **6 Logic Categories:** Color & Size (35), Shape & Sides (35), Rotation (35), Counting & Dots (35), Real-World Categories (35), and Multi-Rule & 2×2 / 3×3 Grids (25).
- **Modes & Kid-Friendly UX:** **Odd One Out** (4 or 6 cards) and **Pattern Finder** (row sequences & 2×2 / 3×3 matrices). Includes soft wobble on wrong taps, sparkle hint after 2 wrong taps, visual explanation animations on win, gentle sounds with mute toggle, and local progress saving (`Shuffle` & `Reset Progress`).
- **Seamless Menu Return:** Includes **← Back to Menu** and works both on GitHub Pages and inside standalone previews.

### 🌈 Color-Path Connector
Stored in [`color-path/`](color-path/) as two neat files (`index.html` and `levels.js`) — zero flat emojis, zero external image downloads, built specifically for **iPhone 13 portrait (`390×844`)** single-screen play!
- **Custom Glowing SVG Pipes & Dots:** Smooth rounded candy tubes with glossy center highlights, glowing completion rings, and subtle inner shapes inside each pair (circle, diamond, triangle, star, heart) so every color is unmistakable.
- **30 Verified Levels (`levels.js`, with Full Solutions):**
  - **Easy (1–10):** `4×4` grid, 2–3 colors (Ages 2.5–3.5).
  - **Medium (11–20):** `5×5` grid, 3–4 colors (Ages 3.5–4.5).
  - **Hard (21–30):** `6×6` grid, 4–5 colors (Ages 4.5+).
- **Touch-First Gameplay:** Drag with one finger from either dot; drag backward to erase smoothly; tap a connected dot to clear; lines never cross. Includes **Hint**, **Reset**, **Next**, **Level Picker** with local progress saving, iOS-safe pitch-tick sounds + mute toggle, and **← Back to Menu**.

### ♛ Mini Chess Palace
Stored in [`mini-chess/`](mini-chess/) as a single self-contained page — custom crisp SVG chess pieces, zero emojis, built for **iPhone 13 portrait (`390×844`)** single-screen play!
- **Custom Setup Screen:** Pick **4×4, 5×5, 6×6, or 8×8** board size, **1 or 2 Figures**, and choose any of the 6 chess pieces (**King, Queen, Rook, Bishop, Knight, Pawn** — same or different!).
- **Exact Standard Chess Rules & Guaranteed Solvability:** Verified across all **108 combinations** (`540` random boards, **0 failures**), including same-color Bishops and diagonal-capture forward Pawns!
- **Kid-Friendly Guidance:** Glowing legal-move dots & star-capture rings, **Show Moves ON/OFF** toggle, Moves & Stars counters, gentle wooden clack & star chime (iOS-safe Web Audio), confetti win celebration, **Play Again**, **Change Setup**, and **← Back to Menu**.

### 🧩 Visual Sequence Builder
Stored in [`sequence-builder/`](sequence-builder/) as three neat, organized files (`index.html`, `svg-scenes.js`, and `sequences.js`) — zero flat emojis for cards, zero external image downloads, built for **iPhone 13 portrait (`390×844`)** single-screen play!
- **Custom Vector SVG Scene Engine (`svg-scenes.js`):** 30 distinct step-by-step illustrated themes (`124` unique SVG frames checked with zero duplicates!).
- **32 Story Sequences (`sequences.js`):**
  - **Easy (12 stories, 3 cards, ages 2.5–3.5):** Seed to flower, egg to chick, apple snack, filling a glass, snowman build, dog bath, balloon, block tower, battery, cookie jar, gift wrapping, snail race.
  - **Medium (12 stories, 4 cards, ages 3.5–4.5):** Butterfly lifecycle, morning routine, baking a cake, morning to night, sandwich, pizza, ice cream cone, soup, moon phases, fish tank, garden, hatching day.
  - **Hard (8 stories, 5 cards, ages 4.5+):** Melting snowman, wheat to bread, rain to rainbow, building a house, rocket to space, tree seasons, melting candle, painting a picture.
- **Tap-to-Place & Gentle Auto-Check:** Tapping a card pops it into the next numbered slot; tapping a slot sends it back down. Right cards glow green and lock; wrong cards wobble and bounce back down. Winning triggers confetti, happy chime, and a mini storyboard replay (`1 → 2 → 3...`), plus **Hint**, **Reset**, **Next**, **Stories Picker** (`Shuffle` & `Reset Progress`), iOS-safe audio, and **← Back to Menu**.

### ⚖️ Balance Scale Lab
Stored in [`balance-scale/`](balance-scale/) as three neat, organized files (`index.html`, `svg-items.js`, and `levels.js`) — zero flat emojis, zero external image downloads, built for **iPhone 13 portrait (`390×844`) AND landscape (`844×390`)** single-screen play!
- **Custom Vector SVG Scale & Weights (`svg-items.js`):** Wooden seesaw beam with bouncy spring-tilt physics, hanging pans that always stay level, glowing center balance indicator, plus illustrated marbles, blocks, apples, oranges, toy bears, melons, numbered brass weights, and mystery boxes.
- **36 Verified Puzzles (`levels.js`):**
  - **Easy (1–12, ages 2.5–3.5):** Simple 1-to-1 and basic grouping matches.
  - **Medium (13–24, ages 3.5–4.5):** Mixed combinations requiring 2–3 different weights to level the scale.
  - **Hard (25–36, ages 4.5+):** Visual early-algebra substitution rule cards (e.g. `1 Orange = 2 Apples`) and mystery boxes.
- **Portrait & Landscape Responsive:** Rotating mid-level keeps all placed items on the scale and smoothly rearranges the layout to fit on one screen with safe-area padding on all four edges.
- **Kid-Friendly Controls:** Tap-to-add / tap-to-remove, **Weights ON/OFF** numeric hint toggle, **Hint**, **Reset**, **Next**, **Levels Picker** with saved stars (`Reset Progress`), iOS-safe gentle sounds + mute toggle, and **← Back to Menu**.

### 🔷 Tangram Shadow Builder
Stored in [`tangram-builder/`](tangram-builder/) as two neat files (`index.html` and `puzzles.js`) — zero flat emojis, zero external image downloads, built for **iPhone 13 portrait (`390×844`) AND landscape (`844×390`)** single-screen play!
- **24 Mathematically Verified Puzzles (`puzzles.js`):** Checked with SAT polygon intersection (**0 overlaps, 0 out-of-bounds**):
  - **Easy (1–8, ages 2.5–3.5):** 3–4 pieces with faint dashed inner guide outlines (house, pine tree, sailboat, rocket, ice cream, arrow, gem, robot).
  - **Medium (9–16, ages 3.5–4.5):** 4–5 pieces with pure solid shadow silhouettes (fish, crown, jet plane, windmill, kitty face, butterfly, tugboat, tower fort).
  - **Hard (17–24, ages 4.5+):** 6–7 pieces with classic tangram challenges and a **Flip** button on puzzles with flipped parallelograms.
- **Touch-First Gameplay:** Drag smoothly with generous magnetic snap; tap a piece (or tap the circular **Rotate 45°** button) to spin; **Hint** glows one unplaced piece's exact spot; **Reset**, **Next**, **Puzzles (24)** picker with saved checkmarks, iOS-safe sound effects + mute toggle, and **← Back to Menu**.

### 🎵 Sound & Rhythm Echo
Stored in [`sound-echo/`](sound-echo/) as a single self-contained file — zero flat emojis, zero external audio or image files, built for **iPhone 13 portrait (`390×844`) AND landscape (`844×390`)** single-screen play!
- **Glowing Custom SVG Musical Pads:** Distinct colors and shapes (circle, triangle, square, star, diamond, hexagon) with ripple wave animations and warm marimba/xylophone tones via Web Audio API (with iOS Safari audio unlock).
- **3 Play Modes + Free Play:**
  - **Easy (4 Pads, Gentle Pace):** Pentatonic scale with slow clear flashes (`2×2` portrait / `4-across` landscape).
  - **Medium (4 Pads, Faster + Rhythm):** Faster upbeat sequences.
  - **Hard (6 Pads, Musical Master):** Full 6-note cheerful scale (`2×3` portrait / `3×2` landscape).
- **Safe Failure & Progress Saving:** Clear **Listen / Your Turn** visual cue, soft muted bloop on wrong tap, glowing hint on the right pad, **Replay** button, **Free Play** mode, muted visual notice, Best Streak saved per mode in `localStorage`, and **← Back to Menu**.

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
