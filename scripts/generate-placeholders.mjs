/*
  generate-placeholders.mjs
  ──────────────────────────────────────────────────────────────
  Generates on-brand SVG placeholder imagery into /public/images.
  These stand in for real photography and are CLEARLY MARKED as
  placeholders. Replace each file with a real, optimised asset
  (same filename + aspect ratio) when photography is ready.

  Run:  node scripts/generate-placeholders.mjs
  ──────────────────────────────────────────────────────────────
*/
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "public", "images");
mkdirSync(OUT, { recursive: true });

const MOODS = {
  bone: { a: "#efe7da", b: "#ddd1bf", ink: "#1a1815", sub: "#8c857a", line: "#cfc4b2" },
  clay: { a: "#e7d3c6", b: "#c5876a", ink: "#2a1a12", sub: "#6e4staff", line: "#b9826a" },
  stone: { a: "#d2cabd", b: "#a59c8e", ink: "#26231d", sub: "#5f594f", line: "#9a9082" },
  dark: { a: "#211f1b", b: "#13110d", ink: "#f6f2ec", sub: "#b8b0a2", line: "#3a352d" },
};
// fix accidental token
MOODS.clay.sub = "#6e4634";

function svg({ w, h, mood, eyebrow, title, note }) {
  const m = MOODS[mood];
  const cx = w / 2;
  // architectural hairline grid
  const cols = [0.18, 0.5, 0.82].map(
    (f) =>
      `<line x1="${(w * f).toFixed(0)}" y1="0" x2="${(w * f).toFixed(
        0
      )}" y2="${h}" stroke="${m.line}" stroke-width="1" opacity="0.5"/>`
  );
  const rows = [0.16, 0.84].map(
    (f) =>
      `<line x1="0" y1="${(h * f).toFixed(0)}" x2="${w}" y2="${(h * f).toFixed(
        0
      )}" stroke="${m.line}" stroke-width="1" opacity="0.4"/>`
  );
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title} placeholder">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${m.a}"/>
      <stop offset="1" stop-color="${m.b}"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  ${cols.join("\n  ")}
  ${rows.join("\n  ")}
  <g font-family="Georgia, 'Times New Roman', serif" text-anchor="middle">
    <text x="${cx}" y="${h * 0.45}" fill="${m.sub}" font-family="Arial, sans-serif" font-size="${Math.round(
    w * 0.018
  )}" letter-spacing="${Math.round(w * 0.006)}">${eyebrow}</text>
    <text x="${cx}" y="${h * 0.52}" fill="${m.ink}" font-size="${Math.round(
    w * 0.05
  )}" font-style="italic">${title}</text>
    <text x="${cx}" y="${h * 0.585}" fill="${m.sub}" font-family="Arial, sans-serif" font-size="${Math.round(
    w * 0.016
  )}" letter-spacing="2">${note}</text>
  </g>
</svg>`;
}

const files = [];
const add = (name, cfg) => files.push([name, svg(cfg)]);

// Hero (portrait, full-bleed)
add("hero-main.svg", { w: 1600, h: 2000, mood: "bone", eyebrow: "BASH BY OPEOLUWA", title: "Hero Editorial", note: "REPLACE — FULL-BLEED HERO PHOTOGRAPHY" });

// Brand story (portrait 3:4)
add("story-atelier.svg", { w: 1200, h: 1600, mood: "clay", eyebrow: "THE ATELIER", title: "Atelier, Lagos", note: "REPLACE — STUDIO / CRAFT IMAGE" });

// Lookbook (wide, dark editorial)
add("lookbook.svg", { w: 2000, h: 1125, mood: "dark", eyebrow: "SEASON XII", title: "Lookbook", note: "REPLACE — CINEMATIC FULL-WIDTH IMAGE" });

// Categories (4:5)
add("category-rtw.svg", { w: 1200, h: 1500, mood: "stone", eyebrow: "CATEGORY", title: "Ready-to-Wear", note: "REPLACE — CATEGORY IMAGE" });
add("category-occasion.svg", { w: 1200, h: 1500, mood: "clay", eyebrow: "CATEGORY", title: "Occasion", note: "REPLACE — CATEGORY IMAGE" });
add("category-newin.svg", { w: 1200, h: 1500, mood: "bone", eyebrow: "CATEGORY", title: "New In", note: "REPLACE — CATEGORY IMAGE" });

// Products + hover alternates (3:4)
const moods = ["bone", "stone", "clay", "dark"];
for (let i = 1; i <= 8; i++) {
  const mood = moods[(i - 1) % moods.length];
  add(`product-${i}.svg`, { w: 1200, h: 1600, mood, eyebrow: `LOOK 0${i}`, title: `Piece ${i}`, note: "REPLACE — PRODUCT IMAGE" });
  add(`product-${i}-alt.svg`, { w: 1200, h: 1600, mood: moods[i % moods.length], eyebrow: `LOOK 0${i}`, title: `Piece ${i} · ii`, note: "REPLACE — HOVER IMAGE" });
}

// Instagram (square)
for (let i = 1; i <= 6; i++) {
  add(`instagram-${i}.svg`, { w: 1080, h: 1080, mood: moods[(i + 1) % moods.length], eyebrow: "@BASHBYOPEOLUWA", title: `Post ${i}`, note: "REPLACE — SOCIAL IMAGE" });
}

// Open Graph (1.91:1)
add("og-default.svg", { w: 1200, h: 630, mood: "dark", eyebrow: "BASH BY OPEOLUWA", title: "Architectural luxury, made in Lagos", note: "REPLACE — 1200×630 OG IMAGE" });

for (const [name, content] of files) {
  writeFileSync(join(OUT, name), content, "utf8");
}
console.log(`Generated ${files.length} placeholder images into public/images`);
