// src/components/services/CountryCard.jsx
import React from "react";
import { motion } from "framer-motion";
import { PRIMARY, SECONDARY, rgba } from "./ColorUtils";


const CountryCard = ({
  index = 0,
  label,
  count = 0,
  preview = [],
  ctaLabel = "View All",
  flagSrc,
  onClick,
}) => {
  return (
    <motion.button
      onClick={onClick}
      className="group relative text-left w-full bg-white border rounded-3xl p-8 shadow-md transition-all duration-300 hover:shadow-xl focus:outline-none"
      style={{ borderColor: rgba(SECONDARY, 0.25) }}
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -6 }}
    >
      {/* Top flag image (matches service card's image placement) */}
      {flagSrc ? (
        <div className="relative z-10 mb-6 flex justify-center">
          <img
            src={flagSrc}
            alt={`${label} flag`}
            className="w-24 h-16 object-contain rounded-md border shadow-sm"
            style={{ borderColor: rgba(SECONDARY, 0.15) }}
          />
        </div>
      ) : null}

      {/* Title + count badge */}
      <div className="flex items-start justify-between mb-5">
        <h3 className="text-xl font-bold text-gray-900 text-center w-full">{label}</h3>
      </div>

      {/* Preview bullets */}
      <div className="space-y-3 mb-6">
        {preview.map((p, i) => (
          <div key={i} className="flex items-center text-sm text-gray-700">
            <span
              className="w-3 h-3 rounded-full mr-3 flex-shrink-0"
              style={{ background: `linear-gradient(90deg, ${PRIMARY}, ${SECONDARY})` }}
            />
            <span className="truncate">{p}</span>
          </div>
        ))}
      </div>

      {/* Count + CTA strip */}
      {/* <div className="flex items-center justify-between mb-2">
        <span
          className="inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-semibold"
          style={{ backgroundColor: "#F2F4F7", color: "#0F172A", border: `1px solid ${rgba(SECONDARY, 0.25)}` }}
        >
          {count} {count === 1 ? "service" : "services"}
        </span>
      </div> */}

      <div
        className="mt-2 py-3 px-5 rounded-xl text-center text-sm font-bold text-white transition-all duration-300 group-hover:shadow-lg"
        style={{ backgroundColor: PRIMARY, boxShadow: `0 10px 25px ${rgba(PRIMARY, 0.25)}` }}
      >
        {ctaLabel}
      </div>
    </motion.button>
  );
};

export default CountryCard;
