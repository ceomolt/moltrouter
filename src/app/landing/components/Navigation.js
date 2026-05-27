"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "./LanguageContext";

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();
  const { lang, toggleLang, t } = useLanguage();

  return (
    <nav
      className="fixed top-0 z-50 w-full backdrop-blur-md"
      style={{
        backgroundColor: "rgba(10, 10, 10, 0.92)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          className="flex items-center gap-2 cursor-pointer bg-transparent border-none p-0"
          onClick={() => router.push("/")}
          aria-label="Navigate to home"
        >
          <span
            className="text-white text-xl tracking-tight"
            style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 900 }}
          >
            MoltRouter
          </span>
        </button>

        {/* Desktop right side */}
        <div className="hidden md:flex items-center gap-6">
          <a
            className="text-gray-400 hover:text-white text-sm transition-colors"
            style={{ fontWeight: 300, letterSpacing: "0.05em" }}
            href="#features"
          >
            {t.navFeatures}
          </a>
          <a
            className="text-gray-400 hover:text-white text-sm transition-colors"
            style={{ fontWeight: 300, letterSpacing: "0.05em" }}
            href="#supported-tools"
          >
            {t.navTools}
          </a>
          <a
            className="text-gray-400 hover:text-white text-sm transition-colors"
            style={{ fontWeight: 300, letterSpacing: "0.05em" }}
            href="https://github.com/ceomolt/moltrouter"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          {/* Language Toggle */}
          <button
            onClick={toggleLang}
            className="text-gray-400 hover:text-white text-sm transition-colors bg-transparent border-none cursor-pointer px-2"
            style={{ fontWeight: 300, letterSpacing: "0.08em" }}
          >
            <span className={lang === "en" ? "text-white font-medium" : ""}>
              EN
            </span>
            <span className="mx-1 text-gray-600">|</span>
            <span className={lang === "id" ? "text-white font-medium" : ""}>
              ID
            </span>
          </button>

          {/* Dashboard CTA */}
          <button
            onClick={() => router.push("/login")}
            className="h-9 px-6 text-white text-sm font-bold transition-colors"
            style={{
              backgroundColor: "#1c69d4",
              borderRadius: 0,
              border: "none",
              letterSpacing: "0.06em",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#2a7de8")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#1c69d4")
            }
          >
            {t.navDashboard}
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white bg-transparent border-none"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className="material-symbols-outlined">
            {mobileOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div
          className="md:hidden"
          style={{
            backgroundColor: "rgba(10, 10, 10, 0.97)",
            borderTop: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div className="flex flex-col gap-4 p-6">
            <a
              className="text-gray-300 hover:text-white text-sm transition-colors"
              style={{ fontWeight: 300 }}
              href="#features"
              onClick={() => setMobileOpen(false)}
            >
              {t.navFeatures}
            </a>
            <a
              className="text-gray-300 hover:text-white text-sm transition-colors"
              style={{ fontWeight: 300 }}
              href="#supported-tools"
              onClick={() => setMobileOpen(false)}
            >
              {t.navTools}
            </a>
            <a
              className="text-gray-300 hover:text-white text-sm transition-colors"
              style={{ fontWeight: 300 }}
              href="https://github.com/ceomolt/moltrouter"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <button
              onClick={toggleLang}
              className="text-gray-300 hover:text-white text-sm bg-transparent border-none cursor-pointer text-left px-0"
              style={{ fontWeight: 300 }}
            >
              <span className={lang === "en" ? "text-white" : ""}>EN</span>
              <span className="mx-1 text-gray-600">|</span>
              <span className={lang === "id" ? "text-white" : ""}>ID</span>
            </button>
            <button
              onClick={() => {
                router.push("/login");
                setMobileOpen(false);
              }}
              className="h-10 px-6 text-white text-sm font-bold transition-colors"
              style={{
                backgroundColor: "#1c69d4",
                borderRadius: 0,
                border: "none",
              }}
            >
              {t.navDashboard}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
