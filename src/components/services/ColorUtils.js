// src/components/services/ColorUtils.js
export const PRIMARY = "#E94F37";
export const SECONDARY = "#1B6F5D";

export const hexToRgb = (hex) => {
  const h = String(hex || "").replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const bigint = parseInt(full || "000000", 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `${r}, ${g}, ${b}`;
};

export const rgba = (hex, a) => `rgba(${hexToRgb(hex)}, ${a})`;
