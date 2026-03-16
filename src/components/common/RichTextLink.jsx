// src/components/common/RichText.jsx
import React from "react";

/**
 * Lightweight, safe tag parser:
 *  - <contact>Contact us</contact> -> <a href="#contact">...</a> (smooth scroll)
 *  - <ext href="https://...">Label</ext> -> external <a target="_blank" rel="noopener">
 *
 * No inner HTML, no XSS. It just splits the string and builds React nodes.
 */
const RichText = ({ text = "", className = "" }) => {
  const raw = typeof text === "string" ? text : String(text ?? "");

  // nothing to render
  if (!raw) return null;

  const nodes = [];
  const re = /<(contact|ext)(?:\s+href="([^"]*)")?\s*>(.*?)<\/\1>/gi;

  let lastIndex = 0;
  let match;
  let key = 0;

  const pushText = (slice) => {
    if (!slice) return;
    // Preserve line breaks from JSON as <br />
    const parts = slice.split(/\n/);
    parts.forEach((part, i) => {
      if (part) nodes.push(<span key={`t-${key++}`}>{part}</span>);
      if (i < parts.length - 1) nodes.push(<br key={`br-${key++}`} />);
    });
  };

  while ((match = re.exec(raw)) !== null) {
    const [full, tag, href, inner = ""] = match;
    const start = match.index;

    // text before the tag
    pushText(raw.slice(lastIndex, start));

    if (tag.toLowerCase() === "contact") {
      nodes.push(
        <a
          key={`c-${key++}`}
          href="#contact"
          onClick={(e) => {
            const el = document.getElementById("contact");
            if (el) {
              e.preventDefault();
              el.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }}
          className="text-[#1B6F5D] underline hover:no-underline font-semibold"
        >
          {inner || "contact us"}
        </a>
      );
    } else {
      // <ext href="...">...</ext>
      nodes.push(
        <a
          key={`e-${key++}`}
          href={href || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#1B6F5D] hover:no-underline font-semibold"
        >
          {inner}
        </a>
      );
    }

    lastIndex = start + full.length;
  }

  // remaining text after the last tag
  pushText(raw.slice(lastIndex));

  return <span className={className}>{nodes}</span>;
};

export default RichText;
