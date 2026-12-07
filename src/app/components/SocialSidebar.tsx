import React from "react";
import { motion } from "motion/react";
import { socialLinks, SocialIcon } from "./SocialLinks";

export const SocialSidebar = () => {
  return (
    <motion.aside
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
      className="fixed right-0 top-1/2 -translate-y-1/2 z-[180] hidden md:flex flex-col items-center pointer-events-auto"
      aria-label="Social media links"
    >
      <div className="flex flex-col gap-1 py-2.5 px-2 bg-black/80 backdrop-blur-xl border border-white/10 border-r-0 rounded-l-2xl shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
        {socialLinks.map((link) => (
          <motion.a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            title={link.label}
            whileHover={{ scale: 1.08, x: -3 }}
            whileTap={{ scale: 0.95 }}
            className={`group relative flex items-center justify-center w-10 h-10 rounded-xl text-zinc-300 transition-colors duration-200 ${link.hoverColor}`}
          >
            <span className="absolute inset-0 rounded-xl bg-white/0 group-hover:bg-white/10 transition-colors duration-200" />
            <SocialIcon icon={link.icon} className="w-5 h-5 relative z-10" />
          </motion.a>
        ))}
      </div>
    </motion.aside>
  );
};
