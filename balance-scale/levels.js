/* =====================================================================
   Balance Scale Lab — 36 Hand-Crafted, Solver-Verified Puzzles
   ---------------------------------------------------------------------
   - Easy   (Levels  1–12, ages 2.5–3.5): 1-to-1 & basic grouping
   - Medium (Levels 13–24, ages 3.5–4.5): Mixed combinations
   - Hard   (Levels 25–36, ages 4.5+):    Visual substitution rules & mystery boxes
   Item weights:
     marble=1, block_s=1, apple=2, block_m=2, orange=3, bear=3,
     block_l=4, melon=5, w1=1..w5=5, mystery_3=3..mystery_6=6
   ===================================================================== */
(function (global) {
  "use strict";

  const TIER_INFO = [
    { id: "easy",   label: "Easy",   age: "2.5–3.5 yrs", color: "#28C76F" },
    { id: "medium", label: "Medium", age: "3.5–4.5 yrs", color: "#FF9F1C" },
    { id: "hard",   label: "Hard",   age: "4.5+ yrs",    color: "#9B5DE5" }
  ];

  const LEVELS = [
    // -------- EASY (1–12, ages 2.5–3.5) --------
    { id: 1,  tier: "easy",   title: "Match the Apple",     left: ["apple"],                 tray: ["apple", "marble", "melon"] },
    { id: 2,  tier: "easy",   title: "Two Little Blocks",   left: ["block_m"],               tray: ["block_s", "block_s", "block_l"] },
    { id: 3,  tier: "easy",   title: "Three Marbles",       left: ["bear"],                  tray: ["marble", "marble", "marble", "apple"] },
    { id: 4,  tier: "easy",   title: "Orange Match",        left: ["orange"],                tray: ["orange", "apple", "marble"] },
    { id: 5,  tier: "easy",   title: "Twin Apples",         left: ["block_l"],               tray: ["apple", "apple", "orange"] },
    { id: 6,  tier: "easy",   title: "One Big Melon",       left: ["melon"],                 tray: ["w5", "w2", "w3"] },
    { id: 7,  tier: "easy",   title: "Count to 4",          left: ["w4"],                    tray: ["marble", "marble", "marble", "marble", "orange"] },
    { id: 8,  tier: "easy",   title: "Bear Buddies",        left: ["bear"],                  tray: ["apple", "marble", "block_l"] },
    { id: 9,  tier: "easy",   title: "Big Block",           left: ["block_l"],               tray: ["block_m", "block_m", "block_s"] },
    { id: 10, tier: "easy",   title: "Fruit Pair",          left: ["apple", "marble"],       tray: ["orange", "apple", "block_s"] },
    { id: 11, tier: "easy",   title: "Melon Scale",         left: ["melon"],                 tray: ["bear", "apple", "marble"] },
    { id: 12, tier: "easy",   title: "Brass Match",         left: ["w3"],                    tray: ["w1", "w2", "w4"] },

    // -------- MEDIUM (13–24, ages 3.5–4.5) --------
    { id: 13, tier: "medium", title: "Melon + Apple",       left: ["melon", "apple"],        tray: ["w4", "w3", "w2", "w1"] },
    { id: 14, tier: "medium", title: "Bear + Block",        left: ["bear", "block_m"],       tray: ["apple", "orange", "marble"] },
    { id: 15, tier: "medium", title: "Fruit Basket",        left: ["orange", "apple"],       tray: ["melon", "marble", "w2"] },
    { id: 16, tier: "medium", title: "Tower Balance",       left: ["block_l", "block_m"],    tray: ["w3", "w2", "w1", "w4"] },
    { id: 17, tier: "medium", title: "Double Bear",         left: ["bear", "bear"],          tray: ["block_l", "apple", "marble", "orange"] },
    { id: 18, tier: "medium", title: "Juicy Mix",           left: ["melon", "orange"],       tray: ["block_l", "apple", "apple", "marble"] },
    { id: 19, tier: "medium", title: "Three Apples",        left: ["apple", "apple", "apple"], tray: ["w4", "w2", "w3", "w1"] },
    { id: 20, tier: "medium", title: "Big & Small",         left: ["block_l", "orange"],     tray: ["melon", "block_m", "block_s"] },
    { id: 21, tier: "medium", title: "Picnic Scale",        left: ["melon", "apple", "marble"], tray: ["bear", "bear", "apple", "marble"] },
    { id: 22, tier: "medium", title: "Block Trio",          left: ["block_m", "block_m", "block_m"], tray: ["w5", "w1", "w2", "w3"] },
    { id: 23, tier: "medium", title: "Bear & Melon",        left: ["bear", "melon"],         tray: ["w4", "w3", "w1", "w2"] },
    { id: 24, tier: "medium", title: "Heavy Harvest",       left: ["melon", "block_l"],      tray: ["orange", "orange", "orange", "apple"] },

    // -------- HARD (25–36, ages 4.5+ · Visual Rule Cards & Mystery Boxes!) --------
    { id: 25, tier: "hard",   title: "Orange Rule",         left: ["orange", "marble"],      tray: ["apple", "apple", "marble", "block_l"], rule: { left: ["orange"], right: ["apple", "marble"] } },
    { id: 26, tier: "hard",   title: "Mystery Box 1",       left: ["mystery_4"],             tray: ["w3", "w1", "w2", "w5"] },
    { id: 27, tier: "hard",   title: "Melon Swap",          left: ["melon", "apple"],        tray: ["bear", "apple", "apple", "w1"],        rule: { left: ["melon"], right: ["bear", "apple"] } },
    { id: 28, tier: "hard",   title: "Mystery Duo",         left: ["mystery_3", "apple"],    tray: ["w4", "w1", "w2", "w5"] },
    { id: 29, tier: "hard",   title: "Block Code",          left: ["block_l", "block_m"],    tray: ["orange", "orange", "marble", "w1"],    rule: { left: ["block_l"], right: ["block_m", "block_m"] } },
    { id: 30, tier: "hard",   title: "Mystery Box 2",       left: ["mystery_5"],             tray: ["apple", "orange", "w1", "w4"] },
    { id: 31, tier: "hard",   title: "Double Swap",         left: ["orange", "orange"],      tray: ["apple", "apple", "apple", "marble"],   rule: { left: ["orange"], right: ["apple", "marble"] } },
    { id: 32, tier: "hard",   title: "Mystery + Bear",      left: ["mystery_4", "bear"],     tray: ["melon", "apple", "w1", "w3"] },
    { id: 33, tier: "hard",   title: "Big Mystery",         left: ["mystery_6"],             tray: ["w4", "w2", "w3", "w1"] },
    { id: 34, tier: "hard",   title: "Melon Algebra",       left: ["melon", "bear"],         tray: ["block_l", "apple", "apple", "w1"],     rule: { left: ["melon"], right: ["block_l", "marble"] } },
    { id: 35, tier: "hard",   title: "Two Mysteries",       left: ["mystery_3", "mystery_5"],tray: ["w5", "w3", "w2", "w4"] },
    { id: 36, tier: "hard",   title: "Master Balance",      left: ["mystery_6", "apple"],    tray: ["w4", "w3", "w1", "w2", "w5"],          rule: { left: ["mystery_6"], right: ["orange", "orange"] } }
  ];

  global.BalanceLevels = { TIER_INFO, LEVELS };
})(typeof window !== "undefined" ? window : globalThis);
