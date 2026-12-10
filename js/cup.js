// 畫一杯手搖飲（SVG）：封口膜、粗吸管、茶色漸層、杯底配料、冰塊。
(function () {
  let uid = 0;

  // 每次呼叫用同一個種子，讓同一杯的配料位置固定
  function rng(seed) {
    let s = seed >>> 0;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  }
  function hash(str) {
    let h = 2166136261;
    for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return h >>> 0;
  }

  // 杯身左右邊界（杯子上寬下窄）
  const TOP = 46, BOT = 214;
  const edge = (y) => {
    const t = (y - TOP) / (BOT - TOP);
    return [20 + t * 12, 120 - t * 12];
  };

  function toppingShapes(kind, r, n, yMin, yMax) {
    let out = "";
    for (let i = 0; i < n; i++) {
      const y = yMax - r() * (yMax - yMin);
      const [l, rr] = edge(y);
      const x = l + 10 + r() * (rr - l - 20);
      if (kind === "fenkuei") {
        const s = 13 + r() * 5, a = (r() - 0.5) * 50;
        out += `<g transform="translate(${x} ${y}) rotate(${a})">
          <rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="3" fill="#6b3413" fill-opacity=".82"/>
          <rect x="${-s / 2 + 2}" y="${-s / 2 + 2}" width="${s * 0.45}" height="${s * 0.3}" rx="2" fill="#f7c98a" fill-opacity=".55"/></g>`;
      } else if (kind === "caoguo") {
        const s = 11 + r() * 3;
        out += `<g transform="translate(${x} ${y})">
          <ellipse rx="${s}" ry="${s * 0.82}" fill="#4f7d2f"/>
          <ellipse rx="${s * 0.86}" ry="${s * 0.66}" fill="#6b9a3e"/>
          <ellipse cx="${-s * 0.35}" cy="${-s * 0.3}" rx="${s * 0.3}" ry="${s * 0.18}" fill="#d8efb0" fill-opacity=".7"/></g>`;
      } else if (kind === "aloe") {
        const s = 11 + r() * 4, a = (r() - 0.5) * 40;
        out += `<rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="3" transform="translate(${x} ${y}) rotate(${a})" fill="#f4fbef" fill-opacity=".75" stroke="#cfe6c4" stroke-width="1"/>`;
      } else if (kind === "xiancao") {
        const s = 14 + r() * 5, a = (r() - 0.5) * 40;
        out += `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="3" fill="#1d1a17"/><rect x="${-s / 2 + 2}" y="${-s / 2 + 2}" width="${s * 0.4}" height="${s * 0.25}" rx="2" fill="#fff" fill-opacity=".3"/></g>`;
      } else if (kind === "pearl") {
        const s = 5 + r() * 1.5;
        out += `<circle cx="${x}" cy="${y}" r="${s}" fill="#9b4f16"/><circle cx="${x - 1.6}" cy="${y - 1.8}" r="${s * 0.35}" fill="#ffd9a0" fill-opacity=".8"/>`;
      }
    }
    return out;
  }

  function iceCubes(r, level, surface) {
    let out = "";
    if (level === "去冰(小碎冰)") { // 小碎冰
      for (let i = 0; i < 9; i++) {
        const y = surface + 6 + r() * 26, [l, rr] = edge(y), x = l + 10 + r() * (rr - l - 20), s = 5 + r() * 3;
        out += `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="1.5" fill="#fff" fill-opacity=".5"/>`;
      }
      return out;
    }
    const n = { "正常冰": 6, "少冰": 4, "微冰": 2 }[level] ?? 0;
    for (let i = 0; i < n; i++) {
      const y = surface + 8 + r() * 46;
      const [l, rr] = edge(y);
      const x = l + 14 + r() * (rr - l - 28);
      const s = 15 + r() * 6, a = (r() - 0.5) * 60;
      out += `<rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="3" transform="translate(${x} ${y}) rotate(${a})" fill="#fff" fill-opacity=".38" stroke="#fff" stroke-opacity=".7" stroke-width="1.2"/>`;
    }
    return out;
  }

  window.cupSVG = function (o) {
    const id = "c" + ++uid;
    const r = rng(hash((o.id || "") + (o.ice || "") + (o.toppings || []).join()));
    const warm = o.ice === "熱";
    const surface = o.foam ? 84 : 64;
    const tops = (o.toppings || []).flatMap((k) => (k === "double" ? ["fenkuei", "pearl"] : [k]));
    let toppingSvg = "";
    tops.forEach((k, i) => {
      const n = k === "pearl" ? 14 : k === "caoguo" ? 5 : k === "aloe" ? 9 : 7;
      toppingSvg += toppingShapes(k, r, n, 168 - i * 18, 204 - i * 4);
    });
    const [sl, sr] = edge(surface);
    const steam = warm
      ? `<g class="steam" stroke="#fff" stroke-opacity=".75" stroke-width="3" fill="none" stroke-linecap="round">
          <path d="M52 20 q-8 -10 0 -18 q8 -8 0 -16"/><path d="M84 22 q-8 -10 0 -18 q8 -8 0 -16"/></g>`
      : "";

    return `<svg class="cup-svg" viewBox="0 -20 140 250" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${o.color}"/>
          <stop offset="1" stop-color="${o.dark || o.color}"/>
        </linearGradient>
        <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#fff" stop-opacity=".0"/>
          <stop offset=".18" stop-color="#fff" stop-opacity=".55"/>
          <stop offset=".3" stop-color="#fff" stop-opacity=".0"/>
          <stop offset=".85" stop-color="#000" stop-opacity=".0"/>
          <stop offset="1" stop-color="#000" stop-opacity=".18"/>
        </linearGradient>
        <clipPath id="${id}c"><path d="M20 ${TOP} L120 ${TOP} L108 ${BOT} Q70 ${BOT + 8} 32 ${BOT} Z"/></clipPath>
      </defs>
      <ellipse cx="70" cy="${BOT + 8}" rx="46" ry="8" fill="#000" opacity=".22"/>
      ${steam}
      <!-- 粗吸管 -->
      <rect x="78" y="-14" width="13" height="120" rx="5" transform="rotate(12 84 40)" fill="${o.straw || "#4a9465"}"/>
      <rect x="80" y="-14" width="3.5" height="120" rx="2" transform="rotate(12 84 40)" fill="#fff" fill-opacity=".45"/>
      <g clip-path="url(#${id}c)">
        <rect x="0" y="0" width="140" height="240" fill="#f6f1e6" fill-opacity=".35"/>
        <rect x="0" y="${surface}" width="140" height="200" fill="url(#${id}l)"/>
        <ellipse cx="70" cy="${surface}" rx="${(sr - sl) / 2}" ry="5" fill="#fff" fill-opacity=".25"/>
        ${iceCubes(r, o.ice || "少冰", surface)}
        ${toppingSvg}
        ${o.foam ? `<rect x="0" y="${TOP}" width="140" height="${surface - TOP + 2}" fill="#fbf6ea"/>
          <path d="M0 ${surface} q12 6 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 V${surface - 6} H0 Z" fill="#fbf6ea"/>
          ${o.foam === "basil" ? Array.from({ length: 14 }, () => `<circle cx="${26 + r() * 88}" cy="${TOP + 6 + r() * (surface - TOP - 8)}" r="${1 + r() * 1.6}" fill="#4f8a3e"/>`).join("") : ""}` : ""}
        <rect x="0" y="0" width="140" height="240" fill="url(#${id}g)"/>
      </g>
      <path d="M20 ${TOP} L120 ${TOP} L108 ${BOT} Q70 ${BOT + 8} 32 ${BOT} Z" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2"/>
      <!-- 封口膜 -->
      <ellipse cx="70" cy="${TOP}" rx="52" ry="11" fill="#fffaf0" stroke="#d9cdb6" stroke-width="1.5"/>
      <ellipse cx="70" cy="${TOP}" rx="40" ry="7.5" fill="none" stroke="#3d7f56" stroke-width="1.6" stroke-dasharray="3 3"/>
      <text x="70" y="${TOP + 3.5}" text-anchor="middle" font-size="9" font-weight="900" fill="#3d7f56" font-family="Noto Serif TC, serif">一沐日</text>
      <!-- 杯身小貼紙 -->
      ${o.tag ? `<g transform="translate(30 112) rotate(-8)"><rect width="38" height="20" rx="3" fill="#fff6dc" stroke="#3d7f56" stroke-width="1.4"/><text x="19" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#3d7f56" font-family="Noto Sans TC, sans-serif">${o.tag}</text></g>` : ""}
    </svg>`;
  };
})();
