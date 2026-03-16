// shared theme + helpers
export const BRAND = "#126736";          // main green
export const PRIMARY = BRAND;            // alias for backward-compat

export const SECONDARY = "#0F3D35";      // deep teal
export const TEXT = "#0f172a";           // slate-900
export const TINT = "#A29061";           // soft gold accent

export const hexToRgb = (hex) => {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const v = parseInt(full, 16);
  const r = (v >> 16) & 255, g = (v >> 8) & 255, b = v & 255;
  return `${r}, ${g}, ${b}`;
};
export const rgba = (hex, a = 1) => `rgba(${hexToRgb(hex)}, ${a})`;

// (optional) handy default export
export default { BRAND, PRIMARY, SECONDARY, TEXT, TINT, rgba, hexToRgb };
