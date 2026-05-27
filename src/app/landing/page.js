"use client";
import { DM_Sans } from "next/font/google";
import { useRouter } from "next/navigation";
import { LanguageProvider } from "./components/LanguageContext";
import Navigation from "./components/Navigation";
import HeroSection from "./components/HeroSection";
import Features from "./components/Features";
import SupportedTools from "./components/SupportedTools";
import Footer from "./components/Footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "700", "900"],
});

export default function LandingPage() {
  const router = useRouter();
  return (
    <LanguageProvider>
      <div
        className={`${dmSans.variable} overflow-x-hidden antialiased`}
        style={{
          fontFamily: "'DM Sans', sans-serif",
          backgroundColor: "#0a0a0a",
          color: "#ffffff",
        }}
      >
        <Navigation />

        <main>
          <HeroSection />
          <Features />
          <SupportedTools />

          {/* CTA Section */}
          <section
            className="py-28 px-6 relative"
            style={{ backgroundColor: "#0a0a0a" }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-[1px]"
              style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
            />
            <div className="max-w-4xl mx-auto text-center relative z-10">
              <h2
                className="uppercase mb-6"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 300,
                  fontSize: "clamp(24px, 3.5vw, 44px)",
                  lineHeight: 1.2,
                  letterSpacing: "0.04em",
                  color: "#ffffff",
                }}
              >
                SIMPLIFY YOUR AI INFRASTRUCTURE
              </h2>
              <p
                className="max-w-2xl mx-auto mb-10"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 300,
                  fontSize: "16px",
                  lineHeight: 1.6,
                  color: "rgba(255,255,255,0.45)",
                }}
              >
                Join developers who are streamlining their AI integrations with
                MoltRouter. Open source and free to start.
              </p>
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
                Get Started
              </button>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </LanguageProvider>
  );
}
