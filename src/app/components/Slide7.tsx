import React, { useContext } from "react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Code, Globe, Search, Server, Smartphone } from "lucide-react";
import { LanguageContext } from "../context/LanguageContext";

export const Slide7 = () => {
  const { t } = useContext(LanguageContext);

  const highlights = [
    { label: t("web_stat_1_lbl"), value: t("web_stat_1_val") },
    { label: t("web_stat_2_lbl"), value: t("web_stat_2_val") },
    { label: t("web_stat_3_lbl"), value: t("web_stat_3_val") },
  ];

  const features = [
    {
      icon: Search,
      title: t("web_seo_title"),
      desc: t("web_seo_desc"),
    },
    {
      icon: Server,
      title: t("web_hosting_title"),
      desc: t("web_hosting_desc"),
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        <div className="lg:col-span-7 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:min-h-[480px]">
          <div className="sm:row-span-2 min-w-0 rounded-[2rem] overflow-hidden border border-white/10 bg-zinc-900/60 p-7 sm:p-8 flex flex-col justify-between group min-h-[340px]">
            <div className="space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-zinc-800 flex items-center justify-center border border-white/10 group-hover:bg-[#D6001C] group-hover:border-[#D6001C] transition-colors duration-300">
                <Code className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl xl:text-2xl font-display font-black uppercase tracking-tight leading-[1.1]">
                {t("web_stack_title_1")}
                <br />
                <span className="text-[#D6001C]">{t("web_stack_title_2")}</span>
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed">
                {t("web_stack_desc")}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10 mt-8">
              {highlights.map((item) => (
                <div key={item.label}>
                  <p className="text-[#D6001C] font-mono-web3 font-black text-base sm:text-lg">
                    {item.value}
                  </p>
                  <p className="text-zinc-400 font-mono-web3 text-[10px] uppercase tracking-wider mt-0.5">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] overflow-hidden border border-white/10 relative h-[220px] sm:h-auto bg-zinc-950">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800"
              alt={t("web_label")}
              className="w-full h-full object-cover grayscale brightness-65 hover:grayscale-0 hover:brightness-90 transition-all duration-700"
            />
            <div className="absolute top-6 left-6 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center border border-white/15">
              <Globe className="w-5 h-5 text-[#D6001C]" />
            </div>
          </div>

          <div className="rounded-[2rem] overflow-hidden border border-white/10 bg-zinc-900/80 p-8 flex items-center justify-center group min-h-[180px]">
            <div className="text-center space-y-3">
              <Smartphone className="w-9 h-9 text-zinc-400 mx-auto group-hover:text-[#D6001C] transition-colors" />
              <p className="font-mono-web3 text-xs uppercase font-bold text-zinc-300 tracking-[0.2em]">
                {t("web_mobile_first")}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0">
          <motion.p
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-[#D6001C] font-mono-web3 font-bold tracking-[0.35em] mb-4 uppercase text-xs"
          >
            {t("web_label")}
          </motion.p>
          <motion.h2
            initial={{ y: 36, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            className="font-display text-3xl sm:text-4xl xl:text-[2.75rem] font-black tracking-tighter uppercase leading-[0.95] mb-6"
          >
            {t("web_title_1")}
            <br />
            <span className="text-zinc-500">{t("web_title_2")}</span>
          </motion.h2>
          <p className="text-zinc-300 text-base sm:text-lg font-sans mb-8 leading-relaxed">
            {t("web_desc")}
          </p>

          <div className="space-y-5">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-4 items-start p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#D6001C]/40 transition-colors group"
                >
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-zinc-900 flex items-center justify-center border border-white/10 group-hover:border-[#D6001C] transition-colors">
                    <Icon className="w-4 h-4 text-[#D6001C]" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold uppercase text-sm tracking-tight text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
