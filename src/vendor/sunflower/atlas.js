// Sprite atlas packer: generates a small atlas of procedural sprite frames and
// exposes them both as an in-memory array and as an SVG document string.
import { rng } from "./engine/core.js";

// A single procedural "sprite": a neon shard with n points.
function shard(rand, palette) {
  const n = 3 + Math.floor(rand() * 4); // 3..6 points
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rand() * 0.4;
    const r = 0.35 + rand() * 0.65;
    pts.push([0.5 + r * 0.5 * Math.cos(a), 0.5 + r * 0.5 * Math.sin(a)]);
  }
  return pts;
}

// Build `count` sprite frames, each `size`x`size`, packed into a grid.
export function buildAtlas(count = 12, size = 64, cols = 4, seed = 3) {
  const rand = rng(seed);
  const palette = ["#ffcf3f", "#ff7a1a", "#ff2d75", "#21e6c1", "#3aa0ff", "#8b5cff"];
  const sprites = [];
  for (let i = 0; i < count; i++) {
    sprites.push({
      index: i,
      color: palette[i % palette.length],
      points: shard(rand, palette),
      glow: 0.4 + rand() * 0.6,
    });
  }
  const rows = Math.ceil(count / cols);
  const w = cols * size;
  const h = rows * size;
  return { sprites, size, cols, rows, width: w, height: h };
}

// Render an atlas object to an SVG string.
export function atlasToSvg(atlas) {
  const { sprites, size, cols, rows, width, height } = atlas;
  const parts = [];
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`
  );
  parts.push(`<rect width="100%" height="100%" fill="#05060d"/>`);
  sprites.forEach((s, i) => {
    const cx = (i % cols) * size;
    const cy = Math.floor(i / cols) * size;
    const poly = s.points
      .map(([x, y]) => `${(cx + x * size).toFixed(1)},${(cy + y * size).toFixed(1)}`)
      .join(" ");
    parts.push(
      `<polygon points="${poly}" fill="${s.color}" fill-opacity="0.9" stroke="${s.color}" stroke-opacity="0.35" filter="url(#g)"/>`
    );
  });
  parts.push(
    `<defs><filter id="g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter></defs></svg>`
  );
  return parts.join("");
}

// Drop an atlas SVG into a host element as an <img> data URL.
export function renderAtlas(host, atlas) {
  const svg = atlasToSvg(atlas);
  const url = "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  host.innerHTML = `<img alt="Helioforge sprite atlas" src="${url}" style="width:100%;height:auto;display:block;border-radius:8px"/>`;
  return url;
}
