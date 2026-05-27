"use client";
import { createContext, useContext, useState, useCallback } from "react";

const translations = {
  en: {
    // Nav
    navFeatures: "Features",
    navTools: "Supported Tools",
    navDashboard: "Dashboard",

    // Hero
    heroHeading: "ONE ENDPOINT FOR ALL AI PROVIDERS",
    heroSub: "Smart routing, token savings, 40+ providers. Zero hassle.",
    heroCta: "Get Started",

    // Features
    featuresTitle: "FEATURES",
    featuresSubtitle: "Engineered for performance.",
    smartRouting: "Smart Routing",
    smartRoutingDesc: "Automatically selects the optimal provider based on latency, cost, and availability.",
    tokenSaver: "Token Saver (RTK)",
    tokenSaverDesc: "Real-time token counting and cost estimation before each request is sent.",
    tierFallback: "3-Tier Fallback",
    tierFallbackDesc: "Three levels of failover ensure your requests always reach a working provider.",
    providers: "40+ Providers",
    providersDesc: "OpenAI, Anthropic, Gemini, Mistral, Groq, and dozens more — one config.",
    analytics: "Usage Analytics",
    analyticsDesc: "Detailed dashboards for tracking spend, latency, and token consumption.",
    cloudSync: "Cloud Sync",
    cloudSyncDesc: "Sync configurations and API keys across all your machines instantly.",

    // Supported Tools
    toolsTitle: "SUPPORTED TOOLS",
    toolsSubtitle: "Works with your existing workflow.",

    // Footer
    footerTagline: "One endpoint. Every provider.",
    footerCopyright: "© 2026 ceomolt",
  },
  id: {
    // Nav
    navFeatures: "Fitur",
    navTools: "Tools Didukung",
    navDashboard: "Dashboard",

    // Hero
    heroHeading: "SATU ENDPOINT UNTUK SEMUA PROVIDER AI",
    heroSub: "Routing cerdas, hemat token, 40+ provider. Tanpa ribet.",
    heroCta: "Mulai",

    // Features
    featuresTitle: "FITUR",
    featuresSubtitle: "Dibangun untuk performa.",
    smartRouting: "Smart Routing",
    smartRoutingDesc: "Otomatis memilih provider optimal berdasarkan latensi, biaya, dan ketersediaan.",
    tokenSaver: "Token Saver (RTK)",
    tokenSaverDesc: "Perhitungan token real-time dan estimasi biaya sebelum request dikirim.",
    tierFallback: "3-Tier Fallback",
    tierFallbackDesc: "Tiga level failover memastikan request Anda selalu sampai ke provider yang aktif.",
    providers: "40+ Provider",
    providersDesc: "OpenAI, Anthropic, Gemini, Mistral, Groq, dan puluhan lainnya — satu konfigurasi.",
    analytics: "Analitik Penggunaan",
    analyticsDesc: "Dashboard detail untuk melacak pengeluaran, latensi, dan konsumsi token.",
    cloudSync: "Cloud Sync",
    cloudSyncDesc: "Sinkronisasi konfigurasi dan API key ke semua perangkat Anda secara instan.",

    // Supported Tools
    toolsTitle: "TOOLS DIDUKUNG",
    toolsSubtitle: "Bekerja dengan workflow Anda yang sudah ada.",

    // Footer
    footerTagline: "Satu endpoint. Semua provider.",
    footerCopyright: "© 2026 ceomolt",
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "en" ? "id" : "en"));
  }, []);

  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
