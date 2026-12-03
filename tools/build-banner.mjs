// Baut assets/header.svg und assets/footer.svg im Stil meiner Statusseite.
// Schriften werden als Teilmenge eingebettet, damit die Banner überall gleich aussehen.
// Aufruf: NODE_PATH=<ordner mit subset-font>/node_modules FONTS=<ordner mit ttf> node build-banner.mjs <zielordner>
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

const require = createRequire(import.meta.url);
const subsetFont = require("subset-font");
const FONTS = process.env.FONTS;
const OUT = process.argv[2] || "assets";
mkdirSync(OUT, { recursive: true });

async function face(file, family, weight, text) {
  const buf = await subsetFont(readFileSync(join(FONTS, file)), text, { targetFormat: "woff2" });
  return `@font-face{font-family:'${family}';font-weight:${weight};src:url(data:font/woff2;base64,${buf.toString("base64")}) format('woff2');}`;
}

// Kleiner deterministischer Zufall, damit das Bild bei jedem Bau gleich bleibt
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

const W = 1200, H = 280;
const TITLE = "homelab";
const TAG1 = "SELF-HOSTED";
const TAG2 = "AUTOMATION";
const SUB = "Proxmox · Home Assistant · Zigbee · Gatus · restic";
const PILL = "2 hosts · ~15 containers";

// Punktwolke wie auf der Statusseite
const dots = Array.from({ length: 46 }, () => ({
  x: Math.round(rnd() * W), y: Math.round(rnd() * H),
  r: (0.8 + rnd() * 1.6).toFixed(1), d: (2 + rnd() * 5).toFixed(1), o: (0.25 + rnd() * 0.5).toFixed(2),
}));
const links = [];
for (let i = 0; i < dots.length; i++) for (let j = i + 1; j < dots.length; j++) {
  const a = dots[i], b = dots[j];
  const dist = Math.hypot(a.x - b.x, a.y - b.y);
  if (dist < 95 && links.length < 34) links.push(`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke-opacity="${(0.22 * (1 - dist / 95)).toFixed(2)}"/>`);
}

// Puls-Linie (EKG) rechts im Banner
function pulse(x0, y0, w) {
  const seg = [[0, 0], [w * .30, 0], [w * .36, -10], [w * .42, 0], [w * .47, 0], [w * .52, 34], [w * .58, -52], [w * .64, 12], [w * .69, 0], [w * .76, 0], [w * .82, -14], [w * .88, 0], [w, 0]];
  return "M" + seg.map(([x, y]) => `${(x0 + x).toFixed(1)} ${(y0 + y).toFixed(1)}`).join(" L");
}

// Statusspur: kleine Balken wie die 60-min-Spuren
const bars = Array.from({ length: 30 }, (_, i) => `<rect x="${808 + i * 11}" y="196" width="7" height="22" rx="2" style="animation-delay:${(i * 0.09).toFixed(2)}s"/>`).join("");

const logo = `
<g transform="translate(64 86) scale(1.6)">
  <rect width="64" height="64" rx="14" fill="url(#lbg)"/>
  <rect width="64" height="64" rx="14" fill="url(#lglow)"/>
  <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="13.25" fill="none" stroke="#5b95ff" stroke-opacity="0.35" stroke-width="1.5"/>
  <path d="M16 29v20.5a2.5 2.5 0 0 0 2.5 2.5h27a2.5 2.5 0 0 0 2.5-2.5V29" fill="#12234a" stroke="#5b95ff" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M10 31.5 32 12l22 19.5" fill="none" stroke="#7aa9ff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="21.5" y="30" width="21" height="8" rx="2" fill="#0b1630" stroke="#5b95ff" stroke-width="2"/>
  <path d="M25 34h7" stroke="#5b95ff" stroke-opacity="0.6" stroke-width="2" stroke-linecap="round"/>
  <circle cx="38.2" cy="34" r="2.8" fill="#33d17a" filter="url(#led)" opacity="0.9"/>
  <circle class="blink" cx="38.2" cy="34" r="2.2" fill="#33d17a"/>
  <path d="M20.5 45.5h5.5l2.6-4.5 3.8 8 2.8-5 1.6 1.5h6.7" fill="none" stroke="#9cc0ff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
</g>`;

