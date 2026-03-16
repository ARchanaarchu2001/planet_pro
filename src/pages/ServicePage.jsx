// src/pages/ServicesPage.jsx
import React from "react";
import { motion } from "framer-motion";

const BRAND = "#126736";

/* ------- Services copy ------- */
const SERVICES = [
  { title: "Move-In / Move-Out", points: ["Kitchen & bath deep clean", "Inside cabinets (on request)", "Floors vacuumed & mopped"] },
  { title: "Residential Cleaning", points: ["Dust, wipe, vacuum, mop", "Bedrooms & living areas", "Balconies & trash removal"] },
  { title: "Office / Commercial", points: ["Workstations & meeting rooms", "Pantry & restroom hygiene", "Touch-points sanitizing"] },
  { title: "Deep Cleaning", points: ["Grease & scale removal", "Behind furniture & vents", "Detail skirting & switches"] },
  { title: "Sofa / Carpet Care", points: ["Vacuum & spot treatment", "Fabric-safe products", "Deodorizing on request"] },
  { title: "Kitchen Assistance", points: ["Counters & sinks", "Stovetop & exteriors", "Floors & splashbacks"] },
  { title: "Outdoor Areas", points: ["Balconies & patios", "Rails & doors", "Outdoor floor wash"] },
  { title: "Pre / Post Party", points: ["Before/after reset", "Trash collection", "Floors vacuumed & mopped"] },
];

/* ------- Title → image in /public ------- */
const ICON_IMAGES = {
  "Move-In / Move-Out": "/assets/service1.png",
  "Residential Cleaning": "/assets/service2.png",
  "Office / Commercial": "/assets/service3.png",
  "Deep Cleaning": "/assets/service5.png",
  "Sofa / Carpet Care": "/assets/service4.png",
  "Kitchen Assistance": "/assets/service7.png",
  "Outdoor Areas": "/assets/service6.png",
  "Pre / Post Party": "/assets/service8.png",
};
const DEFAULT_ICON = "/assets/service1.png";


