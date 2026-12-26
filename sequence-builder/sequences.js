/* =====================================================================
   Visual Sequence Builder — 32 Story Sequences
   ---------------------------------------------------------------------
   - Easy   (12 sequences, 3 cards, ages 2.5–3.5)
   - Medium (12 sequences, 4 cards, ages 3.5–4.5)
   - Hard   ( 8 sequences, 5 cards, ages 4.5+)
   Easy to expand: just add another entry referencing a scene in svg-scenes.js!
   ===================================================================== */
(function (global) {
  "use strict";

  const TIER_INFO = [
    { id: "easy",   label: "Easy",   cards: 3, age: "2.5–3.5 yrs", color: "#28C76F" },
    { id: "medium", label: "Medium", cards: 4, age: "3.5–4.5 yrs", color: "#FF9F1C" },
    { id: "hard",   label: "Hard",   cards: 5, age: "4.5+ yrs",    color: "#9B5DE5" }
  ];

  const SEQUENCES = [
    // -------- EASY (12 sequences, 3 cards) --------
    { id: 1,  tier: "easy",   title: "Seed to Flower",      scene: "plant",       count: 3, stages: [0, 1, 2] },
    { id: 2,  tier: "easy",   title: "Egg to Chick",        scene: "egg",         count: 3, stages: [0, 1, 2] },
    { id: 3,  tier: "easy",   title: "Apple Snack",         scene: "apple",       count: 3, stages: [0, 1, 2] },
    { id: 4,  tier: "easy",   title: "Filling a Glass",     scene: "glass",       count: 3, stages: [0, 1, 2] },
    { id: 5,  tier: "easy",   title: "Build a Snowman",     scene: "snowmanBuild",count: 3, stages: [0, 1, 2] },
    { id: 6,  tier: "easy",   title: "Muddy Dog Bath",      scene: "dogBath",     count: 3, stages: [0, 1, 2] },
    { id: 7,  tier: "easy",   title: "Blow Up a Balloon",   scene: "balloon",     count: 3, stages: [0, 1, 2] },
    { id: 8,  tier: "easy",   title: "Block Tower",         scene: "tower",       count: 3, stages: [0, 1, 2] },
    { id: 9,  tier: "easy",   title: "Charge the Battery",  scene: "battery",     count: 3, stages: [0, 1, 2] },
    { id: 10, tier: "easy",   title: "Fill the Cookie Jar", scene: "jar",         count: 3, stages: [0, 1, 2] },
    { id: 11, tier: "easy",   title: "Wrap a Gift",         scene: "present",     count: 3, stages: [0, 1, 2] },
    { id: 12, tier: "easy",   title: "Snail Race",          scene: "snailRace",   count: 3, stages: [0, 1, 2] },

    // -------- MEDIUM (12 sequences, 4 cards) --------
    { id: 13, tier: "medium", title: "Butterfly Story",     scene: "butterfly",   count: 4, stages: [0, 1, 2, 3] },
    { id: 14, tier: "medium", title: "Morning Routine",     scene: "bedRoutine",  count: 4, stages: [0, 1, 2, 3] },
    { id: 15, tier: "medium", title: "Bake a Cake",         scene: "cake",        count: 4, stages: [0, 1, 2, 3] },
    { id: 16, tier: "medium", title: "Morning to Night",    scene: "dayCycle",    count: 4, stages: [0, 1, 2, 3] },
    { id: 17, tier: "medium", title: "Grow a Garden",       scene: "plant",       count: 4, stages: [0, 1, 2, 3] },
    { id: 18, tier: "medium", title: "Hatching Day",        scene: "egg",         count: 4, stages: [0, 1, 2, 3] },
    { id: 19, tier: "medium", title: "Build a Sandwich",    scene: "sandwich",    count: 4, stages: [0, 1, 2, 3] },
    { id: 20, tier: "medium", title: "Make a Pizza",        scene: "pizza",       count: 4, stages: [0, 1, 2, 3] },
    { id: 21, tier: "medium", title: "Ice Cream Cone",      scene: "icecream",    count: 4, stages: [0, 1, 2, 3] },
    { id: 22, tier: "medium", title: "Cook Warm Soup",      scene: "soup",        count: 4, stages: [0, 1, 2, 3] },
    { id: 23, tier: "medium", title: "Moon Phases",         scene: "moon",        count: 4, stages: [0, 1, 2, 3] },
    { id: 24, tier: "medium", title: "Fish Tank Setup",     scene: "fishTank",    count: 4, stages: [0, 1, 2, 3] },

    // -------- HARD (8 sequences, 5 cards) --------
    { id: 25, tier: "hard",   title: "Melting Snowman",     scene: "snowmanMelt", count: 5, stages: [0, 1, 2, 3, 4] },
    { id: 26, tier: "hard",   title: "Wheat to Bread",      scene: "bread",       count: 5, stages: [0, 1, 2, 3, 4] },
    { id: 27, tier: "hard",   title: "Rain to Rainbow",     scene: "rainCycle",   count: 5, stages: [0, 1, 2, 3, 4] },
    { id: 28, tier: "hard",   title: "Build a House",       scene: "house",       count: 5, stages: [0, 1, 2, 3, 4] },
    { id: 29, tier: "hard",   title: "Rocket to Space",     scene: "rocket",      count: 5, stages: [0, 1, 2, 3, 4] },
    { id: 30, tier: "hard",   title: "Tree Seasons",        scene: "treeSeasons", count: 5, stages: [0, 1, 2, 3, 4] },
    { id: 31, tier: "hard",   title: "Melting Candle",      scene: "candle",      count: 5, stages: [0, 1, 2, 3, 4] },
    { id: 32, tier: "hard",   title: "Paint a Picture",     scene: "paint",       count: 5, stages: [0, 1, 2, 3, 4] }
  ];

  global.SequenceData = { TIER_INFO, SEQUENCES };
})(typeof window !== "undefined" ? window : globalThis);
