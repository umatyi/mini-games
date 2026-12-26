(function (global) {
  "use strict";

  const ITEMS = {
    marble:   { weight: 1, label: "Marble",        scale: 0.72 },
    block_s:  { weight: 1, label: "Small Block",   scale: 0.78 },
    apple:    { weight: 2, label: "Apple",         scale: 0.90 },
    block_m:  { weight: 2, label: "Medium Block",  scale: 0.92 },
    orange:   { weight: 3, label: "Orange",        scale: 0.96 },
    bear:     { weight: 3, label: "Toy Bear",      scale: 1.00 },
    block_l:  { weight: 4, label: "Large Block",   scale: 1.04 },
    melon:    { weight: 5, label: "Melon",         scale: 1.12 },
    w1:       { weight: 1, label: "1 Weight",      scale: 0.80 },
    w2:       { weight: 2, label: "2 Weight",      scale: 0.88 },
    w3:       { weight: 3, label: "3 Weight",      scale: 0.95 },
    w4:       { weight: 4, label: "4 Weight",      scale: 1.02 },
    w5:       { weight: 5, label: "5 Weight",      scale: 1.08 },
    mystery_3:{ weight: 3, label: "Mystery Box",   scale: 0.98, mystery: true },
    mystery_4:{ weight: 4, label: "Mystery Box",   scale: 1.00, mystery: true },
    mystery_5:{ weight: 5, label: "Mystery Box",   scale: 1.02, mystery: true },
    mystery_6:{ weight: 6, label: "Mystery Box",   scale: 1.05, mystery: true }
  };

  function itemArt(id) {
    if (id.startsWith("w")) {
      const n = id.slice(1);
      const colors = {
        "1": ["#E7CFA4", "#A67B3E"],
        "2": ["#F2C97D", "#A66E1E"],
        "3": ["#F7B955", "#9C5B0A"],
        "4": ["#E8A33D", "#8A4D05"],
        "5": ["#D98E2B", "#7A4203"]
      };
      const [fill, stroke] = colors[n] || colors["1"];
      return `
        <path d="M40,26 A10,10 0 0,1 60,26" fill="none" stroke="${stroke}" stroke-width="6" stroke-linecap="round"/>
        <path d="M24,30 L76,30 L86,86 Q86,92 78,92 L22,92 Q14,92 14,86 Z" fill="${fill}" stroke="${stroke}" stroke-width="4.5" stroke-linejoin="round"/>
        <line x1="30" y1="40" x2="70" y2="40" stroke="#FFFFFF" stroke-width="3" opacity="0.45" stroke-linecap="round"/>
        <text x="50" y="75" text-anchor="middle" font-size="36" font-weight="900" fill="${stroke}" font-family="Nunito, system-ui, sans-serif">${n}</text>`;
    }

    if (id.startsWith("mystery_")) {
      return `
        <rect x="16" y="24" width="68" height="64" rx="14" fill="#9775FA" stroke="#5B38BA" stroke-width="4.8"/>
        <rect x="12" y="18" width="76" height="16" rx="7" fill="#B197FC" stroke="#5B38BA" stroke-width="4.5"/>
        <text x="50" y="73" text-anchor="middle" font-size="40" font-weight="900" fill="#FFFFFF" font-family="Nunito, system-ui, sans-serif">?</text>`;
    }

    switch (id) {
      case "marble":
        return `
          <circle cx="50" cy="54" r="32" fill="#20C997" stroke="#0D7A5C" stroke-width="4.5"/>
          <path d="M30,44 Q48,26 70,50" fill="none" stroke="#96F2D7" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
          <circle cx="38" cy="39" r="7" fill="#FFFFFF" opacity="0.72"/>`;
      case "block_s":
        return `
          <rect x="22" y="28" width="56" height="56" rx="12" fill="#74C0FC" stroke="#1864AB" stroke-width="4.5"/>
          <rect x="30" y="36" width="40" height="40" rx="7" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.45"/>`;
      case "block_m":
        return `
          <rect x="16" y="30" width="68" height="54" rx="12" fill="#FFA94D" stroke="#BA5A0C" stroke-width="4.5"/>
          <rect x="25" y="39" width="50" height="36" rx="7" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.45"/>`;
      case "block_l":
        return `
          <rect x="10" y="22" width="80" height="66" rx="14" fill="#F06595" stroke="#A62657" stroke-width="4.8"/>
          <rect x="20" y="32" width="60" height="46" rx="8" fill="none" stroke="#FFFFFF" stroke-width="3.2" opacity="0.45"/>`;
      case "apple":
        return `
          <path d="M50,28 Q52,12 62,10" fill="none" stroke="#6E4420" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="64" cy="20" rx="12" ry="6" transform="rotate(-24 64 20)" fill="#46C45B" stroke="#217A32" stroke-width="2.8"/>
          <path d="M50,31 C30,20 14,40 18,64 C22,86 40,92 50,86 C60,92 78,86 82,64 C86,40 70,20 50,31 Z" fill="#FF5C5C" stroke="#B82828" stroke-width="4.5"/>
          <ellipse cx="34" cy="50" rx="6" ry="11" transform="rotate(14 34 50)" fill="#FFFFFF" opacity="0.42"/>`;
      case "orange":
        return `
          <ellipse cx="56" cy="18" rx="12" ry="6" transform="rotate(-18 56 18)" fill="#46C45B" stroke="#217A32" stroke-width="2.8"/>
          <circle cx="50" cy="56" r="34" fill="#FF922B" stroke="#BA5A0C" stroke-width="4.6"/>
          <circle cx="38" cy="44" r="2.8" fill="#FFD8A8"/><circle cx="62" cy="48" r="2.6" fill="#FFD8A8"/>
          <circle cx="46" cy="70" r="2.5" fill="#FFD8A8"/><circle cx="64" cy="68" r="2.4" fill="#FFD8A8"/>`;
      case "bear":
        return `
          <circle cx="28" cy="26" r="13" fill="#C78A4E" stroke="#6E4420" stroke-width="4"/>
          <circle cx="72" cy="26" r="13" fill="#C78A4E" stroke="#6E4420" stroke-width="4"/>
          <circle cx="28" cy="26" r="6" fill="#E8C39E"/>
          <circle cx="72" cy="26" r="6" fill="#E8C39E"/>
          <ellipse cx="50" cy="74" rx="22" ry="18" fill="#C78A4E" stroke="#6E4420" stroke-width="4"/>
          <circle cx="50" cy="44" r="24" fill="#D99B52" stroke="#6E4420" stroke-width="4.2"/>
          <ellipse cx="50" cy="50" rx="11" ry="8" fill="#F3D9B1"/>
          <circle cx="41" cy="40" r="3.4" fill="#2D3142"/><circle cx="59" cy="40" r="3.4" fill="#2D3142"/>
          <ellipse cx="50" cy="48" rx="4.2" ry="3" fill="#4A321F"/>`;
      case "melon":
        return `
          <circle cx="50" cy="54" r="38" fill="#38B000" stroke="#1E6000" stroke-width="4.8"/>
          <path d="M24,28 Q42,54 24,80" fill="none" stroke="#1E6000" stroke-width="4.5" opacity="0.6"/>
          <path d="M50,16 L50,92" fill="none" stroke="#1E6000" stroke-width="4.5" opacity="0.55"/>
          <path d="M76,28 Q58,54 76,80" fill="none" stroke="#1E6000" stroke-width="4.5" opacity="0.6"/>
          <ellipse cx="36" cy="36" rx="8" ry="4" transform="rotate(-30 36 36)" fill="#FFFFFF" opacity="0.32"/>`;
      default:
        return `<circle cx="50" cy="50" r="30" fill="#3B9EFF" stroke="#185FA5" stroke-width="4"/>`;
    }
  }

  function renderItem(id, opts = {}) {
    const info = ITEMS[id] || ITEMS.marble;
    const cls = opts.className || "bs-item-svg";
    const showBadge = !!opts.showWeight && !info.mystery && !id.startsWith("w");
    const badge = showBadge
      ? `<circle cx="80" cy="80" r="16" fill="#2D3142" stroke="#FFFFFF" stroke-width="3.2"/>
         <text x="80" y="86" text-anchor="middle" font-size="18" font-weight="900" fill="#FFFFFF" font-family="Nunito, system-ui, sans-serif">${info.weight}</text>`
      : "";
    return `<svg class="${cls}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${itemArt(id)}${badge}</svg>`;
  }

  function getWeight(id) {
    return (ITEMS[id] && ITEMS[id].weight) || 1;
  }

  global.BalanceItems = { ITEMS, renderItem, getWeight };
})(typeof window !== "undefined" ? window : globalThis);
