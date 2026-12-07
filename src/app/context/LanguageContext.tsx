import { createContext } from "react";

export type Language = "BS" | "EN" | "DE";

export type ServiceId =
  | "social"
  | "ads"
  | "graphic"
  | "video"
  | "web"
  | "analytics";

export interface ServiceTranslation {
  title: string;
  short: string;
  description: string;
  deliverables: [string, string, string];
  formValue: string;
}

export const translations = {
  BS: {
    // Navigation
    nav_about: "O nama",
    nav_services: "Usluge",
    nav_production: "Produkcija",
    nav_design: "Dizajn",
    nav_web: "Web",
    nav_contact: "Kontakt",

    // Hero
    hero_subtitle: "BANJA LUKA • DIGITALNA AGENCIJA",
    hero_title_1: "KREATIVNA",
    hero_title_2: "AGENCIJA",
    hero_desc:
      "Social media, foto i video produkcija, grafički dizajn i web development za brendove koji žele vidljiv rast.",
    hero_cta_primary: "Zatraži ponudu",
    hero_cta_secondary: "Naše usluge",
    scroll_down: "Skrolujte za više",

    // About
    about_label: "KO SMO MI",
    about_title_1: "Digitalna",
    about_title_2: "Revolucija.",
    about_desc:
      "Mios Media je digitalna marketing agencija iz Banje Luke. Spajamo social-first strategiju, produkciju sadržaja, dizajn i web u jedan jasan sistem koji vašem brendu donosi pažnju i upite.",
    about_quote: "Gradimo brendove koje publika pamti.",
    about_pillar_1: "Strategija",
    about_pillar_2: "Produkcija",
    about_pillar_3: "Web & Dizajn",

    // Services
    services_label: "NAŠE EKSPERTIZE",
    services_title_1: "Digitalne",
    services_title_2: "Ekspertize.",
    services_hint: "Kliknite na uslugu za detalje",
    modal_includes: "Šta uključuje",
    btn_inquire_service: "Zatraži ponudu",
    btn_details: "Zatvori",

    // Production
    production_label: "VIZUELNI STORYTELLING",
    production_title_1: "FOTO & VIDEO",
    production_title_2: "PRODUKCIJA",
    prod_photography_title: "Fotografija",
    prod_photography_desc:
      "Profesionalna fotografija proizvoda, enterijera i brend kampanja prilagođena webu i mrežama.",
    prod_cinematography_title: "Video & Reels",
    prod_cinematography_desc:
      "Snimanje promotivnih spotova, kratkih formata za društvene mreže i korporativnih videa.",
    prod_post_production_title: "Post-produkcija",
    prod_post_production_desc:
      "Montaža, color grading i dizajn zvuka sa fokusom na zadržavanje pažnje.",

    // Design
    design_label: "BRANDING & IDENTITY",
    design_title_1: "GRAFIČKI",
    design_title_2: "DIZAJN",
    design_desc:
      "Kreiramo prepoznatljive vizuelne identitete i materijale koji jasno izdvajaju vaš brend od konkurencije.",
    design_logo_brand_title: "Logo & Brand",
    design_logo_brand_desc:
      "Logotipi, tipografija, palete boja i knjige grafičkih standarda.",
    design_ui_title: "UI / Digital",
    design_ui_desc:
      "Dizajn interfejsa za web stranice, aplikacije i digitalne kampanje.",
    design_packaging_title: "Ambalaža & Print",
    design_packaging_desc:
      "Dizajn ambalaže, vizit karti, kataloga i materijala spremnih za štampu.",
    design_badge: "Spremno za web i štampu",

    // Web Development
    web_label: "WEB DEVELOPMENT",
    web_title_1: "DIGITALNA",
    web_title_2: "PRISUTNOST",
    web_desc:
      "Od modernih landing stranica do kompletnih poslovnih sajtova, gradimo brza digitalna iskustva fokusirana na konverzije.",
    web_stack_title_1: "MODERNI",
    web_stack_title_2: "STACK",
    web_stack_desc:
      "React, Next.js i Tailwind za brzo učitavanje, čist kod i stabilan rad na svim uređajima.",
    web_stat_1_val: "Brzo",
    web_stat_1_lbl: "Performanse",
    web_stat_2_val: "100%",
    web_stat_2_lbl: "Responzivno",
    web_stat_3_val: "SEO",
    web_stat_3_lbl: "Struktura",
    web_mobile_first: "Mobile First dizajn",
    web_seo_title: "Tehnički SEO",
    web_seo_desc:
      "Čista struktura, brze stranice i meta podaci prilagođeni Google pretrazi.",
    web_hosting_title: "Održavanje & podrška",
    web_hosting_desc:
      "Pouzdan deployment, redovna ažuriranja i tehnička podrška nakon objave.",

    // Contact
    contact_label: "KONTAKT",
    contact_title_1: "Hajde da",
    contact_title_2: "rastemo.",
    contact_subtitle:
      "Pošaljite nam kratak opis projekta ili nas kontaktirajte direktno putem Vibera, WhatsAppa ili emaila.",
    contact_email_label: "Pišite nam",
    contact_phone_label: "Telefon / Viber / WhatsApp",
    contact_location_label: "Lokacija",
    contact_full_name: "Ime i prezime",
    contact_full_name_placeholder: "Vaše ime i prezime",
    contact_email: "Email adresa",
    contact_email_placeholder: "ime@firma.com",
    contact_phone: "Broj telefona",
    contact_phone_placeholder: "+387 66 000 000",
    contact_service: "Tražena usluga",
    contact_message: "Poruka",
    contact_message_placeholder: "Recite nam ukratko šta želite da postignete...",
    btn_inquiry: "Pošalji upit",
    contact_sending: "Slanje...",
    contact_success: "Poruka je uspješno poslana! Javit ćemo vam se uskoro.",
    contact_error: "Došlo je do greške pri slanju. Pokušajte ponovo ili nam pišite na Viber/WhatsApp.",
    contact_validation: "Molimo popunite ime, email i odaberite uslugu.",

    // Footer
    footer_rights: "SVA PRAVA ZADRŽANA",
  },
  EN: {
    // Navigation
    nav_about: "About",
    nav_services: "Services",
    nav_production: "Production",
    nav_design: "Design",
    nav_web: "Web",
    nav_contact: "Contact",

    // Hero
    hero_subtitle: "BANJA LUKA • DIGITAL AGENCY",
    hero_title_1: "CREATIVE",
    hero_title_2: "AGENCY",
    hero_desc:
      "Social media, photo & video production, graphic design, and web development for brands built to grow.",
    hero_cta_primary: "Start a Project",
    hero_cta_secondary: "Explore Services",
    scroll_down: "Scroll to explore",

    // About
    about_label: "WHO WE ARE",
    about_title_1: "Digital",
    about_title_2: "Revolution.",
    about_desc:
      "Mios Media is a digital marketing agency based in Banja Luka. We combine social-first strategy, content production, design, and web into one clear system that drives attention and leads.",
    about_quote: "We build brands audiences remember.",
    about_pillar_1: "Strategy",
    about_pillar_2: "Production",
    about_pillar_3: "Web & Design",

    // Services
    services_label: "OUR EXPERTISE",
    services_title_1: "Digital",
    services_title_2: "Expertise.",
    services_hint: "Select a service to see details",
    modal_includes: "What's included",
    btn_inquire_service: "Request a Quote",
    btn_details: "Close",

    // Production
    production_label: "VISUAL STORYTELLING",
    production_title_1: "PHOTO & VIDEO",
    production_title_2: "PRODUCTION",
    prod_photography_title: "Photography",
    prod_photography_desc:
      "Product, interior, and brand campaign photography crafted for web and social platforms.",
    prod_cinematography_title: "Video & Reels",
    prod_cinematography_desc:
      "Commercial shoots, short-form social video, and promotional brand films.",
    prod_post_production_title: "Post-Production",
    prod_post_production_desc:
      "Editing, color grading, and sound design built to hold viewer attention.",

    // Design
    design_label: "BRANDING & IDENTITY",
    design_title_1: "GRAPHIC",
    design_title_2: "DESIGN",
    design_desc:
      "We craft distinctive visual identities and assets that set your brand apart with clarity.",
    design_logo_brand_title: "Logo & Brand",
    design_logo_brand_desc:
      "Logos, typography, color systems, and complete brand guidelines.",
    design_ui_title: "UI / Digital",
    design_ui_desc:
      "Interface design for websites, web apps, and digital ad campaigns.",
    design_packaging_title: "Packaging & Print",
    design_packaging_desc:
      "Packaging, business stationery, catalogs, and print-ready collateral.",
    design_badge: "Print & Digital Ready",

    // Web Development
    web_label: "WEB DEVELOPMENT",
    web_title_1: "DIGITAL",
    web_title_2: "PRESENCE",
    web_desc:
      "From focused landing pages to full business websites, we build fast digital experiences designed to convert.",
    web_stack_title_1: "MODERN",
    web_stack_title_2: "STACK",
    web_stack_desc:
      "React, Next.js, and Tailwind for fast load times, clean code, and smooth performance.",
    web_stat_1_val: "Fast",
    web_stat_1_lbl: "Performance",
    web_stat_2_val: "100%",
    web_stat_2_lbl: "Responsive",
    web_stat_3_val: "SEO",
    web_stat_3_lbl: "Structure",
    web_mobile_first: "Mobile First Design",
    web_seo_title: "Technical SEO",
    web_seo_desc:
      "Clean semantics, fast loading, and structured metadata ready for search.",
    web_hosting_title: "Maintenance & Support",
    web_hosting_desc:
      "Reliable deployment, updates, and ongoing technical support after launch.",

    // Contact
    contact_label: "CONTACT",
    contact_title_1: "Let's",
    contact_title_2: "scale.",
    contact_subtitle:
      "Tell us briefly about your project or reach out directly via Viber, WhatsApp, or email.",
    contact_email_label: "Email Us",
    contact_phone_label: "Phone / Viber / WhatsApp",
    contact_location_label: "Location",
    contact_full_name: "Full Name",
    contact_full_name_placeholder: "Your full name",
    contact_email: "Email Address",
    contact_email_placeholder: "name@company.com",
    contact_phone: "Phone Number",
    contact_phone_placeholder: "+387 66 000 000",
    contact_service: "Service Needed",
    contact_message: "Message",
    contact_message_placeholder: "Tell us briefly about your goals and timeline...",
    btn_inquiry: "Send Inquiry",
    contact_sending: "Sending...",
    contact_success: "Message sent successfully! We will get back to you soon.",
    contact_error: "Something went wrong. Please try again or reach us on Viber/WhatsApp.",
    contact_validation: "Please fill in your name, email, and service.",

    // Footer
    footer_rights: "ALL RIGHTS RESERVED",
  },
  DE: {
    // Navigation
    nav_about: "Über uns",
    nav_services: "Leistungen",
    nav_production: "Produktion",
    nav_design: "Design",
    nav_web: "Web",
    nav_contact: "Kontakt",

    // Hero
    hero_subtitle: "BANJA LUKA • DIGITALAGENTUR",
    hero_title_1: "KREATIVE",
    hero_title_2: "AGENTUR",
    hero_desc:
      "Social Media, Foto- & Videoproduktion, Grafikdesign und Webentwicklung für Marken mit klarem Wachstumsziel.",
    hero_cta_primary: "Projekt anfragen",
    hero_cta_secondary: "Leistungen entdecken",
    scroll_down: "Scrollen zum Entdecken",

    // About
    about_label: "WER WIR SIND",
    about_title_1: "Digitale",
    about_title_2: "Revolution.",
    about_desc:
      "Mios Media ist eine Digitalagentur aus Banja Luka. Wir verbinden Social-First-Strategie, Content-Produktion, Design und Web zu einem klaren System für mehr Sichtbarkeit und Anfragen.",
    about_quote: "Wir bauen Marken, die im Gedächtnis bleiben.",
    about_pillar_1: "Strategie",
    about_pillar_2: "Produktion",
    about_pillar_3: "Web & Design",

    // Services
    services_label: "UNSERE EXPERTISE",
    services_title_1: "Digitale",
    services_title_2: "Expertise.",
    services_hint: "Leistung anklicken für Details",
    modal_includes: "Was enthalten ist",
    btn_inquire_service: "Angebot anfragen",
    btn_details: "Schließen",

    // Production
    production_label: "VISUELLES STORYTELLING",
    production_title_1: "FOTO & VIDEO",
    production_title_2: "PRODUKTION",
    prod_photography_title: "Fotografie",
    prod_photography_desc:
      "Produkt-, Interieur- und Kampagnenfotografie optimiert für Web und Social Media.",
    prod_cinematography_title: "Video & Reels",
    prod_cinematography_desc:
      "Werbespots, Kurzvideos für Social Media und professionelle Markenfilme.",
    prod_post_production_title: "Postproduktion",
    prod_post_production_desc:
      "Schnitt, Color Grading und Sounddesign mit Fokus auf hohe Aufmerksamkeit.",

    // Design
    design_label: "BRANDING & IDENTITÄT",
    design_title_1: "GRAFIK",
    design_title_2: "DESIGN",
    design_desc:
      "Wir gestalten unverwechselbare Markenauftritte und Designs, die Ihre Marke klar abheben.",
    design_logo_brand_title: "Logo & Marke",
    design_logo_brand_desc:
      "Logos, Typografie, Farbsysteme und vollständige Markenrichtlinien.",
    design_ui_title: "UI / Digital",
    design_ui_desc:
      "Interface-Design für Websites, Web-Apps und digitale Kampagnen.",
    design_packaging_title: "Verpackung & Print",
    design_packaging_desc:
      "Verpackungsdesign, Geschäftsausstattung, Kataloge und druckfertige Daten.",
    design_badge: "Print- & Web-ready",

    // Web Development
    web_label: "WEBENTWICKLUNG",
    web_title_1: "DIGITALE",
    web_title_2: "PRÄSENZ",
    web_desc:
      "Von fokussierten Landingpages bis zu kompletten Unternehmenswebsites entwickeln wir schnelle, konversionsstarke Lösungen.",
    web_stack_title_1: "MODERNER",
    web_stack_title_2: "STACK",
    web_stack_desc:
      "React, Next.js und Tailwind für kurze Ladezeiten, sauberen Code und stabile Performance.",
    web_stat_1_val: "Schnell",
    web_stat_1_lbl: "Performance",
    web_stat_2_val: "100%",
    web_stat_2_lbl: "Responsiv",
    web_stat_3_val: "SEO",
    web_stat_3_lbl: "Struktur",
    web_mobile_first: "Mobile-First-Design",
    web_seo_title: "Technisches SEO",
    web_seo_desc:
      "Saubere Struktur, schnelle Ladezeiten und optimierte Metadaten für Google.",
    web_hosting_title: "Wartung & Support",
    web_hosting_desc:
      "Zuverlässiges Deployment, Updates und technischer Support nach dem Launch.",

    // Contact
    contact_label: "KONTAKT",
    contact_title_1: "Lass uns",
    contact_title_2: "wachsen.",
    contact_subtitle:
      "Beschreiben Sie uns kurz Ihr Projekt oder schreiben Sie uns direkt per Viber, WhatsApp oder E-Mail.",
    contact_email_label: "E-Mail",
    contact_phone_label: "Telefon / Viber / WhatsApp",
    contact_location_label: "Standort",
    contact_full_name: "Vollständiger Name",
    contact_full_name_placeholder: "Ihr Vor- und Nachname",
    contact_email: "E-Mail-Adresse",
    contact_email_placeholder: "name@firma.de",
    contact_phone: "Telefonnummer",
    contact_phone_placeholder: "+387 66 000 000",
    contact_service: "Gewünschte Leistung",
    contact_message: "Nachricht",
    contact_message_placeholder: "Erzählen Sie uns kurz von Ihrem Projekt...",
    btn_inquiry: "Anfrage senden",
    contact_sending: "Wird gesendet...",
    contact_success: "Nachricht erfolgreich gesendet! Wir melden uns in Kürze.",
    contact_error: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut oder schreiben Sie uns auf Viber/WhatsApp.",
    contact_validation: "Bitte füllen Sie Name, E-Mail und Leistung aus.",

    // Footer
    footer_rights: "ALLE RECHTE VORBEHALTEN",
  },
} as const;

