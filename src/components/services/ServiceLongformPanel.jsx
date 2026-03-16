import React from "react";

const Bullet = ({ children }) => (
  <li className="flex gap-2">
    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-400" />
    <span>{children}</span>
  </li>
);

const ServiceLongformPanel = ({ title, children, defaultOpen = false }) => (
  <details
    className="group bg-white/95 border rounded-2xl px-5 py-4 transition-shadow hover:shadow-md"
    open={defaultOpen}
    style={{ borderColor: "rgba(0,0,0,0.08)" }}
  >
    <summary className="cursor-pointer list-none select-none flex items-center justify-between gap-3">
      <h4 className="text-lg font-semibold text-gray-900">{title}</h4>
      <span className="ml-2 rounded-full w-7 h-7 grid place-items-center border text-gray-500 group-open:rotate-180 transition-transform">▾</span>
    </summary>
    <div className="pt-3 text-gray-700 leading-relaxed">{children}</div>
  </details>
);

ServiceLongformPanel.Bullet = Bullet;
export default ServiceLongformPanel;
