import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Menu, X as CloseIcon, ArrowUpRight } from "lucide-react";
import { Slide1 } from "./components/Slide1";
import { Slide2 } from "./components/Slide2";
import { Slide3 } from "./components/Slide3";
import { Slide5 } from "./components/Slide5";
import { Slide6 } from "./components/Slide6";
import { Slide7 } from "./components/Slide7";
import { Slide8 } from "./components/Slide8";
import { SocialSidebar } from "./components/SocialSidebar";
import { SocialLinksRow } from "./components/SocialLinks";
import {
  LanguageContext,
  translations,
  Language,
  TranslationKey,
} from "./context/LanguageContext";
import { CONTACT_INFO } from "./config/contact";
import logo from "../assets/mios-logo.png";

const SECTION_IDS = [
  "hero",
  "about",
  "services",
  "production",
  "design",
  "web",
  "contact",
] as const;

type SectionId = (typeof SECTION_IDS)[number];

const NAV_ITEMS: { key: TranslationKey; sectionId: SectionId; index: number }[] = [
  { key: "nav_about", sectionId: "about", index: 1 },
  { key: "nav_services", sectionId: "services", index: 2 },
  { key: "nav_production", sectionId: "production", index: 3 },
  { key: "nav_design", sectionId: "design", index: 4 },
  { key: "nav_web", sectionId: "web", index: 5 },
];

const LANG_HTML_MAP: Record<Language, string> = {
  BS: "bs",
  EN: "en",
  DE: "de",
};

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem("mios_lang");
    if (saved === "BS" || saved === "EN" || saved === "DE") {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return "BS";
}

