import React, { useContext } from "react";
import { motion } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import logo from "../../assets/mios-logo.png";
import { LanguageContext } from "../context/LanguageContext";

interface Slide1Props {
  onStartProject: () => void;
  onExploreServices: () => void;
  onScrollNext: () => void;
}

export const Slide1 = ({
  onStartProject,
  onExploreServices,
  onScrollNext,
}: Slide1Props) => {
  const { t } = useContext(LanguageContext);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-16 flex flex-col items-center justify-center text-center relative"
    >
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="flex flex-col items-center w-full"
      >
        <motion.img
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          src={logo}
          alt="Mios Media"
          className="h-12 sm:h-16 md:h-24 w-auto object-contain mb-8 sm:mb-10 drop-shadow-[0_0_32px_rgba(214,0,28,0.22)]"
        />

        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-black leading-[0.9] tracking-tighter uppercase mb-6 sm:mb-8">
          {t("hero_title_1")}
          <br />
          <span className="text-[#D6001C]">{t("hero_title_2")}</span>
        </h1>

        <p className="font-sans text-base sm:text-lg md:text-xl max-w-2xl mx-auto font-normal text-zinc-300 leading-relaxed mb-10 sm:mb-12">
          {t("hero_desc")}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto">
          <button
            type="button"
            onClick={onStartProject}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#D6001C] hover:bg-[#b50018] text-white font-mono-web3 font-bold text-xs uppercase tracking-[0.18em] px-8 py-4 rounded-full transition-all shadow-[0_10px_35px_rgba(214,0,28,0.3)] hover:shadow-[0_12px_40px_rgba(214,0,28,0.45)] cursor-pointer group"
          >
            <span>{t("hero_cta_primary")}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>

          <button
            type="button"
            onClick={onExploreServices}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 text-white font-mono-web3 font-bold text-xs uppercase tracking-[0.18em] px-8 py-4 rounded-full transition-all cursor-pointer"
          >
            <span>{t("hero_cta_secondary")}</span>
          </button>
        </div>
      </motion.div>

      <motion.button
        type="button"
        onClick={onScrollNext}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="mt-14 sm:mt-16 flex flex-col items-center gap-2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
        aria-label={t("scroll_down")}
      >
        <span className="text-[10px] tracking-[0.26em] font-bold uppercase font-mono-web3">
          {t("scroll_down")}
        </span>
        <ChevronDown className="w-4 h-4 text-[#D6001C]" />
      </motion.button>
    </motion.div>
  );
};
