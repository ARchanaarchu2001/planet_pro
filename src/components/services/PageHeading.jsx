// src/components/services/PageHeading.jsx
import React from "react";
import { motion } from "framer-motion";
import { PRIMARY, rgba } from "./ColorUtils";

const PageHeading = ({ text }) => (
  <motion.h2
    className="text-4xl font-bold text-center mb-10 text-gray-800"
    style={{ textShadow: `0 0 30px ${rgba(PRIMARY, 0.4)}` }}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
  >
    {text}
  </motion.h2>
);

export default PageHeading;
