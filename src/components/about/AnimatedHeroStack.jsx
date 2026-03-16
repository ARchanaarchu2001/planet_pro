// src/components/about/AnimatedHeroStack.jsx
import React, { useEffect, useState } from "react";

const BRAND = "#126736";

/**
 * Responsive two-image hero.
 * - Mobile: show one or both images, same size via `mobileRatio`
 * - Desktop: split/stack/stagger layouts with optional vertical offset
 */
export default function AnimatedHeroStack({
  topSrc = "/assets/about.jpg",
  bottomSrc = "/assets/about-3.jpg",
  topAlt = "Cleaning in action",
  bottomAlt = "Detail work",

  /* desktop layout (>=1024px) */
  variant = "stagger",            // "stagger" | "split" | "stacked"
  heightVh = 70,
  minH = 420,
  maxH = 880,
  gap = 20,
  maxWidth = 1100,
  staggerOffset = 24,             // px (only for "stagger")

  /* mobile (<1024px) */
  mobileGap = 14,
  mobileRatio = 4 / 3,            // both images share the same ratio
  mobileMode = "both",            // "both" | "top" | "bottom"
}) {
  const H = `clamp(${minH}px, ${heightVh}vh, ${maxH}px)`;

  // Detect >= 1024px (Tailwind's lg breakpoint)
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const Frame = ({ src, alt, delay = "0s", className = "", priority = false }) => (
    <div className={`relative rounded-2xl overflow-hidden ${className}`}>
      {/* moving gloss */}
      <span
        className="pointer-events-none absolute top-0 left-[-120%] h-full w-[60%]"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)",
          animation: "shineSweep 4.5s ease-in-out infinite",
          animationDelay: delay,
        }}
        aria-hidden
      />
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        sizes="(max-width: 1024px) 92vw, 50vw"
        style={{
          animation: "heroFloat 6s ease-in-out infinite",
          animationDelay: delay,
          filter: `drop-shadow(0 28px 38px rgba(0,0,0,0.12))
                   drop-shadow(0 18px 28px rgba(18,103,54,0.18))`,
          willChange: "transform",
          objectPosition: "center",
        }}
      />
    </div>
  );

  const RatioBox = ({ ratio = 4 / 3, children, className = "" }) => (
    <div className={`relative w-full ${className}`}>
      <div style={{ paddingTop: `${100 / ratio}%` }} />
      <div className="absolute inset-0">{children}</div>
    </div>
  );

  return (
    <div className="relative mx-auto w-full select-none" style={{ maxWidth }}>
      {/* ---------- MOBILE (<1024px) ---------- */}
      {!isDesktop && (
        <div style={{ display: "grid", rowGap: mobileGap }}>
          {(mobileMode === "both" || mobileMode === "top") && (
            <RatioBox ratio={mobileRatio}>
              <Frame src={topSrc} alt={topAlt} delay="0s" priority />
            </RatioBox>
          )}

          {(mobileMode === "both" || mobileMode === "bottom") && (
            <RatioBox ratio={mobileRatio}>
              <Frame src={bottomSrc} alt={bottomAlt} delay="0.7s" />
            </RatioBox>
          )}
        </div>
      )}

      {/* ---------- DESKTOP (>=1024px) ---------- */}
      {isDesktop && (
        <div style={{ height: H }}>
          {variant === "stacked" && (
            <div className="grid h-full gap-5" style={{ gridTemplateRows: "1fr 1fr" }}>
              <Frame src={topSrc} alt={topAlt} delay="0s" className="h-full" priority />
              <Frame src={bottomSrc} alt={bottomAlt} delay="1s" className="h-full" />
            </div>
          )}

          {variant === "stagger" && (
            <div
              className="grid h-full items-stretch"
              style={{ gap, gridTemplateColumns: "1fr 1fr" }}
            >
              <Frame src={topSrc} alt={topAlt} delay="0s" className="h-full" priority />
              <div className={staggerOffset ? "stagger-right h-full" : "h-full"}>
                <Frame src={bottomSrc} alt={bottomAlt} delay="0.7s" className="h-full" />
              </div>

              {/* apply vertical offset on the right column */}
              <style>{`
                @media (min-width:1024px){
                  .stagger-right { transform: translateY(${staggerOffset}px); }
                }
              `}</style>
            </div>
          )}

          {variant === "split" && (
            <div className="flex h-full items-end" style={{ gap }}>
              <Frame src={topSrc} alt={topAlt} delay="0s" className="h-full" priority />
              <div style={{ height: "70%", width: "35%" }}>
                <Frame src={bottomSrc} alt={bottomAlt} delay="0.6s" className="h-full w-full" />
              </div>
            </div>
          )}
        </div>
      )}

      {/* bottom soft shadow */}
      <div
        className="pointer-events-none absolute inset-x-10 -bottom-3 h-6 rounded-full blur-2xl"
        style={{ backgroundColor: "rgba(0,0,0,0.08)" }}
        aria-hidden
      />

      {/* keyframes */}
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0) scale(1) }
          50%      { transform: translateY(-6px) scale(1.015) }
        }
        @keyframes shineSweep {
          0%   { transform: translateX(0) }
          100% { transform: translateX(220%) }
        }
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important }
        }
      `}</style>
    </div>
  );
}
