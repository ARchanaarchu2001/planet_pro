// src/components/AnimatedCursor.jsx
import React, { useEffect, useMemo, useState } from "react";

const BRAND = "#126736";

const hexToRgb = (hex) => {
  const h = hex.replace("#", "");
  const f = h.length === 3 ? h.split("").map(c => c + c).join("") : h;
  const n = parseInt(f, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const rgba = (hex, a) => {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
};

/**
 * AnimatedCursor (cleaning-themed)
 * - Glossy green bubble with tiny sparkle icon
 * - Subtle float, hover grow, click ripple
 * - Two trailing micro-bubbles
 * - Disables on touch devices & honors reduced motion
 *
 * Props:
 *   size          number  main bubble diameter (px)          default 28
 *   color         string  brand color hex                     default "#126736"
 *   hideNative    bool    hide OS cursor on desktop           default true
 *   hoverSelectors string CSS selectors to "grow" on hover    default "a,button,[role='button'],.cursor-link,[data-cursor='link']"
 */
export default function AnimatedCursor({
  size = 28,
  color = BRAND,
  hideNative = true,
  hoverSelectors = "a,button,[role='button'],.cursor-link,[data-cursor='link']",
}) {
  const isTouch = useMemo(
    () => typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)")?.matches,
    []
  );
  const prefersReduced = useMemo(
    () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,
    []
  );

  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);

  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trail1, setTrail1] = useState({ x: -100, y: -100 });
  const [trail2, setTrail2] = useState({ x: -100, y: -100 });

  // Smooth trailing micro-bubbles
  useEffect(() => {
    if (isTouch || prefersReduced) return;
    let raf;
    const tick = () => {
      setTrail1((p) => ({ x: p.x + (pos.x - p.x) * 0.22, y: p.y + (pos.y - p.y) * 0.22 }));
      setTrail2((p) => ({ x: p.x + (trail1.x - p.x) * 0.18, y: p.y + (trail1.y - p.y) * 0.18 }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [pos.x, pos.y, trail1.x, trail1.y, isTouch, prefersReduced]);

  // Mouse events
  useEffect(() => {
    if (isTouch) return;

    const move = (e) => {
      setVisible(true);
      setPos({ x: e.clientX - size / 2, y: e.clientY - size / 2 });
    };
    const enter = () => setVisible(true);
    const leave = () => setVisible(false);
    const down = () => { setPressed(true); setRippleKey((k) => k + 1); };
    const up = () => setPressed(false);
    const hover = (e) => setHovering(Boolean(e.target?.closest?.(hoverSelectors)));

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseenter", enter);
    window.addEventListener("mouseleave", leave);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    window.addEventListener("mouseover", hover);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseenter", enter);
      window.removeEventListener("mouseleave", leave);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("mouseover", hover);
    };
  }, [hoverSelectors, isTouch, size]);

  // Hide native cursor on desktop
  useEffect(() => {
    if (!hideNative || isTouch) return;
    const prevHtml = document.documentElement.style.cursor;
    const prevBody = document.body.style.cursor;
    document.documentElement.style.cursor = "none";
    document.body.style.cursor = "none";
    return () => {
      document.documentElement.style.cursor = prevHtml || "";
      document.body.style.cursor = prevBody || "";
    };
  }, [hideNative, isTouch]);

  if (isTouch) return null;

  const show = visible ? 1 : 0;
  const scale = pressed ? 0.92 : hovering ? 1.12 : 1;

  const base = {
    position: "fixed",
    top: 0,
    left: 0,
    pointerEvents: "none",
    zIndex: 9999,
  };

  return (
    <>
      {/* Main glossy bubble + sparkle */}
      <div
        style={{
          ...base,
          transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
          width: size,
          height: size,
          opacity: show,
          borderRadius: "9999px",
          border: `2px solid ${rgba(color, 0.9)}`,
          background: prefersReduced
            ? "transparent"
            : "radial-gradient(120% 120% at 35% 30%, rgba(255,255,255,0.95), rgba(255,255,255,0.55) 50%, rgba(255,255,255,0.12) 70%, transparent)",
          boxShadow: `0 8px 18px ${rgba("#000", 0.18)}, 0 0 0 6px ${rgba(color, 0.08)}`,
          transition: prefersReduced ? "opacity .12s ease" : "transform .16s cubic-bezier(.25,.46,.45,.94), opacity .12s ease",
        }}
      >
        {/* Little sparkle icon (clean vibe) */}
        <svg
          viewBox="0 0 24 24"
          width={Math.round(size * 0.45)}
          height={Math.round(size * 0.45)}
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            opacity: 0.9,
          }}
          fill="none"
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M12 3l1.8 3.8L18 9l-4.2 1.2L12 14l-1.8-3.8L6 9l4.2-1.2L12 3z" />
          <path d="M18.5 14.5l.8 1.6 1.7.6-1.7.6-.8 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6z" />
        </svg>

        {/* Shine sweep (disabled if reduced motion) */}
        {/* {!prefersReduced && (
          <span
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "inherit",
              background:
                "linear-gradient(95deg, transparent 30%, rgba(255,255,255,0.35) 50%, transparent 70%)",
              transform: "translateX(-120%)",
              animation: hovering ? "ac_shine 1.15s ease-in-out infinite" : "none",
              mixBlendMode: "screen",
            }}
            aria-hidden
          />
        )} */}
      </div>

      {/* Trailing micro-bubbles */}
      {!prefersReduced && (
        <>
          <div
            style={{
              ...base,
              transform: `translate(${trail1.x + 6}px, ${trail1.y + 6}px)`,
              width: size * 0.46,
              height: size * 0.46,
              opacity: show * 0.8,
              borderRadius: "50%",
              background: "radial-gradient(circle at 40% 35%, rgba(255,255,255,0.9), rgba(255,255,255,0.35) 60%, transparent)",
              border: `1.5px solid ${rgba(color, 0.55)}`,
              boxShadow: `0 6px 12px ${rgba("#000", 0.12)}`,
            }}
          />
          <div
            style={{
              ...base,
              transform: `translate(${trail2.x + 13}px, ${trail2.y - 8}px)`,
              width: size * 0.32,
              height: size * 0.32,
              opacity: show * 0.6,
              borderRadius: "50%",
              background: "radial-gradient(circle at 45% 35%, rgba(255,255,255,0.9), rgba(255,255,255,0.3) 60%, transparent)",
              border: `1.2px solid ${rgba(color, 0.45)}`,
              boxShadow: `0 6px 12px ${rgba("#000", 0.1)}`,
            }}
          />
        </>
      )}

      {/* Click ripple ring */}
      {!prefersReduced && (
        <div
          key={rippleKey}
          style={{
            ...base,
            transform: `translate(${pos.x}px, ${pos.y}px)`,
            width: size,
            height: size,
            borderRadius: "9999px",
            border: `2px solid ${rgba(color, 0.8)}`,
            opacity: 0,
            animation: "ac_ripple .35s ease-out 1",
          }}
          aria-hidden
        />
      )}

      {/* Keyframes */}
      <style>{`
        @keyframes ac_shine {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(120%); }
        }
        @keyframes ac_ripple {
          0% { opacity: .28; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.8); }
        }
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important; }
        }
      `}</style>
    </>
  );
}
