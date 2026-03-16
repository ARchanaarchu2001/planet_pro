import React from "react";

/**
 * Two-line heading that wraps nicely and keeps balance.
 */
const SplitHeading = ({ top = "", bottom = "", color = "#0f172a" }) => (
  <h2
    className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight [text-wrap:balance]"
    style={{ color }}
  >
    <span className="block">{top}</span>
    {bottom ? <span className="block mt-1">{bottom}</span> : null}
  </h2>
);

export default SplitHeading;
