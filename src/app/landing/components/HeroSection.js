"use client";
import { useRouter } from "next/navigation";
import { useLanguage } from "./LanguageContext";

export default function HeroSection() {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-32 pb-24 overflow-hidden"
      style={{ backgroundColor: "#0a0a0a" }}
    >
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Thin BMW Blue accent line at bottom of hero */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[1px]"
        style={{ backgroundColor: "#1c69d4" }}
      />

      <div className="relative z-10 max-w-5xl w-full text-center flex flex-col items-center gap-10">
        {/* Main heading — weight 300, uppercase, ~60px */}
        <h1
          className="uppercase"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 300,
            fontSize: "clamp(36px, 5.5vw, 68px)",
            lineHeight: 1.15,
            letterSpacing: "0.04em",
            color: "#ffffff",
          }}
        >
          {t.heroHeading}
        </h1>

        {/* Subheading */}
        <p
          className="max-w-2xl"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 300,
            fontSize: "clamp(16px, 1.8vw, 22px)",
            lineHeight: 1.5,
            color: "rgba(255,255,255,0.55)",
            letterSpacing: "0.02em",
          }}
        >
          {t.heroSub}
        </p>

        {/* CTA Button */}
        <button
          onClick={() => router.push("/login")}
          className="text-white transition-colors"
          style={{
            backgroundColor: "#1c69d4",
            borderRadius: 0,
            border: "none",
            padding: "14px 40px",
            fontSize: "15px",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            fontFamily: "'DM Sans', sans-serif",
            cursor: "pointer",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "#2a7de8")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "#1c69d4")
          }
        >
          {t.heroCta}
        </button>

        {/* Minimal visual — blue accent bar */}
        <div
          className="mt-4"
          style={{
            width: "60px",
            height: "3px",
            backgroundColor: "#1c69d4",
          }}
        />
      </div>
    </section>
  );
}
