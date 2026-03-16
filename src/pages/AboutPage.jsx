// src/pages/AboutPage.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

import Background from "../components/about/Background";
import AnimatedHeroStack from "../components/about/AnimatedHeroStack";
import SplitHeading from "../components/about/SplitHeading";
import StatsRow from "../components/about/StatsRow";
import MissionVisionCard from "../components/about/MissionVisionCard";
import WhyChooseUsSimple from "../components/about/WhyChooseUsSimple";
import { PRIMARY, SECONDARY, TEXT, rgba } from "../components/about/Theme";

const AboutPage = () => {
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) =>
          setIsVisible((p) => ({ ...p, [e.target.id]: e.isIntersecting }))
        ),
      { threshold: 0.3 }
    );
    document.querySelectorAll('[id^="animate-"]').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Static content
  const badge = "ABOUT US";
  const headingText1 = "About Planet Pro";
  const headingText2 = "Cleaning Services";
  const desc1 =
    "Planet Pro Cleaning Services is committed to delivering exceptional cleaning solutions tailored for both residential and commercial environments.";
  const desc2 =
    "With a focus on eco-friendly practices, we blend German-engineered equipment, non-toxic cleaning materials, and professional expertise to ensure spotless, healthy spaces.";

  const missionLabel = "OUR MISSION";
  const missionText =
    "To offer top-quality cleaning services using eco-conscious products and practices—always with consistency, reliability, and affordability.";
  const visionLabel = "OUR VISION";
  const visionText =
    "To be the most trusted name in cleaning services across the UAE, setting new standards for sustainability, hygiene, and client satisfaction.";

  return (
    <div
      id="about"
      className="relative overflow-hidden"
      style={{ scrollMarginTop: "var(--nav-safe, 8rem)", ["--text"]: TEXT }}
    >
      <Background />

      <div className="bg-transparent text-[color:var(--text)]">
        {/* HERO */}
        <section className="relative px-6 max-w-7xl mx-auto py-16 sm:py-24">
          <div className="flex flex-col lg:flex-row items-center justify-between lg:gap-10">
            {/* Left: stacked images */}
          <div
  id="animate-icon"
  className={`w-full lg:w-5/12 flex justify-center lg:justify-start transition-all duration-1000 transform ${
    isVisible["animate-icon"] ? "translate-x-0 opacity-100" : "-translate-x-16 opacity-0"
  }`}
>
  <AnimatedHeroStack
    topSrc="/assets/about.jpg"
    bottomSrc="/assets/about-3.jpg"
    variant="stagger"
    heightVh={70}
    maxH={900}
    maxWidth={1100}

    /* mobile behavior */
    mobileMode="top"         // "top" | "bottom" | "both"
    mobileRatio={4/3}
  />
</div>



            {/* Right: content */}
            <div
              id="animate-content"
              className={`w-full lg:w-7/12 transition-all duration-1000 transform ${
                isVisible["animate-content"]
                  ? "translate-x-0 opacity-100"
                  : "translate-x-16 opacity-0"
              }`}
            >
              <div className="space-y-8 mx-2 sm:mx-5 pt-6 lg:pt-0">
                <div
                  className="inline-flex px-4 py-2 rounded-full border mb-4 sm:mb-6 self-start"
                  style={{
                    backgroundColor: rgba(PRIMARY, 0.12),
                    borderColor: rgba(PRIMARY, 0.25),
                  }}
                >
                  <span className="text-xs sm:text-sm font-medium">{badge}</span>
                </div>

                <SplitHeading top={headingText1} bottom={headingText2} color={TEXT} />

                <div className="space-y-5 sm:space-y-6">
                  <p className="text-justify text-sm sm:text-xl leading-relaxed opacity-90">
                    {desc1}
                  </p>
                  <p className="text-justify text-sm sm:text-xl leading-relaxed opacity-90">
                    {desc2}
                  </p>

                  {/* Why Choose Us card (replaces Expertise) */}
                  <WhyChooseUsSimple />
                </div>

                <StatsRow />
              </div>
            </div>
          </div>
        </section>

        {/* MISSION & VISION */}
        <section className="relative px-5 py-5">
          <div className="max-w-7xl mx-auto">
            <div
              id="animate-header"
              className={`text-center mb-12 sm:mb-16 transition-all duration-1000 transform ${
                isVisible["animate-header"]
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              <div
                className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border mb-5 sm:mb-6"
                style={{
                  backgroundColor: rgba(SECONDARY, 0.12),
                  borderColor: rgba(SECONDARY, 0.25),
                }}
              >
                <span className="text-xs sm:text-sm font-medium uppercase tracking-wider">
                  Our Commitment
                </span>
              </div>
              <motion.h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                Mission &amp; Vision
              </motion.h2>
            </div>

            <div
              id="animate-cards"
              className={`relative transition-all duration-1200 transform ${
                isVisible["animate-cards"]
                  ? "translate-y-0 opacity-100"
                  : "translate-y-16 opacity-0"
              }`}
            >
              <div className="grid lg:grid-cols-2 gap-10 lg:gap-24">
                <MissionVisionCard title={missionLabel} text={missionText} bg="/assets/mission3.png" />
                <MissionVisionCard title={visionLabel}  text={visionText}  bg="/assets/vision1.png" />
              </div>
            </div>
          </div>
        </section>

        {/* local animations */}
        <style>{`
          @keyframes float { 0%,100%{transform:translateY(0) rotate(0);opacity:.3} 50%{transform:translateY(-20px) rotate(180deg);opacity:1}}
          @keyframes spin-slow { from{transform:rotate(0)} to{transform:rotate(360deg)} }
          @keyframes spin-reverse { from{transform:rotate(360deg)} to{transform:rotate(0)} }
          .animate-float{animation:float linear infinite}
          .animate-spin-slow{animation:spin-slow 20s linear infinite}
          .animate-spin-reverse{animation:spin-reverse 18s linear infinite}
        `}</style>
      </div>
    </div>
  );
};

export default AboutPage;
