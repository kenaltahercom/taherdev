"use client";

import React from "react";
import { useLanguageTheme } from "@/context/LanguageThemeContext";

/**
 * Global atmospheric cloud background for the TaherDevs portfolio.
 * Crossfades smoothly between Dark Mode and Light Mode and applies
 * a gentle ambient drift animation to the cloud artwork.
 */
export default function AfterHeroBackground() {
  const { theme, mounted } = useLanguageTheme();
  const isDark = !mounted || theme === "dark";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none select-none overflow-hidden z-0 transition-colors duration-700 ease-out"
      style={{
        backgroundColor: isDark ? "#070709" : "#f2f7ff",
      }}
    >
      {/* Dark Mode Layer (crossfades smoothly via opacity) */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-out ${
          isDark ? "opacity-100" : "opacity-0"
        }`}
      >
        <img
          src="/images/bg-clouds-dark.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center animate-cloud-drift"
          style={{
            filter: "invert(1) contrast(1.08)",
            mixBlendMode: "screen",
            opacity: 0.22,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 50% 46%, rgba(7, 7, 9, 0.56) 0%, rgba(7, 7, 9, 0.28) 62%, rgba(7, 7, 9, 0.72) 100%)",
          }}
        />
      </div>

      {/* Light Mode Layer (crossfades smoothly via opacity) */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-out ${
          isDark ? "opacity-0" : "opacity-100"
        }`}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #eef5ff 0%, #f6faff 48%, #eaf2ff 100%)",
          }}
        />
        <img
          src="/images/bg-clouds-light.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center animate-cloud-drift"
          style={{
            opacity: 0.8,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 76% 68% at 50% 48%, rgba(246, 250, 255, 0.88) 0%, rgba(242, 248, 255, 0.56) 62%, rgba(235, 243, 255, 0.20) 100%)",
          }}
        />
      </div>
    </div>
  );
}
