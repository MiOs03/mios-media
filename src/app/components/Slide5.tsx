import React, { useContext } from "react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Camera, Video, Film } from "lucide-react";
import { LanguageContext, TranslationKey } from "../context/LanguageContext";

const PRODUCTION_ITEMS: {
  icon: React.ComponentType<{ className?: string }>;
  titleKey: TranslationKey;
  descKey: TranslationKey;
}[] = [
  {
    icon: Camera,
    titleKey: "prod_photography_title",
    descKey: "prod_photography_desc",
  },
  {
    icon: Video,
    titleKey: "prod_cinematography_title",
    descKey: "prod_cinematography_desc",
  },
  {
    icon: Film,
    titleKey: "prod_post_production_title",
    descKey: "prod_post_production_desc",
  },
];

export const Slide5 = () => {
  const { t } = useContext(LanguageContext);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        <div className="lg:col-span-6 min-w-0">
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-[#D6001C] font-mono-web3 font-bold tracking-[0.35em] mb-4 uppercase text-xs"
          >
            {t("production_label")}
          </motion.p>
          <motion.h2
            initial={{ y: 36, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            className="font-display text-3xl sm:text-5xl xl:text-[3rem] font-black tracking-tighter uppercase leading-[0.95] mb-10"
          >
            {t("production_title_1")}
            <br />
            <span className="text-[#D6001C]">{t("production_title_2")}</span>
          </motion.h2>

          <div className="space-y-4">
            {PRODUCTION_ITEMS.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.titleKey}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex gap-5 p-5 sm:p-6 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all group"
                >
                  <div className="w-12 h-12 shrink-0 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center group-hover:bg-[#D6001C] group-hover:border-[#D6001C] transition-colors">
                    <Icon className="w-5 h-5 text-[#D6001C] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg uppercase tracking-tight mb-1 text-white">
                      {t(item.titleKey)}
                    </h3>
                    <p className="text-zinc-400 text-sm font-sans leading-relaxed">
                      {t(item.descKey)}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="h-[260px] sm:h-[420px] lg:h-[500px] rounded-[2rem] overflow-hidden border border-white/10 bg-zinc-950"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=800"
              alt={t("prod_photography_title")}
              className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-700"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.15 }}
            className="h-[260px] sm:h-[420px] lg:h-[500px] rounded-[2rem] overflow-hidden border border-white/10 bg-zinc-950 sm:translate-y-8"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800"
              alt={t("prod_cinematography_title")}
              className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-700"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};
