import React from "react";
import { motion } from "framer-motion";

/**
 * Reusable luxury section title with centered/left alignment, serif font, and gold divider accents.
 */
const SectionTitle = ({
  title,
  subtitle,
  align = "center", // 'center' | 'left'
  className = "",
}) => {
  const isCentered = align === "center";

  return (
    <div className={`mb-12 ${isCentered ? "text-center" : "text-left"} ${className}`}>
      {subtitle && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold block mb-2"
        >
          {subtitle}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="font-serif text-3xl md:text-4xl lg:text-5xl text-white font-normal tracking-wide relative inline-block pb-4"
      >
        {title}
        <span
          className={`absolute bottom-0 h-[1px] w-24 gold-gradient-bg ${
            isCentered ? "left-1/2 -translate-x-1/2" : "left-0"
          }`}
        />
        <span
          className={`absolute bottom-[-2px] w-1.5 h-1.5 rounded-full bg-gold-400 ${
            isCentered ? "left-1/2 -translate-x-1/2" : "left-11"
          }`}
        />
      </motion.h2>
    </div>
  );
};

export default SectionTitle;