export default function App() {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);
  const [activeSlide, setActiveSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("Social Media Management");

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem("mios_lang", lang);
    } catch {
      // ignore storage errors
    }
  }, []);

  const t = useCallback(
    (key: TranslationKey) => translations[language][key] ?? key,
    [language]
  );

  useEffect(() => {
    document.documentElement.lang = LANG_HTML_MAP[language];
  }, [language]);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    ) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          const idx = SECTION_IDS.indexOf(visible[0].target.id as SectionId);
          if (idx !== -1) {
            setActiveSlide(idx);
          }
        }
      },
      {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const scrollToSection = useCallback((sectionId: SectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMobileMenuOpen(false);
  }, []);

  const handleSelectServiceForContact = useCallback(
    (serviceFormValue: string) => {
      setSelectedService(serviceFormValue);
      scrollToSection("contact");
    },
    [scrollToSection]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      <div className="relative min-h-screen w-full bg-black text-white font-sans selection:bg-[#D6001C]/35">
        {/* Ambient background glow */}
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
        >
          <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-[#D6001C]/[0.09] blur-[140px]" />
          <div className="absolute bottom-0 right-0 w-[460px] h-[460px] rounded-full bg-zinc-800/20 blur-[140px]" />
        </div>

        {/* Floating Navbar */}
        <header className="fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-[200] w-[94%] max-w-7xl">
          <nav
            aria-label="Main navigation"
            className="bg-black/75 backdrop-blur-2xl border border-white/10 rounded-full px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex justify-between items-center shadow-[0_8px_40px_rgba(0,0,0,0.65)]"
          >
            <div className="flex items-center gap-6 lg:gap-12">
              <button
                type="button"
                onClick={() => scrollToSection("hero")}
                className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6001C] rounded-md"
                aria-label="Mios Media Home"
              >
                <motion.img
                  whileHover={{ scale: 1.04 }}
                  src={logo}
                  alt="Mios Media"
                  className="h-5 sm:h-6 md:h-7 w-auto object-contain"
                  loading="eager"
                />
              </button>

              <div className="hidden lg:flex items-center gap-7 font-mono-web3 text-[11px] uppercase font-bold tracking-[0.2em] text-zinc-400">
                {NAV_ITEMS.map(({ key, sectionId, index }) => {
                  const isActive = activeSlide === index;
                  return (
                    <button
                      type="button"
                      key={key}
                      onClick={() => scrollToSection(sectionId)}
                      className={`uppercase transition-colors duration-300 relative py-1.5 cursor-pointer hover:text-white ${
                        isActive ? "text-white" : ""
                      }`}
                    >
                      {t(key)}
                      {isActive && (
                        <motion.span
                          layoutId="nav-dot"
                          className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#D6001C] rounded-full"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-4">
              <div
                className="flex bg-white/5 rounded-full p-0.5 border border-white/10"
                role="group"
                aria-label="Language selector"
              >
                {(["BS", "EN", "DE"] as Language[]).map((l) => (
                  <button
                    type="button"
                    key={l}
                    onClick={() => setLanguage(l)}
                    aria-pressed={language === l}
                    className={`px-2.5 sm:px-3 py-1 rounded-full text-[10px] font-mono-web3 font-bold tracking-wider transition-all cursor-pointer ${
                      language === l
                        ? "bg-white text-black shadow-sm"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="hidden lg:inline-flex items-center gap-1.5 bg-[#D6001C] hover:bg-[#b50018] text-white font-mono-web3 text-[11px] font-bold uppercase tracking-[0.15em] px-5 py-2.5 rounded-full transition-colors cursor-pointer"
              >
                <span>{t("nav_contact")}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="lg:hidden w-9 h-9 rounded-full bg-white/5 flex items-center justify-center border border-white/10 active:bg-white/15 transition-colors cursor-pointer"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <CloseIcon className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>
            </div>
          </nav>
        </header>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[190] bg-black/95 backdrop-blur-2xl lg:hidden flex flex-col items-center justify-center p-8"
            >
              <nav className="flex flex-col gap-5 text-center w-full max-w-xs">
                {[...NAV_ITEMS, { key: "nav_contact" as TranslationKey, sectionId: "contact" as SectionId, index: 6 }].map(
                  ({ key, sectionId, index }) => (
                    <button
                      type="button"
                      key={key}
                      onClick={() => scrollToSection(sectionId)}
                      className={`text-3xl sm:text-4xl font-display font-black uppercase tracking-tight transition-colors py-1.5 cursor-pointer ${
                        activeSlide === index
                          ? "text-[#D6001C]"
                          : "text-white hover:text-[#D6001C]"
                      }`}
                    >
                      {t(key)}
                    </button>
                  )
                )}
              </nav>

              <a
                href={CONTACT_INFO.phoneHref}
                className="mt-8 font-mono-web3 text-sm tracking-widest text-zinc-300 hover:text-white transition-colors"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>

              <SocialLinksRow
                className="mt-6 flex gap-7 justify-center"
                iconClassName="w-6 h-6 text-zinc-300 transition-colors duration-300"
                onLinkClick={() => setMobileMenuOpen(false)}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Sections */}
        <main className="relative z-10">
          <section
            id="hero"
            className="min-h-[100dvh] w-full flex items-center justify-center pt-24 pb-12"
          >
            <Slide1
              onStartProject={() => scrollToSection("contact")}
              onExploreServices={() => scrollToSection("services")}
              onScrollNext={() => scrollToSection("about")}
            />
          </section>

          <section
            id="about"
            className="min-h-[100dvh] w-full flex items-center py-20 lg:py-24 border-t border-white/[0.04]"
          >
            <Slide2 />
          </section>

          <section
            id="services"
            className="min-h-[100dvh] w-full flex items-center py-20 lg:py-24 border-t border-white/[0.04]"
          >
            <Slide3 onInquireService={handleSelectServiceForContact} />
          </section>

          <section
            id="production"
            className="min-h-[100dvh] w-full flex items-center py-20 lg:py-24 border-t border-white/[0.04]"
          >
            <Slide5 />
          </section>

          <section
            id="design"
            className="min-h-[100dvh] w-full flex items-center py-20 lg:py-24 border-t border-white/[0.04]"
          >
            <Slide6 />
          </section>

          <section
            id="web"
            className="min-h-[100dvh] w-full flex items-center py-20 lg:py-24 border-t border-white/[0.04]"
          >
            <Slide7 />
          </section>

          <section
            id="contact"
            className="min-h-[100dvh] w-full flex items-center pt-20 pb-12 lg:pt-24 lg:pb-14 border-t border-white/[0.04]"
          >
            <Slide8 selectedService={selectedService} />
          </section>
        </main>

        <SocialSidebar />

        {/* Section Progress Tracker (Desktop) */}
        <aside
          aria-label="Section progress"
          className="fixed bottom-10 right-6 xl:right-10 z-[100] hidden md:flex flex-col items-center gap-3"
        >
          {SECTION_IDS.map((sectionId, i) => (
            <button
              type="button"
              key={sectionId}
              onClick={() => scrollToSection(sectionId)}
              aria-label={`Section 0${i + 1}`}
              aria-current={activeSlide === i ? "true" : undefined}
              className="group relative flex items-center py-0.5 px-1 cursor-pointer focus:outline-none"
            >
              <span
                className={`absolute right-6 font-mono-web3 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 opacity-0 group-hover:opacity-100 ${
                  activeSlide === i ? "text-[#D6001C]" : "text-zinc-300"
                }`}
              >
                0{i + 1}
              </span>
              <span
                className={`block w-1 rounded-full transition-all duration-500 ${
                  activeSlide === i
                    ? "h-9 bg-[#D6001C]"
                    : "h-2 bg-zinc-700 group-hover:bg-zinc-400"
                }`}
              />
            </button>
          ))}
        </aside>

        <SpeedInsights />
      </div>
    </LanguageContext.Provider>
  );
}