export type TranslationKey = keyof typeof translations.BS;

export const serviceTranslations: Record<Language, Record<ServiceId, ServiceTranslation>> = {
  BS: {
    social: {
      title: "Social Content",
      short: "Mjesečno vođenje profila, planiranje sadržaja i komunikacija sa publikom.",
      description:
        "Preuzimamo kompletno vođenje vaših društvenih mreža — od strategije i plana objava do dizajna, copywritinga i svakodnevne komunikacije sa pratiocima.",
      deliverables: [
        "Mjesečni kalendar objava i kreativa",
        "Copywriting i community management",
        "Mjesečni izvještaj i optimizacija",
      ],
      formValue: "Social Media Management",
    },
    ads: {
      title: "Ads Strategija",
      short: "Meta i Google kampanje usmjerene na konkretne upite i prodaju.",
      description:
        "Postavljamo, testiramo i optimizujemo plaćene kampanje sa jasnim ciljem — da vaš budžet donese mjerljive rezultate, upite i kupce.",
      deliverables: [
        "Meta Ads & Google Ads postavljanje",
        "A/B testiranje kreativa i publika",
        "Praćenje konverzija i skaliranje",
      ],
      formValue: "Ads Strategy & Performance",
    },
    graphic: {
      title: "Grafički Dizajn",
      short: "Vizuelni identiteti, logotipi, kampanje i priprema za štampu.",
      description:
        "Dizajniramo dosljedan vizuelni jezik koji čini vaš brend prepoznatljivim na mrežama, webu i u štampanim materijalima.",
      deliverables: [
        "Logo dizajn i knjiga standarda",
        "Vizuali za društvene mreže i oglase",
        "Ambalaža, katalozi i print priprema",
      ],
      formValue: "Graphic Design & Branding",
    },
    video: {
      title: "Foto & Video",
      short: "Reels, promotivni spotovi i profesionalna fotografija za brendove.",
      description:
        "Produciramo dinamičan foto i video sadržaj koji zaustavlja skrol i jasno prikazuje kvalitet vašeg proizvoda ili usluge.",
      deliverables: [
        "Snimanje Reels i promotivnih videa",
        "Fotografisanje proizvoda i lokacija",
        "Montaža, color grading i zvuk",
      ],
      formValue: "Video & Photo Production",
    },
    web: {
      title: "Web Development",
      short: "Brzi, responzivni sajtovi i landing stranice napravljene da konvertuju.",
      description:
        "Razvijamo moderne web stranice prilagođene mobilnim uređajima i Google pretrazi, sa jasnom strukturom koja posjetioce pretvara u klijente.",
      deliverables: [
        "Landing stranice i poslovni sajtovi",
        "Mobile-first dizajn i brze performanse",
        "Tehnički SEO i kontakt integracije",
      ],
      formValue: "Web Development",
    },
    analytics: {
      title: "Analitika & Rast",
      short: "Mjerenje rezultata, audit nastupa i jasan plan za naredni korak.",
      description:
        "Povezujemo podatke sa vaših kampanja i web stranice kako biste u svakom trenutku znali šta radi, a gdje gubite potencijalne klijente.",
      deliverables: [
        "Postavljanje GA4, Pixela i konverzija",
        "Audit postojećeg digitalnog nastupa",
        "Akcioni plan i mjesečno izvještavanje",
      ],
      formValue: "Analytics & Growth Strategy",
    },
  },
  EN: {
    social: {
      title: "Social Content",
      short: "Monthly channel management, content planning, and community care.",
      description:
        "We handle your social presence end to end — from content strategy and monthly calendars to design, copywriting, and community management.",
      deliverables: [
        "Monthly content calendar & creatives",
        "Copywriting & community management",
        "Monthly reporting & optimization",
      ],
      formValue: "Social Media Management",
    },
    ads: {
      title: "Ads Strategy",
      short: "Meta and Google campaigns focused on qualified leads and sales.",
      description:
        "We structure, test, and optimize paid media campaigns so your budget turns into measurable inquiries and customers.",
      deliverables: [
        "Meta Ads & Google Ads setup",
        "Creative & audience A/B testing",
        "Conversion tracking & scaling",
      ],
      formValue: "Ads Strategy & Performance",
    },
    graphic: {
      title: "Graphic Design",
      short: "Brand identities, logos, campaign visuals, and print collateral.",
      description:
        "We build a cohesive visual system that makes your brand instantly recognizable across digital channels and print.",
      deliverables: [
        "Logo design & brand guidelines",
        "Social media & campaign visuals",
        "Packaging, catalogs & print-ready files",
      ],
      formValue: "Graphic Design & Branding",
    },
    video: {
      title: "Photo & Video",
      short: "Reels, promo films, and commercial photography for modern brands.",
      description:
        "We produce sharp photo and video content designed to stop the scroll and showcase the real quality of your product or service.",
      deliverables: [
        "Reels & promotional video shoots",
        "Product, interior & brand photography",
        "Editing, color grading & sound",
      ],
      formValue: "Video & Photo Production",
    },
    web: {
      title: "Web Development",
      short: "Fast, responsive websites and landing pages engineered to convert.",
      description:
        "We build modern websites tailored for mobile visitors and search engines, structured to turn traffic into inquiries.",
      deliverables: [
        "Landing pages & business websites",
        "Mobile-first UI & fast load times",
        "Technical SEO & lead capture setup",
      ],
      formValue: "Web Development",
    },
    analytics: {
      title: "Analytics & Growth",
      short: "Conversion tracking, digital audits, and data-backed next steps.",
      description:
        "We connect your website and ad data so you clearly see what drives inquiries and where opportunities are being missed.",
      deliverables: [
        "GA4, Pixel & conversion tracking",
        "Full digital presence audit",
        "Actionable roadmap & monthly reports",
      ],
      formValue: "Analytics & Growth Strategy",
    },
  },
  DE: {
    social: {
      title: "Social Content",
      short: "Laufende Kanalbetreuung, Content-Planung und Community-Management.",
      description:
        "Wir übernehmen Ihren Social-Media-Auftritt ganzheitlich — von Strategie und Redaktionsplan bis zu Design, Texten und Community-Betreuung.",
      deliverables: [
        "Monatlicher Redaktionsplan & Creatives",
        "Copywriting & Community-Management",
        "Monatliches Reporting & Optimierung",
      ],
      formValue: "Social Media Management",
    },
    ads: {
      title: "Ads-Strategie",
      short: "Meta- und Google-Kampagnen mit Fokus auf qualifizierte Anfragen.",
      description:
        "Wir strukturieren, testen und optimieren bezahlte Kampagnen, damit Ihr Werbebudget messbare Anfragen und Verkäufe erzielt.",
      deliverables: [
        "Meta Ads & Google Ads Einrichtung",
        "A/B-Tests für Creatives & Zielgruppen",
        "Conversion-Tracking & Skalierung",
      ],
      formValue: "Ads Strategy & Performance",
    },
    graphic: {
      title: "Grafikdesign",
      short: "Markenidentitäten, Logos, Kampagnendesign und Druckvorstufe.",
      description:
        "Wir entwickeln eine klare visuelle Identität, die Ihre Marke online wie gedruckt unverwechselbar macht.",
      deliverables: [
        "Logo-Design & Markenrichtlinien",
        "Social-Media- & Kampagnengrafiken",
        "Verpackung, Kataloge & Druckdaten",
      ],
      formValue: "Graphic Design & Branding",
    },
    video: {
      title: "Foto & Video",
      short: "Reels, Werbespots und Markenfotografie mit starker Wirkung.",
      description:
        "Wir produzieren Foto- und Videoinhalte, die im Feed sofort auffallen und die Qualität Ihres Angebots überzeugend zeigen.",
      deliverables: [
        "Reels & Werbevideos",
        "Produkt-, Interieur- & Markenfotografie",
        "Schnitt, Color Grading & Sounddesign",
      ],
      formValue: "Video & Photo Production",
    },
    web: {
      title: "Webentwicklung",
      short: "Schnelle, responsive Websites und Landingpages mit Konversionsfokus.",
      description:
        "Wir entwickeln moderne Websites für mobile Nutzer und Suchmaschinen — klar strukturiert für mehr Kundenanfragen.",
      deliverables: [
        "Landingpages & Unternehmenswebsites",
        "Mobile-First-UI & schnelle Ladezeiten",
        "Technisches SEO & Kontakt-Integration",
      ],
      formValue: "Web Development",
    },
    analytics: {
      title: "Analytik & Wachstum",
      short: "Sauberes Tracking, Digital-Audit und klare nächste Schritte.",
      description:
        "Wir verbinden Website- und Kampagnendaten, damit Sie jederzeit sehen, welche Maßnahmen wirklich Anfragen bringen.",
      deliverables: [
        "GA4-, Pixel- & Conversion-Tracking",
        "Audit des bestehenden Digitalauftritts",
        "Maßnahmenplan & monatliche Auswertung",
      ],
      formValue: "Analytics & Growth Strategy",
    },
  },
};

export interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

export const LanguageContext = createContext<LanguageContextValue>({
  language: "BS",
  setLanguage: () => {},
  t: (key) => key,
});
