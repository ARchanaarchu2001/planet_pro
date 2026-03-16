// src/components/services/BackBar.jsx
import React from "react";
import { ArrowLeft } from "lucide-react";
import { SECONDARY, rgba } from "./ColorUtils";

const BackBar = ({ onBack, backLabel, countryName }) => (
  <div className="flex items-center justify-between mb-8">
    <button
      onClick={onBack}
      className="inline-flex items-center gap-2 rounded-full px-4 py-2 font-semibold text-sm transition-colors"
      style={{ color: SECONDARY, backgroundColor: rgba(SECONDARY, 0.12) }}
    >
      <ArrowLeft className="w-4 h-4" />
      {backLabel}
    </button>

    <div className="text-sm font-medium" style={{ color: SECONDARY }}>
      {countryName}
    </div>
  </div>
);

export default BackBar;
