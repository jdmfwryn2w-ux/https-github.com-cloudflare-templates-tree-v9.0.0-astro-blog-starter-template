// Helioforge foundation neon palette — shared by the engine, the design system,
// and the platform. Keep these in sync with ux-respiratory `tokens.css`.
export const palette = {
  void: "#05060d",
  ink: "#0a0d1a",
  panel: "#0e1326",
  line: "#1c2547",
  sun: "#ffcf3f", // sunflower
  ember: "#ff7a1a",
  plasma: "#ff2d75",
  cyan: "#21e6c1",
  azure: "#3aa0ff",
  violet: "#8b5cff",
  text: "#e8ecff",
  mute: "#8a93b8",
};

export const accents = ["sun", "ember", "plasma", "cyan", "azure", "violet"];

// Resolve a palette key (or pass-through a hex string) to a color value.
export function color(name) {
  return palette[name] || name;
}
