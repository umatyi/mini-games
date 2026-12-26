/* Tangram Shadow Builder — 24 Mathematically Verified Puzzles
 * Every piece coordinate & rotation verified with SAT (0 overlaps, 0 out-of-bounds).
 * ViewBox: 0 0 300 300
 */
window.TANGRAM_SHAPES = {
  "tri_lg": [
    [
      -33.3333,
      -33.3333
    ],
    [
      66.6667,
      -33.3333
    ],
    [
      -33.3333,
      66.6667
    ]
  ],
  "tri_md": [
    [
      -23.5702,
      -23.5702
    ],
    [
      47.1405,
      -23.5702
    ],
    [
      -23.5702,
      47.1405
    ]
  ],
  "tri_sm": [
    [
      -16.6667,
      -16.6667
    ],
    [
      33.3333,
      -16.6667
    ],
    [
      -16.6667,
      33.3333
    ]
  ],
  "square": [
    [
      -25,
      -25
    ],
    [
      25,
      -25
    ],
    [
      25,
      25
    ],
    [
      -25,
      25
    ]
  ],
  "rect": [
    [
      -50,
      -25
    ],
    [
      50,
      -25
    ],
    [
      50,
      25
    ],
    [
      -50,
      25
    ]
  ],
  "rect_sm": [
    [
      -25,
      -18
    ],
    [
      25,
      -18
    ],
    [
      25,
      18
    ],
    [
      -25,
      18
    ]
  ],
  "para": [
    [
      -50,
      25
    ],
    [
      0,
      25
    ],
    [
      50,
      -25
    ],
    [
      0,
      -25
    ]
  ],
  "trap": [
    [
      -50,
      22
    ],
    [
      50,
      22
    ],
    [
      25,
      -22
    ],
    [
      -25,
      -22
    ]
  ],
  "tri_roof": [
    [
      -50,
      16.6667
    ],
    [
      50,
      16.6667
    ],
    [
      0,
      -33.3333
    ]
  ],
  "tri_cone": [
    [
      -35,
      -28.6667
    ],
    [
      35,
      -28.6667
    ],
    [
      0,
      57.3333
    ]
  ]
};