const fonts = [
  await face("IBMPlexSans-Bold.ttf", "Plex", 700, TITLE),
  await face("JetBrainsMono-Bold.ttf", "JBM", 700, TAG1 + TAG2 + "/"),
  await face("JetBrainsMono-Regular.ttf", "JBM", 400, SUB + PILL),
].join("");

const header = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="homelab · self-hosted · automation">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#060b16"/><stop offset="1" stop-color="#0d1626"/></linearGradient>
  <linearGradient id="lbg" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="#13244a"/><stop offset="1" stop-color="#060b16"/></linearGradient>
  <radialGradient id="lglow" cx="0.5" cy="0.1" r="0.8"><stop offset="0" stop-color="#5b95ff" stop-opacity="0.34"/><stop offset="1" stop-color="#5b95ff" stop-opacity="0"/></radialGradient>
  <radialGradient id="blobA"><stop offset="0" stop-color="#5b95ff" stop-opacity=".55"/><stop offset="1" stop-color="#5b95ff" stop-opacity="0"/></radialGradient>
  <radialGradient id="blobB"><stop offset="0" stop-color="#8b5cf6" stop-opacity=".40"/><stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/></radialGradient>
  <radialGradient id="blobC"><stop offset="0" stop-color="#22d3ee" stop-opacity=".28"/><stop offset="1" stop-color="#22d3ee" stop-opacity="0"/></radialGradient>
  <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#5b95ff" stroke-opacity=".07"/></pattern>
  <linearGradient id="fadeR" x1="0" x2="1"><stop offset="0" stop-color="#33d17a" stop-opacity="0"/><stop offset=".25" stop-color="#33d17a"/><stop offset="1" stop-color="#33d17a"/></linearGradient>
  <filter id="led" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="1.6"/></filter>
  <filter id="soft" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
  <clipPath id="card"><rect width="${W}" height="${H}" rx="18"/></clipPath>
