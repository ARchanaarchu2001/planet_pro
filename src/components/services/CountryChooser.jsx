// src/components/services/CountryChooser.jsx
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PRIMARY, SECONDARY, rgba } from "./ColorUtils";

/* Reusable bobbing wrapper */
const Bob = ({ children, delay = 0, amount = 10, tilt = 0.6, duration = 6 }) => (
  <motion.div
    animate={{
      y: [0, -amount, 0, amount, 0],
      rotate: [0, -tilt, 0, tilt, 0],
    }}
    transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
    style={{ willChange: "transform" }}
  >
    {children}
  </motion.div>
);

/* Always render strings for preview text */
const toText = (v) => (typeof v === "string" ? v.trim() : v?.title?.trim?.() || "");

const FLAG_SIZES = "h-16 sm:h-20 md:h-24"; // tweak to make flags bigger

const CountryChooser = ({ countries = [], subtitle, onSelect }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="max-w-7xl  w-full mx-auto"
    >
      {subtitle && (
        <div className="text-center mb-8">
          <p className="text-gray-600 text-lg">{subtitle}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {countries.map((c, idx) => {
          const BASE = idx % 2 === 0 ? PRIMARY : SECONDARY;
          const ALT  = idx % 2 === 0 ? SECONDARY : PRIMARY;
          const preview = (c.preview || []).map(toText).filter(Boolean);

          return (
            // CARD floats continuously
            <Bob key={c.key} delay={idx * 0.2} amount={10} tilt={0.8}>
              <motion.button
                onClick={() => onSelect?.(c.key)}
                className="group relative text-left p-7 md:p-8 rounded-2xl transition-all duration-300 hover:shadow-xl w-full bg-white"
                style={{
                  background: `linear-gradient(135deg, ${rgba(BASE, 0.05)} 0%, rgba(255,255,255,0.96) 100%)`,
                  border: `2px solid ${rgba(BASE, 0.1)}`
                }}
                whileHover={{ y: -6, boxShadow: `0 20px 40px ${rgba(BASE, 0.15)}` }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Header (flag + title + count) */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    {/* FLAG: no inner circle; its own animation (pulse + micro tilt) */}
                    {c.flagSrc && (
                      <Bob amount={6} tilt={0.4} delay={0.4} duration={5}>
                        <motion.img
                          src={c.flagSrc}
                          alt={`${c.label} flag`}
                          className={`${FLAG_SIZES} w-auto object-contain`}
                          loading="lazy"
                          // gentle breathing scale (independent of the bob)
                          animate={{ scale: [1, 1.04, 1] }}
                          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                          style={{ willChange: "transform" }}
                        />
                      </Bob>
                    )}

                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{c.label}</h3>
                      {Number.isFinite(c.count) && c.count > 0 && (
                        <p className="text-sm text-gray-500">
                          {c.count} {c.countLabel || "sections"}
                        </p>
                      )}
                    </div>
                  </div>

                  <motion.div
                    className="p-3 rounded-full transition-colors duration-300"
                    style={{ backgroundColor: rgba(BASE, 0.1) }}
                    whileHover={{ backgroundColor: rgba(BASE, 0.2), rotate: 45 }}
                  >
                    <ArrowRight className="w-5 h-5" style={{ color: BASE }} />
                  </motion.div>
                </div>

                {/* Preview bullets */}
                <div className="space-y-2">
                  {preview.length ? (
                    preview.map((p, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: BASE }} />
                        <span>{p}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-400">&nbsp;</p>
                  )}
                </div>

                {/* CTA */}
                <div
                  className="mt-6 py-2 px-4 rounded-lg text-center text-sm font-medium transition-all duration-300"
                  style={{ backgroundColor: rgba(BASE, 0.1), color: BASE }}
                >
                  {c.cta} →
                </div>
              </motion.button>
            </Bob>
          );
        })}
      </div>
    </motion.div>
  );
};

export default CountryChooser;