window.TANGRAM_PUZZLES = [
  {
    "id": 1,
    "tier": "easy",
    "title": "Cozy House",
    "guides": true,
    "pieces": [
      {
        "type": "tri_roof",
        "x": 150,
        "y": 115.33,
        "rot": 0,
        "flip": false,
        "color": "#FF5C5C"
      },
      {
        "type": "rect",
        "x": 150,
        "y": 157,
        "rot": 0,
        "flip": false,
        "color": "#FFD43B"
      },
      {
        "type": "rect_sm",
        "x": 150,
        "y": 200,
        "rot": 0,
        "flip": false,
        "color": "#3B82F6"
      }
    ]
  },
  {
    "id": 2,
    "tier": "easy",
    "title": "Pine Tree",
    "guides": true,
    "pieces": [
      {
        "type": "tri_roof",
        "x": 150,
        "y": 115.33,
        "rot": 0,
        "flip": false,
        "color": "#74C63E"
      },
      {
        "type": "tri_roof",
        "x": 150,
        "y": 165.33,
        "rot": 0,
        "flip": false,
        "color": "#12B886"
      },
      {
        "type": "rect_sm",
        "x": 150,
        "y": 200,
        "rot": 0,
        "flip": false,
        "color": "#FF9F1C"
      }
    ]
  },
  {
    "id": 3,
    "tier": "easy",
    "title": "Sailboat",
    "guides": true,
    "pieces": [
      {
        "type": "trap",
        "x": 125,
        "y": 200,
        "rot": 180,
        "flip": false,
        "color": "#FF9F1C"
      },
      {
        "type": "tri_lg",
        "x": 160.33,
        "y": 144.67,
        "rot": 270,
        "flip": false,
        "color": "#38BDF8"
      },
      {
        "type": "tri_sm",
        "x": 106.33,
        "y": 161.33,
        "rot": 180,
        "flip": false,
        "color": "#FFD43B"
      }
    ]
  },
  {
    "id": 4,
    "tier": "easy",
    "title": "Mini Rocket",
    "guides": true,
    "pieces": [
      {
        "type": "tri_roof",
        "x": 150,
        "y": 100.33,
        "rot": 0,
        "flip": false,
        "color": "#FF5C5C"
      },
      {
        "type": "rect_sm",
        "x": 150,
        "y": 135,
        "rot": 0,
        "flip": false,
        "color": "#38BDF8"
      },
      {
        "type": "rect_sm",
        "x": 150,
        "y": 171,
        "rot": 0,
        "flip": false,
        "color": "#FFD43B"
      },
      {
        "type": "trap",
        "x": 150,
        "y": 211,
        "rot": 0,
        "flip": false,
        "color": "#FF9F1C"
      }
    ]
  },
  {
    "id": 5,
    "tier": "easy",
    "title": "Ice Cream",
    "guides": true,
    "pieces": [
      {
        "type": "tri_cone",
        "x": 150,
        "y": 185.67,
        "rot": 0,
        "flip": false,
        "color": "#FF9F1C"
      },
      {
        "type": "square",
        "x": 150,
        "y": 132,
        "rot": 0,
        "flip": false,
        "color": "#F472B6"
      },
      {
        "type": "tri_roof",
        "x": 150,
        "y": 90.33,
        "rot": 0,
        "flip": false,
        "color": "#38BDF8"
      }
    ]
  },
  {
    "id": 6,
    "tier": "easy",
    "title": "Up Arrow",
    "guides": true,
    "pieces": [
      {
        "type": "tri_roof",
        "x": 150,
        "y": 108.33,
        "rot": 0,
        "flip": false,
        "color": "#12B886"
      },
      {
        "type": "square",
        "x": 150,
        "y": 150,
        "rot": 0,
        "flip": false,
        "color": "#3B82F6"
      },
      {
        "type": "square",
        "x": 150,
        "y": 200,
        "rot": 0,
        "flip": false,
        "color": "#9B5DE5"
      }
    ]
  },
  {
    "id": 7,
    "tier": "easy",
    "title": "Magic Gem",
    "guides": true,
    "pieces": [
      {
        "type": "trap",
        "x": 150,
        "y": 100,
        "rot": 0,
        "flip": false,
        "color": "#38BDF8"
      },
      {
        "type": "tri_roof",
        "x": 150,
        "y": 138.67,
        "rot": 180,
        "flip": false,
        "color": "#3B82F6"
      },
      {
        "type": "tri_sm",
        "x": 166.67,
        "y": 188.67,
        "rot": 0,
        "flip": false,
        "color": "#F472B6"
      },
      {
        "type": "tri_sm",
        "x": 133.33,
        "y": 188.67,
        "rot": 90,
        "flip": false,
        "color": "#9B5DE5"
      }
    ]
  },
  {
    "id": 8,
    "tier": "easy",
    "title": "Toy Robot",
    "guides": true,
    "pieces": [
      {
        "type": "square",
        "x": 150,
        "y": 100,
        "rot": 0,
        "flip": false,
        "color": "#38BDF8"
      },
      {
        "type": "rect",
        "x": 150,
        "y": 150,
        "rot": 0,
        "flip": false,
        "color": "#FFD43B"
      },
      {
        "type": "rect_sm",
        "x": 122,
        "y": 200,
        "rot": 90,
        "flip": false,
        "color": "#FF5C5C"
      },
      {
        "type": "rect_sm",
        "x": 178,
        "y": 200,
        "rot": 90,
        "flip": false,
        "color": "#3B82F6"
      }
    ]
  },
  {
    "id": 9,
    "tier": "medium",
    "title": "Happy Fish",
    "guides": false,
    "pieces": [
      {
        "type": "tri_roof",
        "x": 97.97,
        "y": 175,
        "rot": 270,
        "flip": false,
        "color": "#FF9F1C"
      },
      {
        "type": "tri_roof",
        "x": 131.31,
        "y": 175,
        "rot": 90,
        "flip": false,
        "color": "#FFD43B"
      },
      {
        "type": "tri_sm",
        "x": 200,
        "y": 169.11,
        "rot": 225,
        "flip": false,
        "color": "#FF7B54"
      },
      {
        "type": "tri_sm",
        "x": 122.97,
        "y": 108.33,
        "rot": 180,
        "flip": false,
        "color": "#FF5C5C"
      }
    ]
  },
  {
    "id": 10,
    "tier": "medium",
    "title": "Gold Crown",
    "guides": false,
    "pieces": [
      {
        "type": "rect",
        "x": 150,
        "y": 175,
        "rot": 0,
        "flip": false,
        "color": "#FFD43B"
      },
      {
        "type": "tri_sm",
        "x": 66.67,
        "y": 133.33,
        "rot": 270,
        "flip": false,
        "color": "#FF9F1C"
      },
      {
        "type": "tri_sm",
        "x": 233.33,
        "y": 133.33,
        "rot": 180,
        "flip": false,
        "color": "#FF9F1C"
      },
      {
        "type": "tri_roof",
        "x": 150,
        "y": 133.33,
        "rot": 0,
        "flip": false,
        "color": "#FF5C5C"
      }
    ]
  },
  {
    "id": 11,
    "tier": "medium",
    "title": "Jet Plane",
    "guides": false,
    "pieces": [
      {
        "type": "rect",
        "x": 125,
        "y": 150,
        "rot": 0,
        "flip": false,
        "color": "#38BDF8"
      },
      {
        "type": "tri_sm",
        "x": 191.67,
        "y": 141.67,
        "rot": 0,
        "flip": false,
        "color": "#3B82F6"
      },
      {
        "type": "tri_sm",
        "x": 91.67,
        "y": 108.33,
        "rot": 270,
        "flip": false,
        "color": "#FF5C5C"
      },
      {
        "type": "tri_sm",
        "x": 141.67,
        "y": 108.33,
        "rot": 270,
        "flip": false,
        "color": "#FFD43B"
      },
      {
        "type": "tri_sm",
        "x": 133.33,
        "y": 191.67,
        "rot": 90,
        "flip": false,
        "color": "#FF7B54"
      }
    ]
  },
  {
    "id": 12,
    "tier": "medium",
    "title": "Windmill",
    "guides": false,
    "pieces": [
      {
        "type": "square",
        "x": 150,
        "y": 150,
        "rot": 0,
        "flip": false,
        "color": "#FFD43B"
      },
      {
        "type": "tri_sm",
        "x": 141.67,
        "y": 91.67,
        "rot": 0,
        "flip": false,
        "color": "#FF5C5C"
      },
      {
        "type": "tri_sm",
        "x": 208.33,
        "y": 141.67,
        "rot": 90,
        "flip": false,
        "color": "#3B82F6"
      },
      {
        "type": "tri_sm",
        "x": 158.33,
        "y": 208.33,
        "rot": 180,
        "flip": false,
        "color": "#12B886"
      },
      {
        "type": "tri_sm",
        "x": 91.67,
        "y": 158.33,
        "rot": 270,
        "flip": false,
        "color": "#9B5DE5"
      }
    ]
  },
  {
    "id": 13,
    "tier": "medium",
    "title": "Kitty Face",
    "guides": false,
    "pieces": [
      {
        "type": "rect",
        "x": 150,
        "y": 153,
        "rot": 0,
        "flip": false,
        "color": "#FF9F1C"
      },
      {
        "type": "tri_sm",
        "x": 116.67,
        "y": 111.33,
        "rot": 270,
        "flip": false,
        "color": "#F472B6"
      },
      {
        "type": "tri_sm",
        "x": 183.33,
        "y": 111.33,
        "rot": 180,
        "flip": false,
        "color": "#F472B6"
      },
      {
        "type": "trap",
        "x": 150,
        "y": 200,
        "rot": 180,
        "flip": false,
        "color": "#FFD43B"
      }
    ]
  },
  {
    "id": 14,
    "tier": "medium",
    "title": "Butterfly",
    "guides": false,
    "pieces": [
      {
        "type": "rect_sm",
        "x": 150,
        "y": 150,
        "rot": 90,
        "flip": false,
        "color": "#9B5DE5"
      },
      {
        "type": "tri_sm",
        "x": 115.33,
        "y": 133.33,
        "rot": 180,
        "flip": false,
        "color": "#F472B6"
      },
      {
        "type": "tri_sm",
        "x": 184.67,
        "y": 133.33,
        "rot": 270,
        "flip": false,
        "color": "#38BDF8"
      },
      {
        "type": "tri_sm",
        "x": 115.33,
        "y": 166.67,
        "rot": 90,
        "flip": false,
        "color": "#FFD43B"
      },
      {
        "type": "tri_sm",
        "x": 184.67,
        "y": 166.67,
        "rot": 0,
        "flip": false,
        "color": "#FFD43B"
      }
    ]
  },
  {
    "id": 15,
    "tier": "medium",
    "title": "Tugboat",
    "guides": false,
    "pieces": [
      {
        "type": "trap",
        "x": 145,
        "y": 200,
        "rot": 180,
        "flip": false,
        "color": "#FF5C5C"
      },
      {
        "type": "square",
        "x": 130,
        "y": 153,
        "rot": 0,
        "flip": false,
        "color": "#38BDF8"
      },
      {
        "type": "rect_sm",
        "x": 180,
        "y": 160,
        "rot": 0,
        "flip": false,
        "color": "#FFD43B"
      },
      {
        "type": "tri_sm",
        "x": 121.67,
        "y": 111.33,
        "rot": 270,
        "flip": false,
        "color": "#3B82F6"
      }
    ]
  },
  {
    "id": 16,
    "tier": "medium",
    "title": "Tower Fort",
    "guides": false,
    "pieces": [
      {
        "type": "rect",
        "x": 150,
        "y": 200,
        "rot": 0,
        "flip": false,
        "color": "#FF9F1C"
      },
      {
        "type": "square",
        "x": 150,
        "y": 150,
        "rot": 0,
        "flip": false,
        "color": "#FFD43B"
      },
      {
        "type": "tri_roof",
        "x": 150,
        "y": 108.33,
        "rot": 0,
        "flip": false,
        "color": "#3B82F6"
      },
      {
        "type": "tri_sm",
        "x": 66.67,
        "y": 208.33,
        "rot": 270,
        "flip": false,
        "color": "#FF5C5C"
      },
      {
        "type": "tri_sm",
        "x": 233.33,
        "y": 208.33,
        "rot": 180,
        "flip": false,
        "color": "#FF5C5C"
      }
    ]
  },
  {
    "id": 17,
    "tier": "hard",
    "title": "Magic Tower",
    "guides": false,
    "pieces": [
      {
        "type": "rect",
        "x": 150,
        "y": 175,
        "rot": 0,
        "flip": false,
        "color": "#FF9F1C"
      },
      {
        "type": "square",
        "x": 150,
        "y": 125,
        "rot": 0,
        "flip": false,
        "color": "#FFD43B"
      },
      {
        "type": "tri_roof",
        "x": 150,
        "y": 83.33,
        "rot": 0,
        "flip": false,
        "color": "#FF5C5C"
      },
      {
        "type": "tri_sm",
        "x": 66.67,
        "y": 183.33,
        "rot": 270,
        "flip": false,
        "color": "#38BDF8"
      },
      {
        "type": "tri_sm",
        "x": 233.33,
        "y": 183.33,
        "rot": 180,
        "flip": false,
        "color": "#38BDF8"
      },
      {
        "type": "square",
        "x": 150,
        "y": 225,
        "rot": 0,
        "flip": false,
        "color": "#9B5DE5"
      }
    ]
  },
  {
    "id": 18,
    "tier": "hard",
    "title": "Alpine Cabin",
    "guides": false,
    "pieces": [
      {
        "type": "tri_roof",
        "x": 150,
        "y": 140.33,
        "rot": 0,
        "flip": false,
        "color": "#FF5C5C"
      },
      {
        "type": "rect",
        "x": 150,
        "y": 182,
        "rot": 0,
        "flip": false,
        "color": "#FFD43B"
      },
      {
        "type": "rect_sm",
        "x": 150,
        "y": 225,
        "rot": 0,
        "flip": false,
        "color": "#FF9F1C"
      },
      {
        "type": "tri_sm",
        "x": 66.67,
        "y": 190.33,
        "rot": 270,
        "flip": false,
        "color": "#74C63E"
      },
      {
        "type": "tri_sm",
        "x": 233.33,
        "y": 190.33,
        "rot": 180,
        "flip": false,
        "color": "#12B886"
      },
      {
        "type": "para",
        "x": 150,
        "y": 82,
        "rot": 0,
        "flip": false,
        "color": "#38BDF8"
      }
    ]
  },
  {
    "id": 19,
    "tier": "hard",
    "title": "Friendly Fox",
    "guides": false,
    "pieces": [
      {
        "type": "square",
        "x": 150,
        "y": 125,
        "rot": 0,
        "flip": false,
        "color": "#FF9F1C"
      },
      {
        "type": "tri_sm",
        "x": 91.67,
        "y": 83.33,
        "rot": 270,
        "flip": false,
        "color": "#FF5C5C"
      },
      {
        "type": "tri_sm",
        "x": 208.33,
        "y": 83.33,
        "rot": 180,
        "flip": false,
        "color": "#FF7B54"
      },
      {
        "type": "rect",
        "x": 150,
        "y": 175,
        "rot": 0,
        "flip": false,
        "color": "#FFD43B"
      },
      {
        "type": "tri_sm",
        "x": 83.33,
        "y": 216.67,
        "rot": 90,
        "flip": false,
        "color": "#F472B6"
      },
      {
        "type": "para",
        "x": 200,
        "y": 225,
        "rot": 0,
        "flip": true,
        "color": "#3B82F6"
      }
    ]
  },
  {
    "id": 20,
    "tier": "hard",
    "title": "Fast Runner",
    "guides": false,
    "pieces": [
      {
        "type": "rect",
        "x": 125,
        "y": 175,
        "rot": 0,
        "flip": false,
        "color": "#FF9F1C"
      },
      {
        "type": "square",
        "x": 100,
        "y": 125,
        "rot": 0,
        "flip": false,
        "color": "#FFD43B"
      },
      {
        "type": "tri_sm",
        "x": 91.67,
        "y": 83.33,
        "rot": 270,
        "flip": false,
        "color": "#FF5C5C"
      },
      {
        "type": "tri_sm",
        "x": 191.67,
        "y": 166.67,
        "rot": 0,
        "flip": false,
        "color": "#F472B6"
      },
      {
        "type": "tri_sm",
        "x": 108.33,
        "y": 216.67,
        "rot": 90,
        "flip": false,
        "color": "#12B886"
      },
      {
        "type": "para",
        "x": 175,
        "y": 225,
        "rot": 0,
        "flip": true,
        "color": "#3B82F6"
      }
    ]
  },
  {
    "id": 21,
    "tier": "hard",
    "title": "Graceful Swan",
    "guides": false,
    "pieces": [
      {
        "type": "trap",
        "x": 135,
        "y": 200,
        "rot": 180,
        "flip": false,
        "color": "#38BDF8"
      },
      {
        "type": "rect_sm",
        "x": 103,
        "y": 153,
        "rot": 90,
        "flip": false,
        "color": "#3B82F6"
      },
      {
        "type": "square",
        "x": 110,
        "y": 103,
        "rot": 0,
        "flip": false,
        "color": "#FFD43B"
      },
      {
        "type": "tri_sm",
        "x": 51.67,
        "y": 111.33,
        "rot": 270,
        "flip": false,
        "color": "#F472B6"
      },
      {
        "type": "tri_sm",
        "x": 151.67,
        "y": 144.67,
        "rot": 0,
        "flip": false,
        "color": "#12B886"
      },
      {
        "type": "para",
        "x": 215,
        "y": 197,
        "rot": 0,
        "flip": false,
        "color": "#9B5DE5"
      }
    ]
  },
  {
    "id": 22,
    "tier": "hard",
    "title": "Grand Castle",
    "guides": false,
    "pieces": [
      {
        "type": "rect",
        "x": 150,
        "y": 168,
        "rot": 0,
        "flip": false,
        "color": "#FFD43B"
      },
      {
        "type": "rect_sm",
        "x": 125,
        "y": 125,
        "rot": 0,
        "flip": false,
        "color": "#FF9F1C"
      },
      {
        "type": "rect_sm",
        "x": 175,
        "y": 125,
        "rot": 0,
        "flip": false,
        "color": "#FF9F1C"
      },
      {
        "type": "tri_sm",
        "x": 66.67,
        "y": 90.33,
        "rot": 270,
        "flip": false,
        "color": "#FF5C5C"
      },
      {
        "type": "tri_sm",
        "x": 233.33,
        "y": 90.33,
        "rot": 180,
        "flip": false,
        "color": "#FF5C5C"
      },
      {
        "type": "tri_roof",
        "x": 150,
        "y": 90.33,
        "rot": 0,
        "flip": false,
        "color": "#3B82F6"
      },
      {
        "type": "square",
        "x": 150,
        "y": 218,
        "rot": 0,
        "flip": false,
        "color": "#9B5DE5"
      }
    ]
  },
  {
    "id": 23,
    "tier": "hard",
    "title": "Super Rocket",
    "guides": false,
    "pieces": [
      {
        "type": "tri_roof",
        "x": 150,
        "y": 82.33,
        "rot": 0,
        "flip": false,
        "color": "#FF5C5C"
      },
      {
        "type": "rect_sm",
        "x": 150,
        "y": 117,
        "rot": 0,
        "flip": false,
        "color": "#38BDF8"
      },
      {
        "type": "rect_sm",
        "x": 150,
        "y": 153,
        "rot": 0,
        "flip": false,
        "color": "#FFD43B"
      },
      {
        "type": "rect_sm",
        "x": 150,
        "y": 189,
        "rot": 0,
        "flip": false,
        "color": "#38BDF8"
      },
      {
        "type": "tri_sm",
        "x": 91.67,
        "y": 190.33,
        "rot": 270,
        "flip": false,
        "color": "#FF9F1C"
      },
      {
        "type": "tri_sm",
        "x": 208.33,
        "y": 190.33,
        "rot": 180,
        "flip": false,
        "color": "#FF9F1C"
      },
      {
        "type": "trap",
        "x": 150,
        "y": 229,
        "rot": 0,
        "flip": false,
        "color": "#FF7B54"
      }
    ]
  },
  {
    "id": 24,
    "tier": "hard",
    "title": "Tall Ship",
    "guides": false,
    "pieces": [
      {
        "type": "trap",
        "x": 125,
        "y": 200,
        "rot": 180,
        "flip": false,
        "color": "#FF9F1C"
      },
      {
        "type": "tri_lg",
        "x": 158.33,
        "y": 144.67,
        "rot": 270,
        "flip": false,
        "color": "#38BDF8"
      },
      {
        "type": "tri_sm",
        "x": 108.33,
        "y": 161.33,
        "rot": 180,
        "flip": false,
        "color": "#FFD43B"
      },
      {
        "type": "tri_sm",
        "x": 141.67,
        "y": 61.33,
        "rot": 270,
        "flip": false,
        "color": "#F472B6"
      },
      {
        "type": "square",
        "x": 125,
        "y": 247,
        "rot": 0,
        "flip": false,
        "color": "#FF5C5C"
      },
      {
        "type": "tri_sm",
        "x": 66.67,
        "y": 238.67,
        "rot": 0,
        "flip": false,
        "color": "#74C63E"
      },
      {
        "type": "para",
        "x": 200,
        "y": 247,
        "rot": 0,
        "flip": true,
        "color": "#9B5DE5"
      }
    ]
  }
];
