import React, { useContext, useState, useEffect } from "react";
import { motion } from "motion/react";
import { Mail, MapPin, Phone, Send, CheckCircle2, AlertCircle } from "lucide-react";
import {
  LanguageContext,
  serviceTranslations,
  ServiceId,
} from "../context/LanguageContext";
import { SocialLinksRow } from "./SocialLinks";
import { CONTACT_INFO } from "../config/contact";

const SERVICE_ORDER: ServiceId[] = [
  "social",
  "ads",
  "graphic",
  "video",
  "web",
  "analytics",
];

interface Slide8Props {
  selectedService?: string;
}

export const Slide8 = ({ selectedService }: Slide8Props) => {
  const { t, language } = useContext(LanguageContext);
  const [fullName, setFullName] = useState("");
  const [service, setService] = useState(
    selectedService || "Social Media Management"
  );
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const serviceOptions = SERVICE_ORDER.map((id) => ({
    id,
    label: serviceTranslations[language][id].title,
    value: serviceTranslations[language][id].formValue,
  }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim() || !email.trim() || !service.trim()) {
      setStatus("error");
      setErrorMessage(t("contact_validation"));
      return;
    }

    setStatus("loading");
    setErrorMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service: service.trim(),
          message: message.trim(),
          language,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setStatus("success");
      setFullName("");
      setService("Social Media Management");
      setMessage("");
      setEmail("");
      setPhone("");
    } catch (error) {
      console.error("Failed to send email", error);
      setStatus("error");
      setErrorMessage(t("contact_error"));
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 min-w-0">
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-[#D6001C] font-mono-web3 font-bold tracking-[0.35em] mb-4 uppercase text-xs"
          >
            {t("contact_label")}
          </motion.p>
          <motion.h2
            initial={{ y: 36, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            className="font-display text-3xl sm:text-5xl xl:text-[3.1rem] font-black tracking-tighter uppercase leading-[0.95] mb-6"
          >
            {t("contact_title_1")}
            <br />
            <span className="text-[#D6001C]">{t("contact_title_2")}</span>
          </motion.h2>

          <p className="text-zinc-300 text-base leading-relaxed mb-10 max-w-md">
            {t("contact_subtitle")}
          </p>

          <div className="space-y-6">
            <a
              href={CONTACT_INFO.phoneHref}
              className="flex items-center gap-5 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center border border-white/10 group-hover:border-[#D6001C] transition-colors shrink-0">
                <Phone className="w-5 h-5 text-zinc-400 group-hover:text-[#D6001C] transition-colors" />
              </div>
              <div>
                <p className="text-zinc-400 text-[10px] font-mono-web3 uppercase tracking-[0.2em] mb-0.5">
                  {t("contact_phone_label")}
                </p>
                <p className="text-lg sm:text-xl font-display font-bold tracking-tight text-white group-hover:text-[#D6001C] transition-colors">
                  {CONTACT_INFO.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex items-center gap-5 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center border border-white/10 group-hover:border-[#D6001C] transition-colors shrink-0">
                <Mail className="w-5 h-5 text-zinc-400 group-hover:text-[#D6001C] transition-colors" />
              </div>
              <div>
                <p className="text-zinc-400 text-[10px] font-mono-web3 uppercase tracking-[0.2em] mb-0.5">
                  {t("contact_email_label")}
                </p>
                <p className="text-lg sm:text-xl font-display font-bold tracking-tight text-white group-hover:text-[#D6001C] transition-colors break-all">
                  {CONTACT_INFO.email}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center border border-white/10 shrink-0">
                <MapPin className="w-5 h-5 text-zinc-400" />
              </div>
              <div>
                <p className="text-zinc-400 text-[10px] font-mono-web3 uppercase tracking-[0.2em] mb-0.5">
                  {t("contact_location_label")}
                </p>
                <p className="text-lg sm:text-xl font-display font-bold tracking-tight text-white">
                  {CONTACT_INFO.location}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <SocialLinksRow
              className="flex flex-wrap items-center gap-3"
              variant="pill"
            />
          </div>
        </div>

        <div className="lg:col-span-7 bg-white/[0.03] border border-white/10 rounded-[2rem] p-6 sm:p-8 lg:p-10">
          <form className="space-y-5" onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="contact-full-name"
                  className="block text-[11px] font-mono-web3 uppercase tracking-[0.18em] text-zinc-300 ml-1"
                >
                  {t("contact_full_name")} *
                </label>
                <input
                  id="contact-full-name"
                  type="text"
                  autoComplete="name"
                  placeholder={t("contact_full_name_placeholder")}
                  className="w-full bg-zinc-900/90 border border-white/10 rounded-2xl px-5 py-3.5 font-sans text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D6001C] transition-colors"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-mono-web3 uppercase tracking-[0.18em] text-zinc-300 ml-1"
                >
                  {t("contact_email")} *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder={t("contact_email_placeholder")}
                  className="w-full bg-zinc-900/90 border border-white/10 rounded-2xl px-5 py-3.5 font-sans text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D6001C] transition-colors"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="contact-phone"
                  className="block text-[11px] font-mono-web3 uppercase tracking-[0.18em] text-zinc-300 ml-1"
                >
                  {t("contact_phone")}
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder={t("contact_phone_placeholder")}
                  className="w-full bg-zinc-900/90 border border-white/10 rounded-2xl px-5 py-3.5 font-sans text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D6001C] transition-colors"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-service"
                  className="block text-[11px] font-mono-web3 uppercase tracking-[0.18em] text-zinc-300 ml-1"
                >
                  {t("contact_service")} *
                </label>
                <select
                  id="contact-service"
                  className="w-full bg-zinc-900/90 border border-white/10 rounded-2xl px-5 py-3.5 font-sans text-sm text-white focus:outline-none focus:border-[#D6001C] transition-colors"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  required
                >
                  {serviceOptions.map((opt) => (
                    <option key={opt.id} value={opt.value} className="bg-zinc-900 text-white">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-message"
                className="block text-[11px] font-mono-web3 uppercase tracking-[0.18em] text-zinc-300 ml-1"
              >
                {t("contact_message")}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder={t("contact_message_placeholder")}
                className="w-full bg-zinc-900/90 border border-white/10 rounded-2xl px-5 py-3.5 font-sans text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D6001C] transition-colors resize-none"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {status === "success" && (
              <div
                role="status"
                className="flex items-center gap-2.5 text-sm text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl px-4 py-3 font-sans"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{t("contact_success")}</span>
              </div>
            )}

            {status === "error" && (
              <div
                role="alert"
                className="flex items-center gap-2.5 text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-2xl px-4 py-3 font-sans"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[#D6001C] hover:bg-[#b50018] py-4 rounded-2xl flex items-center justify-center gap-3 transition-colors group disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              disabled={status === "loading"}
            >
              <span className="font-mono-web3 font-bold text-xs uppercase tracking-[0.2em] text-white">
                {status === "loading" ? t("contact_sending") : t("btn_inquiry")}
              </span>
              <Send className="w-4 h-4 text-white group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </form>
        </div>
      </div>

      <footer className="mt-16 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-white/10 pt-8">
        <p className="text-zinc-400 text-[11px] font-mono-web3 uppercase tracking-[0.18em] text-center sm:text-left">
          © {new Date().getFullYear()} MIOS MEDIA • {t("footer_rights")}
        </p>
        <p className="text-zinc-500 text-[11px] font-mono-web3 uppercase tracking-[0.18em]">
          {CONTACT_INFO.location}
        </p>
      </footer>
    </div>
  );
};
