/* ============================================================================
   Déclic · Illustrations de contexte (style Comics / Bande Dessinée, sans texte)
   Direction artistique : docs/direction-artistique.md.

   Les scènes illustrées en style Comics / BD sont chargées depuis img/scenes/<type>.jpg
   (plein cadre 16:9, sans texte, encrage noir marqué et trame halftone) via un conteneur
   <svg> responsive compatible avec le moteur du jeu et scripts/validate.mjs.
   Les scènes non encore illustrées en bitmap utilisent un rendu SVG de secours
   également stylisé Comics / BD (trame halftone, encrage marqué, sans texte).

   Utilisation : sceneSVG("usine:USINE MÉRIDIA") renvoie un <svg>.
   ========================================================================== */
(function () {
  "use strict";

  const W = 640, H = 280;
  const INK = "#0c1018";
  const LW = 1.9;
  const FONT = "Rajdhani, 'Arial Narrow', Arial, sans-serif";

  /* ---------------------------------------------------------------- Outils */
  const r1 = n => Math.round(n * 10) / 10;
  const k3 = n => Math.round(n * 1000) / 1000;
  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) {
    let a = seed || 1;
    return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  function mix(a, b, t) {
    const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
    const ch = k => Math.round(((pa >> k) & 255) * (1 - t) + ((pb >> k) & 255) * t);
    return "#" + ((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1);
  }
  const shade = (c, t = .22) => mix(c, "#0e1a22", t);
  const tint = (c, t = .25) => mix(c, "#ffffff", t);
  const ink = (w = LW) => `stroke="${INK}" stroke-width="${r1(Math.max(1.2, w * 1.45) * 100) / 100}" stroke-linejoin="round" stroke-linecap="round"`;
  const rect = (x, y, w, h, fill, extra = "") => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(Math.max(0, w))}" height="${r1(Math.max(0, h))}" fill="${fill}" ${extra}/>`;
  const poly = (pts, fill, extra = "") => `<polygon points="${pts.map(p => r1(p[0]) + "," + r1(p[1])).join(" ")}" fill="${fill}" ${extra}/>`;
  const line = (x1, y1, x2, y2, extra) => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" ${extra}/>`;
  const circle = (x, y, r, fill, extra = "") => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}" ${extra}/>`;
  /* Illustrations volontairement sans texte : le titre de la manche vit dans l'interface. */
  function text() { return ""; }

  /* -------------------------------------------------------------- Palettes
     Chaque ambiance vient d'une référence : jour (parc, vert d'eau et corail),
     bureau (cyan et ocre, intérieur bleu-vert), soir (bleu nuit et orange),
     orage, alerte (nuit et rouge), poussière (frontière, tons chauds). */
  const BASE = {
    sky: ["#9fd5d6", "#e4f2ec"], cloud: "#fbf7ef", cloudShade: "#cfe7e3",
    far: ["#f4bcaa", "#f0ab95", "#efc3b5", "#dcc9c7"], mid: ["#e5826b", "#ee9a82", "#d9705a", "#cdbab4"],
    foliage: ["#1d5c51", "#2a7a68", "#3e957f"], water: "#2a9a95", waterLight: "#86cdc4",
    ground: "#cdc6ba", groundLine: "#b3ab9e", stone: "#efe6d6", stoneShade: "#d6c9b4",
    lit: "#f6d58c", accent: "#e8743f",
    tops: ["#e8826b", "#f3eadb", "#2f6a72", "#c9d4dc", "#d9a54e", "#3d4f6b", "#f7f3ec", "#8fb3c9"],
    bottoms: ["#2b4c43", "#efe6d3", "#2f3e4f", "#5b6b73", "#1f2d3a", "#c9b79c", "#2f6a72"],
    skins: ["#f1c7a5", "#e3a983", "#c58a62", "#8d5b3d", "#5e3b28"],
    hairs: ["#1d1f24", "#3a2a22", "#6b4630", "#b88b5a", "#d9d2c7"]
  };
  const PAL = {
    jour: BASE,
    bureau: Object.assign({}, BASE, {
      sky: ["#a9dfe4", "#e3f4f1"], cloudShade: "#d4eaea",
      far: ["#cfc2ad", "#c6b7a0", "#d8ccb8"], mid: ["#b68a5e", "#c9a379", "#a97c51", "#d4a35a", "#c2b29b"],
      struct: ["#1e434c", "#2b5a65", "#3b6d78"], floor: ["#87a2aa", "#4f6d78"], lit: "#f3c766", accent: "#f07a24"
    }),
    soir: Object.assign({}, BASE, {
      sky: ["#24356f", "#f2b274"], far: ["#2e4586", "#3a55a0"], mid: ["#203372", "#263c82"],
      struct: ["#16224c", "#1d2c60", "#2b4180"], floor: ["#2a3d78", "#151f47"], patch: "#6283cc",
      lit: "#f6cf86", accent: "#f2a35e", skins: ["#d9b09c", "#c99a85", "#a87862", "#7a5444"],
      tops: ["#8fb3e6", "#7a4a2e", "#e9eef7", "#3d6fd1", "#c95f4a", "#d9c9a8"], bottoms: ["#e9eef7", "#2a3566", "#3d6fd1", "#c9a77c"]
    }),
    orage: Object.assign({}, BASE, {
      sky: ["#4d626b", "#9aaeaf"], cloud: "#71868b", cloudShade: "#4f646a",
      water: "#2b555a", waterLight: "#d5e2de", ground: "#6f7d80", groundLine: "#5b6a6d", accent: "#f2b33d"
    }),
    alerte: Object.assign({}, BASE, {
      sky: ["#111a38", "#263266"], struct: ["#0d1430", "#141e42", "#1c2955"], floor: ["#1b264d", "#0b1128"],
      lit: "#f6cf86", accent: "#e8453a", skins: ["#c9a08e", "#a87a66", "#7d5646"],
      tops: ["#3a4f7a", "#c9cfe0", "#5b6f99"], bottoms: ["#1d2747", "#2f3b5e"]
    }),
    poussiere: Object.assign({}, BASE, {
      sky: ["#e2c59c", "#f6ead5"], cloud: "#fbf3e6", cloudShade: "#ecdcc2",
      far: ["#c9a98a", "#d6bb9c", "#b99678"], ground: "#d6c2a1", groundLine: "#bba585", accent: "#d9573f",
      tops: ["#b5654a", "#efe6d3", "#6f7a5a", "#3d4f6b", "#d9a54e", "#8fa3a8"], bottoms: ["#3d4f6b", "#6b5a48", "#2f3e4f", "#c9b79c"]
    })
  };

  /* -------------------------------------------------------------- Contexte */
  let counter = 0;
  function makeCtx(spec, pal) {
    const id = "il" + (++counter).toString(36);
    const defs = [];
    const c = {
      id, pal, defs, rnd: rng(hash(String(spec))),
      lin(stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) {
        const gid = `${id}-g${defs.length}`;
        defs.push(`<linearGradient id="${gid}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, col, op = 1]) => `<stop offset="${o}" stop-color="${col}" stop-opacity="${op}"/>`).join("")}</linearGradient>`);
        return `url(#${gid})`;
      },
      rad(stops, cx = .5, cy = .5, r = .5) {
        const gid = `${id}-g${defs.length}`;
        defs.push(`<radialGradient id="${gid}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, col, op = 1]) => `<stop offset="${o}" stop-color="${col}" stop-opacity="${op}"/>`).join("")}</radialGradient>`);
        return `url(#${gid})`;
      },
      clip(inner) { const cid = `${id}-c${defs.length}`; defs.push(`<clipPath id="${cid}">${inner}</clipPath>`); return `url(#${cid})`; },
      between(a, b) { return a + c.rnd() * (b - a); },
      pick(arr) { return arr[Math.floor(c.rnd() * arr.length)]; }
    };
    return c;
  }
  const SPIN_STYLE = `<style>.il-spin{animation:il-spin 7s linear infinite}@keyframes il-spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion: reduce){.il-spin{animation:none}}</style>`;
  function finish(c, body) {
    const vig = c.rad([[0, "#0b1720", 0], [.55, "#0b1720", 0], [1, "#060b12", .48]], .5, .44, .78);
    const g1 = `${c.id}-n1`, ht = `${c.id}-ht`, seed = Math.floor(c.rnd() * 97);
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Illustration de la scène" xmlns="http://www.w3.org/2000/svg">`
      + `<defs>${c.defs.join("")}`
      + `<pattern id="${ht}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="2.5" cy="2.5" r="1.25" fill="#090d14"/></pattern>`
      + `<filter id="${g1}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="1.15" numOctaves="1" seed="${seed}"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.4 0 0 0 1.24"/></filter>`
      + `</defs>${SPIN_STYLE}${body}`
      + `<rect width="${W}" height="${H}" fill="url(#${ht})" opacity=".18" pointer-events="none"/>`
      + `<rect width="${W}" height="${H}" filter="url(#${g1})" opacity=".18" pointer-events="none"/>`
      + `<rect width="${W}" height="${H}" fill="${vig}" pointer-events="none"/>`
      + `<rect x="2" y="2" width="${W - 4}" height="${H - 4}" fill="none" stroke="#090d14" stroke-width="4" pointer-events="none"/></svg>`;
  }

  /* -------------------------------------------------------- Ciel, nature */
  const sky = (c, top, bottom, y1 = H) => rect(0, 0, W, y1, c.lin([[0, top], [1, bottom]]));
  /* Nuage plat : bosses arrondies en haut, base horizontale, sous-face d'un ton plus froid. Pas de contour. */
  function cloud(c, x, y, w, h, col = c.pal.cloud, under = c.pal.cloudShade) {
    const n = Math.max(3, Math.round(w / 30));
    let bumps = "";
    for (let i = 0; i < n; i++) {
      const t = (i + .5) / n, r = h * (.42 + .58 * Math.sin(Math.PI * t)) * (.78 + c.rnd() * .34);
      bumps += circle(x + t * w + c.between(-4, 4), y - r * .5, r, "inherit");
    }
    const cl = c.clip(rect(x - h * 2, y - h * 4, w + h * 4, h * 4));
    return `<g clip-path="${cl}"><g fill="${under}">${bumps}</g><g fill="${col}" transform="translate(${r1(-h * .08)} ${r1(-h * .2)})">${bumps}</g></g>`;
  }
  const streak = (c, x, y, w, col = c.pal.cloud, op = .8) => rect(x, y, w, 6, col, `rx="3" opacity="${op}"`) + rect(x + w * .25, y - 4, w * .5, 5, col, `rx="2.5" opacity="${op}"`);
  function birds(c, x, y, n = 4) {
    let s = "";
    for (let i = 0; i < n; i++) {
      const bx = x + c.between(-40, 40), by = y + c.between(-14, 14), w = c.between(2.6, 4);
      s += `<path d="M${r1(bx - w)} ${r1(by)} q${r1(w / 2)} ${r1(-w * .7)} ${r1(w)} 0 q${r1(w / 2)} ${r1(-w * .7)} ${r1(w)} 0" fill="none" ${ink(.8)}/>`;
    }
    return s;
  }
  /* Contour festonné (feuillages) : rayon modulé par |cos| pour des bosses régulières. */
  function scallop(cx, cy, rx, ry, bumps, amp, rot = 0) {
    let d = "";
    const N = bumps * 10;
    for (let i = 0; i <= N; i++) {
      const a = rot + (i / N) * Math.PI * 2;
      const k = 1 - amp + amp * Math.abs(Math.cos(((a - rot) * bumps) / 2));
      d += (i ? "L" : "M") + r1(cx + Math.cos(a) * rx * k) + " " + r1(cy + Math.sin(a) * ry * k);
    }
    return d + "Z";
  }
  function canopy(c, cx, cy, rx, ry, cols = c.pal.foliage, op = 1) {
    const [dark, mid, light] = cols, b = Math.max(7, Math.round((rx + ry) / 8));
    let s = `<path d="${scallop(cx, cy, rx, ry, b, .09)}" fill="${dark}" stroke="${shade(dark, .4)}" stroke-width=".8"/>`
      + `<path d="${scallop(cx - rx * .1, cy - ry * .14, rx * .8, ry * .72, b - 1, .1, .4)}" fill="${mid}"/>`
      + `<path d="${scallop(cx - rx * .26, cy - ry * .3, rx * .42, ry * .34, Math.max(5, b - 3), .12, .8)}" fill="${light}"/>`;
    for (let i = 0; i < Math.round((rx + ry) / 9); i++) {
      const a = c.between(0, Math.PI * 2), d = c.between(.2, .75);
      const px = cx + Math.cos(a) * rx * d, py = cy + Math.sin(a) * ry * d;
      s += `<path d="M${r1(px)} ${r1(py)} q2 -2.4 4.4 -.6" fill="none" stroke="${shade(dark, .3)}" stroke-width=".8" stroke-linecap="round"/>`;
    }
    return op === 1 ? s : `<g opacity="${op}">${s}</g>`;
  }
  /* Branches et feuillages qui cadrent l'image depuis les coins hauts. */
  function foliageFrame(c, sides = "lr") {
    const side = flip => {
      const X = v => (flip ? W - v : v);
      return `<path d="M${X(-6)} 158 C${X(8)} 128 ${X(24)} 96 ${X(50)} 46" fill="none" stroke="#173a34" stroke-width="3" stroke-linecap="round"/>`
        + `<path d="M${X(22)} 112 C${X(44)} 98 ${X(70)} 92 ${X(104)} 90 M${X(36)} 80 C${X(70)} 66 ${X(100)} 64 ${X(150)} 40" fill="none" stroke="#173a34" stroke-width="1.5" stroke-linecap="round"/>`
        + canopy(c, X(34), 4, 104, 50) + canopy(c, X(160), -8, 78, 34) + canopy(c, X(-12), 104, 40, 44) + canopy(c, X(112), 88, 24, 14);
    };
    return (sides.includes("l") ? side(false) : "") + (sides.includes("r") ? side(true) : "");
  }
  function tree(c, x, base, h, w, cols = c.pal.foliage) {
    return `<path d="M${r1(x)} ${r1(base)} L${r1(x + 1)} ${r1(base - h * .45)} M${r1(x + 1)} ${r1(base - h * .4)} L${r1(x - w * .18)} ${r1(base - h * .62)} M${r1(x + 1)} ${r1(base - h * .44)} L${r1(x + w * .2)} ${r1(base - h * .66)}" fill="none" stroke="#2b2a26" stroke-width="2.2" stroke-linecap="round"/>`
      + canopy(c, x, base - h * .7, w * .5, h * .34, cols);
  }
  function water(c, y0, y1, col = c.pal.water, light = c.pal.waterLight, x0 = 0, x1 = W) {
    let s = rect(x0, y0, x1 - x0, y1 - y0, c.lin([[0, tint(col, .1)], [1, shade(col, .12)]]));
    const n = Math.round(((x1 - x0) * (y1 - y0)) / 700);
    for (let i = 0; i < n; i++) {
      const yy = c.between(y0 + 2, y1 - 2), depth = (yy - y0) / Math.max(1, y1 - y0);
      s += rect(c.between(x0, x1 - 10), yy, c.between(5, 22) * (.5 + depth), .5 + depth * .7, light, `opacity="${r1(c.between(.35, .8) * 10) / 10}"`);
    }
    return s;
  }
  function railing(c, y0, y1, x0 = 0, x1 = W, gap = 7, col = INK) {
    let s = "";
    for (let x = x0 + 2; x < x1; x += gap) s += rect(x, y0, 1.2, y1 - y0, col) + circle(x + .6, y0 - 1.3, 1.3, col);
    return s + rect(x0, y0 + 2, x1 - x0, 1.8, col) + rect(x0, y1 - 4, x1 - x0, 1.8, col);
  }
  function pavement(c, y0, col = c.pal.ground, lineCol = c.pal.groundLine, vp = W / 2) {
    let s = rect(0, y0, W, H - y0, c.lin([[0, tint(col, .06)], [1, shade(col, .08)]]));
    for (let y = y0 + 9, k = 0; y < H; y += 9 + k * 3, k++) s += rect(0, y, W, .7, lineCol, `opacity=".7"`);
    for (let i = -6; i <= 6; i++) s += line(vp + i * 30, y0, vp + i * 120, H, `stroke="${lineCol}" stroke-width=".6" opacity=".5"`);
    return s;
  }

  /* ------------------------------------------------------- Architecture */
  function waterTower(x, y, s, col) {
    return line(x - s * .4, y, x - s * .48, y - s * .9, `stroke="${col}" stroke-width="1"`) + line(x + s * .4, y, x + s * .48, y - s * .9, `stroke="${col}" stroke-width="1"`)
      + rect(x - s * .55, y - s * 1.9, s * 1.1, s, col) + poly([[x - s * .62, y - s * 1.9], [x, y - s * 2.35], [x + s * .62, y - s * 1.9]], col);
  }
  function building(c, o) {
    const { x, base, w, h, fill } = o, y = base - h;
    const sh = o.shadeColor || shade(fill, .2), st = o.outline ? ink(o.lw || .8) : "";
    let s = "";
    if (o.side) s += poly([[x + w, y], [x + w + o.side, y + o.side * .3], [x + w + o.side, base], [x + w, base]], sh, st);
    s += rect(x, y, w, h, fill, st);
    if (o.cornice) s += rect(x - 1.5, y - 2.5, w + 3, 3.5, sh, st);
    if (o.win) {
      const v = o.win, ww = v.w, wh = v.h, gx = v.gx ?? ww * .8, gy = v.gy ?? wh * .7, mx = v.mx ?? 5, top = v.top ?? 6;
      const cols = Math.max(1, Math.floor((w - 2 * mx + gx) / (ww + gx)));
      const rows = Math.max(1, Math.floor((h - top - (v.bottom ?? 5) + gy) / (wh + gy)));
      const ox = x + (w - (cols * ww + (cols - 1) * gx)) / 2;
      for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
        const lit = c.rnd() < (v.lit ?? .1), wx = ox + k * (ww + gx), wy = y + top + r * (wh + gy);
        s += rect(wx, wy, ww, wh, lit ? c.pal.lit : (v.color || sh), v.frame ? ink(.5) : "");
        if (v.frame && wh > 7) s += line(wx + ww / 2, wy, wx + ww / 2, wy + wh, ink(.4)) + line(wx, wy + wh * .45, wx + ww, wy + wh * .45, ink(.4));
      }
    }
    if (o.roof === "tank") s += waterTower(x + w * .68, y - 1, Math.min(13, w * .22), sh);
    if (o.roof === "boxes") s += rect(x + w * .15, y - 5, w * .2, 5, sh) + rect(x + w * .55, y - 8, w * .13, 8, sh);
    return s;
  }
  /* Ligne d'immeubles générée : couleurs du plan, fenêtres facultatives, châteaux d'eau. */
  function skyline(c, x0, x1, base, o) {
    let s = "", x = x0;
    while (x < x1) {
      const w = c.between(o.wMin, o.wMax), h = c.between(o.hMin, o.hMax), fill = c.pick(o.cols);
      s += building(c, {
        x, base, w, h, fill, side: o.side ? c.between(3, 7) : 0, cornice: o.cornice && c.rnd() < .5, outline: o.outline,
        win: o.win ? { w: o.winW || 2.4, h: o.winH || 3, gx: o.winGx ?? 2.2, gy: o.winGy ?? 2.6, mx: 3, top: 5, lit: o.lit ?? .08, color: o.winColor } : null,
        roof: o.tanks && c.rnd() < .22 ? "tank" : (o.boxes && c.rnd() < .35 ? "boxes" : "")
      });
      if (o.spire && c.rnd() < .1) s += poly([[x + w / 2 - 2, base - h], [x + w / 2, base - h - c.between(10, 24)], [x + w / 2 + 2, base - h]], fill);
      x += w + (o.gap ? c.between(0, o.gap) : -c.between(0, 2));
    }
    return s;
  }
  function houses(c, x0, x1, base, cols, outline = true) {
    let s = "", x = x0;
    while (x < x1) {
      const w = c.between(22, 32), h = c.between(26, 42), fill = c.pick(cols), roof = shade(fill, .38), st = outline ? ink(.7) : "";
      s += rect(x, base - h, w, h, fill, st) + poly([[x - 2, base - h], [x + w / 2, base - h - w * .42], [x + w + 2, base - h]], roof, st);
      const rows = Math.max(1, Math.floor((h - 8) / 10));
      for (let r = 0; r < rows; r++) for (let k = 0; k < 2; k++) s += rect(x + 5 + k * (w - 14), base - h + 6 + r * 10, 4, 5.5, c.rnd() < .15 ? c.pal.lit : shade(fill, .38), outline ? ink(.45) : "");
      x += w - 1;
    }
    return s;
  }
  /* Illustrations sans texte : pas de panneau ni d'enseigne textuelle. */
  function sign() { return ""; }
  /* Grande fenêtre vue de l'intérieur : vue clippée + croisillons. */
  function bigWindow(c, x, y, w, h, cols, rows, view, frame) {
    const cl = c.clip(rect(x, y, w, h));
    let s = `<g clip-path="${cl}">${view}</g>`;
    for (let i = 0; i <= cols; i++) s += rect(x + (i * w) / cols - 1.6, y, 3.2, h, frame);
    for (let j = 0; j <= rows; j++) s += rect(x, y + (j * h) / rows - 1.6, w, 3.2, frame);
    return s;
  }
  function turbine(c, x, base, h, o = {}) {
    const hy = base - h, L = h * .46, col = o.col || "#f4f1ea", st = o.outline === false ? "" : ink(.7);
    const blade = a => `<path d="M${r1(x)} ${r1(hy)} q-2 ${r1(-L * .45)} 0 ${r1(-L)} q2 ${r1(L * .45)} 0 ${r1(L)}z" fill="${col}" ${st} transform="rotate(${a} ${r1(x)} ${r1(hy)})"/>`;
    const rotor = (o.broken ? [25, 145] : [10, 130, 250]).map(blade).join("");
    return `<g opacity="${o.opacity ?? 1}"${o.ghost ? ` stroke-dasharray="3 2.4"` : ""}>` + poly([[x - 2, base], [x - .9, hy], [x + .9, hy], [x + 2, base]], col, st)
      + (o.spin ? `<g class="il-spin" style="transform-origin:${r1(x)}px ${r1(hy)}px">${rotor}</g>` : rotor) + circle(x, hy, 2, col, st) + `</g>`;
  }

  /* ----------------------------------------------------------- Personnages
     Repère local : pieds en (0, 0), sommet du crâne vers y = -100, regard vers +x.
     Les membres sont des traits épais doublés d'un contour (ligne claire). */
  function limb(pts, col, w, lw) {
    const d = "M" + pts.map(p => r1(p[0]) + " " + r1(p[1])).join(" L");
    return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${r1(w + 2 * lw)}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  /* Membre effilé : largeur différente à chaque articulation (épaule > coude > poignet), bouts arrondis, contour fin. */
  function taper(pts, ws, col, lw) {
    const n = pts.length, Lf = [], Rt = [];
    for (let i = 0; i < n; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1];
      const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
      const w = ws[i] / 2;
      Lf.push([pts[i][0] - dy * w, pts[i][1] + dx * w]); Rt.push([pts[i][0] + dy * w, pts[i][1] - dx * w]);
    }
    const P = q => r1(q[0]) + " " + r1(q[1]), we = r1(ws[n - 1] / 2), w0 = r1(ws[0] / 2);
    const d = `M${P(Lf[0])}` + Lf.slice(1).map(q => ` L${P(q)}`).join("") + ` A${we} ${we} 0 0 0 ${P(Rt[n - 1])}`
      + Rt.slice(0, -1).reverse().map(q => ` L${P(q)}`).join("") + ` A${w0} ${w0} 0 0 0 ${P(Lf[0])} Z`;
    return `<path d="${d}" fill="${col}" ${ink(lw)}/>`;
  }
  function hairPath(style, Y) {
    const short = `M-4.4 ${Y - 90.4} C-5.8 ${Y - 99} 2.4 ${Y - 101.2} 5.5 ${Y - 95.2} C2.6 ${Y - 96.8} -.2 ${Y - 95.6} -1 ${Y - 92} C-1.6 ${Y - 90} -3 ${Y - 89} -4.4 ${Y - 90.4} Z`;
    switch (style) {
      case "bun": return short + ` M-7.8 ${Y - 96.5} a2.7 2.7 0 1 0 5.4 0 a2.7 2.7 0 1 0 -5.4 0 Z`;
      case "long": return `M-4.6 ${Y - 90} C-6.2 ${Y - 99.6} 3 ${Y - 101.2} 5.5 ${Y - 95.2} C2.4 ${Y - 96.6} -.4 ${Y - 95} -.6 ${Y - 91.5} L-.4 ${Y - 80.5} C-2.8 ${Y - 79.2} -5.6 ${Y - 80.2} -6.4 ${Y - 83} Z`;
      case "pony": return short + ` M-4.2 ${Y - 95.6} C-8.6 ${Y - 95.2} -9.6 ${Y - 88} -7.2 ${Y - 82.6} C-6.4 ${Y - 87} -5.8 ${Y - 91} -3.6 ${Y - 93.4} Z`;
      case "curly": return `M-5.2 ${Y - 91} C-8 ${Y - 95} -6 ${Y - 102.5} 0 ${Y - 102.4} C5.6 ${Y - 102.6} 7.4 ${Y - 98} 5.6 ${Y - 94.6} C3 ${Y - 96.4} -.4 ${Y - 95.6} -1 ${Y - 91.4} C-2 ${Y - 89.2} -4 ${Y - 88.6} -5.2 ${Y - 91} Z`;
      case "beret": return `M-5.6 ${Y - 94.4} C-5.4 ${Y - 101} 5.4 ${Y - 101.4} 6.6 ${Y - 96} C3.4 ${Y - 97} -2 ${Y - 97} -5.6 ${Y - 94.4} Z`;
      case "bald": return `M-4.2 ${Y - 90.2} C-4.6 ${Y - 93} -4.2 ${Y - 95} -3 ${Y - 96} C-3.4 ${Y - 93} -2.4 ${Y - 91} -1.6 ${Y - 90.4} Z`;
      default: return short;
    }
  }
  function figure(c, o) {
    const p = c.pal, s = o.h / 100, lw = LW / s, dir = o.dir || 1;
    const skin = o.skin || p.skins[1], top = o.top || p.tops[0], bcol = o.bcol || p.bottoms[0], hcol = o.hcol || p.hairs[0];
    const shoe = o.shoes || "#1b2228", pose = o.pose || "stand", arms = o.arms || "down", bottom = o.bottom || "pants";
    const sit = pose === "sit", T = y => y + (sit ? 24 : 0);
    let L1, L2;
    if (pose === "walk") { L1 = [[1, -50], [6, -26], [10, -2]]; L2 = [[-1, -50], [-4, -27], [-9, -4]]; }
    else if (pose === "run") { L1 = [[1, -50], [11, -34], [8, -13]]; L2 = [[-1, -50], [-6, -28], [-16, -11]]; }
    else if (sit) { L1 = [[1, -26], [13, -25], [14, -2]]; L2 = [[-1, -26], [11, -27], [10, -2]]; }
    else { L1 = [[1.4, -50], [2.2, -26], [2.8, -2]]; L2 = [[-1.4, -50], [-2, -26], [-2.4, -2]]; }
    const leg = (L, isBack) => {
      const col = isBack ? shade(bcol, .16) : bcol, sk = isBack ? shade(skin, .1) : skin;
      let g = "";
      if (bottom === "shorts" || bottom === "skirt") {
        g += taper(L, [5.2, 3.9, 3.1], sk, lw);
        if (bottom === "shorts") g += taper([L[0], lerp(L[0], L[1], .62)], [8.4, 7.4], col, lw);
      } else g += taper(L, bottom === "wide" ? [7.4, 8, 9.6] : [6.8, 5.6, 5], col, lw);
      const f = L[2];
      return g + `<path d="M${r1(f[0] - 2.8)} ${r1(f[1] - 1.8)} q1.4 -1.8 5.2 -1.2 q3.8 .8 4 2.6 l0 1.4 l-9.2 0 z" fill="${shoe}" ${ink(lw * .7)}/>`;
    };
    const SH = [.6, T(-81)];
    const ARMS = {
      down: [[3.4, T(-64)], [4.4, T(-52)]], phone: [[5, T(-66)], [9.6, T(-77)]], notes: [[5.4, T(-64)], [10.4, T(-67)]],
      point: [[9, T(-76)], [18.5, T(-84)]], wave: [[6, T(-90)], [7.6, T(-102)]], swing: [[5, T(-65)], [9.4, T(-55)]],
      bag: [[2.6, T(-64)], [3, T(-52)]], hold: [[4.2, T(-63)], [6.6, T(-52)]], head: [[8, T(-88)], [3.4, T(-97)]],
      lap: [[7, T(-63)], [12, T(-58)]], case: [[3.2, T(-64)], [5, T(-52)]]
    };
    const BACK = { swing: [[-3, T(-65)], [-6.4, T(-55)]], notes: [[3.4, T(-64)], [8.6, T(-66)]], lap: [[5, T(-63)], [10, T(-58)]], head: [[-2, T(-64)], [-2.4, T(-52)]] };
    const arm = (pts, isBack) => {
      const col = isBack ? shade(top, .14) : top, sk = isBack ? shade(skin, .1) : skin, [el, hd] = pts;
      const wrist = lerp(el, hd, .86);
      let g = (o.sleeve === "short")
        ? taper([SH, el, wrist], [3.4, 2.8, 2.3], sk, lw) + taper([SH, lerp(SH, el, .6)], [4.8, 4.2], col, lw)
        : taper([SH, el, wrist], [4.4, 3.5, 3], col, lw) + `<path d="M${r1(wrist[0] - 1.4)} ${r1(wrist[1] - .6)} l2.8 1.2" fill="none" ${ink(lw * .5)}/>`;
      return g + `<ellipse cx="${r1(hd[0])}" cy="${r1(hd[1])}" rx="1.5" ry="1.9" fill="${sk}" ${ink(lw * .7)}/>`;
    };
    const fa = ARMS[arms] || ARMS.down, ba = BACK[arms] || [[-1.4, T(-64)], [-1.8, T(-52)]];
    let out = "";
    if (o.prop === "backpack") out += rect(-11.5, T(-82), 6.4, 22, o.propCol || p.accent, `rx="2" ${ink(lw)}`);
    out += leg(L2, true) + arm(ba, true) + leg(L1, false);
    if (bottom === "skirt" && !sit) out += `<path d="M-6 -50 L6.8 -50 C8 -40 9.6 -30 10.6 -22 L-9.4 -22 C-8.6 -30 -7.2 -40 -6 -50 Z" fill="${bcol}" ${ink(lw)}/>` + line(1, -46, 2, -23, ink(lw * .5));
    if (o.prop === "suitcase") out += line(fa[1][0], fa[1][1], fa[1][0] + 3, -26, ink(lw * .9)) + rect(fa[1][0] - 1, -27, 13, 25, o.propCol || p.accent, `rx="2" ${ink(lw)}`) + line(fa[1][0] + 5.5, -25, fa[1][0] + 5.5, -4, ink(lw * .5)) + circle(fa[1][0] + 1.5, -1, 1.6, INK) + circle(fa[1][0] + 9.5, -1, 1.6, INK);
    out += `<path d="M-1.3 ${T(-88)} L1.6 ${T(-88)} L1.9 ${T(-81)} L-1.6 ${T(-81)} Z" fill="${shade(skin, .08)}" ${ink(lw * .7)}/>`;
    /* Buste : épaules arrondies, poitrine vers l'avant, vêtement qui tombe sous la taille. */
    out += `<path d="M-4.2 ${T(-83.4)} C-1 ${T(-85.8)} 3.8 ${T(-85.6)} 5.2 ${T(-82)} C6.6 ${T(-78.4)} 6.8 ${T(-70)} 5.6 ${T(-62)} C5.2 ${T(-58)} 5.6 ${T(-52)} 6.4 ${T(-47)} L-5.6 ${T(-47)} C-5 ${T(-52)} -4.8 ${T(-57)} -5 ${T(-62)} C-6 ${T(-70)} -6 ${T(-79)} -4.2 ${T(-83.4)} Z" fill="${top}" ${ink(lw)}/>`;
    out += `<path d="M.6 ${T(-85)} l2.2 3.6 l1.6 -3" fill="none" ${ink(lw * .55)}/>` + `<path d="M-2.6 ${T(-62)} q1.4 3 .6 8" fill="none" stroke="${shade(top, .25)}" stroke-width="${r1(lw * .9)}" stroke-linecap="round"/>`;
    if (o.vest) out += rect(-6.6, T(-66), 13.6, 2.2, o.vest) + rect(-6.6, T(-58), 13.4, 2.2, o.vest);
    if (o.prop === "bag") out += line(-3, T(-82), 4.6, T(-58), ink(lw * .8)) + rect(1.6, T(-60), 8, 7, o.propCol || shade(top, .35), `rx="1.2" ${ink(lw)}`);
    out += arm(fa, false);
    const hd = fa[1];
    if (arms === "phone") out += rect(hd[0] - 1.3, hd[1] - 4.4, 2.8, 5, "#1b2228", `rx=".5"`) + rect(hd[0] - .7, hd[1] - 3.8, 1.6, 3.6, o.glow || "#bfe3ea");
    if (arms === "notes") out += `<rect x="${r1(hd[0] - 1)}" y="${r1(hd[1] - 7)}" width="7" height="9" fill="#f4eee2" ${ink(lw * .8)} transform="rotate(18 ${r1(hd[0])} ${r1(hd[1])})"/>`;
    if (o.prop === "briefcase") out += rect(hd[0] - 4, hd[1] + 1, 10, 8, "#3a2a22", `rx="1" ${ink(lw * .8)}`);
    if (o.prop === "rod") out += line(hd[0], hd[1], hd[0] + 34, hd[1] - 30, `stroke="#2b2a26" stroke-width="${r1(lw * 1.1)}"`);
    if (o.prop === "flag") out += line(hd[0], hd[1] + 4, hd[0], hd[1] - 16, ink(lw * .8)) + rect(hd[0], hd[1] - 16, 9, 6, o.propCol || p.accent, ink(lw * .6));
    if (o.prop === "cane") out += line(hd[0], hd[1], hd[0] + 4, -1, `stroke="#2b2a26" stroke-width="${r1(lw * 1.4)}" stroke-linecap="round"`);
    const Y = T(0);
    out += `<path d="M-4 ${Y - 92} C-4.2 ${Y - 98.5} 4 ${Y - 99.6} 5.2 ${Y - 94} L6.3 ${Y - 91.3} L5.2 ${Y - 90.6} C5.2 ${Y - 87.2} 2.2 ${Y - 85.6} -.6 ${Y - 86} C-3 ${Y - 86.4} -4 ${Y - 88.8} -4 ${Y - 92} Z" fill="${skin}" ${ink(lw)}/>`;
    out += circle(3.1, Y - 92.6, .62, INK);
    if (o.prop === "hood") out += `<path d="M-5.6 ${Y - 87} C-7 ${Y - 101} 5.6 ${Y - 102.4} 6.2 ${Y - 94.6} L4.6 ${Y - 93.4} C3 ${Y - 96.6} -1 ${Y - 96.4} -2 ${Y - 91.4} L-1.2 ${Y - 85} Z" fill="${top}" ${ink(lw)}/>`;
    else if (o.prop === "helmet") out += `<path d="M-5 ${Y - 93} C-5 ${Y - 101.4} 6 ${Y - 101.4} 6 ${Y - 93.4} L8 ${Y - 93.4} L8 ${Y - 92.4} L-5 ${Y - 92.4} Z" fill="${o.propCol || "#f3eadb"}" ${ink(lw)}/>`;
    else if (o.prop === "cap") out += `<path d="M-4.8 ${Y - 93} C-4.8 ${Y - 100.6} 5 ${Y - 100.6} 5 ${Y - 94} L9 ${Y - 93.4} L-4.8 ${Y - 92.6} Z" fill="${o.propCol || "#3d4f6b"}" ${ink(lw)}/>`;
    else if (o.hair !== "none") out += `<path d="${hairPath(o.hair || "short", Y)}" fill="${hcol}" ${ink(lw * .8)}/>`;
    const g = `<g transform="translate(${r1(o.x)} ${r1(o.y)}) scale(${k3(dir * s)} ${k3(s)})">${out}</g>`;
    return o.reflect ? `<g transform="translate(${r1(o.x)} ${r1(o.y)}) scale(${k3(dir * s)} ${k3(-s * .9)})" opacity=".2">${out}</g>` + g : g;
  }
  /* Personnage tiré au sort (vêtements, peau, cheveux) dans la palette de la scène. */
  function someone(c, o) {
    const p = c.pal;
    return figure(c, Object.assign({
      skin: c.pick(p.skins), hcol: c.pick(p.hairs), hair: c.pick(["short", "bun", "long", "pony", "curly", "short"]),
      top: c.pick(p.tops), bcol: c.pick(p.bottoms), bottom: c.pick(["pants", "pants", "wide", "skirt"])
    }, o));
  }
  /* Silhouette de dos (public, foule) : épaules et nuque. */
  function backFigure(c, x, y, h, o = {}) {
    const p = c.pal, s = h / 30, lw = LW / s, top = o.top || c.pick(p.tops), hcol = o.hcol || c.pick(p.hairs), skin = o.skin || c.pick(p.skins);
    let g = `<path d="M-10.5 0 C-10.5 -9 -7.4 -13.2 0 -13.2 C7.4 -13.2 10.5 -9 10.5 0 Z" fill="${top}" ${ink(lw)}/>`
      + rect(-2.1, -16.6, 4.2, 4.6, skin, ink(lw * .7));
    if (o.wave) g += limb([[7, -10], [11, -22], [12.4, -33]], top, 4.6, lw) + circle(12.4, -33, 2, skin, ink(lw * .7));
    g += `<ellipse cx="0" cy="-21" rx="5.2" ry="6" fill="${hcol}" ${ink(lw)}/>`;
    const st = o.style ?? Math.floor(c.rnd() * 4);
    if (st === 1) g += circle(0, -27.4, 2.6, hcol, ink(lw * .7));
    if (st === 2) g += `<path d="M-5.4 -24 C-5 -30 5 -30 5.6 -24 Z" fill="${c.pick(p.tops)}" ${ink(lw * .8)}/>`;
    if (o.flag) g += line(-8, -10, -10, -40, ink(lw * .8)) + rect(-10, -40, 10, 7, o.flag, ink(lw * .6));
    return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k3(s)})">${g}</g>`;
  }
  function crowdBack(c, x0, x1, y, h, step, o = {}) {
    let s = "";
    for (let x = x0; x < x1; x += step * c.between(.8, 1.2)) s += backFigure(c, x, y + c.between(-3, 3), h * c.between(.9, 1.08), { wave: c.rnd() < (o.wave || 0), flag: c.rnd() < (o.flag || 0) ? c.pick(o.flagCols || [c.pal.accent]) : null });
    return s;
  }

  /* --------------------------------------------------------- Véhicules */
  function tractor(c, x, base, s = 1, col = c.pal.accent) {
    const g = `<rect x="-2" y="-26" width="34" height="14" fill="${col}" ${ink(.9 / s)}/>`
      + `<path d="M14 -26 L14 -48 L34 -48 L36 -26 Z" fill="${shade(col, .1)}" ${ink(.9 / s)}/><path d="M17 -45 L31 -45 L32.4 -30 L17 -30 Z" fill="#cfe7e8" ${ink(.6 / s)}/>`
      + `<rect x="-2" y="-34" width="3" height="10" fill="#2b2a26"/>`
      + `<circle cx="28" cy="-10" r="12" fill="#22272b" ${ink(.9 / s)}/><circle cx="28" cy="-10" r="5" fill="${tint(col, .2)}"/>`
      + `<circle cx="4" cy="-6" r="6.5" fill="#22272b" ${ink(.9 / s)}/><circle cx="4" cy="-6" r="2.6" fill="${tint(col, .2)}"/>`;
    return `<g transform="translate(${r1(x)} ${r1(base)}) scale(${k3(s)})">${g}</g>`;
  }
  function ambulance(c, x, base, s = 1) {
    const st = ink(.9 / s);
    const g = `<path d="M0 -30 L58 -30 L58 -6 L0 -6 Z" fill="#f4f1ea" ${st}/><path d="M58 -22 L74 -22 L80 -13 L80 -6 L58 -6 Z" fill="#f4f1ea" ${st}/>`
      + `<path d="M61 -20 L72 -20 L76 -14 L61 -14 Z" fill="#9fc8cc" ${st}/><rect x="0" y="-17" width="80" height="4" fill="${c.pal.accent}"/>`
      + `<rect x="22" y="-28" width="10" height="9" fill="#e2554a"/><rect x="25.5" y="-28" width="3" height="9" fill="#f4f1ea"/><rect x="22" y="-25" width="10" height="3" fill="#f4f1ea"/>`
      + `<rect x="8" y="-34" width="14" height="4" fill="#4f86c6" ${st}/>`
      + `<circle cx="14" cy="-5" r="6" fill="#22272b" ${st}/><circle cx="66" cy="-5" r="6" fill="#22272b" ${st}/>`;
    return `<g transform="translate(${r1(x)} ${r1(base)}) scale(${k3(s)})">${g}</g>`;
  }
  function lamp(c, x, y, len, glowCol) {
    return line(x, 0, x, y, `stroke="${INK}" stroke-width=".9"`) + `<path d="M${x - 9} ${y + 8} L${x - 4} ${y} L${x + 4} ${y} L${x + 9} ${y + 8} Z" fill="#20283a" ${ink(.8)}/>`
      + circle(x, y + 10, len, c.rad([[0, glowCol, .55], [1, glowCol, 0]])) + circle(x, y + 8.5, 2.4, glowCol);
  }

  /* ================================================================ Scènes
     Chaque fonction reçoit le contexte et les paramètres du scénario (texte du panneau…). */
  const SCENES = {
    /* Promenade de bord de mer : le projet éolien n'est encore qu'un pointillé au large. */
    annonce(c, a) {
      const p = c.pal;
      let s = sky(c, p.sky[0], p.sky[1], 200) + cloud(c, 30, 128, 240, 48) + cloud(c, 300, 88, 170, 32) + cloud(c, 476, 134, 180, 28) + streak(c, 230, 60, 70) + birds(c, 330, 44, 4);
      s += water(c, 170, 232);
      [330, 376, 422, 468, 514, 560, 606].forEach((x, i) => { s += turbine(c, x, 172, 36 - (i % 2) * 5, { ghost: true, opacity: .6, outline: false, col: "#f7f3ec" }); });
      s += skyline(c, -10, 210, 178, { cols: p.mid, wMin: 18, wMax: 30, hMin: 18, hMax: 34, gap: 0 });
      s += houses(c, -6, 170, 186, p.far.concat(p.mid));
      s += pavement(c, 232) + railing(c, 202, 232);
      s += sign(c, 528, 150, 132, 26, a || "PROJET HAUTES-BRUMES", "#f4eee2", INK, 56);
      s += someone(c, { x: 400, y: 266, h: 78, dir: 1, arms: "phone", top: p.accent, bottom: "skirt", hair: "beret", hcol: "#f3eadb", bcol: "#6b4630" });
      s += someone(c, { x: 214, y: 272, h: 82, dir: -1, pose: "walk", arms: "swing", top: "#f3eadb", bcol: "#2b4c43", prop: "bag", propCol: "#2f6a72" });
      return s + foliageFrame(c, "l");
    },
    /* Salle municipale au crépuscule : estrade, public de dos, lumière des fenêtres au sol. */
    reunion(c, a) {
      const p = c.pal;
      let s = rect(0, 0, W, 160, c.lin([[0, p.struct[0]], [1, p.struct[1]]])) + rect(0, 120, W, 40, p.struct[2], `opacity=".5"`);
      const view = rect(0, 0, W, 170, c.lin([[0, p.sky[0]], [.75, mix(p.sky[0], p.sky[1], .65)], [1, p.sky[1]]])) + skyline(c, 0, W, 150, { cols: p.far, wMin: 14, wMax: 30, hMin: 18, hMax: 60, gap: 2, win: true, lit: .25, winColor: shade(p.far[0], .2) });
      s += bigWindow(c, 24, 18, 100, 128, 2, 4, view, "#0f1838") + bigWindow(c, 516, 18, 100, 128, 2, 4, view, "#0f1838");
      s += sign(c, 320, 20, 300, 26, a || "RÉUNION PUBLIQUE · PARC ÉOLIEN", "#f1e4c8", "#1c2b55");
      s += rect(0, 158, W, H - 158, c.lin([[0, p.floor[0]], [1, p.floor[1]]]));
      s += poly([[24, 160], [124, 160], [250, H], [110, H]], p.patch, `opacity=".3"`) + poly([[516, 160], [616, 160], [540, H], [400, H]], p.patch, `opacity=".3"`);
      s += rect(170, 124, 300, 36, "#22336e", ink(.9)) + rect(170, 124, 300, 4, "#2f4688");
      s += figure(c, { x: 300, y: 150, h: 70, dir: 1, arms: "point", top: "#e9eef7", bcol: "#2a3566", hair: "short", hcol: "#3a2a22", skin: p.skins[1] });
      s += poly([[288, 152], [316, 152], [312, 116], [292, 116]], "#7a4a2e", ink(.9)) + rect(286, 112, 32, 5, "#8c5a39", ink(.8));
      s += figure(c, { x: 400, y: 150, h: 66, dir: -1, pose: "sit", arms: "notes", top: "#c95f4a", bcol: "#2a3566", hair: "bun", hcol: "#1d1f24", skin: p.skins[2] });
      s += rect(376, 122, 70, 6, "#8c5a39", ink(.8)) + rect(380, 128, 4, 22, "#5c3a26") + rect(438, 128, 4, 22, "#5c3a26");
      s += lamp(c, 200, 62, 30, p.lit) + lamp(c, 440, 62, 30, p.lit);
      s += crowdBack(c, 40, 610, 236, 44, 48, { wave: .12 }) + crowdBack(c, 14, 640, 276, 54, 58);
      return s;
    },
    /* Tempête sur le parc : pluie, mer grosse, une pale arrachée, un témoin filme depuis le quai. */
    tempete(c) {
      const p = c.pal;
      let s = sky(c, p.sky[0], p.sky[1], 170);
      s += poly([[372, 40], [352, 84], [366, 84], [350, 122], [384, 70], [368, 70], [384, 40]], "#f1e6b8", `opacity=".9"`);
      s += cloud(c, -30, 70, 260, 52) + cloud(c, 200, 56, 260, 46) + cloud(c, 430, 74, 240, 52) + cloud(c, 80, 112, 220, 30, "#5f747a", "#475b61");
      s += water(c, 160, 248, p.water, p.waterLight);
      for (let i = 0; i < 26; i++) { const x = c.between(0, 620), y = c.between(168, 240); s += `<path d="M${r1(x)} ${r1(y)} q5 -3.4 10 0" fill="none" stroke="#e7efec" stroke-width="1.1" opacity=".8"/>`; }
      s += turbine(c, 150, 166, 88, { col: "#e9eeec" }) + turbine(c, 262, 166, 88, { col: "#e9eeec" }) + turbine(c, 376, 166, 88, { col: "#e9eeec" }) + turbine(c, 488, 166, 88, { col: "#e9eeec", broken: true });
      s += `<path d="M528 150 q-4 -18 0 -38 q4 20 0 38z" fill="#e9eeec" ${ink(.7)} transform="rotate(64 528 150)"/>`;
      for (let i = 0; i < 150; i++) { const x = c.between(-40, W), y = c.between(-10, H); s += line(x, y, x - 7, y + 16, `stroke="#dfe8e6" stroke-width=".8" opacity=".38"`); }
      s += rect(0, 244, W, H - 244, c.lin([[0, "#6f7d80"], [1, "#4f5c5f"]])) + rect(0, 244, W, 3, "#8a9799");
      s += rect(72, 228, 18, 18, "#2b3135", `rx="3" ${ink(.8)}`) + rect(68, 226, 26, 5, "#3a4246", `rx="2" ${ink(.7)}`);
      s += figure(c, { x: 480, y: 272, h: 84, dir: -1, arms: "phone", top: p.accent, bcol: "#2f3e4f", prop: "hood", skin: p.skins[1], glow: "#fff3c4" });
      return s;
    },
    /* Mur d'affiches électorales devant le bureau de vote. */
    campagne(c, a, b, d, e) {
      const p = PAL.bureau;
      c.pal = p;
      let s = sky(c, p.sky[0], p.sky[1], 60) + cloud(c, 380, 44, 160, 20);
      s += building(c, { x: -10, base: 142, w: 300, h: 118, fill: p.mid[1], cornice: true, outline: true, win: { w: 14, h: 22, gx: 16, gy: 14, mx: 14, top: 14, frame: true, color: "#6f8e98", lit: .1 } });
      s += building(c, { x: 290, base: 142, w: 360, h: 132, fill: p.mid[0], cornice: true, outline: true, win: { w: 14, h: 22, gx: 18, gy: 16, mx: 16, top: 16, frame: true, color: "#5f7f8a", lit: .12 } });
      s += rect(0, 142, W, 96, "#e3d6bf", ink(.9)) + rect(0, 142, W, 5, "#cbbb9f");
      const poster = (x, col, name, slogan) => {
        let g = rect(x, 156, 150, 74, col, ink(.9)) + rect(x + 6, 162, 52, 62, tint(col, .25));
        g += `<path d="M${x + 12} 224 C${x + 12} 204 ${x + 22} 198 ${x + 32} 198 C${x + 42} 198 ${x + 52} 204 ${x + 52} 224 Z" fill="${shade(col, .35)}"/>` + `<ellipse cx="${x + 32}" cy="186" rx="9" ry="11" fill="#e9c3a3" ${ink(.7)}/><path d="M${x + 23} 184 C${x + 22} 172 ${x + 42} 170 ${x + 41} 182 C${x + 36} 177 ${x + 28} 178 ${x + 23} 184 Z" fill="#2b2622"/>`;
        g += text(x + 104, 186, name, 19, "#fbf6ec") + text(x + 104, 206, slogan, 10, "#fbf6ec");
        return g + `<path d="M${x + 136} 156 l14 0 l0 12 z" fill="#e3d6bf" ${ink(.6)}/>`;
      };
      s += poster(40, "#2f7d6d", a || "VARLIN", b || "On avance !") + poster(450, "#e0703a", d || "TESSAUD", e || "Moratoire !");
      s += rect(268, 168, 104, 70, "#2b4b55", ink(.9)) + rect(276, 176, 40, 62, "#3b6470", ink(.6)) + rect(324, 176, 40, 62, "#3b6470", ink(.6));
      s += sign(c, 320, 150, 110, 15, "BUREAU DE VOTE", "#f4eee2", INK);
      s += line(372, 168, 392, 140, ink(.9)) + poly([[392, 140], [414, 144], [412, 156], [390, 152]], "#2f6f8f", ink(.6));
      s += pavement(c, 238, "#bdb6aa", "#a39b8e") + rect(0, 238, W, 3, "#9c9487");
      s += someone(c, { x: 170, y: 274, h: 84, dir: 1, pose: "walk", arms: "phone", top: "#f3eadb", bcol: "#2f6a72", bottom: "wide", hair: "pony" });
      s += someone(c, { x: 330, y: 262, h: 70, dir: -1, arms: "cane", prop: "cane", top: "#8fb3c9", bcol: "#5b6b73", hair: "bald", hcol: "#d9d2c7" });
      s += someone(c, { x: 520, y: 276, h: 86, dir: -1, pose: "walk", arms: "swing", top: p.accent, bcol: "#efe6d3", prop: "bag", propCol: "#3d4f6b" });
      return s;
    },
    /* Inauguration : éoliennes qui tournent, guirlande de fanions, foule de dos. */
    inauguration(c) {
      const p = c.pal;
      let s = sky(c, p.sky[0], p.sky[1], 200) + cloud(c, 60, 118, 220, 40) + cloud(c, 380, 96, 200, 34) + birds(c, 260, 60, 5);
      s += water(c, 170, 232);
      [300, 352, 404, 456, 508, 560, 612].forEach((x, i) => { s += turbine(c, x, 174, 50 - (i % 3) * 4, { spin: true, outline: false, col: "#f7f3ec" }); });
      s += houses(c, -6, 210, 186, p.far.concat(p.mid));
      s += pavement(c, 232) + railing(c, 202, 232);
      s += `<path d="M0 16 Q320 66 640 20" fill="none" ${ink(.8)}/>`;
      for (let i = 0; i < 26; i++) {
        const t = (i + .5) / 26, x = t * W, y = (1 - t) * (1 - t) * 16 + 2 * (1 - t) * t * 66 + t * t * 20;
        s += poly([[x - 5, y], [x + 5, y], [x, y + 13]], [p.accent, "#f3eadb", "#2a7a68", "#d9a54e"][i % 4], ink(.5));
      }
      s += crowdBack(c, 20, 630, 262, 44, 36, { wave: .25, flag: .15, flagCols: ["#2f6f8f", p.accent, "#f3eadb"] });
      return s + foliageFrame(c, "lr");
    },
    /* Place de la mairie : façade symétrique, horloge, drapeau, platanes. */
    mairie(c, a) {
      const p = c.pal;
      let s = sky(c, p.sky[0], p.sky[1], 220) + cloud(c, 40, 92, 200, 36) + cloud(c, 420, 70, 190, 30) + birds(c, 470, 40, 3);
      s += skyline(c, -10, 650, 170, { cols: p.far, wMin: 30, wMax: 60, hMin: 30, hMax: 60, gap: 0, tanks: true, win: true, winColor: shade(p.far[0], .12) });
      s += building(c, { x: 0, base: 222, w: 150, h: 96, fill: p.mid[1], outline: true, cornice: true, win: { w: 10, h: 16, gx: 12, gy: 12, mx: 12, top: 12, frame: true, color: "#6f9a9f" } });
      s += building(c, { x: 490, base: 222, w: 150, h: 92, fill: p.mid[0], outline: true, cornice: true, win: { w: 10, h: 16, gx: 12, gy: 12, mx: 12, top: 12, frame: true, color: "#6f9a9f" } });
      s += poly([[160, 112], [480, 112], [466, 96], [174, 96]], "#56707a", ink(.9));
      s += building(c, { x: 168, base: 222, w: 304, h: 110, fill: p.stone, shadeColor: p.stoneShade, outline: true, win: { w: 12, h: 26, gx: 14, gy: 16, mx: 14, top: 30, frame: true, color: "#7fa4a8", lit: .05 } });
      s += rect(272, 74, 96, 148, tint(p.stone, .2), ink(.9)) + poly([[266, 76], [374, 76], [320, 46]], p.stoneShade, ink(.9));
      s += circle(320, 64, 8, "#f7f3ec", ink(.8)) + line(320, 64, 320, 59, ink(.7)) + line(320, 64, 324, 65, ink(.7));
      s += line(320, 46, 320, 14, ink(.9)) + poly([[320, 14], [344, 17], [342, 27], [320, 25]], "#2f6f8f", ink(.6)) + rect(328, 15, 8, 11, "#f3eadb");
      for (let i = 0; i < 3; i++) s += `<path d="M${284 + i * 28} 222 L${284 + i * 28} 188 A10 10 0 0 1 ${304 + i * 28} 188 L${304 + i * 28} 222 Z" fill="#3b5e66" ${ink(.8)}/>`;
      s += sign(c, 320, 116, 236, 18, a || "MAIRIE", p.stoneShade, INK);
      s += rect(256, 222, 128, 5, p.stoneShade, ink(.7)) + rect(246, 227, 148, 5, tint(p.stoneShade, .1), ink(.7));
      s += pavement(c, 232, "#d8d0c2", "#bfb5a6");
      s += someone(c, { x: 130, y: 268, h: 80, dir: 1, pose: "walk", arms: "swing" }) + someone(c, { x: 450, y: 274, h: 84, dir: -1, pose: "walk", arms: "phone" }) + someone(c, { x: 560, y: 262, h: 72, dir: -1, arms: "bag", prop: "bag" });
      return s + foliageFrame(c, "lr");
    },
    /* École : bâtiment de brique, grille, un parent et son enfant. */
    ecole(c, a) {
      const p = c.pal;
      let s = sky(c, p.sky[0], p.sky[1], 210) + cloud(c, 20, 82, 180, 30) + cloud(c, 440, 70, 200, 34) + birds(c, 300, 40, 3);
      s += skyline(c, -10, 650, 150, { cols: p.far, wMin: 26, wMax: 50, hMin: 16, hMax: 40, gap: 0 });
      s += poly([[96, 110], [544, 110], [520, 88], [120, 88]], "#2b4a4f", ink(.9));
      s += building(c, { x: 104, base: 210, w: 432, h: 100, fill: p.mid[0], outline: true, win: { w: 22, h: 30, gx: 14, gy: 14, mx: 16, top: 12, frame: true, color: "#cfe3e0", lit: 0 } });
      s += rect(296, 150, 48, 60, "#2f6f8f", ink(.9)) + rect(286, 144, 68, 6, "#f3eadb", ink(.8));
      s += rect(310, 70, 20, 18, "#f3eadb", ink(.8)) + poly([[306, 70], [334, 70], [320, 58]], "#2b4a4f", ink(.8)) + circle(320, 80, 4, "#e8826b", ink(.6));
      s += rect(0, 210, W, 70, c.lin([[0, "#d9d2c4"], [1, "#c5bcac"]]));
      s += railing(c, 196, 236, 0, 270) + railing(c, 196, 236, 370, W);
      s += rect(264, 168, 10, 68, p.stoneShade, ink(.8)) + rect(366, 168, 10, 68, p.stoneShade, ink(.8));
      s += sign(c, 320, 164, 120, 22, a || "ÉCOLE", "#f4eee2", INK);
      s += tree(c, 600, 236, 150, 120);
      s += someone(c, { x: 196, y: 272, h: 86, dir: 1, pose: "walk", arms: "hold", top: "#2f6a72", bcol: "#efe6d3", hair: "long" });
      s += someone(c, { x: 214, y: 272, h: 50, dir: 1, pose: "walk", arms: "wave", top: "#d9a54e", bcol: "#3d4f6b", bottom: "shorts", hair: "curly", prop: "backpack", propCol: "#e8743f" });
      s += someone(c, { x: 470, y: 268, h: 48, dir: -1, pose: "run", arms: "swing", top: p.accent, bcol: "#2f3e4f", hair: "short", prop: "backpack", propCol: "#2f6f8f" });
      return s;
    },
    /* Usine : halle en sheds, cheminées, grillage, ouvriers en gilet. */
    usine(c, a) {
      const p = PAL.bureau;
      c.pal = p;
      let s = sky(c, p.sky[0], p.sky[1], 214) + cloud(c, 40, 66, 160, 24);
      s += cloud(c, 380, 54, 120, 26, "#eef2f0", "#d6e0df") + cloud(c, 420, 30, 140, 22, "#f2f5f3", "#dbe4e2");
      s += skyline(c, -10, 650, 168, { cols: p.far, wMin: 30, wMax: 60, hMin: 14, hMax: 34, gap: 4, boxes: true });
      s += rect(398, 52, 15, 100, "#b5654a", ink(.9)) + rect(398, 60, 15, 3, "#f3eadb") + rect(430, 70, 15, 82, "#b5654a", ink(.9)) + rect(430, 78, 15, 3, "#f3eadb");
      s += building(c, { x: 20, base: 214, w: 70, h: 64, fill: p.mid[4], outline: true, cornice: true, win: { w: 10, h: 12, gx: 8, gy: 10, mx: 8, top: 8, frame: true, color: "#6f8e98" } });
      s += rect(90, 150, 400, 64, p.mid[1], ink(.9));
      for (let i = 0; i < 8; i++) { const x = 90 + i * 50; s += poly([[x, 150], [x + 50, 150], [x + 50, 128]], shade(p.mid[1], .25), ink(.8)) + poly([[x + 38, 150], [x + 50, 150], [x + 50, 133]], "#9fc3c6"); }
      s += rect(330, 172, 70, 42, "#4f6d78", ink(.9));
      for (let y = 176; y < 214; y += 5) s += line(330, y, 400, y, ink(.35));
      s += sign(c, 220, 162, 190, 22, a || "USINE", "#2f6a72", "#f4eee2");
      s += rect(0, 214, W, H - 214, c.lin([[0, "#8f9a99"], [1, "#6f7a7a"]])) + line(0, 250, W, 250, `stroke="#f3eadb" stroke-width="1.4" stroke-dasharray="14 10" opacity=".7"`);
      const mesh = c.clip(rect(0, 198, 250, 46) + rect(400, 198, 240, 46));
      let m = "";
      for (let x = -60; x < W + 60; x += 7) m += line(x, 198, x + 46, 244, `stroke="#3d4a4f" stroke-width=".5"`) + line(x + 46, 198, x, 244, `stroke="#3d4a4f" stroke-width=".5"`);
      s += `<g clip-path="${mesh}" opacity=".75">${m}</g>`;
      for (const x of [2, 80, 160, 246, 404, 490, 570]) s += rect(x, 192, 3.4, 54, "#3d4a4f");
      s += rect(0, 196, 250, 1.6, "#3d4a4f") + rect(400, 196, 240, 1.6, "#3d4a4f");
      s += someone(c, { x: 150, y: 226, h: 36, dir: 1, pose: "walk", arms: "swing", top: p.accent, bcol: "#2f3e4f", prop: "helmet", vest: "#f4f1ea" });
      s += figure(c, { x: 296, y: 274, h: 86, dir: 1, arms: "notes", top: p.accent, bcol: "#1f2d3a", prop: "helmet", vest: "#f4f1ea", skin: "#c58a62" });
      s += figure(c, { x: 338, y: 276, h: 88, dir: -1, arms: "point", top: p.accent, bcol: "#2f3e4f", prop: "helmet", propCol: "#f2c94c", vest: "#f4f1ea", skin: "#f1c7a5" });
      return s;
    },
    /* Rivière polluée : berge, roseaux, poissons morts, usine lointaine. */
    riviere(c, a) {
      const p = c.pal;
      let s = sky(c, p.sky[0], p.sky[1], 190) + cloud(c, 210, 96, 220, 38) + cloud(c, 470, 120, 150, 24) + birds(c, 320, 54, 3);
      const fol = [tint(p.foliage[0], .35), tint(p.foliage[1], .35), tint(p.foliage[2], .3)];
      for (let x = -20; x < 660; x += 34) s += canopy(c, x, 168 + c.between(-4, 4), c.between(20, 30), c.between(14, 20), fol);
      s += building(c, { x: 470, base: 180, w: 90, h: 30, fill: "#d9b48a" }) + rect(530, 130, 9, 50, "#c98b6b") + rect(478, 180, 4, 14, "#8f9a99");
      s += rect(0, 176, W, 12, tint(p.foliage[2], .45));
      s += poly([[0, 188], [W, 184], [W, 244], [0, 254]], p.water) + water(c, 190, 244);
      s += poly([[230, 214], [330, 210], [420, 218], [320, 224]], "#7a6a3a", `opacity=".35"`);
      for (let i = 0; i < 9; i++) {
        const x = c.between(180, 520), y = c.between(200, 236), r = c.between(-25, 25);
        s += `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(r)})"><ellipse cx="0" cy="0" rx="10" ry="3.4" fill="#f1ece0" ${ink(.7)}/><path d="M9.4 0 l6.4 -4 l0 8 z" fill="#f1ece0" ${ink(.7)}/>${circle(-6.4, -.6, .8, INK)}</g>`;
      }
      s += poly([[0, 246], [W, 238], [W, H], [0, H]], c.lin([[0, "#7fa88c"], [1, "#5f8c72"]]));
      for (let i = 0; i < 70; i++) { const x = i < 35 ? c.between(0, 140) : c.between(520, W), h = c.between(14, 38); s += `<path d="M${r1(x)} ${H} q${r1(c.between(-4, 4))} ${r1(-h / 2)} ${r1(c.between(-6, 6))} ${r1(-h)}" fill="none" stroke="${c.pick(["#1d5c51", "#2a7a68", "#3e6b4a"])}" stroke-width="1.2"/>`; }
      s += sign(c, 590, 196, 90, 20, a || "RIVIÈRE", "#e9dcc4", INK, 40, "#5c3a26");
      s += figure(c, { x: 150, y: 266, h: 82, dir: 1, arms: "hold", prop: "rod", top: "#2f6a72", bcol: "#c9b79c", hair: "none", skin: "#e3a983" }) + `<path d="M190 205 q10 20 14 38" fill="none" stroke="#2b2a26" stroke-width=".6"/>`;
      s += someone(c, { x: 430, y: 270, h: 80, dir: -1, arms: "phone", top: p.accent, bcol: "#2b4c43", bottom: "wide" });
      return s + foliageFrame(c, "lr");
    },
    /* Soirée devant les écrans : salon dans la nuit, ville allumée, visage éclairé par le téléphone. */
    ecrans(c, a) {
      const p = PAL.soir;
      c.pal = p;
      let s = rect(0, 0, W, 196, c.lin([[0, p.struct[0]], [1, p.struct[1]]]));
      const view = rect(0, 0, W, 200, c.lin([[0, "#16224d"], [.7, "#33509a"], [1, "#6a6aa8"]])) + skyline(c, 300, W, 196, { cols: p.mid, wMin: 18, wMax: 40, hMin: 40, hMax: 150, gap: 2, win: true, lit: .32, winColor: shade(p.mid[0], .25), tanks: true });
      s += bigWindow(c, 316, 16, 300, 176, 4, 3, view, "#0e1736");
      s += rect(0, 194, W, H - 194, c.lin([[0, p.floor[0]], [1, p.floor[1]]])) + poly([[316, 196], [616, 196], [560, H], [230, H]], p.patch, `opacity=".22"`);
      s += circle(48, 120, 70, c.rad([[0, p.lit, .5], [1, p.lit, 0]])) + line(48, 196, 48, 110, ink(1.1)) + `<path d="M34 112 L40 92 L56 92 L62 112 Z" fill="#f2d08a" ${ink(.8)}/>`;
      s += rect(40, 160, 250, 74, "#2f4f9a", `rx="8" ${ink(.9)}`) + rect(50, 222, 232, 24, "#36589f", `rx="5" ${ink(.9)}`);
      s += line(165, 166, 165, 222, `stroke="#26447f" stroke-width="1.2"`);
      s += figure(c, { x: 140, y: 272, h: 150, dir: 1, pose: "sit", arms: "phone", top: "#8fb3e6", bcol: "#2a3566", hair: "curly", hcol: "#1d1f24", skin: "#c99a85", glow: "#dff3ff" });
      s += circle(160, 160, 40, c.rad([[0, "#bfe6ff", .45], [1, "#bfe6ff", 0]]));
      s += rect(30, 196, 20, 52, "#2b4a8f", `rx="5" ${ink(.9)}`) + rect(282, 196, 20, 52, "#2b4a8f", `rx="5" ${ink(.9)}`) + rect(48, 246, 5, 24, "#141c3c") + rect(278, 246, 5, 24, "#141c3c");
      s += rect(300, 234, 140, 6, "#7a4a2e", ink(.8)) + rect(306, 240, 4, 26, "#5c3a26") + rect(430, 240, 4, 26, "#5c3a26");
      s += `<path d="M318 234 L322 182 L426 182 L422 234 Z" fill="#1b2228" ${ink(.9)}/>` + `<path d="M324 228 L327 188 L420 188 L417 228 Z" fill="#eaf2ff"/>`;
      s += rect(330, 194, 84, 7, p.accent) + text(372, 220, a || "#TENDANCE", Math.min(14, 88 / (String(a || "#TENDANCE").length * .56)), "#c2412f");
      s += circle(372, 210, 60, c.rad([[0, "#eaf2ff", .25], [1, "#eaf2ff", 0]]));
      return s;
    },
    /* Salle de crise : grande carte murale, deux responsables, sol qui reflète. */
    carte(c, a, b) {
      const p = PAL.bureau;
      c.pal = p;
      let s = rect(0, 0, W, 206, c.lin([[0, p.struct[0]], [1, p.struct[1]]])) + rect(0, 0, W, 14, "#16323a") + rect(60, 5, 180, 3, "#9fd3da", `opacity=".6"`) + rect(400, 5, 180, 3, "#9fd3da", `opacity=".6"`);
      const view = sky(c, p.sky[0], p.sky[1], 210) + cloud(c, 0, 100, 140, 26) + skyline(c, -10, 170, 206, { cols: p.mid, wMin: 26, wMax: 44, hMin: 40, hMax: 120, gap: 0, win: true, winW: 4, winH: 5, winGx: 3, winGy: 4, lit: .1, tanks: true, cornice: true, winColor: "#6b5236" });
      s += bigWindow(c, 0, 14, 150, 192, 2, 1, view, "#16323a");
      s += rect(190, 34, 330, 140, "#1e2a30", ink(1)) + rect(196, 40, 318, 128, "#d7e7e4");
      const A = scallop(290, 104, 62, 44, 9, .16, .3), B = scallop(430, 98, 56, 46, 8, .18, 1.1);
      s += `<path d="${A}" fill="#e5826b" ${ink(.8)}/><path d="${B}" fill="#d9a54e" ${ink(.8)}/>`;
      s += line(360, 52, 366, 154, `stroke="${INK}" stroke-width="1" stroke-dasharray="4 3"`);
      s += text(290, 108, a || "FRANKIA", 15, "#fbf6ec") + text(430, 102, b || "GAZOVIE", 15, "#fbf6ec");
      s += `<path d="M322 78 Q362 60 404 76" fill="none" stroke="#c2412f" stroke-width="1.6" stroke-dasharray="5 3"/>` + circle(276, 92, 3, "#c2412f", ink(.5)) + circle(446, 84, 3, "#2f6f8f", ink(.5));
      s += rect(0, 206, W, H - 206, c.lin([[0, p.floor[0]], [1, p.floor[1]]]));
      s += rect(190, 210, 330, 40, "#1e2a30", `opacity=".12"`);
      for (let x = 0; x < W; x += 80) s += line(x, 206, x - 60, H, `stroke="#9fb6bc" stroke-width=".5" opacity=".5"`);
      s += someone(c, { x: 128, y: 262, h: 90, dir: 1, arms: "notes", top: "#c9d4dc", bcol: "#2f6a72", bottom: "wide", hair: "pony", reflect: true });
      s += someone(c, { x: 572, y: 264, h: 94, dir: -1, arms: "point", top: p.accent, bcol: "#efe6d3", hair: "curly", skin: "#8d5b3d", reflect: true });
      return s;
    },
    /* Parlement : colonnade, fronton, coupole, drapeaux. */
    parlement(c, a) {
      const p = c.pal;
      let s = sky(c, p.sky[0], p.sky[1], 214) + cloud(c, 20, 100, 200, 34) + cloud(c, 450, 84, 180, 30) + birds(c, 180, 40, 4);
      s += rect(286, 34, 68, 30, p.stoneShade, ink(.9)) + `<path d="M280 36 A40 32 0 0 1 360 36 Z" fill="#9fb8b6" ${ink(.9)}/>` + rect(316, 0, 8, 6, p.stoneShade, ink(.7));
      s += building(c, { x: 40, base: 206, w: 140, h: 90, fill: p.stoneShade, outline: true, cornice: true, win: { w: 10, h: 20, gx: 12, gy: 14, mx: 12, top: 14, frame: true, color: "#7fa4a8", lit: 0 } });
      s += building(c, { x: 460, base: 206, w: 140, h: 90, fill: p.stoneShade, outline: true, cornice: true, win: { w: 10, h: 20, gx: 12, gy: 14, mx: 12, top: 14, frame: true, color: "#7fa4a8", lit: 0 } });
      s += rect(180, 82, 280, 124, shade(p.stone, .12), ink(.9));
      s += poly([[170, 82], [470, 82], [320, 44]], p.stone, ink(.9)) + poly([[196, 78], [444, 78], [320, 52]], tint(p.stoneShade, .1), ink(.6));
      s += rect(172, 82, 296, 18, p.stone, ink(.9)) + text(320, 95, a || "EUROPA", 11, INK);
      for (let i = 0; i < 8; i++) { const x = 192 + i * 35; s += rect(x, 100, 12, 96, p.stone, ink(.8)) + rect(x - 2, 100, 16, 4, p.stoneShade, ink(.6)) + rect(x - 2, 192, 16, 4, p.stoneShade, ink(.6)); }
      for (let i = 0; i < 4; i++) s += rect(180 - i * 8, 196 + i * 5, 280 + i * 16, 5, i % 2 ? p.stone : p.stoneShade, ink(.6));
      s += pavement(c, 216, "#e3dccf", "#c9c0b1");
      const flag = (x, col, stars) => {
        let g = line(x, 120, x, 232, ink(1)) + `<path d="M${x} 122 q12 -5 24 0 t24 0 l0 18 q-12 -5 -24 0 t-24 0 z" fill="${col}" ${ink(.7)}/>`;
        if (stars) for (let k = 0; k < 12; k++) { const an = (k / 12) * Math.PI * 2; g += circle(x + 24 + Math.cos(an) * 6, 131 + Math.sin(an) * 5, .9, "#f2c94c"); }
        return g;
      };
      s += flag(70, "#2f5f9a", true) + flag(120, "#e5826b") + flag(500, "#2a7a68") + flag(560, "#2f5f9a", true);
      s += someone(c, { x: 230, y: 266, h: 80, dir: 1, pose: "walk", arms: "case", prop: "briefcase", top: "#3d4f6b", bcol: "#3d4f6b" });
      s += someone(c, { x: 420, y: 272, h: 84, dir: -1, pose: "walk", arms: "phone", top: "#c9d4dc", bcol: "#2f3e4f", bottom: "wide" });
      return s + foliageFrame(c, "l");
    },
    /* Campagne agricole : champs en perspective, haies, tracteur(s). */
    champs(c, a) {
      const p = c.pal, manif = /MANIF/i.test(a || "");
      let s = sky(c, p.sky[0], p.sky[1], 170) + cloud(c, 30, 104, 240, 46) + cloud(c, 360, 80, 220, 40) + streak(c, 240, 130, 90) + birds(c, 470, 50, 4);
      s += `<path d="M0 150 C120 128 220 140 330 132 C450 124 560 140 640 132 L640 170 L0 170 Z" fill="#a9c7b8"/>`;
      s += `<path d="M0 162 C140 148 260 158 380 150 C500 144 580 154 640 150 L640 176 L0 176 Z" fill="#86b39f"/>`;
      for (let x = -10; x < 660; x += 24) s += canopy(c, x, 160 + c.between(-3, 3), c.between(12, 18), c.between(8, 12), [p.foliage[0], p.foliage[1], p.foliage[2]]);
      s += building(c, { x: 470, base: 166, w: 40, h: 18, fill: "#efe6d6", outline: true }) + poly([[466, 148], [514, 148], [490, 136]], "#c95f4a", ink(.7));
      const cols = ["#e6c38e", "#a9c79a", "#d9b273", "#bfd3a2", "#e9cf9c"], vp = [330, 160];
      for (let i = -6; i < 7; i++) {
        const x0 = vp[0] + i * 120, x1 = vp[0] + (i + 1) * 120;
        s += poly([[vp[0] + i * 26, 170], [vp[0] + (i + 1) * 26, 170], [x1, H], [x0, H]], cols[(i + 12) % cols.length]);
        for (let k = 1; k < 4; k++) s += line(vp[0] + (i + k / 4) * 26, 170, vp[0] + (i + k / 4) * 120, H, `stroke="${shade(cols[(i + 12) % cols.length], .12)}" stroke-width=".7"`);
      }
      s += poly([[318, 170], [342, 170], [470, H], [380, H]], "#c9b28e") + line(330, 170, 425, H, `stroke="#b39a74" stroke-width=".8"`);
      if (manif) { s += tractor(c, 336, 196, .7) + tractor(c, 352, 222, .95, "#d9573f") + tractor(c, 372, 262, 1.25); }
      else { s += tractor(c, 360, 230, 1.15); s += someone(c, { x: 230, y: 270, h: 84, dir: 1, arms: "hold", prop: "cap", top: "#2f6a72", bcol: "#3d4f6b" }); }
      for (let x = 20; x < 300; x += 46) s += rect(x, 222 + (x / 300) * 10, 3, 30, "#5c3a26");
      s += line(20, 230, 300, 240, `stroke="#3a3a3a" stroke-width=".7"`);
      return s + sign(c, 110, 176, 150, 22, a || "FERME", "#f4eee2", INK, 44, "#5c3a26");
    },
    /* Journal télévisé : salon du soir, présentateur à l'écran, bandeau rouge. */
    tv(c, a) {
      const p = PAL.soir;
      c.pal = p;
      let s = rect(0, 0, W, 204, c.lin([[0, p.struct[0]], [1, p.struct[1]]]));
      const view = rect(0, 0, W, 200, c.lin([[0, "#2b3f7f"], [.75, "#c98a74"], [1, "#f0b071"]])) + skyline(c, 0, 200, 186, { cols: p.mid, wMin: 16, wMax: 34, hMin: 30, hMax: 90, gap: 2, win: true, lit: .3, winColor: shade(p.mid[0], .2) });
      s += bigWindow(c, 22, 20, 150, 164, 2, 3, view, "#0e1736");
      s += rect(0, 202, W, H - 202, c.lin([[0, p.floor[0]], [1, p.floor[1]]]));
      s += poly([[300, 204], [560, 204], [640, H], [250, H]], "#8fb8ff", `opacity=".14"`);
      s += rect(282, 48, 284, 152, "#11151f", ink(1)) + rect(290, 56, 268, 136, c.lin([[0, "#2f5fa8"], [1, "#1c3a74"]]));
      s += rect(300, 70, 90, 56, "#3e72c0", `opacity=".6"`) + rect(470, 70, 76, 20, "#c2412f") + text(508, 84, "EN DIRECT", 10, "#fbf6ec");
      s += `<path d="M386 192 C386 164 400 152 424 152 C448 152 462 164 462 192 Z" fill="#2b3a55" ${ink(.8)}/><path d="M418 152 L424 166 L430 152 Z" fill="#f4f1ea"/>`;
      s += `<ellipse cx="424" cy="132" rx="11" ry="13.5" fill="#e3a983" ${ink(.8)}/><path d="M413 130 C411 116 437 114 436 128 C430 122 420 122 413 130 Z" fill="#3a2a22"/>`;
      s += rect(290, 166, 268, 26, "#c2412f") + text(424, 184, a || "FLASH SPÉCIAL", 15, "#fbf6ec");
      s += `<path d="M300 56 L360 56 L300 120 Z" fill="#ffffff" opacity=".06"/>`;
      s += rect(300, 200, 250, 30, "#24315f", ink(.9)) + line(425, 200, 425, 230, ink(.6));
      s += circle(600, 120, 70, c.rad([[0, p.lit, .45], [1, p.lit, 0]])) + line(600, 230, 600, 112, ink(1.1)) + `<path d="M586 114 L592 94 L608 94 L614 114 Z" fill="#f2d08a" ${ink(.8)}/>`;
      s += `<path d="M110 280 L104 222 C104 206 120 198 160 198 C200 198 216 206 216 222 L210 280 Z" fill="#3a4f8a" ${ink(.9)}/>`;
      s += backFigure(c, 160, 222, 52, { top: "#8fb3e6", hcol: "#1d1f24", style: 0 });
      return s;
    },
    /* Hôpital : façade en grille, croix rouge, ambulance, soignante. */
    hopital(c, a) {
      const p = c.pal;
      let s = sky(c, p.sky[0], p.sky[1], 222) + cloud(c, 380, 70, 220, 34) + cloud(c, 20, 110, 160, 26) + birds(c, 560, 40, 3);
      s += skyline(c, -10, 650, 160, { cols: p.far, wMin: 30, wMax: 60, hMin: 20, hMax: 50, gap: 0 });
      s += building(c, { x: 50, base: 222, w: 110, h: 80, fill: p.mid[3], outline: true, win: { w: 10, h: 12, gx: 8, gy: 10, mx: 8, top: 10, frame: true, color: "#8fbcc0" } });
      s += building(c, { x: 160, base: 222, w: 340, h: 150, fill: "#efe9df", outline: true, side: 18, cornice: true, win: { w: 18, h: 14, gx: 9, gy: 11, mx: 12, top: 52, bottom: 40, frame: true, color: "#8fbcc0", lit: .04 } });
      s += rect(310, 84, 40, 40, "#e2554a", ink(.9)) + rect(326, 90, 8, 28, "#f4f1ea") + rect(316, 100, 28, 8, "#f4f1ea");
      s += rect(250, 180, 160, 42, "#2f6a72", ink(.9)) + rect(266, 192, 128, 30, "#9fc8cc", ink(.7)) + line(330, 192, 330, 222, ink(.6));
      s += rect(236, 172, 188, 8, "#244f56", ink(.8)) + sign(c, 330, 150, 200, 20, a || "HÔPITAL", "#2f6a72", "#f4eee2");
      s += pavement(c, 222, "#d1cfc8", "#b6b3aa");
      s += ambulance(c, 440, 262, 1.15);
      s += someone(c, { x: 210, y: 270, h: 84, dir: 1, pose: "walk", arms: "swing", top: "#5fa3a0", bcol: "#5fa3a0", hair: "bun" });
      s += someone(c, { x: 360, y: 264, h: 78, dir: -1, arms: "bag", prop: "bag", top: p.accent, bcol: "#2f3e4f" });
      return s + foliageFrame(c, "l");
    },
    /* Cyberattaque : salle sombre, écran géant rouge, cadenas, deux personnes. */
    alerte(c, a) {
      const p = PAL.alerte;
      c.pal = p;
      let s = rect(0, 0, W, 200, c.lin([[0, p.struct[0]], [1, p.struct[1]]]));
      const view = rect(0, 0, W, 200, c.lin([[0, "#0e1530"], [1, "#24306a"]])) + skyline(c, 540, W, 190, { cols: ["#1b2550", "#222e60"], wMin: 14, wMax: 28, hMin: 50, hMax: 140, win: true, lit: .3, winColor: "#151d40" });
      s += bigWindow(c, 548, 18, 80, 170, 1, 3, view, "#0a1026");
      s += rect(150, 24, 340, 134, "#0b0f1e", ink(1)) + rect(158, 32, 324, 118, c.lin([[0, "#3d1020"], [1, "#1a0a16"]]));
      for (let i = 0; i < 8; i++) {
        const w1 = 28 + ((i * 19) % 44), w2 = 24 + ((i * 29) % 48);
        s += rect(170, 44 + i * 12, w1, 4, "#e8453a", `opacity=".38"`) + rect(468 - w2, 44 + i * 12, w2, 4, "#e8453a", `opacity=".38"`);
      }
      s += `<path d="M304 92 L304 78 A16 16 0 0 1 336 78 L336 92" fill="none" stroke="#ff6a5c" stroke-width="5"/>` + rect(296, 90, 48, 38, "#ff6a5c", `rx="4" ${ink(.8)}`) + circle(320, 106, 5, "#3d1020") + rect(318, 108, 4, 10, "#3d1020");
      s += circle(320, 92, 220, c.rad([[0, "#e8453a", .28], [1, "#e8453a", 0]]));
      s += rect(0, 198, W, H - 198, c.lin([[0, p.floor[0]], [1, p.floor[1]]])) + poly([[150, 200], [490, 200], [600, H], [40, H]], "#e8453a", `opacity=".14"`);
      for (const x of [30, 470]) { s += rect(x, 206, 140, 6, "#2a3460", ink(.8)); for (let k = 0; k < 3; k++) s += rect(x + 8 + k * 44, 178, 38, 26, "#0b0f1e", ink(.7)) + rect(x + 11 + k * 44, 181, 32, 20, k === 1 ? "#5a1626" : "#1d3c6e"); }
      s += figure(c, { x: 250, y: 266, h: 90, dir: 1, arms: "head", top: "#c9cfe0", bcol: "#1d2747", hair: "short", skin: "#c9a08e" });
      s += figure(c, { x: 410, y: 268, h: 88, dir: -1, arms: "phone", top: "#3a4f7a", bcol: "#2f3b5e", bottom: "skirt", hair: "long", hcol: "#3a2a22", skin: "#a87a66", glow: "#ffd6d0" });
      return s;
    },
    /* Frontière : route vers l'horizon, poste-frontière, familles avec valises. */
    frontiere(c, a) {
      const p = PAL.poussiere;
      c.pal = p;
      let s = sky(c, p.sky[0], p.sky[1], 180) + cloud(c, 60, 70, 200, 26) + cloud(c, 420, 56, 180, 24) + birds(c, 300, 40, 3);
      s += `<path d="M0 150 L70 104 L130 136 L210 92 L300 140 L380 100 L470 136 L560 96 L640 128 L640 170 L0 170 Z" fill="#cdb79c"/>`;
      s += `<path d="M0 166 L90 132 L170 160 L260 128 L350 162 L450 130 L540 160 L640 140 L640 176 L0 176 Z" fill="#b99a7c"/>`;
      s += rect(0, 172, W, H - 172, c.lin([[0, "#d9c6a6"], [1, "#c4ad8a"]]));
      s += poly([[312, 172], [328, 172], [470, H], [170, H]], "#8d8a84") + line(320, 172, 320, H, `stroke="#f4eee2" stroke-width="1.6" stroke-dasharray="8 8"`);
      for (let x = 0; x < 300; x += 26) s += rect(x, 176 - x * .02, 2, 12, "#6b5a48");
      for (let x = 350; x < W; x += 26) s += rect(x, 176 - (W - x) * .02, 2, 12, "#6b5a48");
      s += building(c, { x: 230, base: 196, w: 50, h: 32, fill: "#efe6d3", outline: true }) + poly([[226, 164], [284, 164], [276, 156], [234, 156]], "#6f7a5a", ink(.8)) + rect(240, 172, 16, 10, "#9fc3c6", ink(.6));
      s += rect(282, 180, 5, 16, "#3d3a36") + `<g transform="rotate(-4 285 186)">${Array.from({ length: 8 }, (_, i) => rect(286 + i * 14, 184, 14, 4, i % 2 ? "#f4eee2" : p.accent)).join("")}</g>`;
      s += figure(c, { x: 254, y: 198, h: 34, dir: 1, arms: "down", top: "#6f7a5a", bcol: "#6f7a5a", prop: "cap", propCol: "#4f5a3f" });
      s += someone(c, { x: 330, y: 262, h: 84, dir: 1, pose: "walk", arms: "case", prop: "suitcase", propCol: "#3d6fd1" });
      s += someone(c, { x: 360, y: 262, h: 50, dir: 1, pose: "walk", arms: "swing", bottom: "shorts", prop: "backpack", propCol: p.accent });
      s += someone(c, { x: 410, y: 268, h: 82, dir: 1, pose: "walk", arms: "bag", prop: "bag", bottom: "skirt" });
      s += someone(c, { x: 470, y: 272, h: 78, dir: 1, pose: "walk", arms: "cane", prop: "cane", hair: "bald", hcol: "#d9d2c7" });
      return s;
    }
  };
  /* Scène de secours pour un type inconnu : une rue de ville. */
  SCENES.ville = function (c) {
    const p = c.pal;
    let s = sky(c, p.sky[0], p.sky[1], 220) + cloud(c, 40, 96, 200, 34) + cloud(c, 400, 80, 180, 30);
    s += skyline(c, -10, 650, 200, { cols: p.far, wMin: 30, wMax: 60, hMin: 60, hMax: 150, tanks: true, win: true, lit: .1, winColor: shade(p.far[0], .12) });
    s += skyline(c, -10, 650, 226, { cols: p.mid, wMin: 40, wMax: 80, hMin: 40, hMax: 90, outline: true, cornice: true, win: true, winW: 6, winH: 8, winGx: 6, winGy: 6, lit: .1 });
    return s + pavement(c, 226) + someone(c, { x: 200, y: 270, h: 84, pose: "walk", arms: "swing" }) + someone(c, { x: 440, y: 272, h: 82, dir: -1, pose: "walk", arms: "phone" });
  };

  const AMBIANCE = { tempete: "orage", reunion: "soir", ecrans: "soir", tv: "soir", alerte: "alerte", frontiere: "poussiere", usine: "bureau", carte: "bureau", campagne: "bureau" };

  /* Illustrations Comics / Bande Dessinée (sans texte, plein cadre 16:9, chemins relatifs). */
  const COMIC_W = 640, COMIC_H = 360;
  const COMIC_SCENES = new Set([
    "alerte", "annonce", "campagne", "carte", "champs", "ecole", "ecrans", "frontiere",
    "hopital", "inauguration", "mairie", "parlement", "reunion", "riviere", "tempete",
    "tv", "usine", "ville"
  ]);
  function comicImageSVG(kind) {
    const src = `img/scenes/${kind}.jpg`;
    return `<svg viewBox="0 0 ${COMIC_W} ${COMIC_H}" role="img" aria-label="Illustration de la scène" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">`
      + `<image href="${src}" xlink:href="${src}" width="${COMIC_W}" height="${COMIC_H}" preserveAspectRatio="xMidYMid slice"/>`
      + `<rect x="1.5" y="1.5" width="${COMIC_W - 3}" height="${COMIC_H - 3}" fill="none" stroke="#090d14" stroke-width="3" pointer-events="none"/>`
      + `</svg>`;
  }

  /* Point d'entrée utilisé par le jeu : sceneSVG("type:TEXTE:…"). */
  function sceneSVG(spec) {
    const parts = String(spec || "ville").split(":");
    const kind = SCENES[parts[0]] ? parts[0] : "ville";
    if (COMIC_SCENES.has(kind)) return comicImageSVG(kind);
    const c = makeCtx(spec, PAL[AMBIANCE[kind] || "jour"]);
    let body;
    try { body = SCENES[kind](c, ...parts.slice(1)); }
    catch (e) { console.warn("Illustration impossible pour", spec, e); c.pal = PAL.jour; body = SCENES.ville(c); }
    return finish(c, body);
  }
  window.sceneSVG = sceneSVG;
  window.SCENE_TYPES = Object.keys(SCENES);
  /* Outils exposés pour dessiner une planche de test dans la console (voir docs/direction-artistique.md). */
  window.ILLU = { PAL, makeCtx, finish, figure, someone, backFigure, canopy, cloud, building, skyline, SCENES, COMIC_SCENES };
})();
