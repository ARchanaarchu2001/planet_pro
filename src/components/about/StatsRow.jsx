import React from "react";
import { BRAND, TEXT } from "./Theme";

const Stat = ({ value, label, color = BRAND }) => (
  <div className="text-center">
    <div className="text-2xl sm:text-3xl font-bold mb-1" style={{ color }}>
      {value}
    </div>
    <div className="text-[11px] sm:text-sm uppercase tracking-wider" style={{ color: TEXT, opacity: 0.85 }}>
      {label}
    </div>
  </div>
);

/**
 * Three quick stats; override with props if you like.
 */
export default function StatsRow({
  a = { value: "2017", label: "Founded" },
  b = { value: "3+", label: "Countries" },
  c = { value: "100%", label: "Dedicated" },
}) {
  return (
    <div className="grid grid-cols-3 gap-6 sm:gap-8 pt-6 sm:pt-8 border-t" style={{ borderColor: "rgba(0,0,0,0.08)" }}>
      <Stat value={a.value} label={a.label} />
      <Stat value={b.value} label={b.label} />
      <Stat value={c.value} label={c.label} color="#0f172a" />
    </div>
  );
}
