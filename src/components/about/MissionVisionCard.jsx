import React from "react";
import { BRAND, rgba } from "./Theme";

/**
 * Image-backed card with subtle zoom on hover and brand underline.
 */
export default function MissionVisionCard({ title, text, bg = "/assets/mission.jpg" }) {
  return (
    <div className="group relative min-h-[22rem] sm:h-96">
      {/* soft aura */}
      <div
        className="absolute inset-0 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition"
        style={{ backgroundColor: BRAND }}
      />
      {/* card */}
      <div
        className="relative h-full rounded-3xl border-2 overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-[1.03] group-hover:-translate-y-1"
        style={{ borderColor: rgba(BRAND, 0.25), boxShadow: `0 25px 50px -12px ${rgba(BRAND, 0.18)}` }}
      >
        {/* image */}
        <div
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url("${bg}")`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
        {/* gradient for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/45 to-black/15" />
        {/* copy */}
        <div className="relative h-full flex flex-col justify-end p-7 sm:p-10">
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3">{title}</h3>
          <div className="w-16 h-1 rounded-full mb-4" style={{ backgroundColor: BRAND }} />
          <p className="text-white/90 leading-relaxed text-base sm:text-lg">{text}</p>
        </div>
      </div>
    </div>
  );
}
