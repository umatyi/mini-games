(function (global) {
  "use strict";

  // Helper sky/ground backdrops for cohesive, crisp card art
  function bg(top, bottom) {
    return `<rect width="120" height="120" rx="18" fill="${top}"/>` +
      (bottom ? `<rect y="82" width="120" height="38" fill="${bottom}"/>` : "");
  }

  function miniSun(x, y, r = 14) {
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFD43B" stroke="#E09124" stroke-width="2.5"/>`;
  }

  function miniCloud(x, y, s = 1, fill = "#FFFFFF", stroke = "#94B4D4") {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-20,8 L20,8 A10,10 0 0,0 18,-10 A13,13 0 0,0 -8,-10 A10,10 0 0,0 -20,8 Z"
        fill="${fill}" stroke="${stroke}" stroke-width="2.4" stroke-linejoin="round"/>
    </g>`;
  }

  const SCENES = {
    // 1. Plant growing (seed -> sprout -> taller -> bud -> flower)
    plant(stage, total) {
      const sky = bg("#E6F7FF", "#B8E994");
      const pot = `<path d="M36,80 L84,80 L76,108 L44,108 Z" fill="#D97E4A" stroke="#8C4A22" stroke-width="3" stroke-linejoin="round"/>
        <rect x="31" y="74" width="58" height="10" rx="4" fill="#E8935F" stroke="#8C4A22" stroke-width="3"/>`;
      if (stage === 0) {
        return sky + `<ellipse cx="60" cy="70" rx="10" ry="7" fill="#A67449" stroke="#5C3B1E" stroke-width="2.5"/>` + pot;
      }
      const norm = total > 1 ? stage / (total - 1) : 1;
      const stemH = Math.round(18 + norm * 36);
      const topY = 74 - stemH;
      let plantArt = `<line x1="60" y1="74" x2="60" y2="${topY}" stroke="#2D9C43" stroke-width="6" stroke-linecap="round"/>`;
      if (norm >= 0.3) {
        plantArt += `<ellipse cx="47" cy="${74 - stemH * 0.45}" rx="12" ry="6" transform="rotate(-24 47 ${74 - stemH * 0.45})" fill="#46C45B" stroke="#1E7A30" stroke-width="2.4"/>`;
      }
      if (norm >= 0.5) {
        plantArt += `<ellipse cx="73" cy="${74 - stemH * 0.58}" rx="12" ry="6" transform="rotate(24 73 ${74 - stemH * 0.58})" fill="#46C45B" stroke="#1E7A30" stroke-width="2.4"/>`;
      }
      if (norm >= 0.7 && norm < 0.95) {
        plantArt += `<circle cx="60" cy="${topY - 4}" r="9" fill="#FF8FAB" stroke="#B83258" stroke-width="2.6"/>`;
      }
      if (norm >= 0.95) {
        for (let i = 0; i < 6; i++) {
          const a = (i * 60 * Math.PI) / 180;
          plantArt += `<circle cx="${(60 + Math.cos(a) * 14).toFixed(1)}" cy="${(topY - 4 + Math.sin(a) * 14).toFixed(1)}" r="9" fill="#FF6B9C" stroke="#B83258" stroke-width="2.2"/>`;
        }
        plantArt += `<circle cx="60" cy="${topY - 4}" r="9" fill="#FFD43B" stroke="#B8860B" stroke-width="2.5"/>`;
      }
      return sky + plantArt + pot;
    },

    // 2. Egg hatching
    egg(stage) {
      const sky = bg("#FFF5E4", "#E2F0CB");
      const nest = `<path d="M22,82 Q60,106 98,82 L94,96 Q60,114 26,96 Z" fill="#C49A6C" stroke="#785633" stroke-width="3" stroke-linejoin="round"/>`;
      if (stage === 0) {
        return sky + `<ellipse cx="60" cy="64" rx="22" ry="29" fill="#FFFDF7" stroke="#A69888" stroke-width="3.2"/>` + nest;
      }
      if (stage === 1) {
        return sky + `<ellipse cx="60" cy="64" rx="22" ry="29" fill="#FFFDF7" stroke="#A69888" stroke-width="3.2"/>
          <polyline points="48,54 57,62 64,55 72,64" fill="none" stroke="#5C4D3D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` + nest;
      }
      if (stage === 2) {
        return sky +
          `<circle cx="60" cy="48" r="15" fill="#FFD43B" stroke="#B8860B" stroke-width="2.8"/>
           <circle cx="55" cy="45" r="2.2" fill="#2D3142"/><circle cx="65" cy="45" r="2.2" fill="#2D3142"/>
           <polygon points="56,50 64,50 60,56" fill="#FF922B"/>
           <path d="M38,60 L48,52 L57,62 L66,53 L82,60 A22,26 0 0,1 38,60 Z" fill="#FFFDF7" stroke="#A69888" stroke-width="3.2"/>` + nest;
      }
      return sky +
        `<circle cx="60" cy="44" r="14" fill="#FFD43B" stroke="#B8860B" stroke-width="2.8"/>
         <ellipse cx="60" cy="69" rx="18" ry="16" fill="#FFD43B" stroke="#B8860B" stroke-width="2.8"/>
         <circle cx="55" cy="41" r="2.3" fill="#2D3142"/><circle cx="65" cy="41" r="2.3" fill="#2D3142"/>
         <polygon points="56,47 64,47 60,53" fill="#FF922B"/>
         <ellipse cx="42" cy="68" rx="7" ry="10" transform="rotate(24 42 68)" fill="#FFE066" stroke="#B8860B" stroke-width="2"/>
         <ellipse cx="78" cy="68" rx="7" ry="10" transform="rotate(-24 78 68)" fill="#FFE066" stroke="#B8860B" stroke-width="2"/>
         <line x1="53" y1="84" x2="53" y2="95" stroke="#FF922B" stroke-width="3.5" stroke-linecap="round"/>
         <line x1="67" y1="84" x2="67" y2="95" stroke="#FF922B" stroke-width="3.5" stroke-linecap="round"/>`;
    },

    // 3. Apple being eaten
    apple(stage, total) {
      const sky = bg("#FFF3F0", "#FFE3DC");
      const stem = `<path d="M60,30 Q62,14 70,12" fill="none" stroke="#6E4420" stroke-width="4.5" stroke-linecap="round"/>
        <ellipse cx="73" cy="21" rx="11" ry="5.5" transform="rotate(-22 73 21)" fill="#46C45B" stroke="#217A32" stroke-width="2.4"/>`;
      const norm = total > 1 ? stage / (total - 1) : 1;
      if (norm === 0) {
        return sky + stem + `<path d="M60,32 C38,20 18,42 22,68 C26,94 48,100 60,92 C72,100 94,94 98,68 C102,42 82,20 60,32 Z" fill="#FF5C5C" stroke="#B82828" stroke-width="3.4"/>
          <ellipse cx="42" cy="52" rx="6" ry="10" transform="rotate(15 42 52)" fill="#FFFFFF" opacity="0.45"/>`;
      }
      if (norm < 0.85) {
        const biteX = norm < 0.45 ? 86 : 72;
        return sky + stem + `<path d="M60,32 C38,20 18,42 22,68 C26,94 48,100 60,92 C72,100 94,94 98,68 C102,42 82,20 60,32 Z" fill="#FF5C5C" stroke="#B82828" stroke-width="3.4"/>
          <circle cx="${biteX}" cy="58" r="${norm < 0.45 ? 16 : 22}" fill="#FFF3F0"/>
          <circle cx="${biteX + 4}" cy="76" r="${norm < 0.45 ? 12 : 18}" fill="#FFF3F0"/>`;
      }
      return sky + stem + `
        <path d="M40,34 Q60,26 80,34 L70,44 Q60,50 60,64 Q60,78 70,84 L80,92 Q60,98 40,92 L50,84 Q60,78 60,64 Q60,50 50,44 Z" fill="#FFF8DC" stroke="#A68B5B" stroke-width="3" stroke-linejoin="round"/>
        <ellipse cx="56" cy="58" rx="2.6" ry="4.5" fill="#4A321F"/>
        <ellipse cx="64" cy="68" rx="2.6" ry="4.5" fill="#4A321F"/>`;
    },

    // 4. Glass filling up
    glass(stage, total) {
      const sky = bg("#F0F8FF", "#DCEEFF");
      const norm = total > 1 ? stage / (total - 1) : 1;
      const fillH = Math.round(norm * 66);
      const topY = 94 - fillH;
      const water = fillH > 2
        ? `<path d="M36,${topY} L84,${topY} L80,94 L40,94 Z" fill="#3B9EFF" opacity="0.88"/>
           <ellipse cx="60" cy="${topY}" rx="${20 + norm * 4}" ry="4" fill="#7CC4FF"/>`
        : "";
      return sky + water +
        `<path d="M32,24 L88,24 L81,96 L39,96 Z" fill="none" stroke="#495057" stroke-width="4" stroke-linejoin="round"/>
         <line x1="40" y1="34" x2="43" y2="82" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`;
    },

    // 5. Building a snowman (1 -> 2 -> 3 snowballs -> scarf -> hat)
    snowmanBuild(stage, total) {
      const sky = bg("#DCEEFF", "#FFFFFF");
      let art = `<ellipse cx="60" cy="100" rx="44" ry="12" fill="#EDF4FC"/>`;
      art += `<circle cx="60" cy="84" r="21" fill="#FFFFFF" stroke="#9AB2C9" stroke-width="3"/>`;
      if (stage >= 1) art += `<circle cx="60" cy="56" r="15" fill="#FFFFFF" stroke="#9AB2C9" stroke-width="3"/>`;
      if (stage >= 2) {
        art += `<circle cx="60" cy="34" r="11" fill="#FFFFFF" stroke="#9AB2C9" stroke-width="3"/>
          <circle cx="56" cy="32" r="1.8" fill="#2D3142"/><circle cx="64" cy="32" r="1.8" fill="#2D3142"/>`;
      }
      if (stage >= 3 || (total === 3 && stage === 2)) {
        art += `<polygon points="60,36 75,39 60,42" fill="#FF922B"/>
          <rect x="46" y="42" width="28" height="6" rx="3" fill="#FF5C5C"/>
          <rect x="66" y="46" width="6" height="14" rx="2" fill="#FF5C5C"/>`;
      }
      if (stage >= 4) {
        art += `<rect x="44" y="21" width="32" height="5" rx="2" fill="#2D3142"/>
          <rect x="50" y="7" width="20" height="16" rx="3" fill="#2D3142"/>`;
      }
      return sky + art;
    },

    // 6. Snowman melting (5 crisp steps!)
    snowmanMelt(stage, total) {
      const norm = total > 1 ? stage / (total - 1) : 1;
      const sky = bg(norm < 0.5 ? "#DCEEFF" : "#FFF3CD", norm < 0.6 ? "#FFFFFF" : "#D4EDDA");
      const sun = miniSun(96, 22, 10 + norm * 6);
      const puddleW = 14 + norm * 32;
      let art = `<ellipse cx="60" cy="100" rx="${puddleW}" ry="8" fill="#8CD0FF" opacity="${0.3 + norm * 0.6}"/>`;
      if (norm < 0.25) {
        art += `<circle cx="60" cy="84" r="20" fill="#FFFFFF" stroke="#9AB2C9" stroke-width="3"/>
          <circle cx="60" cy="56" r="15" fill="#FFFFFF" stroke="#9AB2C9" stroke-width="3"/>
          <circle cx="60" cy="34" r="11" fill="#FFFFFF" stroke="#9AB2C9" stroke-width="3"/>
          <polygon points="60,35 74,38 60,41" fill="#FF922B"/>
          <rect x="47" y="20" width="26" height="5" rx="2" fill="#2D3142"/>
          <rect x="52" y="8" width="16" height="14" rx="2" fill="#2D3142"/>`;
      } else if (norm < 0.5) {
        art += `<ellipse cx="60" cy="86" rx="22" ry="16" fill="#FFFFFF" stroke="#9AB2C9" stroke-width="3"/>
          <ellipse cx="60" cy="64" rx="15" ry="12" fill="#FFFFFF" stroke="#9AB2C9" stroke-width="3"/>
          <circle cx="60" cy="46" r="10" fill="#FFFFFF" stroke="#9AB2C9" stroke-width="3"/>
          <polygon points="60,47 73,50 60,52" fill="#FF922B"/>
          <g transform="rotate(14 60 34)"><rect x="48" y="33" width="24" height="4" rx="2" fill="#2D3142"/><rect x="52" y="22" width="16" height="12" rx="2" fill="#2D3142"/></g>`;
      } else if (norm < 0.75) {
        art += `<ellipse cx="60" cy="90" rx="24" ry="11" fill="#FFFFFF" stroke="#9AB2C9" stroke-width="3"/>
          <ellipse cx="60" cy="76" rx="14" ry="9" fill="#FFFFFF" stroke="#9AB2C9" stroke-width="3"/>
          <polygon points="60,76 74,80 60,82" fill="#FF922B"/>
          <g transform="rotate(28 54 68)"><rect x="43" y="67" width="22" height="4" rx="2" fill="#2D3142"/><rect x="47" y="57" width="14" height="11" rx="2" fill="#2D3142"/></g>`;
      } else if (norm < 0.95) {
        art += `<ellipse cx="60" cy="95" rx="20" ry="6" fill="#FFFFFF" stroke="#9AB2C9" stroke-width="2.6"/>
          <polygon points="62,92 78,94 62,97" fill="#FF922B"/>
          <g transform="rotate(-12 46 92)"><rect x="35" y="90" width="22" height="4" rx="2" fill="#2D3142"/><rect x="39" y="81" width="14" height="10" rx="2" fill="#2D3142"/></g>`;
      } else {
        art += `<polygon points="66,97 82,99 66,102" fill="#FF922B"/>
          <rect x="38" y="95" width="22" height="4" rx="2" fill="#2D3142"/>
          <rect x="42" y="86" width="14" height="10" rx="2" fill="#2D3142"/>`;
      }
      return sky + sun + art;
    },

    // 7. Day cycle (dawn -> morning -> noon -> sunset -> night)
    dayCycle(stage, total) {
      const norm = total > 1 ? stage / (total - 1) : 1;
      let skyCol = "#8CD0FF", sunY = 30, showStars = false;
      if (norm < 0.15) { skyCol = "#FFD6A5"; sunY = 76; }
      else if (norm < 0.45) { skyCol = "#BAE1FF"; sunY = 48; }
      else if (norm < 0.65) { skyCol = "#74C0FC"; sunY = 24; }
      else if (norm < 0.85) { skyCol = "#FF9F68"; sunY = 74; }
      else { skyCol = "#1E2A4A"; showStars = true; }
      const ground = norm >= 0.85 ? "#2B4C3B" : "#51CF66";
      let celestial = "";
      if (showStars) {
        celestial = `<path d="M68,26 A16,16 0 1,0 68,54 A12,12 0 1,1 68,26 Z" fill="#FFF3BF"/>
          <circle cx="28" cy="24" r="2.6" fill="#FFFFFF"/><circle cx="42" cy="40" r="2" fill="#FFFFFF"/>
          <circle cx="92" cy="22" r="2.5" fill="#FFFFFF"/><circle cx="98" cy="48" r="2" fill="#FFFFFF"/>`;
      } else {
        celestial = miniSun(60, sunY, 16);
      }
      return bg(skyCol, ground) + celestial;
    },

    // 8. Butterfly lifecycle
    butterfly(stage, total) {
      const sky = bg("#EEF9E8", "#D0F0C0");
      const norm = total > 1 ? stage / (total - 1) : 1;
      if (norm < 0.28) {
        // Caterpillar
        return sky + `<line x1="16" y1="74" x2="104" y2="74" stroke="#6E4420" stroke-width="5" stroke-linecap="round"/>
          <circle cx="34" cy="64" r="9" fill="#51CF66" stroke="#217A32" stroke-width="2.5"/>
          <circle cx="49" cy="61" r="9" fill="#69DB7C" stroke="#217A32" stroke-width="2.5"/>
          <circle cx="64" cy="63" r="9" fill="#51CF66" stroke="#217A32" stroke-width="2.5"/>
          <circle cx="79" cy="60" r="10" fill="#69DB7C" stroke="#217A32" stroke-width="2.5"/>
          <circle cx="82" cy="57" r="2.2" fill="#2D3142"/>`;
      }
      if (norm < 0.58) {
        // Cocoon
        return sky + `<line x1="20" y1="24" x2="100" y2="24" stroke="#6E4420" stroke-width="5" stroke-linecap="round"/>
          <line x1="60" y1="24" x2="60" y2="40" stroke="#6E4420" stroke-width="3"/>
          <ellipse cx="60" cy="62" rx="16" ry="25" fill="#B08968" stroke="#6E4420" stroke-width="3"/>
          <path d="M46,56 Q60,62 74,56" fill="none" stroke="#6E4420" stroke-width="2.5"/>
          <path d="M47,68 Q60,74 73,68" fill="none" stroke="#6E4420" stroke-width="2.5"/>`;
      }
      if (norm < 0.85) {
        // Emerging
        return sky + `<line x1="20" y1="24" x2="100" y2="24" stroke="#6E4420" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="60" cy="62" rx="14" ry="22" fill="#B08968" stroke="#6E4420" stroke-width="3"/>
          <ellipse cx="42" cy="50" rx="11" ry="8" transform="rotate(-25 42 50)" fill="#FF922B" stroke="#B85A0C" stroke-width="2.4"/>
          <ellipse cx="78" cy="50" rx="11" ry="8" transform="rotate(25 78 50)" fill="#FF922B" stroke="#B85A0C" stroke-width="2.4"/>`;
      }
      // Full Butterfly
      return sky +
        `<ellipse cx="38" cy="46" rx="20" ry="15" transform="rotate(-18 38 46)" fill="#FF922B" stroke="#BA5A0C" stroke-width="3"/>
         <ellipse cx="82" cy="46" rx="20" ry="15" transform="rotate(18 82 46)" fill="#FF922B" stroke="#BA5A0C" stroke-width="3"/>
         <ellipse cx="42" cy="70" rx="14" ry="11" transform="rotate(18 42 70)" fill="#FFD43B" stroke="#BA5A0C" stroke-width="3"/>
         <ellipse cx="78" cy="70" rx="14" ry="11" transform="rotate(-18 78 70)" fill="#FFD43B" stroke="#BA5A0C" stroke-width="3"/>
         <rect x="55" y="34" width="10" height="44" rx="5" fill="#2D3142"/>
         <path d="M57,34 Q50,20 44,20" fill="none" stroke="#2D3142" stroke-width="2.6" stroke-linecap="round"/>
         <path d="M63,34 Q70,20 76,20" fill="none" stroke="#2D3142" stroke-width="2.6" stroke-linecap="round"/>`;
    },

    // 9. Building a house
    house(stage, total) {
      const sky = bg("#DCEEFF", "#95D68B");
      let art = `<rect x="24" y="88" width="72" height="10" rx="3" fill="#ADB5BD" stroke="#495057" stroke-width="2.8"/>`;
      if (stage >= 1) {
        art += `<rect x="28" y="52" width="64" height="36" fill="#FFE8B6" stroke="#8C6239" stroke-width="3"/>`;
      }
      if (stage >= 2) {
        art += `<polygon points="18,54 60,22 102,54" fill="#FF6B6B" stroke="#B82828" stroke-width="3.2" stroke-linejoin="round"/>`;
      }
      if (stage >= 3) {
        art += `<rect x="52" y="66" width="16" height="22" rx="3" fill="#8C5A2B" stroke="#4A321F" stroke-width="2.5"/>
          <rect x="35" y="60" width="12" height="12" rx="2" fill="#99D9FF" stroke="#185FA5" stroke-width="2.4"/>
          <rect x="73" y="60" width="12" height="12" rx="2" fill="#99D9FF" stroke="#185FA5" stroke-width="2.4"/>`;
      }
      if (stage >= 4 || (total === 4 && stage === 3)) {
        art += `<rect x="74" y="24" width="12" height="18" fill="#868E96" stroke="#343A40" stroke-width="2.5"/>` + miniSun(24, 22, 10);
      }
      return sky + art;
    },

    // 10. Rain cycle
    rainCycle(stage, total) {
      const norm = total > 1 ? stage / (total - 1) : 1;
      if (norm < 0.2) {
        return bg("#DCEEFF", "#A9E34B") + miniCloud(60, 44, 1.3);
      }
      if (norm < 0.45) {
        return bg("#CED4DA", "#94D82D") + miniCloud(60, 40, 1.3, "#ADB5BD", "#495057") +
          `<g fill="#3B9EFF"><circle cx="42" cy="68" r="4"/><circle cx="60" cy="76" r="4"/><circle cx="78" cy="68" r="4"/></g>`;
      }
      if (norm < 0.65) {
        return bg("#DEE2E6", "#8CE99A") + miniCloud(60, 36, 1.15, "#CED4DA", "#495057") +
          `<ellipse cx="60" cy="96" rx="34" ry="10" fill="#3B9EFF" opacity="0.8"/>`;
      }
      if (norm < 0.85) {
        return bg("#E7F5FF", "#8CE99A") + miniSun(60, 34, 18) +
          `<ellipse cx="60" cy="96" rx="24" ry="7" fill="#74C0FC" opacity="0.7"/>`;
      }
      return bg("#D0EBFF", "#8CE99A") +
        `<path d="M22,82 A38,38 0 0,1 98,82" fill="none" stroke="#FF5C5C" stroke-width="7"/>
         <path d="M29,82 A31,31 0 0,1 91,82" fill="none" stroke="#FFD43B" stroke-width="7"/>
         <path d="M36,82 A24,24 0 0,1 84,82" fill="none" stroke="#46C45B" stroke-width="7"/>
         <path d="M43,82 A17,17 0 0,1 77,82" fill="none" stroke="#3B9EFF" stroke-width="7"/>`;
    },

    // 11. Baking cake
    cake(stage, total) {
      const sky = bg("#FFF4E6", "#FFE8CC");
      if (stage === 0) {
        return sky + `<path d="M26,64 L94,64 L84,96 L36,96 Z" fill="#FFFFFF" stroke="#868E96" stroke-width="3.2"/>
          <ellipse cx="60" cy="64" rx="28" ry="8" fill="#F3D9B1" stroke="#B08968" stroke-width="2.5"/>`;
      }
      if (stage === 1) {
        return sky + `<rect x="24" y="34" width="72" height="62" rx="10" fill="#868E96" stroke="#343A40" stroke-width="3.2"/>
          <rect x="34" y="46" width="52" height="36" rx="6" fill="#FFEC99" stroke="#D97E4A" stroke-width="2.5"/>
          <rect x="42" y="62" width="36" height="16" rx="4" fill="#D99B52"/>`;
      }
      if (stage === 2 && total >= 4) {
        return sky + `<rect x="28" y="56" width="64" height="38" rx="8" fill="#F0B87A" stroke="#8C5A2B" stroke-width="3"/>
          <path d="M24,56 Q24,42 38,42 L82,42 Q96,42 96,56 Q86,66 76,56 Q66,66 60,56 Q52,66 42,56 Q32,66 24,56 Z" fill="#FF8FAB" stroke="#B83258" stroke-width="3"/>`;
      }
      return sky + `<rect x="28" y="56" width="64" height="38" rx="8" fill="#F0B87A" stroke="#8C5A2B" stroke-width="3"/>
        <path d="M24,56 Q24,42 38,42 L82,42 Q96,42 96,56 Q86,66 76,56 Q66,66 60,56 Q52,66 42,56 Q32,66 24,56 Z" fill="#FF8FAB" stroke="#B83258" stroke-width="3"/>
        <rect x="57" y="24" width="6" height="18" rx="2" fill="#3B9EFF"/>
        <ellipse cx="60" cy="18" rx="5" ry="7" fill="#FFD43B" stroke="#FF922B" stroke-width="2"/>`;
    },

    // 12. Balloon inflating
    balloon(stage, total) {
      const sky = bg("#F0F4FF", "#E5DBFF");
      const norm = total > 1 ? stage / (total - 1) : 1;
      const r = 9 + norm * 24;
      const cy = 78 - norm * 32;
      return sky +
        `<line x1="60" y1="${cy + r}" x2="60" y2="108" stroke="#6C757D" stroke-width="2.6"/>
         <ellipse cx="60" cy="${cy}" rx="${r * 0.86}" ry="${r}" fill="#FF6B6B" stroke="#B82828" stroke-width="3"/>
         <ellipse cx="${60 - r * 0.3}" cy="${cy - r * 0.3}" rx="${r * 0.2}" ry="${r * 0.32}" transform="rotate(20 ${60 - r * 0.3} ${cy - r * 0.3})" fill="#FFFFFF" opacity="0.5"/>`;
    },

    // 13. Candle melting
    candle(stage, total) {
      const sky = bg("#FFF9DB", "#FFF3BF");
      const norm = total > 1 ? stage / (total - 1) : 1;
      const h = Math.round(62 - norm * 42);
      const y = 98 - h;
      const flame = stage === 0 && total >= 3
        ? ""
        : `<ellipse cx="60" cy="${y - 12}" rx="6" ry="10" fill="#FFD43B" stroke="#FF922B" stroke-width="2.4"/>`;
      return sky +
        `<rect x="36" y="96" width="48" height="8" rx="4" fill="#ADB5BD" stroke="#495057" stroke-width="2.5"/>
         <rect x="46" y="${y}" width="28" height="${h}" rx="5" fill="#FF8787" stroke="#C92A2A" stroke-width="2.8"/>
         <line x1="60" y1="${y}" x2="60" y2="${y - 6}" stroke="#2D3142" stroke-width="2.6"/>` + flame;
    },

    // 14. Tower of blocks
    tower(stage, total) {
      const sky = bg("#E7F5FF", "#D3F9D8");
      const colors = ["#FF6B6B", "#FF922B", "#FFD43B", "#46C45B", "#3B9EFF"];
      const blocks = Math.max(1, stage + 1);
      let art = "";
      for (let i = 0; i < blocks; i++) {
        const y = 96 - (i + 1) * 14;
        art += `<rect x="${36 + i * 2}" y="${y}" width="${48 - i * 4}" height="14" rx="4" fill="${colors[i % colors.length]}" stroke="#2D3142" stroke-width="2.5"/>`;
      }
      if (stage === total - 1) {
        const topY = 96 - blocks * 14;
        art += `<line x1="60" y1="${topY}" x2="60" y2="${topY - 14}" stroke="#2D3142" stroke-width="3"/>
          <polygon points="60,${topY - 14} 76,${topY - 9} 60,${topY - 4}" fill="#FF5C5C"/>`;
      }
      return sky + art;
    },

    // 15. Battery charging
    battery(stage, total) {
      const sky = bg("#F8F9FA", "#E9ECEF");
      const norm = total > 1 ? stage / (total - 1) : 1;
      const bars = Math.round(norm * 4);
      const col = bars <= 1 ? "#FF5C5C" : bars === 2 ? "#FF922B" : bars === 3 ? "#FFD43B" : "#38B000";
      let art = `<rect x="34" y="24" width="52" height="78" rx="10" fill="#FFFFFF" stroke="#2D3142" stroke-width="4"/>
        <rect x="48" y="14" width="24" height="10" rx="3" fill="#2D3142"/>`;
      for (let i = 0; i < bars; i++) {
        art += `<rect x="42" y="${84 - i * 16}" width="36" height="12" rx="3" fill="${col}"/>`;
      }
      return sky + art;
    },

    // 16. Cookie jar filling
    jar(stage) {
      const sky = bg("#FFF4E6", "#F8F0FC");
      let cookies = "";
      const pts = [[46,84],[74,84],[60,72],[46,60],[74,60]];
      for (let i = 0; i <= stage && i < pts.length; i++) {
        const [cx, cy] = pts[i];
        cookies += `<circle cx="${cx}" cy="${cy}" r="11" fill="#D99B52" stroke="#8C5A2B" stroke-width="2.4"/>
          <circle cx="${cx - 3}" cy="${cy - 3}" r="1.8" fill="#4A321F"/>
          <circle cx="${cx + 4}" cy="${cy + 2}" r="1.8" fill="#4A321F"/>`;
      }
      return sky + cookies +
        `<rect x="30" y="34" width="60" height="66" rx="16" fill="none" stroke="#495057" stroke-width="3.6"/>
         <rect x="38" y="22" width="44" height="12" rx="5" fill="#FF6B6B" stroke="#B82828" stroke-width="2.8"/>`;
    },

    // 17. Ice cream scoops
    icecream(stage, total) {
      const sky = bg("#FFF0F6", "#E7F5FF");
      let art = `<polygon points="40,62 80,62 60,108" fill="#E6A96B" stroke="#8C5A2B" stroke-width="3" stroke-linejoin="round"/>`;
      const scoopCols = ["#FF8FAB", "#FFF3BF", "#96F2D7"];
      for (let i = 0; i < Math.min(stage, 3); i++) {
        art += `<circle cx="60" cy="${56 - i * 16}" r="16" fill="${scoopCols[i]}" stroke="#495057" stroke-width="2.6"/>`;
      }
      if (stage >= 3 || (total === 3 && stage === 2)) {
        const topY = 56 - Math.min(stage, 3) * 16 + 2;
        art += `<circle cx="60" cy="${topY}" r="6" fill="#FF5C5C" stroke="#B82828" stroke-width="2"/>`;
      }
      return sky + art;
    },

    // 18. Sandwich building
    sandwich(stage, total) {
      const sky = bg("#FFF9DB", "#FFE8CC");
      let art = `<rect x="20" y="84" width="80" height="14" rx="5" fill="#E6A96B" stroke="#8C5A2B" stroke-width="2.8"/>`;
      if (stage >= 1) art += `<rect x="24" y="74" width="72" height="10" rx="3" fill="#FFD43B" stroke="#B8860B" stroke-width="2.2"/>`;
      if (stage >= 2) art += `<path d="M18,68 Q34,60 50,68 Q66,76 82,68 Q94,62 102,68 L100,76 L20,76 Z" fill="#46C45B" stroke="#217A32" stroke-width="2.2"/>`;
      if (stage >= 3 || (total === 4 && stage === 2)) art += `<rect x="24" y="56" width="72" height="10" rx="4" fill="#FF5C5C" stroke="#B82828" stroke-width="2.2"/>`;
      if (stage === total - 1 && total >= 3) art += `<rect x="20" y="42" width="80" height="15" rx="6" fill="#E6A96B" stroke="#8C5A2B" stroke-width="2.8"/>`;
      return sky + art;
    },

    // 19. Dog bath
    dogBath(stage, total) {
      const sky = bg("#E7F5FF", "#D3F9D8");
      const head = `<ellipse cx="32" cy="52" rx="10" ry="18" fill="#C99A69" stroke="#6E4420" stroke-width="2.8"/>
        <ellipse cx="88" cy="52" rx="10" ry="18" fill="#C99A69" stroke="#6E4420" stroke-width="2.8"/>
        <circle cx="60" cy="56" r="24" fill="#E6BA8A" stroke="#6E4420" stroke-width="3"/>
        <circle cx="51" cy="51" r="3" fill="#2D3142"/><circle cx="69" cy="51" r="3" fill="#2D3142"/>
        <ellipse cx="60" cy="62" rx="6" ry="4" fill="#2D3142"/>`;
      if (stage === 0) {
        return sky + head;
      }
      if (stage === 1) {
        return sky + head +
          `<circle cx="44" cy="68" r="8" fill="#785633"/><circle cx="74" cy="48" r="7" fill="#785633"/><circle cx="60" cy="72" r="9" fill="#785633"/>`;
      }
      if (stage === 2 && total >= 4) {
        return sky + head +
          `<circle cx="44" cy="42" r="10" fill="#FFFFFF" stroke="#74C0FC" stroke-width="2.2"/>
           <circle cx="76" cy="44" r="11" fill="#FFFFFF" stroke="#74C0FC" stroke-width="2.2"/>
           <circle cx="60" cy="30" r="12" fill="#FFFFFF" stroke="#74C0FC" stroke-width="2.2"/>`;
      }
      return sky + head +
        `<polygon points="94,20 97,28 105,31 97,34 94,42 91,34 83,31 91,28" fill="#FFD43B"/>
         <polygon points="24,24 26,30 32,32 26,34 24,40 22,34 16,32 22,30" fill="#FFD43B"/>`;
    },

    // 20. Pizza making
    pizza(stage, total) {
      const sky = bg("#FFF4E6", "#FFE8CC");
      let art = `<circle cx="60" cy="60" r="42" fill="#F3D9B1" stroke="#B08968" stroke-width="4"/>`;
      if (stage >= 1) art += `<circle cx="60" cy="60" r="34" fill="#FF5C5C"/>`;
      if (stage >= 2) art += `<circle cx="60" cy="60" r="32" fill="#FFD43B"/>`;
      if (stage >= 3) {
        art += `<circle cx="48" cy="46" r="6" fill="#C92A2A"/><circle cx="72" cy="48" r="6" fill="#C92A2A"/>
          <circle cx="52" cy="74" r="6" fill="#C92A2A"/><circle cx="72" cy="72" r="6" fill="#C92A2A"/>
          <circle cx="60" cy="59" r="5" fill="#C92A2A"/>`;
      }
      if (stage >= 4 || (total === 4 && stage === 3)) {
        art += `<line x1="60" y1="20" x2="60" y2="100" stroke="#8C5A2B" stroke-width="2.5"/>
          <line x1="20" y1="60" x2="100" y2="60" stroke="#8C5A2B" stroke-width="2.5"/>`;
      }
      return sky + art;
    },

    // 21. Bread from wheat to loaf
    bread(stage) {
      const sky = bg("#FFF9DB", "#F4E4C1");
      if (stage === 0) {
        // Wheat stalks
        return sky + `<g stroke="#C99700" stroke-width="4" stroke-linecap="round">
          <line x1="40" y1="98" x2="40" y2="30"/><line x1="60" y1="98" x2="60" y2="22"/><line x1="80" y1="98" x2="80" y2="32"/>
        </g><g fill="#FFD43B" stroke="#B8860B" stroke-width="2">
          <ellipse cx="40" cy="36" rx="7" ry="12"/><ellipse cx="60" cy="28" rx="8" ry="14"/><ellipse cx="80" cy="38" rx="7" ry="12"/>
        </g>`;
      }
      if (stage === 1) {
        // Flour bag
        return sky + `<rect x="34" y="34" width="52" height="62" rx="12" fill="#FFFFFF" stroke="#868E96" stroke-width="3.2"/>
          <ellipse cx="60" cy="66" rx="14" ry="12" fill="#F1F3F5"/>`;
      }
      if (stage === 2) {
        // Dough ball
        return sky + `<ellipse cx="60" cy="72" rx="34" ry="22" fill="#F3D9B1" stroke="#B08968" stroke-width="3.2"/>`;
      }
      if (stage === 3) {
        // Baking oven
        return sky + `<rect x="24" y="34" width="72" height="62" rx="10" fill="#868E96" stroke="#343A40" stroke-width="3.2"/>
          <rect x="34" y="46" width="52" height="36" rx="6" fill="#FFEC99" stroke="#D97E4A" stroke-width="2.5"/>
          <ellipse cx="60" cy="72" rx="20" ry="11" fill="#C78A4E"/>`;
      }
      // Golden loaf
      return sky + `<path d="M22,82 Q20,44 60,44 Q100,44 98,82 Z" fill="#D99B52" stroke="#8C5A2B" stroke-width="3.4"/>
        <line x1="44" y1="52" x2="50" y2="68" stroke="#8C5A2B" stroke-width="3" stroke-linecap="round"/>
        <line x1="60" y1="50" x2="66" y2="66" stroke="#8C5A2B" stroke-width="3" stroke-linecap="round"/>
        <line x1="76" y1="52" x2="82" y2="68" stroke="#8C5A2B" stroke-width="3" stroke-linecap="round"/>`;
    },

    // 22. Rocket launch
    rocket(stage, total) {
      const norm = total > 1 ? stage / (total - 1) : 1;
      const sky = bg(norm > 0.7 ? "#1E2A4A" : "#D0EBFF", norm < 0.4 ? "#8CE99A" : "");
      const yOff = Math.round(norm * -52);
      const fire = stage >= 1
        ? `<polygon points="50,${90 + yOff} 70,${90 + yOff} 60,${112 + yOff}" fill="#FF922B"/><polygon points="54,${90 + yOff} 66,${90 + yOff} 60,${104 + yOff}" fill="#FFD43B"/>`
        : "";
      const stars = norm > 0.7
        ? `<circle cx="24" cy="24" r="3" fill="#FFF3BF"/><circle cx="96" cy="36" r="2.5" fill="#FFF3BF"/><circle cx="28" cy="78" r="2" fill="#FFFFFF"/>`
        : "";
      return sky + stars + fire +
        `<path d="M46,${88 + yOff} L46,${50 + yOff} Q60,${24 + yOff} 74,${50 + yOff} L74,${88 + yOff} Z" fill="#FFFFFF" stroke="#495057" stroke-width="3"/>
         <circle cx="60" cy="${58 + yOff}" r="8" fill="#3B9EFF" stroke="#185FA5" stroke-width="2.5"/>
         <polygon points="46,${70 + yOff} 32,${88 + yOff} 46,${88 + yOff}" fill="#FF5C5C"/>
         <polygon points="74,${70 + yOff} 88,${88 + yOff} 74,${88 + yOff}" fill="#FF5C5C"/>`;
    },

    // 23. Tree seasons
    treeSeasons(stage, total) {
      const norm = total > 1 ? stage / (total - 1) : 1;
      const sky = bg(norm > 0.75 ? "#FFE8CC" : "#E7F5FF", norm > 0.75 ? "#F4D3A1" : "#B8E994");
      const trunk = `<rect x="52" y="64" width="16" height="36" rx="4" fill="#8C5A2B" stroke="#4A321F" stroke-width="2.5"/>`;
      if (stage === 0) {
        return sky + trunk + `<line x1="60" y1="68" x2="36" y2="44" stroke="#8C5A2B" stroke-width="6" stroke-linecap="round"/>
          <line x1="60" y1="66" x2="84" y2="46" stroke="#8C5A2B" stroke-width="6" stroke-linecap="round"/>`;
      }
      const foliageCol = norm < 0.45 ? "#8CE99A" : norm < 0.72 ? "#38B000" : "#FF922B";
      const foliage = `<circle cx="42" cy="50" r="18" fill="${foliageCol}"/><circle cx="78" cy="50" r="18" fill="${foliageCol}"/><circle cx="60" cy="36" r="22" fill="${foliageCol}"/>`;
      const falling = norm >= 0.9 ? `<circle cx="32" cy="84" r="5" fill="#FF6B6B"/><circle cx="88" cy="80" r="5" fill="#FFD43B"/>` : "";
      return sky + trunk + foliage + falling;
    },

    // 24. Gift wrapping
    present(stage, total) {
      const sky = bg("#F8F0FC", "#FFF0F6");
      let art = `<rect x="30" y="54" width="60" height="44" rx="6" fill="#FF6B9C" stroke="#B83258" stroke-width="3"/>`;
      if (stage === 0) {
        art += `<circle cx="60" cy="48" r="14" fill="#FFD43B" stroke="#B8860B" stroke-width="2.8"/>`;
      }
      if (stage >= 1) {
        art += `<rect x="24" y="42" width="72" height="14" rx="5" fill="#FF8FAB" stroke="#B83258" stroke-width="3"/>`;
      }
      if (stage >= 2) {
        art += `<rect x="54" y="42" width="12" height="56" fill="#FFD43B"/>`;
      }
      if (stage >= 3 || (total === 3 && stage === 2)) {
        art += `<ellipse cx="46" cy="34" rx="12" ry="8" transform="rotate(-20 46 34)" fill="#FFD43B" stroke="#B8860B" stroke-width="2.6"/>
          <ellipse cx="74" cy="34" rx="12" ry="8" transform="rotate(20 74 34)" fill="#FFD43B" stroke="#B8860B" stroke-width="2.6"/>`;
      }
      return sky + art;
    },

    // 25. Snail race
    snailRace(stage, total) {
      const norm = total > 1 ? stage / (total - 1) : 1;
      const x = 22 + norm * 66;
      return bg("#E8F8DC", "#D3F9D8") +
        `<line x1="100" y1="30" x2="100" y2="96" stroke="#FF5C5C" stroke-width="4" stroke-dasharray="6 4"/>
         <rect x="16" y="84" width="88" height="4" fill="#8C5A2B" opacity="0.35"/>
         <ellipse cx="${x}" cy="76" rx="16" ry="7" fill="#FFD43B" stroke="#B8860B" stroke-width="2.4"/>
         <circle cx="${x - 4}" cy="64" r="12" fill="#9775FA" stroke="#5B38BA" stroke-width="2.6"/>
         <circle cx="${x + 12}" cy="64" r="2.2" fill="#2D3142"/>`;
    },

    // 26. Moon phases
    moon(stage, total) {
      const sky = bg("#1E2A4A", "");
      if (stage === 0) return sky + `<circle cx="60" cy="60" r="30" fill="#2E3D66" stroke="#495B8F" stroke-width="2.5"/>`;
      if (stage === 1) return sky + `<path d="M60,30 A30,30 0 0,1 60,90 A16,30 0 0,0 60,30 Z" fill="#FFF3BF"/>`;
      if (stage === 2 && total >= 4) return sky + `<path d="M60,30 A30,30 0 0,1 60,90 Z" fill="#FFF3BF"/>`;
      return sky + `<circle cx="60" cy="60" r="30" fill="#FFF3BF"/><circle cx="50" cy="52" r="5" fill="#F1E09B"/><circle cx="72" cy="68" r="6" fill="#F1E09B"/>`;
    },

    // 27. Fish tank setup
    fishTank(stage, total) {
      const sky = bg("#F0F4FF", "#E9ECEF");
      let art = "";
      if (stage >= 1) art += `<rect x="20" y="86" width="80" height="12" rx="4" fill="#F4D3A1"/>`;
      if (stage >= 2) art += `<rect x="20" y="34" width="80" height="54" fill="#74C0FC" opacity="0.62"/>`;
      if (stage >= 3 || (total === 4 && stage === 2)) {
        art += `<path d="M36,86 Q30,66 38,52" fill="none" stroke="#28C76F" stroke-width="5" stroke-linecap="round"/>`;
      }
      if (stage === total - 1) {
        art += `<ellipse cx="64" cy="58" rx="14" ry="9" fill="#FF922B" stroke="#BA5A0C" stroke-width="2"/>
          <polygon points="78,58 90,48 90,68" fill="#FF922B"/>
          <circle cx="56" cy="56" r="2" fill="#2D3142"/>`;
      }
      return sky + art + `<rect x="18" y="26" width="84" height="74" rx="10" fill="none" stroke="#495057" stroke-width="4"/>`;
    },

    // 28. Paint canvas
    paint(stage, total) {
      const sky = bg("#FFF9DB", "#F1F3F5");
      let art = `<rect x="20" y="20" width="80" height="80" rx="10" fill="#FFFFFF" stroke="#8C5A2B" stroke-width="4"/>`;
      if (stage >= 1) art += `<rect x="24" y="24" width="72" height="44" fill="#8CD0FF"/>`;
      if (stage >= 2) art += `<rect x="24" y="68" width="72" height="28" fill="#51CF66"/>`;
      if (stage >= 3) art += miniSun(78, 40, 11);
      if (stage >= 4 || (total === 4 && stage === 3)) art += `<polygon points="36,68 50,48 64,68" fill="#FF6B6B"/>`;
      return sky + art;
    },

    // 29. Morning routine (wake -> teeth -> breakfast -> backpack)
    bedRoutine(stage) {
      const sky = bg("#FFF5E4", "#E7F5FF");
      if (stage === 0) {
        // Clock ringing
        return sky + `<circle cx="60" cy="62" r="28" fill="#FF6B6B" stroke="#B82828" stroke-width="3.5"/>
          <circle cx="60" cy="62" r="21" fill="#FFFFFF"/>
          <line x1="60" y1="62" x2="60" y2="46" stroke="#2D3142" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="60" y1="62" x2="72" y2="62" stroke="#2D3142" stroke-width="3.5" stroke-linecap="round"/>`;
      }
      if (stage === 1) {
        // Toothbrush
        return sky + `<rect x="22" y="60" width="76" height="12" rx="6" fill="#3B9EFF" stroke="#185FA5" stroke-width="2.6"/>
          <rect x="26" y="46" width="24" height="14" rx="3" fill="#FFFFFF" stroke="#ADB5BD" stroke-width="2"/>
          <circle cx="38" cy="36" r="6" fill="#FFFFFF" stroke="#74C0FC" stroke-width="2"/>`;
      }
      if (stage === 2) {
        // Breakfast bowl
        return sky + `<path d="M24,62 L96,62 A34,30 0 0,1 24,62 Z" fill="#FF922B" stroke="#BA5A0C" stroke-width="3"/>
          <ellipse cx="60" cy="62" rx="30" ry="7" fill="#FFF3BF"/>`;
      }
      // Backpack
      return sky + `<rect x="34" y="34" width="52" height="62" rx="16" fill="#46C45B" stroke="#217A32" stroke-width="3.4"/>
        <rect x="44" y="62" width="32" height="22" rx="6" fill="#FFD43B" stroke="#B8860B" stroke-width="2.6"/>
        <path d="M48,34 Q60,18 72,34" fill="none" stroke="#217A32" stroke-width="4"/>`;
    },

    // 30. Soup cooking
    soup(stage, total) {
      const sky = bg("#FFF4E6", "#FFE8CC");
      let art = `<rect x="28" y="54" width="64" height="40" rx="10" fill="#868E96" stroke="#343A40" stroke-width="3.4"/>
        <rect x="18" y="58" width="12" height="8" rx="3" fill="#495057"/>
        <rect x="90" y="58" width="12" height="8" rx="3" fill="#495057"/>`;
      if (stage >= 1) art += `<ellipse cx="60" cy="54" rx="28" ry="7" fill="#74C0FC"/>`;
      if (stage >= 2) art += `<circle cx="48" cy="54" r="5" fill="#FF922B"/><circle cx="66" cy="52" r="5" fill="#46C45B"/><circle cx="58" cy="56" r="4" fill="#FF5C5C"/>`;
      if (stage >= 3 || (total === 3 && stage === 2)) {
        art += `<path d="M44,40 Q48,30 44,22" fill="none" stroke="#ADB5BD" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M60,38 Q64,28 60,20" fill="none" stroke="#ADB5BD" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M76,40 Q80,30 76,22" fill="none" stroke="#ADB5BD" stroke-width="3.5" stroke-linecap="round"/>`;
      }
      return sky + art;
    }
  };

  function renderScene(sceneName, stage, total, className = "sb-svg") {
    const fn = SCENES[sceneName] || SCENES.plant;
    return `<svg class="${className}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${fn(stage, total)}</svg>`;
  }

  global.SequenceSVG = { SCENES, renderScene };
})(typeof window !== "undefined" ? window : globalThis);
