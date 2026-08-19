// Canvas + SVG scene composition helpers.
import { loop, rng, mountCanvas } from "./core.js";

// Render a phyllotaxis (sunflower) bloom onto a 2D context.
// `t` is seconds; seeds spiral out using the golden angle.
export function drawBloom(ctx, w, h, t, opts = {}) {
  const {
    seeds = 420,
    golden = Math.PI * (3 - Math.sqrt(5)), // ~137.5deg
    scale = 6,
    palette = ["#ffcf3f", "#ff7a1a", "#ff2d75", "#21e6c1", "#3aa0ff", "#8b5cff"],
    glow = true,
    spin = 0.06,
  } = opts;

  ctx.save();
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2;
  const cy = h / 2;
  ctx.translate(cx, cy);
  ctx.rotate(t * spin);

  if (glow) {
    ctx.shadowBlur = 14;
  }

  const rand = rng(7);
  for (let i = 0; i < seeds; i++) {
    const a = i * golden;
    const r = scale * Math.sqrt(i);
    const x = r * Math.cos(a);
    const y = r * Math.sin(a);
    const col = palette[i % palette.length];
    const size = 1.6 + 2.2 * (1 - i / seeds);
    if (glow) ctx.shadowColor = col;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// Animated starfield + neon horizon grid for hero backdrops.
export function drawStarfield(ctx, w, h, t, stars) {
  ctx.save();
  ctx.clearRect(0, 0, w, h);

  // grid
  ctx.strokeStyle = "rgba(60,80,140,0.18)";
  ctx.lineWidth = 1;
  const gap = 46;
  const off = (t * 18) % gap;
  for (let x = -gap + off; x < w + gap; x += gap) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = -gap + off; y < h + gap; y += gap) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // stars
  for (const s of stars) {
    s.x -= s.vx * (0.4 + s.depth);
    if (s.x < 0) s.x += w;
    const a = 0.3 + 0.7 * s.depth;
    ctx.fillStyle = `rgba(232,236,255,${a})`;
    ctx.fillRect(s.x, s.y, s.r, s.r);
  }
  ctx.restore();
}

export function makeStars(w, h, n = 90) {
  const rand = rng(99);
  return Array.from({ length: n }, () => ({
    x: rand() * w,
    y: rand() * h,
    r: rand() < 0.85 ? 1 : 2,
    vx: 6 + rand() * 30,
    depth: rand(),
  }));
}

// Composable HUD frame: bezel corners + tick marks for a game UI chrome.
export function drawHudFrame(ctx, w, h, opts = {}) {
  const { color = "#21e6c1", inset = 16, thick = 3 } = opts;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = thick;
  ctx.shadowBlur = 10;
  ctx.shadowColor = color;
  const len = Math.min(w, h) * 0.14;
  const x0 = inset;
  const y0 = inset;
  const x1 = w - inset;
  const y1 = h - inset;
  // four corner brackets
  const corners = [
    [[x0, y0 + len], [x0, y0], [x0 + len, y0]],
    [[x1 - len, y0], [x1, y0], [x1, y0 + len]],
    [[x0, y1 - len], [x0, y1], [x0 + len, y1]],
    [[x1 - len, y1], [x1, y1], [x1, y1 - len]],
  ];
  for (const c of corners) {
    ctx.beginPath();
    ctx.moveTo(c[0][0], c[0][1]);
    for (let i = 1; i < c.length; i++) ctx.lineTo(c[i][0], c[i][1]);
    ctx.stroke();
  }
  ctx.restore();
}

// Convenience: a self-running bloom animation bound to a host element.
export function bloomScene(host, opts = {}) {
  const view = mountCanvas(host);
  let stars = [];
  function resize() {
    const r = host.getBoundingClientRect();
    view.canvas.style.width = `${r.width}px`;
    view.canvas.style.height = `${r.height}px`;
    const scale = window.devicePixelRatio || 1;
    view.canvas.width = Math.floor(r.width * scale);
    view.canvas.height = Math.floor(r.height * scale);
    view.ctx.setTransform(scale, 0, 0, scale, 0, 0);
    stars = makeStars(r.width, r.height, 70);
  }
  resize();
  const anim = loop((dt, t) => {
    const r = host.getBoundingClientRect();
    drawStarfield(view.ctx, r.width, r.height, t, stars);
    drawBloom(view.ctx, r.width, r.height, t, opts);
  });
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  anim.start();
  return { stop: () => { anim.stop(); ro.disconnect(); }, canvas: view.canvas };
}
