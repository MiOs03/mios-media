import React, { useState, useContext, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Palette,
  Video,
  Target,
  BarChart3,
  Globe,
  Smartphone,
  X,
  ArrowRight,
  Check,
} from "lucide-react";
import {
  LanguageContext,
  serviceTranslations,
  ServiceId,
} from "../context/LanguageContext";

const SERVICE_ITEMS: { id: ServiceId; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "social", icon: Smartphone },
  { id: "ads", icon: Target },
  { id: "graphic", icon: Palette },
  { id: "video", icon: Video },
  { id: "web", icon: Globe },
  { id: "analytics", icon: BarChart3 },
];

interface Slide3Props {
  onInquireService: (serviceFormValue: string) => void;
}

export const Slide3 = ({ onInquireService }: Slide3Props) => {
  const { t, language } = useContext(LanguageContext);
  const [selectedId, setSelectedId] = useState<ServiceId | null>(null);

  useEffect(() => {
    if (!selectedId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedId]);

  const currentServices = serviceTranslations[language];
  const selectedItem = selectedId
    ? SERVICE_ITEMS.find((s) => s.id === selectedId) ?? null
    : null;
  const selectedCopy = selectedId ? currentServices[selectedId] : null;

  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-14">
        <div>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-[#D6001C] font-mono-web3 font-bold tracking-[0.35em] uppercase text-xs mb-4"
          >
            {t("services_label")}
          </motion.p>
          <motion.h2
            initial={{ y: 36, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter uppercase leading-[0.9]"
          >
            {t("services_title_1")}
            <br />
            <span className="text-zinc-500">{t("services_title_2")}</span>
          </motion.h2>
        </div>

        <p className="font-mono-web3 text-xs uppercase tracking-[0.2em] text-zinc-400">
          {t("services_hint")}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {SERVICE_ITEMS.map((item, i) => {
          const copy = currentServices[item.id];
          const Icon = item.icon;
          return (
            <motion.button
              type="button"
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => setSelectedId(item.id)}
              className="group text-left p-7 rounded-3xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-[#D6001C]/60 transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[210px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6001C]"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center group-hover:bg-[#D6001C] group-hover:border-[#D6001C] transition-colors">
                    <Icon className="w-5 h-5 text-[#D6001C] group-hover:text-white transition-colors" />
                  </div>
                  <span className="font-mono-web3 text-xs font-bold text-zinc-500 group-hover:text-zinc-300 transition-colors">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-display font-bold mb-2.5 tracking-tight uppercase flex items-center justify-between gap-2 text-white">
                  <span>{copy.title}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-zinc-500 group-hover:text-[#D6001C] group-hover:translate-x-1 transition-all" />
                </h3>

                <p className="text-sm text-zinc-400 leading-relaxed font-sans">
                  {copy.short}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedItem && selectedCopy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[250] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl"
            onClick={() => setSelectedId(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-zinc-950 border border-white/15 rounded-3xl p-6 sm:p-8 md:p-10 relative shadow-2xl max-h-[90dvh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label={t("btn_details")}
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 text-zinc-200" />
              </button>

              <div className="w-14 h-14 rounded-2xl bg-[#D6001C]/15 border border-[#D6001C]/30 flex items-center justify-center mb-6">
                <selectedItem.icon className="w-7 h-7 text-[#D6001C]" />
              </div>

              <h3
                id="service-modal-title"
                className="text-2xl sm:text-3xl font-display font-black mb-4 uppercase tracking-tight text-white pr-8"
              >
                {selectedCopy.title}
              </h3>

              <p className="text-zinc-300 mb-6 text-sm sm:text-base leading-relaxed font-sans">
                {selectedCopy.description}
              </p>

              <div className="mb-8">
                <p className="font-mono-web3 text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-bold mb-3">
                  {t("modal_includes")}
                </p>
                <ul className="space-y-2.5">
                  {selectedCopy.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex items-start gap-3 text-sm text-zinc-200"
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-[#D6001C]/15 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-[#D6001C]" />
                      </span>
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const formVal = selectedCopy.formValue;
                    setSelectedId(null);
                    onInquireService(formVal);
                  }}
                  className="flex-1 py-4 px-6 rounded-2xl bg-[#D6001C] hover:bg-[#b50018] text-white font-mono-web3 font-bold text-xs tracking-[0.16em] uppercase transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>{t("btn_inquire_service")}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="py-4 px-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 font-mono-web3 font-bold text-xs tracking-[0.16em] uppercase transition-colors cursor-pointer"
                >
                  {t("btn_details")}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
