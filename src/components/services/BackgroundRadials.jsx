// src/components/services/BackgroundRadials.jsx
import React from "react";
import { PRIMARY, SECONDARY, rgba } from "./ColorUtils";

const BackgroundRadials = () => (
  <div className="pointer-events-none absolute inset-0 opacity-30">
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `radial-gradient(800px 400px at 20% 10%, ${rgba(
          SECONDARY,
          0.12
        )} 0%, transparent 60%),
                          radial-gradient(600px 300px at 80% 20%, ${rgba(
                            PRIMARY,
                            0.08
                          )} 0%, transparent 60%)`,
      }}
    />
  </div>
);

export default BackgroundRadials;
