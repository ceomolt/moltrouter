"use client";
import { useLanguage } from "./LanguageContext";

const TOOLS = [
  { name: "Claude Code", icon: "smart_toy" },
  { name: "Cursor", icon: "code" },
  { name: "OpenAI Codex", icon: "terminal" },
  { name: "Cline", icon: "extension" },
  { name: "Roo Code", icon: "psychology" },
  { name: "Continue", icon: "play_arrow" },
  { name: "Aider", icon: "build" },
  { name: "Windsurf", icon: "waves" },
];

export default function SupportedTools() {
  const { t } = useLanguage();

  return (
    <section
      id="supported-tools"
      className="py-28 px-6"
      style={{ backgroundColor: "#0a0a0a" }}
    >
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
              color: "#ffffff",
            }}
          >
            {t.toolsTitle}
          </h2>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 300,
              fontSize: "16px",
              color: "rgba(255,255,255,0.4)",
              letterSpacing: "0.04em",
            }}
          >
            {t.toolsSubtitle}
          </p>
          <div
            className="mt-6"
            style={{ width: "40px", height: "3px", backgroundColor: "#1c69d4" }}
          />
        </div>

        {/* Tools grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-0">
          {TOOLS.map((tool) => (
            <div
              key={tool.name}
              className="flex flex-col items-center justify-center py-10 px-4 transition-colors"
              style={{
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 0,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#1c69d4";
                e.currentTarget.style.backgroundColor =
                  "rgba(28, 105, 212, 0.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              <span
                className="material-symbols-outlined mb-3"
                style={{ color: "rgba(255,255,255,0.7)", fontSize: "28px" }}
              >
                {tool.icon}
              </span>
              <span
                className="uppercase text-center"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 500,
                  fontSize: "13px",
                  letterSpacing: "0.08em",
                  color: "rgba(255,255,255,0.85)",
                }}
              >
                {tool.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
