// Core rendering primitives for the Sunflower engine.
// Lightweight, zero-dependency helpers shared by all scenes.

export function createCanvas(width, height, { alpha = true, dpr = true } = {}) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const scale = dpr ? window.devicePixelRatio || 1 : 1;
  canvas.width = Math.max(1, Math.floor(width * scale));
  canvas.height = Math.max(1, Math.floor(height * scale));
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.imageSmoothingEnabled = true;
  return { canvas, ctx, width, height, scale };
}

// Attach a canvas to a host element, filling it.
export function mountCanvas(host, { alpha = true } = {}) {
  const rect = host.getBoundingClientRect();
  const view = createCanvas(rect.width || 600, rect.height || 400, { alpha });
  host.appendChild(view.canvas);
  return view;
}

// A simple seeded PRNG (mulberry32) for deterministic procedural output.
export function rng(seed = 1) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function clamp(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function rgba(hex, alpha = 1) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// A tiny animation loop with start/stop and a delta-time callback.
export function loop(fn) {
  let raf = 0;
  let last = 0;
  let running = false;
  function frame(now) {
    if (!running) return;
    const dt = last ? (now - last) / 1000 : 0;
    last = now;
    fn(dt, now / 1000);
    raf = requestAnimationFrame(frame);
  }
  return {
    start() {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
  };
}
