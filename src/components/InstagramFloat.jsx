// src/components/InstagramFloat.jsx
import React from "react";

/**
 * Instagram floating action button
 * - Same look & feel as your WhatsAppFloat
 * - Gradient brand background + pulse + hover
 * - Opens your IG profile in a new tab
 *
 * Props (optional):
 *   href   -> your Instagram URL
 *   bottom -> px from bottom (default 88 so it sits above WhatsApp)
 *   right  -> px from right (default 24)
 */
const InstagramFloat = ({
  href = "https://www.instagram.com/planetproservices?igsh=Z2x4dGoyeXI0a2ly",
  bottom = 88, // put it above the WhatsApp button (which is usually bottom: 24)
  right = 24,
}) => {
  return (
    <div
      className="fixed z-50 group"
      style={{ bottom, right }}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-all duration-300 animate-pulse
                   ring-2 ring-white/10 hover:ring-white/20 hover:scale-105"
        style={{
          // Instagram brand gradient
          background:
            "linear-gradient(45deg, #F58529, #DD2A7B, #8134AF, #515BD4)",
        }}
        aria-label="Open Instagram"
      >
        {/* Instagram Icon (white) */}
        <svg
          className="w-7 h-7 text-white"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          {/* Outer rounded square */}
          <path d="M7 2a5 5 0 0 0-5 5v10a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V7a5 5 0 0 0-5-5H7zm10 2c1.654 0 3 1.346 3 3v10c0 1.654-1.346 3-3 3H7c-1.654 0-3-1.346-3-3V7c0-1.654 1.346-3 3-3h10z" />
          {/* Camera circle */}
          <path d="M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zm0 2a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z" />
          {/* Small flash dot */}
          <circle cx="18.5" cy="6.5" r="1.5" />
        </svg>

        {/* Optional tooltip (uncomment to use) */}
        {/* <span className="absolute right-16 bg-gray-900 text-white text-xs px-3 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300">
          Instagram
        </span> */}
      </a>
    </div>
  );
};

export default InstagramFloat;
