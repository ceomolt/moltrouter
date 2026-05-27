"use client";
import { useLanguage } from "./LanguageContext";

const FEATURES = [
  {
    icon: "route",
    titleKey: "smartRouting",
    descKey: "smartRoutingDesc",
  },
  {
    icon: "savings",
    titleKey: "tokenSaver",
    descKey: "tokenSaverDesc",
  },
  {
    icon: "shield",
    titleKey: "tierFallback",
    descKey: "tierFallbackDesc",
  },
  {
    icon: "cloud",
    titleKey: "providers",
    descKey: "providersDesc",
  },
  {
    icon: "monitoring",
    titleKey: "analytics",
    descKey: "analyticsDesc",
  },
  {
    icon: "sync",
    titleKey: "cloudSync",
    descKey: "cloudSyncDesc",
  },
];

export default function Features() {
  const { t } = useLanguage();

  return (
    <section id="features" className="py-28 px-6" style={{ backgroundColor: "#f5f5f5" }}>
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <h2
            className="uppercase mb-3"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 300,
              fontSize: "clamp(28px, 3vw, 42px)",
              lineHeight: 1.2,
              letterSpacing: "0.06em",
              color: "#0a0a0a",
            }}
          >
            {t.featuresTitle}
          </h2>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 300,
              fontSize: "16px",
              color: "rgba(10, 10, 10, 0.5)",
              letterSpacing: "0.04em",
            }}
          >
            {t.featuresSubtitle}
          </p>
          <div
            className="mt-6"
            style={{ width: "40px", height: "3px", backgroundColor: "#1c69d4" }}
          />
        </div>

        {/* Feature grid — 3 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0">
          {FEATURES.map((feature) => (
            <div
              key={feature.titleKey}
              className="p-8 group transition-colors"
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid rgba(10, 10, 10, 0.08)",
                borderRadius: 0,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#1c69d4";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(10, 10, 10, 0.08)";
              }}
            >
              <div
                className="w-10 h-10 flex items-center justify-center mb-5"
                style={{
                  backgroundColor: "rgba(28, 105, 212, 0.08)",
                  borderRadius: 0,
                }}
              >
                <span
                  className="material-symbols-outlined"
                  style={{ color: "#1c69d4", fontSize: "22px" }}
                >
                  {feature.icon}
                </span>
              </div>
              <h3
                className="uppercase mb-3"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: "14px",
                  lineHeight: 1.3,
                  letterSpacing: "0.06em",
                  color: "#0a0a0a",
                }}
              >
                {t[feature.titleKey]}
              </h3>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 300,
                  fontSize: "14px",
                  lineHeight: 1.6,
                  color: "rgba(10, 10, 10, 0.55)",
                }}
              >
                {t[feature.descKey]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
