import React from "react";
import { rgba, TINT } from "./Theme";

/**
 * Full-bleed blurred background image with a tinted wash.
 * Keep it subtle and clean behind content.
 */
// src/components/about/Background.jsx
const Background = ({tint = TINT, opacity = 0.55 }) => (
  <div className="absolute inset-0 -z-10">
    <div
      className="absolute inset-0"
      style={{
        
        backgroundSize: "cover",
        backgroundPosition: "center",
        filter: "blur(5px)",
        transform: "scale(1.05)",
      }}
    />
    <div className="absolute inset-0"  />
  </div>
);


export default Background;
