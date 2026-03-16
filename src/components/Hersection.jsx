import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

const BRAND = "#126736";

const HeroSection = () => {
  const [isNarrow, setIsNarrow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const set = () => setIsNarrow(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  // Static heading lines (animated)
  const lines = useMemo(
    () => ["Professional Cleaning Services", "in Abu Dhabi"],
    []
  );

  // Static subhead & service chips
  const leadTitle = "ECO-FRIENDLY • PROFESSIONAL • RESPONSIBLE";;
  // const serviceChips = [
  //   "Move-In / Move-Out",
  //   "Residential Cleaning",
  //   "Office Cleaning",
  //   "Deep Cleaning",
  //   "Sofa / Couch / Carpet",
  //   "Kitchen Assistance",
  //   "Outdoor Cleaning",
  //   "Pre & Post Party",
  // ];

  const [play, setPlay] = useState(false);
  useEffect(() => {
    const ready = lines.some((s) => s && String(s).trim());
    if (ready) {
      const id = setTimeout(() => setPlay(true), 0);
      return () => clearTimeout(id);
    }
    setPlay(false);
  }, [lines]);

  const renderAnimatedLine = (text, lineIndex) => {
    if (!text) return null;
    if (isNarrow) {
      const words = String(text).split(" ");
      return (
        <span className="inline-flex flex-wrap justify-center">
          {words.map((word, i) => (
            <motion.span
              key={`${lineIndex}-w-${i}`}
              variants={{ hidden: { opacity: 0, y: 25 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.4, delay: 0.03 * i }}
              className="mx-1"
            >
              {word}
            </motion.span>
          ))}
        </span>
      );
    }
    return (
      <>
        {String(text).split("").map((char, i) => (
          <motion.span
            key={`${lineIndex}-c-${i}`}
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.4, delay: 0.02 * i }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </>
    );
  };

  const goToServices = () => {
    const el = document.getElementById("services");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    if (history.replaceState) history.replaceState(null, "", "#services");
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Background video (optional) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover "
        src="/videos/heroorg.mp4"
      />

      {/* Green overlay tint for readability */}
      <div
        className="absolute inset-0"
        aria-hidden
         style={{ background: `linear-gradient(135deg, rgba(18,103,54,0.15), rgba(18,103,54,0.35))` }}
      />

      <div
        className="relative z-10 text-center px-4 sm:px-6 text-white max-w-[min(92vw,64rem)] translate-y-[-2.5vh] sm:translate-y-[-2vh] md:translate-y-0
    pt-[calc(env(safe-area-inset-top,0px)+3vh)] md:pt-[var(--nav-safe,8rem)]
    pb-[9vh] md:pb-0"
        style={{ paddingTop: "var(--nav-safe, 8rem)" }}
      >
        {/* Optional badge */}
        <div className="flex justify-center">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block mb-4 sm:mb-5 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] sm:text-sm tracking-wide"
          >
            Planet Pro Cleaning Services
          </motion.span>
        </div>

        <motion.h1
          className="font-extrabold leading-tight text-3xl sm:text-5xl md:text-6xl [text-wrap:balance] break-words flex flex-col items-center text-center"
          style={{ textShadow: `0 0 30px #00000040` }}
          initial="hidden"
          animate={play ? "visible" : "hidden"}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.02, delayChildren: 0.2 } } }}
        >
          {lines.map((ln, idx) => (
            <span
              key={idx}
              className={
                idx === 1
                  ? "block bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent mb-1 sm:mb-2"
                  : "block mb-1 sm:mb-2"
              }
            >
              {renderAnimatedLine(ln, idx)}
            </span>
          ))}
        </motion.h1>

        {/* Lead */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-4 sm:mt-6 font-semibold text-white/95 text-center
                  [text-wrap:balance] leading-tight
                  text-[clamp(14px,2.8vw,28px)]  
                  px-3 "
        >
          {leadTitle}
        </motion.p>

        {/* Service chips (replaces region buttons) */}
        {/* <motion.ul
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="mt-3 sm:mt-5 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3"
        >
          {serviceChips.map((label, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={goToServices}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm whitespace-nowrap hover:bg-white/20 transition-colors cursor-pointer"
              >
                <span className="inline-block w-2 h-2 rounded-full bg-white/80" />
                <span className="text-sm sm:text-base">{label}</span>
              </button>
            </li>
          ))}
        </motion.ul> */}

        {/* CTAs */}
        <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="tel:+971569119252"
            className="inline-flex items-center rounded-full px-5 py-2.5 font-semibold bg-white text-[#126736] hover:opacity-90 transition"
          >
            Contact Us Today
          </a>
          <button
            onClick={goToServices}
            className="inline-flex items-center rounded-full px-5 py-2.5 font-semibold border border-white/80 hover:bg-white/10 transition"
          >
            View Services
          </button>
        </div>
      </div>

      <style>{`
        @keyframes float { 0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; } 50% { transform: translateY(-20px) rotate(180deg); opacity: 1; } }
        .animate-float { animation: float linear infinite; }
      `}</style>
    </section>
  );
};

export default HeroSection;