</defs>
<style>
  ${fonts}
  .title{font:700 64px 'Plex',sans-serif;fill:#fff;letter-spacing:-1px}
  .title tspan{fill:#7aa9ff}
  .tag{font:700 15px 'JBM',monospace;fill:#c9d6f2;letter-spacing:4px}
  .div{font:400 40px 'JBM',monospace;fill:#5b95ff;opacity:.55}
  .sub{font:400 17px 'JBM',monospace;fill:#8fa3c8}
  .pill{font:400 14px 'JBM',monospace;fill:#c9d6f2}
  .blink{animation:b 2.4s steps(1) infinite}
  @keyframes b{0%,70%{opacity:1}70.01%,100%{opacity:.35}}
  .ba{animation:ma 18s ease-in-out infinite alternate}
  .bb{animation:mb 22s ease-in-out infinite alternate}
  .bc{animation:mc 26s ease-in-out infinite alternate}
  @keyframes ma{to{transform:translate(160px,40px)}}
  @keyframes mb{to{transform:translate(-200px,-30px)}}
  @keyframes mc{to{transform:translate(120px,-50px)}}
  .grid{animation:g 30s linear infinite}
  @keyframes g{to{transform:translate(32px,32px)}}
  .dot{fill:#9cc0ff;animation:tw ease-in-out infinite alternate}
  @keyframes tw{from{opacity:.1}to{opacity:.8}}
  .links line{stroke:#7aa9ff}
  .pulse{fill:none;stroke:url(#fadeR);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:420;stroke-dashoffset:420;animation:draw 3.2s ease-in-out infinite}
  .glow{fill:none;stroke:#33d17a;stroke-width:6;opacity:.25;stroke-dasharray:420;stroke-dashoffset:420;animation:draw 3.2s ease-in-out infinite}
  @keyframes draw{0%{stroke-dashoffset:420}55%{stroke-dashoffset:0}80%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}
  .bars rect{fill:#33d17a;opacity:.25;animation:bar 3s ease-in-out infinite}
  @keyframes bar{0%,100%{opacity:.22}50%{opacity:.85}}
  .ping{fill:#33d17a;animation:ping 2s ease-out infinite;transform-origin:center;transform-box:fill-box}
  @keyframes ping{0%{transform:scale(1);opacity:.7}100%{transform:scale(3.2);opacity:0}}
  @media (prefers-reduced-motion:reduce){*{animation:none!important}.pulse,.glow{stroke-dashoffset:0}}
</style>
<g clip-path="url(#card)">
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <g class="grid"><rect x="-32" y="-32" width="${W + 64}" height="${H + 64}" fill="url(#grid)"/></g>
  <ellipse class="ba" cx="260" cy="40" rx="360" ry="200" fill="url(#blobA)"/>
  <ellipse class="bb" cx="1000" cy="250" rx="380" ry="200" fill="url(#blobB)"/>
  <ellipse class="bc" cx="650" cy="120" rx="300" ry="160" fill="url(#blobC)"/>
  <g class="links">${links.join("")}</g>
  ${dots.map(d => `<circle class="dot" cx="${d.x}" cy="${d.y}" r="${d.r}" style="animation-duration:${d.d}s;opacity:${d.o}"/>`).join("")}
  ${logo}
  <text class="title" x="200" y="148">home<tspan>lab</tspan></text>
  <text class="div" x="478" y="146">/</text>
  <text class="tag" x="516" y="118">${TAG1}</text>
  <text class="tag" x="516" y="142">${TAG2}</text>
  <text class="sub" x="202" y="190">${SUB}</text>
  <g transform="translate(202 214)">
    <rect width="234" height="30" rx="15" fill="#0d1626" stroke="#33d17a" stroke-opacity=".45"/>
    <circle class="ping" cx="18" cy="15" r="4"/>
    <circle cx="18" cy="15" r="4" fill="#33d17a"/>
    <text class="pill" x="32" y="20">${PILL}</text>
  </g>
  <path class="glow" d="${pulse(800, 150, 340)}" filter="url(#soft)"/>
  <path class="pulse" d="${pulse(800, 150, 340)}"/>
  <g class="bars">${bars}</g>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="18" fill="none" stroke="#5b95ff" stroke-opacity=".22"/>
</g>
</svg>`;

// Fußzeile: schmaler Streifen mit wanderndem Puls
const FW = 1200, FH = 70;
let fp = "M0 35";
for (let x = 0; x < FW; x += 200) fp += ` L${x + 70} 35 L${x + 82} 27 L${x + 92} 35 L${x + 100} 35 L${x + 108} 52 L${x + 118} 12 L${x + 128} 41 L${x + 136} 35 L${x + 200} 35`;
const footer = `<svg xmlns="http://www.w3.org/2000/svg" width="${FW}" height="${FH}" viewBox="0 0 ${FW} ${FH}" role="img" aria-label="">
<defs>
  <linearGradient id="edge" x1="0" x2="1"><stop offset="0" stop-color="#5b95ff" stop-opacity="0"/><stop offset=".15" stop-color="#5b95ff" stop-opacity=".9"/><stop offset=".85" stop-color="#5b95ff" stop-opacity=".9"/><stop offset="1" stop-color="#5b95ff" stop-opacity="0"/></linearGradient>
  <linearGradient id="spot" x1="0" x2="1"><stop offset="0" stop-color="#33d17a" stop-opacity="0"/><stop offset=".5" stop-color="#33d17a"/><stop offset="1" stop-color="#33d17a" stop-opacity="0"/></linearGradient>
  <mask id="m"><rect x="-260" width="260" height="${FH}" fill="url(#spot)" class="scan"/></mask>
  <filter id="soft"><feGaussianBlur stdDeviation="2.5"/></filter>
</defs>
<style>
  .scan{animation:s 6s linear infinite}
  @keyframes s{to{transform:translateX(${FW + 260}px)}}
  @media (prefers-reduced-motion:reduce){.scan{animation:none;transform:translateX(${FW / 2}px)}}
</style>
<path d="${fp}" fill="none" stroke="url(#edge)" stroke-opacity=".28" stroke-width="1.6" stroke-linejoin="round"/>
<g mask="url(#m)">
  <path d="${fp}" fill="none" stroke="#33d17a" stroke-width="5" opacity=".35" filter="url(#soft)"/>
  <path d="${fp}" fill="none" stroke="#5dea9a" stroke-width="2" stroke-linejoin="round"/>
</g>
</svg>`;

writeFileSync(join(OUT, "header.svg"), header);
writeFileSync(join(OUT, "footer.svg"), footer);
console.log("header", header.length, "footer", footer.length);
