// src/components/about/WhyChooseUsSimple.jsx
import React from "react";

const BRAND = "#126736";

const DEFAULT_ITEMS = [
  "100% germ-free results",
  "German professional equipment",
  "Eco-friendly products",
  "Affordable pricing",
  "Skilled & trained team",
  "Flexible scheduling",
  "Reliable service",
  "Customer satisfaction guaranteed",
];

const Check = ({ color = BRAND }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d="M20 6L9 17l-5-5"
      stroke={color}
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function WhyChooseUsSimple({
  title = "Why choose us?",
  items = DEFAULT_ITEMS,
}) {
  return (
    <div
      className="rounded-2xl bg-white border shadow-sm p-6 md:p-8"
      style={{ borderColor: "#e6efe9" }}
    >
      <h3
        className="text-lg md:text-xl font-extrabold mb-4"
        style={{ color: BRAND }}
      >
        {title}
      </h3>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((text) => (
          <li key={text} className="flex items-start gap-3">
            <span className="mt-0.5 shrink-0">
              <Check />
            </span>
            <span className="text-slate-700 leading-relaxed">{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
