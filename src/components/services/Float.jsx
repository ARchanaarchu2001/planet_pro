import React from "react";
import { motion } from "framer-motion";

/**
 * Subtle perpetual bobbing. Keep it on a nested wrapper so
 * whileInView / whileHover on parents don't override it.
 */
const Float = ({ children, delay = 0, disabled = false, amount = 10, tilt = 1 }) => {
  if (disabled) return children;

  return (
    <motion.div
      animate={{ y: [0, -amount, 0, amount, 0], rotate: [0, -tilt, 0, tilt, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}
      style={{ willChange: "transform" }}
    >
      {children}
    </motion.div>
  );
};

export default Float;
