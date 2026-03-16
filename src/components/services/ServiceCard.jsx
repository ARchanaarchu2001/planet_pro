// src/components/services/ServiceCard.jsx
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PRIMARY, SECONDARY, rgba } from "./ColorUtils";

const iconFallbackByIndex = (i) => `/icons/service-${((i % 6) + 1)}.png`;

const ServiceCard = ({ service, index, exploreLabel }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100, rotateX: -45, scale: 0.8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
      whileHover={{ y: -20, rotateY: 10, rotateX: 5, scale: 1.05 }}
      className="group relative perspective-1000"
    >
      <motion.div
        animate={{ y: [-10, 10, -10], rotate: [-1, 1, -1] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          delay: index * 0.4,
          ease: "easeInOut",
        }}
      >
        <div className="relative">
          <div
            className="relative bg-white border rounded-3xl p-8 h-full shadow-md transition-all duration-500 overflow-hidden"
            style={{ borderColor: rgba(SECONDARY, 0.25) }}
          >
            <motion.div className="absolute inset-0 opacity-5" />
            <motion.div
              whileHover={{ scale: 1.2, rotate: 360, y: -10 }}
              transition={{ duration: 0.6, ease: "backOut" }}
              className="relative z-10 mb-8 flex justify-center"
            >
              <img
                src={service.image || iconFallbackByIndex(index)}
                alt={service.title || "Service"}
                className="w-28 h-28 object-contain"
              />
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative z-10">
              <motion.h3
                className="text-xl font-bold text-gray-800 mb-4 text-center transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                style={{ color: "#111", textUnderlineOffset: 4 }}
              >
                {service.title}
              </motion.h3>

              {service.description && (
                <motion.p
                  className="text-gray-600 text-sm leading-relaxed text-center mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {service.description}
                </motion.p>
              )}

              {!!(service.features && service.features.length) && (
                <div className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -30, scale: 0.8 }}
                      whileInView={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.1 * idx + index * 0.05,
                        ease: "backOut",
                      }}
                      whileHover={{ x: 10, scale: 1.05 }}
                      className="flex items-center text-sm text-gray-700 group/feature"
                    >
                      <motion.div
                        className="w-3 h-3 rounded-full mr-3 flex-shrink-0 group-hover/feature:scale-125 transition-transform duration-200"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.3 }}
                        style={{
                          background: `linear-gradient(90deg, ${PRIMARY}, ${SECONDARY})`,
                        }}
                      />
                      <span className="group-hover/feature:font-semibold transition-all duration-200">
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.05, boxShadow: `0 20px 40px ${rgba(PRIMARY, 0.25)}` }}
                whileTap={{ scale: 0.95 }}
                className="relative overflow-hidden w-full text-white font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-3 shadow-md hover:shadow-lg transition-all duration-300"
                style={{ backgroundColor: PRIMARY }}
              >
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)",
                  }}
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{
                    duration: 0.6,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatType: "loop",
                  }}
                />
                <span className="z-10">{exploreLabel}</span>
                <ArrowRight className="w-5 h-5 z-10" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ServiceCard;
