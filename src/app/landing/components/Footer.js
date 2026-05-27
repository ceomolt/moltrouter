"use client";
import { useLanguage } from "./LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer
      className="py-12 px-6"
      style={{
        backgroundColor: "#050505",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-4">
          <span
            className="text-white text-lg uppercase"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 900,
              letterSpacing: "0.04em",
            }}
          >
            MoltRouter
          </span>
          <span
            style={{
              width: "1px",
              height: "16px",
              backgroundColor: "rgba(255,255,255,0.15)",
              display: "inline-block",
            }}
          />
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 300,
              fontSize: "14px",
              color: "rgba(255,255,255,0.35)",
            }}
          >
            {t.footerTagline}
          </span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6">
          <a
            className="text-gray-500 hover:text-white text-sm transition-colors"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 300,
              letterSpacing: "0.04em",
            }}
            href="https://github.com/ceomolt/moltrouter"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 300,
              fontSize: "13px",
              color: "rgba(255,255,255,0.25)",
            }}
          >
            {t.footerCopyright}
          </span>
        </div>
      </div>
    </footer>
  );
}
