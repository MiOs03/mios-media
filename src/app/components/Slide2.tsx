import React, { useContext } from "react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { LanguageContext } from "../context/LanguageContext";

export const Slide2 = () => {
  const { t } = useContext(LanguageContext);

  const pillars = [
    t("about_pillar_1"),
    t("about_pillar_2"),
    t("about_pillar_3"),
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 min-w-0 flex flex-col justify-center">
          <motion.p
            initial={{ y: 16, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-[#D6001C] font-mono-web3 font-bold tracking-[0.35em] uppercase text-xs mb-4"
          >
            {t("about_label")}
          </motion.p>

          <motion.h2
            initial={{ y: 36, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            className="font-display text-3xl sm:text-5xl xl:text-[3.5rem] font-black leading-[0.95] tracking-tighter uppercase mb-8"
          >
            {t("about_title_1")}
            <br />
            <span className="text-zinc-500">{t("about_title_2")}</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.15 }}
            className="max-w-xl space-y-6"
          >
            <p className="font-sans text-base sm:text-lg md:text-xl text-zinc-300 leading-relaxed">
              {t("about_desc")}
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              {pillars.map((pillar) => (
                <span
                  key={pillar}
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/10 font-mono-web3 text-[11px] uppercase tracking-[0.18em] text-zinc-200 font-semibold"
                >
                  {pillar}
                </span>
              ))}
            </div>

            <div className="pt-2 space-y-4">
              <div className="h-[2px] w-20 bg-[#D6001C]" />
              <p className="font-display text-xl sm:text-2xl font-bold text-white uppercase tracking-tight">
                &ldquo;{t("about_quote")}&rdquo;
              </p>
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-6">
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative aspect-[4/3] lg:aspect-[5/5] w-full rounded-[2rem] md:rounded-[2.75rem] overflow-hidden border border-white/10 bg-zinc-950"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1080"
              alt="Mios Media creative workspace"
              className="w-full h-full object-cover grayscale brightness-75 contrast-115 hover:grayscale-0 hover:brightness-95 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/70 via-transparent to-[#D6001C]/15 pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </div>
  );
};
