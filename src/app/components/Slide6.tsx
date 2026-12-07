import React, { useContext } from "react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { PenTool, Layout, Box, Maximize } from "lucide-react";
import { LanguageContext, TranslationKey } from "../context/LanguageContext";

const DESIGN_FEATURES: {
  icon: React.ComponentType<{ className?: string }>;
  titleKey: TranslationKey;
  descKey: TranslationKey;
}[] = [
  {
    icon: PenTool,
    titleKey: "design_logo_brand_title",
    descKey: "design_logo_brand_desc",
  },
  {
    icon: Layout,
    titleKey: "design_ui_title",
    descKey: "design_ui_desc",
  },
  {
    icon: Box,
    titleKey: "design_packaging_title",
    descKey: "design_packaging_desc",
  },
];

export const Slide6 = () => {
  const { t } = useContext(LanguageContext);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6 min-w-0">
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-[#D6001C] font-mono-web3 font-bold tracking-[0.35em] mb-4 uppercase text-xs"
          >
            {t("design_label")}
          </motion.p>
          <motion.h2
            initial={{ y: 36, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            className="font-display text-3xl sm:text-5xl xl:text-[3.5rem] font-black tracking-tighter uppercase leading-[0.95] mb-6"
          >
            {t("design_title_1")}
            <br />
            <span className="text-[#D6001C]">{t("design_title_2")}</span>
          </motion.h2>
          <p className="text-zinc-300 text-base sm:text-lg md:text-xl font-sans mb-10 leading-relaxed max-w-xl">
            {t("design_desc")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {DESIGN_FEATURES.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.titleKey}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: i * 0.08 }}
                  className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3"
                >
                  <Icon className="w-5 h-5 text-[#D6001C]" />
                  <h3 className="font-display font-bold text-base uppercase tracking-tight text-white">
                    {t(feature.titleKey)}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {t(feature.descKey)}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 relative group">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            className="relative rounded-[2rem] md:rounded-[2.75rem] overflow-hidden border border-white/10 aspect-[4/3] lg:aspect-square bg-zinc-950"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=1000"
              alt={t("design_label")}
              className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center border border-white/15">
                <Maximize className="w-4 h-4 text-white" />
              </div>
              <span className="font-mono-web3 text-[11px] uppercase tracking-[0.2em] font-bold text-zinc-200">
                {t("design_badge")}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