/* ------- Animated section divider ------- */
const SectionDivider = () => (
  <motion.div
    className="flex justify-center my-16"
    initial={{ opacity: 0, scale: 0 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: "easeOut" }}
  >
    <div className="flex items-center gap-3">
      <motion.div
        className="w-12 h-0.5 rounded-full"
        style={{ backgroundColor: BRAND }}
        initial={{ width: 0 }}
        whileInView={{ width: 48 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
      />
      <motion.div
        className="w-3 h-3 rounded-full"
        style={{ backgroundColor: BRAND }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <motion.div
        className="w-12 h-0.5 rounded-full"
        style={{ backgroundColor: BRAND }}
        initial={{ width: 0 }}
        whileInView={{ width: 48 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
      />
    </div>
  </motion.div>
);

/* ------- Single card with enhanced animations ------- */
const ICON_SIZE = 80; // px

function ServiceTile({ data, dark = false, delay = 0 }) {
  const src = ICON_IMAGES[data.title] || DEFAULT_ICON;

  return (
    <motion.div
      className={`relative rounded-xl p-6 md:p-7 border ${
        dark ? "text-white" : "text-slate-800"
      } will-change-transform overflow-hidden`}
      style={{
        backgroundColor: dark ? BRAND : "white",
        borderColor: dark ? "transparent" : "#e6efe9",
      }}
      /* Enhanced scroll-in animation */
      initial={{ opacity: 0, y: 60, rotateX: 15, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ 
        duration: 0.7, 
        ease: [0.25, 0.46, 0.45, 0.94], 
        delay: delay + 0.1 
      }}

      /* Enhanced hover interactions */
      whileHover={{
        y: -8,
        rotateY: 2,
        boxShadow:
          dark
            ? "0 25px 50px rgba(0,0,0,.4)"
            : "0 25px 50px rgba(18,103,54,.2)",
        scale: 1.02,
      }}
      whileTap={{ scale: 0.96, rotateX: 5 }}
    >
      {/* Animated background gradient overlay */}
      <motion.div
        className="absolute inset-0 opacity-0"
        style={{
          background: dark 
            ? "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)"
            : `linear-gradient(135deg, ${BRAND}08 0%, ${BRAND}03 100%)`,
        }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />

      {/* Icon with enhanced animations */}
      <div className="relative z-10">
        <motion.img
          src={src}
          alt={`${data.title} icon`}
          style={{
            width: ICON_SIZE,
            height: ICON_SIZE,
            filter: dark
              ? "drop-shadow(0 6px 16px rgba(0,0,0,.4))"
              : "drop-shadow(0 4px 12px rgba(0,0,0,.2))",
          }}
          className="shrink-0 mb-4 object-contain select-none"
          loading="lazy"
          onError={(e) => (e.currentTarget.style.display = "none")}
          
          /* Floating animation */
          initial={{ y: 0, rotate: 0 }}
          animate={{ 
            y: [-2, -6, -2], 
            rotate: [-1, 1, -1] 
          }}
          transition={{ 
            duration: 4 + Math.random() * 2, 
            repeat: Infinity, 
            ease: "easeInOut", 
            delay: delay * 0.5 
          }}
          
          /* Hover effects */
          whileHover={{ 
            scale: 1.15, 
            rotate: -5,
            y: -8,
            filter: dark
              ? "drop-shadow(0 8px 20px rgba(0,0,0,.5))"
              : "drop-shadow(0 6px 16px rgba(18,103,54,.3))",
          }}
          whileTap={{ scale: 0.9, rotate: 2 }}
        />

        {/* Animated title */}
        <motion.h3
          className="text-base md:text-lg font-semibold mb-3"
          style={{ color: dark ? "white" : BRAND }}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: delay + 0.3 }}
        >
          {data.title}
        </motion.h3>

        {/* Animated bullet points */}
        <ul className="space-y-2.5 text-sm leading-relaxed">
          {data.points.map((p, i) => (
            <motion.li 
              key={i} 
              className="flex gap-2.5 items-start"
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: delay + 0.4 + (i * 0.1) }}
            >
              <motion.span
                className="mt-[7px] inline-block h-1.5 w-1.5 rounded-full shrink-0"
                style={{ backgroundColor: dark ? "white" : BRAND }}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.3, 
                  delay: delay + 0.5 + (i * 0.1),
                  type: "spring",
                  stiffness: 200 
                }}
                whileHover={{ scale: 1.5 }}
              />
              <motion.span 
                className={dark ? "opacity-95" : "text-slate-700"}
                whileHover={{ x: 2 }}
                transition={{ duration: 0.2 }}
              >
                {p}
              </motion.span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Hover ripple effect */}
      <motion.div
        className="absolute inset-0 rounded-xl pointer-events-none"
        style={{
          background: `radial-gradient(circle at center, ${dark ? 'rgba(255,255,255,0.1)' : `${BRAND}15`} 0%, transparent 70%)`,
        }}
        initial={{ scale: 0, opacity: 0 }}
        whileHover={{ scale: 1.5, opacity: 1 }}
        transition={{ duration: 0.4 }}
      />
    </motion.div>
  );
}

/* ------- Animated CTA Buttons ------- */
const AnimatedCTA = () => {
  return (
    <motion.div 
      className="mt-16 text-center"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.a
            href="https://wa.me/971569119252"
            className="relative inline-flex items-center justify-center px-8 py-4 rounded-lg text-white font-semibold overflow-hidden group"
            style={{ backgroundColor: BRAND }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20"
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="relative z-10"
              whileHover={{ scale: 1.05 }}
            >
              WhatsApp Us
            </motion.span>
            <motion.div
              className="absolute inset-0 border-2 border-white opacity-0 rounded-lg"
              whileHover={{ opacity: 30 }}
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
          </motion.a>
          
          <motion.a
            href="tel:+971569119252"
            className="relative inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold border-2 overflow-hidden group"
            style={{ borderColor: BRAND, color: BRAND }}
            whileHover={{ 
              scale: 1.05, 
              y: -2,
              backgroundColor: BRAND,
              color: "white"
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <motion.span className="relative z-10">
              Call +971 56 911 9252
            </motion.span>
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ------- Main Page Component ------- */
export default function ServicesPage() {
  const CORE = SERVICES.slice(0, 4);
  const SPECIAL = SERVICES.slice(4);

  return (
    <div className="min-h-screen bg-white relative">
      
      {/* Animated Header */}
      <motion.div 
        className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-10 text-center"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h1 
          className="text-3xl md:text-5xl font-extrabold text-slate-900"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Our Core Services
        </motion.h1>
        <motion.p 
          className="mt-4 text-slate-600 max-w-2xl mx-auto text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Professional, reliable, and eco-friendly cleaning in Abu Dhabi.
        </motion.p>
        
        {/* Animated underline */}
        <motion.div
          className="mt-6 mx-auto h-1 rounded-full"
          style={{ backgroundColor: BRAND }}
          initial={{ width: 0 }}
          animate={{ width: 100 }}
          transition={{ duration: 1, delay: 0.6 }}
        />
      </motion.div>

      {/* Core Services Grid */}
      <motion.div 
        className="relative z-10 max-w-6xl mx-auto px-6 pb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE.map((s, i) => (
            <ServiceTile 
              key={s.title} 
              data={s} 
              dark={i % 2 === 0} 
              delay={i * 0.15} 
            />
          ))}
        </div>
      </motion.div>

      <SectionDivider />

      {/* Specialized Services Header */}
      <motion.div 
        className="relative z-10 max-w-6xl mx-auto px-6 pt-6 pb-10 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h2 
          className="text-2xl md:text-4xl font-extrabold text-slate-900"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Specialized Cleaning Services
        </motion.h2>
      </motion.div>

      {/* Specialized Services Grid */}
      <motion.div 
        className="relative z-10 max-w-6xl mx-auto px-6 pb-20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SPECIAL.map((s, i) => (
            <ServiceTile 
              key={s.title} 
              data={s} 
              dark={i % 2 === 1} 
              delay={i * 0.15} 
            />
          ))}
        </div>

        <AnimatedCTA />
      </motion.div>
    </div>
  );
}