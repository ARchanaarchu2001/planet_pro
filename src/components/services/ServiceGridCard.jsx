// src/components/services/ServiceGridCard.jsx
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PRIMARY, SECONDARY, rgba } from "./ColorUtils";
import Float from "./Float";

const ServiceGridCard = ({
  index = 0,
  title,
  description,
  image,
  features = [],
  ctaLabel = "Explore Service",
  onCta = () => {},
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
      className="group"
    >
      {/* Continuous float lives in a nested wrapper */}
      <Float delay={index * 0.25} amount={10} tilt={1}>
        <div
          className="relative bg-white border rounded-3xl p-8 h-full shadow-md transition-all duration-300 hover:shadow-lg"
          style={{ borderColor: rgba(SECONDARY, 0.25) }}
        >
          {/* Icon / Image */}
          <div className="mb-8 flex justify-center">
            <Float delay={index * 0.25 + 0.15} amount={6} tilt={0.6}>
              <img
                src={image}
                alt={title || "Service"}
                className="w-24 h-24 object-contain"
                loading="lazy"
              />
            </Float>
          </div>

          {/* Title & Description */}
          <h3 className="text-xl font-bold text-gray-900 text-center mb-3">
            {title}
          </h3>
          {description && (
            <p className="text-gray-600 text-sm leading-relaxed text-center mb-6">
              {description}
            </p>
          )}

          {!!features.length && (
            <div className="space-y-3 mb-8">
              {features.map((feature, i) => (
                <div key={i} className="flex items-center text-sm text-gray-700">
                  <span
                    className="w-3 h-3 rounded-full mr-3 flex-shrink-0"
                    style={{ background: `linear-gradient(90deg, ${PRIMARY}, ${SECONDARY})` }}
                  />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          )}

          {/* CTA */}
          <button
            onClick={onCta}
            className="relative overflow-hidden w-full text-white font-bold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-3 shadow-md hover:shadow-lg transition-all duration-300"
            style={{ backgroundColor: PRIMARY }}
          >
            <span className="z-10">{ctaLabel}</span>
            <ArrowRight className="w-5 h-5 z-10" />
            <motion.span
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)",
              }}
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </button>
        </div>
      </Float>
    </motion.div>
  );
};

export default ServiceGridCard;
