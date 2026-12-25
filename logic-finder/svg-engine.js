(function (global) {
  "use strict";

  const PALETTE = {
    red:    { fill: "#FF5C5C", stroke: "#B82828", soft: "#FFE3E3" },
    blue:   { fill: "#3B9EFF", stroke: "#185FA5", soft: "#DCEEFF" },
    green:  { fill: "#46C45B", stroke: "#217A32", soft: "#DFF8E3" },
    yellow: { fill: "#FFD43B", stroke: "#B8860B", soft: "#FFF6CC" },
    orange: { fill: "#FF922B", stroke: "#BA5A0C", soft: "#FFEAD6" },
    purple: { fill: "#9775FA", stroke: "#5B38BA", soft: "#ECE4FF" },
    pink:   { fill: "#F06595", stroke: "#A62657", soft: "#FFE0EC" },
    teal:   { fill: "#20C997", stroke: "#0D7A5C", soft: "#D7F9EE" },
    brown:  { fill: "#B07A4B", stroke: "#6E4420", soft: "#F2E5D7" }
  };

  let uidCounter = 0;

  function regularPolygonPoints(cx, cy, r, sides, startAngleDeg = -90) {
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const a = ((startAngleDeg + (360 / sides) * i) * Math.PI) / 180;
      pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
    }
    return pts.join(" ");
  }

  function starPoints(cx, cy, outerR, innerR, points = 5) {
    const pts = [];
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = ((-90 + (180 / points) * i) * Math.PI) / 180;
      pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
    }
    return pts.join(" ");
  }

  function shapeGeometry(shape, cx, cy, r, missingCorner = false) {
    switch (shape) {
      case "circle":
        return `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
      case "oval":
        return `<ellipse cx="${cx}" cy="${cy}" rx="${(r * 1.12).toFixed(1)}" ry="${(r * 0.72).toFixed(1)}"/>`;
      case "triangle":
        return `<polygon points="${regularPolygonPoints(cx, cy + r * 0.12, r * 1.08, 3, -90)}"/>`;
      case "square": {
        const s = r * 1.65;
        const x = cx - s / 2;
        const y = cy - s / 2;
        if (missingCorner) {
          const cut = s * 0.34;
          return `<path d="M${x},${y + 4} Q${x},${y} ${x + 4},${y} L${x + s - cut},${y} L${x + s},${y + cut} L${x + s},${y + s - 4} Q${x + s},${y + s} ${x + s - 4},${y + s} L${x + 4},${y + s} Q${x},${y + s} ${x},${y + s - 4} Z"/>`;
        }
        return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" rx="7"/>`;
      }
      case "rectangle": {
        const w = r * 1.95;
        const h = r * 1.15;
        const x = cx - w / 2;
        const y = cy - h / 2;
        if (missingCorner) {
          const cut = h * 0.42;
          return `<path d="M${x},${y + 5} Q${x},${y} ${x + 5},${y} L${x + w - cut},${y} L${x + w},${y + cut} L${x + w},${y + h - 5} Q${x + w},${y + h} ${x + w - 5},${y + h} L${x + 5},${y + h} Q${x},${y + h} ${x},${y + h - 5} Z"/>`;
        }
        return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="7"/>`;
      }
      case "diamond":
        return `<polygon points="${cx},${cy - r * 1.08} ${cx + r * 0.88},${cy} ${cx},${cy + r * 1.08} ${cx - r * 0.88},${cy}"/>`;
      case "pentagon":
        return `<polygon points="${regularPolygonPoints(cx, cy + 2, r * 1.04, 5, -90)}"/>`;
      case "hexagon":
        return `<polygon points="${regularPolygonPoints(cx, cy, r * 1.04, 6, -30)}"/>`;
      case "star":
        return `<polygon points="${starPoints(cx, cy + 2, r * 1.08, r * 0.48, 5)}"/>`;
      case "heart": {
        const k = r / 30;
        return `<path d="M${cx},${cy + 24 * k} C${cx - 32 * k},${cy + 2 * k} ${cx - 34 * k},${cy - 26 * k} ${cx - 12 * k},${cy - 26 * k} C${cx - 2 * k},${cy - 26 * k} ${cx},${cy - 16 * k} ${cx},${cy - 16 * k} C${cx},${cy - 16 * k} ${cx + 2 * k},${cy - 26 * k} ${cx + 12 * k},${cy - 26 * k} C${cx + 34 * k},${cy - 26 * k} ${cx + 32 * k},${cy + 2 * k} ${cx},${cy + 24 * k} Z"/>`;
      }
      case "crescent": {
        const k = r / 30;
        return `<path d="M${cx + 8 * k},${cy - 28 * k} A${28 * k},${28 * k} 0 1,0 ${cx + 8 * k},${cy + 28 * k} A${21 * k},${21 * k} 0 1,1 ${cx + 8 * k},${cy - 28 * k} Z"/>`;
      }
      case "arrow": {
        const k = r / 30;
        return `<path d="M${cx},${cy - 30 * k} L${cx + 24 * k},${cy - 2 * k} L${cx + 10 * k},${cy - 2 * k} L${cx + 10 * k},${cy + 28 * k} L${cx - 10 * k},${cy + 28 * k} L${cx - 10 * k},${cy - 2 * k} L${cx - 24 * k},${cy - 2 * k} Z"/>`;
      }
      case "flag": {
        const k = r / 30;
        return `<path d="M${cx - 16 * k},${cy - 28 * k} L${cx + 24 * k},${cy - 14 * k} L${cx - 16 * k},${cy + 2 * k} L${cx - 16 * k},${cy + 28 * k} L${cx - 22 * k},${cy + 28 * k} L${cx - 22 * k},${cy - 28 * k} Z"/>`;
      }
      case "semicircle": {
        const k = r;
        return `<path d="M${cx - k},${cy + k * 0.35} A${k},${k} 0 0,1 ${cx + k},${cy + k * 0.35} Z"/>`;
      }
      default:
        return `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
    }
  }

  function pipCoords(count, x, y, w, h) {
    const cx = x + w / 2;
    const cy = y + h / 2;
    const dx = w * 0.25;
    const dy = h * 0.26;
    const map = {
      0: [],
      1: [[cx, cy]],
      2: [[cx - dx, cy - dy], [cx + dx, cy + dy]],
      3: [[cx - dx, cy - dy], [cx, cy], [cx + dx, cy + dy]],
      4: [[cx - dx, cy - dy], [cx + dx, cy - dy], [cx - dx, cy + dy], [cx + dx, cy + dy]],
      5: [[cx - dx, cy - dy], [cx + dx, cy - dy], [cx, cy], [cx - dx, cy + dy], [cx + dx, cy + dy]],
      6: [[cx - dx, cy - dy], [cx + dx, cy - dy], [cx - dx, cy], [cx + dx, cy], [cx - dx, cy + dy], [cx + dx, cy + dy]],
      7: [[cx - dx, cy - dy], [cx + dx, cy - dy], [cx - dx, cy], [cx, cy], [cx + dx, cy], [cx - dx, cy + dy], [cx + dx, cy + dy]],
      8: [[cx - dx, cy - dy], [cx, cy - dy], [cx + dx, cy - dy], [cx - dx, cy], [cx + dx, cy], [cx - dx, cy + dy], [cx, cy + dy], [cx + dx, cy + dy]],
      9: [[cx - dx, cy - dy], [cx, cy - dy], [cx + dx, cy - dy], [cx - dx, cy], [cx, cy], [cx + dx, cy], [cx - dx, cy + dy], [cx, cy + dy], [cx + dx, cy + dy]]
    };
    return map[Math.max(0, Math.min(9, count))] || [];
  }

  function renderShape(spec) {
    const uid = `lf${++uidCounter}`;
    const pal = PALETTE[spec.color] || PALETTE.blue;
    const sizeMap = { sm: 18, md: 27, lg: 35 };
    const r = sizeMap[spec.size] || sizeMap.md;
    const rot = spec.rot || 0;
    const geom = shapeGeometry(spec.shape, 50, 50, r, !!spec.missingCorner);
    const pattern = spec.pattern || "solid";

    let defs = "";
    let fillAttr = pal.fill;
    let extra = "";

    if (pattern === "hollow") {
      fillAttr = "#FFFFFF";
    } else if (pattern === "stripes_h" || pattern === "stripes_v") {
      const tr = pattern === "stripes_v" ? ' patternTransform="rotate(90)"' : "";
      defs = `<defs><pattern id="${uid}" width="10" height="10" patternUnits="userSpaceOnUse"${tr}>
        <rect width="10" height="10" fill="${pal.soft}"/>
        <rect width="10" height="4.5" fill="${pal.fill}"/>
      </pattern></defs>`;
      fillAttr = `url(#${uid})`;
    } else if (pattern === "dots") {
      defs = `<defs><pattern id="${uid}" width="12" height="12" patternUnits="userSpaceOnUse">
        <rect width="12" height="12" fill="${pal.soft}"/>
        <circle cx="6" cy="6" r="2.6" fill="${pal.fill}"/>
      </pattern></defs>`;
      fillAttr = `url(#${uid})`;
    } else if (pattern === "half") {
      defs = `<defs><linearGradient id="${uid}" x1="0" x2="1" y1="0" y2="0">
        <stop offset="50%" stop-color="${pal.fill}"/>
        <stop offset="50%" stop-color="#FFFFFF"/>
      </linearGradient></defs>`;
      fillAttr = `url(#${uid})`;
    }

    if (spec.innerShape) {
      const ipal = PALETTE[spec.innerColor] || PALETTE.yellow;
      extra += `<g fill="${ipal.fill}" stroke="${ipal.stroke}" stroke-width="2.2" stroke-linejoin="round">
        ${shapeGeometry(spec.innerShape, 50, 50, r * 0.42, false)}
      </g>`;
    }

    if (typeof spec.dots === "number" && spec.dots > 0) {
      const pts = pipCoords(spec.dots, 50 - r * 0.8, 50 - r * 0.8, r * 1.6, r * 1.6);
      extra += `<g class="lf-count-dots" fill="#FFFFFF" stroke="#2D3142" stroke-width="1.6">
        ${pts.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.1"/>`).join("")}
      </g>`;
    }

    const strokeW = pattern === "hollow" ? 6.5 : 4.2;
    return `${defs}
      <g class="lf-rot-target" transform="rotate(${rot} 50 50)">
        <g fill="${fillAttr}" stroke="${pal.stroke}" stroke-width="${strokeW}" stroke-linejoin="round">
          ${geom}
        </g>
        ${extra}
      </g>`;
  }

  function renderDomino(spec) {
    const pal = PALETTE[spec.color] || PALETTE.blue;
    const rot = spec.rot || 0;
    const pipsA = pipCoords(spec.a || 0, 26, 12, 48, 36);
    const pipsB = pipCoords(spec.b || 0, 26, 52, 48, 36);
    return `
      <g class="lf-rot-target" transform="rotate(${rot} 50 50)">
        <rect x="24" y="10" width="52" height="80" rx="11" fill="#FFFFFF" stroke="${pal.stroke}" stroke-width="4.5"/>
        <line x1="29" y1="50" x2="71" y2="50" stroke="${pal.stroke}" stroke-width="3.2" stroke-linecap="round"/>
        <g class="lf-count-dots" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="1.2">
          ${pipsA.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.4"/>`).join("")}
          ${pipsB.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.4"/>`).join("")}
        </g>
      </g>`;
  }

  function renderLadybug(spec) {
    const pal = PALETTE[spec.color] || PALETTE.red;
    const rot = spec.rot || 0;
    const count = Math.max(0, Math.min(8, spec.spots || 0));
    // Symmetrical left/right spot layouts on the wings
    const leftPts = [
      [39, 44], [36, 58], [41, 70], [33, 50]
    ];
    const rightPts = [
      [61, 44], [64, 58], [59, 70], [67, 50]
    ];
    const spots = [];
    for (let i = 0; i < count; i++) {
      if (i % 2 === 0) spots.push(leftPts[Math.floor(i / 2)]);
      else spots.push(rightPts[Math.floor(i / 2)]);
    }
    return `
      <g class="lf-rot-target" transform="rotate(${rot} 50 50)">
        <!-- Legs -->
        <g stroke="#2D3142" stroke-width="3.5" stroke-linecap="round">
          <line x1="24" y1="42" x2="14" y2="38"/>
          <line x1="21" y1="56" x2="11" y2="56"/>
          <line x1="24" y1="70" x2="14" y2="74"/>
          <line x1="76" y1="42" x2="86" y2="38"/>
          <line x1="79" y1="56" x2="89" y2="56"/>
          <line x1="76" y1="70" x2="86" y2="74"/>
        </g>
        <!-- Antennae -->
        <g stroke="#2D3142" stroke-width="3" fill="none" stroke-linecap="round">
          <path d="M43,22 Q39,12 34,13"/>
          <path d="M57,22 Q61,12 66,13"/>
        </g>
        <!-- Head -->
        <circle cx="50" cy="28" r="13" fill="#2D3142"/>
        <circle cx="45" cy="26" r="2.6" fill="#FFFFFF"/>
        <circle cx="55" cy="26" r="2.6" fill="#FFFFFF"/>
        <!-- Shell -->
        <ellipse cx="50" cy="57" rx="26" ry="27" fill="${pal.fill}" stroke="#2D3142" stroke-width="3.8"/>
        <line x1="50" y1="31" x2="50" y2="83" stroke="#2D3142" stroke-width="3.4"/>
        <!-- Exact spots -->
        <g class="lf-count-dots" fill="#2D3142">
          ${spots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.6"/>`).join("")}
        </g>
      </g>`;
  }

  function renderCluster(spec) {
    const pal = PALETTE[spec.color] || PALETTE.purple;
    const count = Math.max(1, Math.min(9, spec.count || 1));
    const itemShape = spec.itemShape || "circle";
    const pts = pipCoords(count, 12, 12, 76, 76);
    const r = count <= 4 ? 11.5 : count <= 6 ? 9.5 : 8.2;
    return `
      <rect x="10" y="10" width="80" height="80" rx="18" fill="${pal.soft}" stroke="${pal.stroke}" stroke-width="2.5" stroke-dasharray="6 5" opacity="0.65"/>
      <g class="lf-count-dots" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="2.8" stroke-linejoin="round">
        ${pts.map(([x, y]) => shapeGeometry(itemShape, x, y, r, false)).join("")}
      </g>`;
  }

  function renderIcon(spec) {
    const rot = spec.rot || 0;
    const sizeScale = spec.size === "sm" ? 0.68 : spec.size === "lg" ? 1.06 : 0.9;
    const pal = PALETTE[spec.color] || null;
    let body = "";

    switch (spec.icon) {
      // ---- VEHICLES ----
      case "car": {
        const c = pal ? pal.fill : "#FF5C5C";
        const s = pal ? pal.stroke : "#B82828";
        body = `
          <path d="M16,58 L22,38 Q25,31 33,31 L67,31 Q75,31 78,38 L84,58 L86,58 Q90,58 90,64 L90,71 Q90,75 85,75 L15,75 Q10,75 10,71 L10,64 Q10,58 14,58 Z" fill="${c}" stroke="${s}" stroke-width="3.6" stroke-linejoin="round"/>
          <path d="M27,54 L31,40 Q33,37 37,37 L63,37 Q67,37 69,40 L73,54 Z" fill="#DCEEFF" stroke="${s}" stroke-width="2.5"/>
          <circle cx="29" cy="75" r="10.5" fill="#2D3142"/><circle cx="29" cy="75" r="4.5" fill="#E9ECEF"/>
          <circle cx="71" cy="75" r="10.5" fill="#2D3142"/><circle cx="71" cy="75" r="4.5" fill="#E9ECEF"/>
          <rect x="81" y="61" width="6" height="5" rx="2" fill="#FFD43B"/>`;
        break;
      }
      case "boat": {
        const c = pal ? pal.fill : "#3B9EFF";
        const s = pal ? pal.stroke : "#185FA5";
        body = `
          <line x1="48" y1="15" x2="48" y2="59" stroke="#6E4420" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M50,18 L80,50 L50,50 Z" fill="#FFFFFF" stroke="${s}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M46,25 L26,50 L46,50 Z" fill="#FFD43B" stroke="#B8860B" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M12,59 L88,59 L76,78 Q73,82 67,82 L33,82 Q27,82 24,78 Z" fill="${c}" stroke="${s}" stroke-width="3.6" stroke-linejoin="round"/>
          <path d="M14,85 Q28,79 42,85 Q56,91 70,85 Q80,81 88,85" fill="none" stroke="#3B9EFF" stroke-width="3.5" stroke-linecap="round"/>`;
        break;
      }
      case "plane": {
        const c = pal ? pal.fill : "#3B9EFF";
        const s = pal ? pal.stroke : "#185FA5";
        body = `
          <path d="M14,50 L36,44 L50,16 L60,16 L54,44 L78,42 L86,31 L92,31 L87,47 L92,63 L86,63 L78,54 L54,54 L60,82 L50,82 L36,56 L14,56 Q8,53 14,50 Z" fill="${c}" stroke="${s}" stroke-width="3.4" stroke-linejoin="round"/>
          <circle cx="26" cy="52" r="3" fill="#DCEEFF"/>
          <circle cx="37" cy="50" r="3" fill="#DCEEFF"/>`;
        break;
      }
      case "train": {
        const c = pal ? pal.fill : "#46C45B";
        const s = pal ? pal.stroke : "#217A32";
        body = `
          <rect x="18" y="34" width="64" height="36" rx="8" fill="${c}" stroke="${s}" stroke-width="3.6"/>
          <rect x="52" y="20" width="28" height="22" rx="5" fill="#FF922B" stroke="#BA5A0C" stroke-width="3.2"/>
          <rect x="58" y="26" width="16" height="11" rx="2" fill="#DCEEFF" stroke="#185FA5" stroke-width="2"/>
          <rect x="26" y="20" width="12" height="15" rx="3" fill="#2D3142"/>
          <circle cx="30" cy="14" r="5" fill="#E9ECEF" stroke="#ADB5BD" stroke-width="2"/>
          <circle cx="38" cy="10" r="3.5" fill="#E9ECEF" stroke="#ADB5BD" stroke-width="1.5"/>
          <circle cx="30" cy="74" r="9" fill="#2D3142"/><circle cx="30" cy="74" r="3.8" fill="#FFD43B"/>
          <circle cx="52" cy="74" r="9" fill="#2D3142"/><circle cx="52" cy="74" r="3.8" fill="#FFD43B"/>
          <circle cx="72" cy="74" r="9" fill="#2D3142"/><circle cx="72" cy="74" r="3.8" fill="#FFD43B"/>
          <polygon points="18,62 9,75 18,75" fill="#FF5C5C" stroke="#B82828" stroke-width="2.5" stroke-linejoin="round"/>`;
        break;
      }

      // ---- WEATHER ----
      case "sun": {
        body = `
          <g stroke="#FF922B" stroke-width="5.5" stroke-linecap="round">
            <line x1="50" y1="10" x2="50" y2="21"/>
            <line x1="50" y1="79" x2="50" y2="90"/>
            <line x1="10" y1="50" x2="21" y2="50"/>
            <line x1="79" y1="50" x2="90" y2="50"/>
            <line x1="22" y1="22" x2="30" y2="30"/>
            <line x1="70" y1="70" x2="78" y2="78"/>
            <line x1="78" y1="22" x2="70" y2="30"/>
            <line x1="30" y1="70" x2="22" y2="78"/>
          </g>
          <circle cx="50" cy="50" r="23" fill="#FFD43B" stroke="#BA5A0C" stroke-width="3.8"/>`;
        break;
      }
      case "cloud": {
        body = `
          <path d="M26,70 L74,70 A16,16 0 0,0 74,39 A20,20 0 0,0 37,33 A17,17 0 0,0 26,70 Z" fill="#EDF2F7" stroke="#5C7CFA" stroke-width="3.8" stroke-linejoin="round"/>`;
        break;
      }
      case "rain": {
        body = `
          <path d="M26,56 L74,56 A15,15 0 0,0 74,27 A18,18 0 0,0 38,22 A15,15 0 0,0 26,56 Z" fill="#CED4DA" stroke="#495057" stroke-width="3.5" stroke-linejoin="round"/>
          <g fill="#3B9EFF" stroke="#185FA5" stroke-width="1.8">
            <path d="M34,66 C34,66 28,76 28,80 A6,6 0 0,0 40,80 C40,76 34,66 34,66 Z"/>
            <path d="M52,66 C52,66 46,76 46,80 A6,6 0 0,0 58,80 C58,76 52,66 52,66 Z"/>
            <path d="M70,66 C70,66 64,76 64,80 A6,6 0 0,0 76,80 C76,76 70,66 70,66 Z"/>
          </g>`;
        break;
      }
      case "snow": {
        body = `
          <g stroke="#3B9EFF" stroke-width="5.5" stroke-linecap="round">
            <line x1="50" y1="12" x2="50" y2="88"/>
            <line x1="12" y1="50" x2="88" y2="50"/>
            <line x1="23" y1="23" x2="77" y2="77"/>
            <line x1="77" y1="23" x2="23" y2="77"/>
          </g>
          <circle cx="50" cy="50" r="10" fill="#DCEEFF" stroke="#185FA5" stroke-width="3"/>`;
        break;
      }

      // ---- TOOLS ----
      case "hammer": {
        body = `
          <rect x="44" y="34" width="12" height="52" rx="5" fill="#C78A4E" stroke="#6E4420" stroke-width="3.5"/>
          <path d="M22,22 L72,22 Q80,22 82,30 L74,38 L66,34 L22,34 Q16,34 16,28 Q16,22 22,22 Z" fill="#868E96" stroke="#343A40" stroke-width="3.5" stroke-linejoin="round"/>`;
        break;
      }
      case "wrench": {
        body = `
          <g transform="rotate(-35 50 50)">
            <rect x="43" y="28" width="14" height="54" rx="6" fill="#ADB5BD" stroke="#343A40" stroke-width="3.5"/>
            <path d="M35,12 A18,18 0 1,0 65,12 L58,26 L42,26 Z" fill="#CED4DA" stroke="#343A40" stroke-width="3.5" stroke-linejoin="round"/>
            <circle cx="50" cy="79" r="9" fill="#CED4DA" stroke="#343A40" stroke-width="3.5"/>
            <circle cx="50" cy="79" r="3.5" fill="#FFFFFF"/>
          </g>`;
        break;
      }
      case "scissors": {
        body = `
          <g stroke="#495057" stroke-width="5.5" stroke-linecap="round">
            <line x1="36" y1="62" x2="72" y2="18"/>
            <line x1="64" y1="62" x2="28" y2="18"/>
          </g>
          <circle cx="32" cy="72" r="13" fill="none" stroke="#FF5C5C" stroke-width="6"/>
          <circle cx="68" cy="72" r="13" fill="none" stroke="#FF5C5C" stroke-width="6"/>
          <circle cx="50" cy="45" r="4.5" fill="#FFD43B" stroke="#2D3142" stroke-width="2"/>`;
        break;
      }
      case "brush": {
        body = `
          <g transform="rotate(35 50 50)">
            <rect x="44" y="42" width="12" height="44" rx="5" fill="#C78A4E" stroke="#6E4420" stroke-width="3.2"/>
            <rect x="41" y="34" width="18" height="10" rx="2" fill="#CED4DA" stroke="#343A40" stroke-width="2.8"/>
            <path d="M41,34 Q38,14 50,10 Q62,14 59,34 Z" fill="#9775FA" stroke="#5B38BA" stroke-width="3.2"/>
          </g>`;
        break;
      }

      // ---- FOOD ----
      case "apple": {
        const c = pal ? pal.fill : "#FF5C5C";
        const s = pal ? pal.stroke : "#B82828";
        body = `
          <path d="M50,28 Q50,14 60,12" fill="none" stroke="#6E4420" stroke-width="4.5" stroke-linecap="round"/>
          <ellipse cx="62" cy="20" rx="11" ry="6" transform="rotate(-24 62 20)" fill="#46C45B" stroke="#217A32" stroke-width="2.5"/>
          <path d="M50,30 C32,20 16,38 20,60 C24,80 40,86 50,80 C60,86 76,80 80,60 C84,38 68,20 50,30 Z" fill="${c}" stroke="${s}" stroke-width="3.8"/>
          <ellipse cx="35" cy="48" rx="5" ry="9" transform="rotate(15 35 48)" fill="#FFFFFF" opacity="0.4"/>`;
        break;
      }
      case "banana": {
        body = `
          <path d="M26,22 C24,52 44,78 78,76 C84,75 84,65 76,63 C52,61 38,44 38,20 Q36,12 26,22 Z" fill="#FFD43B" stroke="#B8860B" stroke-width="3.8" stroke-linejoin="round"/>
          <circle cx="30" cy="18" r="4" fill="#6E4420"/>
          <circle cx="80" cy="70" r="3.5" fill="#6E4420"/>`;
        break;
      }
      case "carrot": {
        body = `
          <g fill="#46C45B" stroke="#217A32" stroke-width="2.6">
            <ellipse cx="50" cy="18" rx="7" ry="11"/>
            <ellipse cx="39" cy="23" rx="6" ry="10" transform="rotate(-32 39 23)"/>
            <ellipse cx="61" cy="23" rx="6" ry="10" transform="rotate(32 61 23)"/>
          </g>
          <path d="M32,34 Q50,24 68,34 L50,88 Z" fill="#FF922B" stroke="#BA5A0C" stroke-width="3.8" stroke-linejoin="round"/>
          <line x1="42" y1="48" x2="54" y2="48" stroke="#BA5A0C" stroke-width="2.8" stroke-linecap="round"/>
          <line x1="46" y1="62" x2="56" y2="62" stroke="#BA5A0C" stroke-width="2.8" stroke-linecap="round"/>`;
        break;
      }
      case "cupcake": {
        body = `
          <path d="M26,54 L74,54 L66,84 L34,84 Z" fill="#FF922B" stroke="#BA5A0C" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M22,54 Q22,34 38,34 Q42,20 58,24 Q74,26 78,44 Q82,54 74,54 Z" fill="#F06595" stroke="#A62657" stroke-width="3.5" stroke-linejoin="round"/>
          <circle cx="50" cy="19" r="7" fill="#FF5C5C" stroke="#B82828" stroke-width="2.6"/>
          <line x1="42" y1="58" x2="44" y2="82" stroke="#BA5A0C" stroke-width="2.2"/>
          <line x1="58" y1="58" x2="56" y2="82" stroke="#BA5A0C" stroke-width="2.2"/>`;
        break;
      }

      // ---- ANIMALS ----
      case "fish": {
        const c = pal ? pal.fill : "#3B9EFF";
        const s = pal ? pal.stroke : "#185FA5";
        body = `
          <polygon points="72,50 90,32 90,68" fill="${c}" stroke="${s}" stroke-width="3.4" stroke-linejoin="round"/>
          <ellipse cx="46" cy="50" rx="30" ry="20" fill="${c}" stroke="${s}" stroke-width="3.6"/>
          <circle cx="30" cy="46" r="5" fill="#FFFFFF"/><circle cx="29" cy="46" r="2.6" fill="#2D3142"/>
          <path d="M44,31 Q52,20 60,33" fill="#FFD43B" stroke="${s}" stroke-width="2.5"/>
          <path d="M46,44 Q52,50 46,56" fill="none" stroke="${s}" stroke-width="2.8" stroke-linecap="round"/>`;
        break;
      }
      case "bird": {
        const c = pal ? pal.fill : "#FFD43B";
        const s = pal ? pal.stroke : "#BA5A0C";
        body = `
          <polygon points="22,48 8,44 20,56" fill="#FF922B" stroke="#BA5A0C" stroke-width="2.8" stroke-linejoin="round"/>
          <circle cx="48" cy="52" r="25" fill="${c}" stroke="${s}" stroke-width="3.6"/>
          <ellipse cx="56" cy="58" rx="14" ry="9" transform="rotate(-18 56 58)" fill="#FF922B" stroke="${s}" stroke-width="2.6"/>
          <circle cx="36" cy="44" r="4.5" fill="#2D3142"/><circle cx="34.5" cy="42.5" r="1.6" fill="#FFFFFF"/>
          <polygon points="70,40 84,32 76,56" fill="${c}" stroke="${s}" stroke-width="3.2" stroke-linejoin="round"/>
          <line x1="42" y1="77" x2="40" y2="88" stroke="#BA5A0C" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="56" y1="77" x2="58" y2="88" stroke="#BA5A0C" stroke-width="3.5" stroke-linecap="round"/>`;
        break;
      }
      case "cat": {
        const c = pal ? pal.fill : "#FF922B";
        const s = pal ? pal.stroke : "#BA5A0C";
        body = `
          <polygon points="24,42 22,16 44,30" fill="${c}" stroke="${s}" stroke-width="3.5" stroke-linejoin="round"/>
          <polygon points="76,42 78,16 56,30" fill="${c}" stroke="${s}" stroke-width="3.5" stroke-linejoin="round"/>
          <circle cx="50" cy="56" r="28" fill="${c}" stroke="${s}" stroke-width="3.6"/>
          <circle cx="39" cy="50" r="4.2" fill="#2D3142"/>
          <circle cx="61" cy="50" r="4.2" fill="#2D3142"/>
          <polygon points="50,58 45,64 55,64" fill="#F06595"/>
          <g stroke="#2D3142" stroke-width="2.4" stroke-linecap="round">
            <line x1="16" y1="58" x2="32" y2="60"/>
            <line x1="16" y1="67" x2="32" y2="65"/>
            <line x1="84" y1="58" x2="68" y2="60"/>
            <line x1="84" y1="67" x2="68" y2="65"/>
          </g>`;
        break;
      }
      case "snail": {
        const c = pal ? pal.fill : "#9775FA";
        const s = pal ? pal.stroke : "#5B38BA";
        body = `
          <path d="M16,74 Q22,64 46,64 L78,64 Q86,64 86,74 Q86,80 76,80 L22,80 Q14,80 16,74 Z" fill="#FFD43B" stroke="#BA5A0C" stroke-width="3.2"/>
          <line x1="78" y1="64" x2="84" y2="48" stroke="#BA5A0C" stroke-width="3" stroke-linecap="round"/>
          <line x1="70" y1="64" x2="72" y2="46" stroke="#BA5A0C" stroke-width="3" stroke-linecap="round"/>
          <circle cx="84" cy="46" r="3.5" fill="#2D3142"/>
          <circle cx="72" cy="44" r="3.5" fill="#2D3142"/>
          <circle cx="44" cy="48" r="24" fill="${c}" stroke="${s}" stroke-width="3.6"/>
          <path d="M44,48 m-2,0 a6,6 0 1,0 12,0 a11,11 0 1,0 -22,0 a16,16 0 1,0 32,0" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/>`;
        break;
      }
      default:
        body = `<circle cx="50" cy="50" r="26" fill="#3B9EFF"/>`;
    }

    return `<g class="lf-rot-target" transform="rotate(${rot} 50 50) translate(50 50) scale(${sizeScale}) translate(-50 -50)">${body}</g>`;
  }

  function renderTile(spec, className = "lf-svg") {
    let inner = "";
    if (!spec || spec.kind === "blank") {
      inner = `<text x="50" y="64" text-anchor="middle" font-size="48" font-weight="900" fill="#845EF7" font-family="Nunito, system-ui, sans-serif">?</text>`;
    } else if (spec.kind === "shape") {
      inner = renderShape(spec);
    } else if (spec.kind === "domino") {
      inner = renderDomino(spec);
    } else if (spec.kind === "ladybug") {
      inner = renderLadybug(spec);
    } else if (spec.kind === "cluster") {
      inner = renderCluster(spec);
    } else if (spec.kind === "icon") {
      inner = renderIcon(spec);
    }
    return `<svg class="${className}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
  }

  function iconCategory(iconName) {
    if (["car", "boat", "plane", "train"].includes(iconName)) return "vehicles";
    if (["sun", "cloud", "rain", "snow"].includes(iconName)) return "weather";
    if (["hammer", "wrench", "scissors", "brush"].includes(iconName)) return "tools";
    if (["apple", "banana", "carrot", "cupcake"].includes(iconName)) return "food";
    if (["fish", "bird", "cat", "snail"].includes(iconName)) return "animals";
    return "other";
  }

  const ICON_CATEGORIES = {
    vehicles: ["car", "boat", "plane", "train"],
    weather:  ["sun", "cloud", "rain", "snow"],
    tools:    ["hammer", "wrench", "scissors", "brush"],
    food:     ["apple", "banana", "carrot", "cupcake"],
    animals:  ["fish", "bird", "cat", "snail"]
  };

  global.LogicSVG = {
    PALETTE,
    ICON_CATEGORIES,
    iconCategory,
    renderTile
  };
})(typeof window !== "undefined" ? window : globalThis);
