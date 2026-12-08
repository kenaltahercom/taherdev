"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface InteractiveWordmarkProps {
  theme?: "dark" | "light";
  className?: string;
  onKClick?: () => void;
  isKActive?: boolean;
}

export default function InteractiveWordmark({
  theme = "dark",
  className = "",
  onKClick,
  isKActive = false,
}: InteractiveWordmarkProps) {
  const [isLogoHovered, setIsLogoHovered] = useState(false);
  const isDark = theme === "dark";

  const handleLogoClick = () => {
    if (onKClick) onKClick();
  };

  return (
    <div
      className={`relative w-full overflow-hidden select-none py-6 sm:py-10 flex items-center justify-center ${className}`}
      aria-label="TaherDevs"
    >
      <div className="flex items-center justify-center flex-nowrap whitespace-nowrap text-[clamp(3.8rem,13vw,13.5rem)] font-black leading-none tracking-tight">
        {/* First Half: "Taher" */}
        <span
          className="transition-colors duration-300 select-none"
          style={{
            fontFamily: "'Varien', sans-serif",
            fontWeight: 900,
            letterSpacing: "0.01em",
            color: isDark ? "#ffffff" : "#0f172a",
            textShadow: isDark
              ? "0 4px 40px rgba(0,0,0,0.7)"
              : "0 2px 20px rgba(0,0,0,0.06)",
          }}
        >
          Taher
        </span>

        {/* Animated "D" Monogram Logo Mark (Clean, no shadow/glow) */}
        <motion.div
          role="button"
          tabIndex={0}
          aria-label="Logo TaherDevs — Klik untuk menu sosial"
          onClick={handleLogoClick}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleLogoClick();
            }
          }}
          onHoverStart={() => setIsLogoHovered(true)}
          onHoverEnd={() => setIsLogoHovered(false)}
          whileHover={{
            scale: 1.22,
            rotate: 6,
            y: -6,
          }}
          whileTap={{ scale: 0.94 }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 15,
            mass: 0.5,
          }}
          className="relative inline-flex items-center justify-center mx-[0.08em] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-2xl will-change-transform"
          style={{
            height: "0.78em",
            width: "1.7em",
          }}
        >
          {/* Light Mode Logo (Dark Navy with Orange Dot) */}
          <div className="relative w-full h-full dark:hidden flex items-center justify-center">
            <Image
              src="/images/logo-td-dark.png"
              alt="D — TaherDevs Logo"
              fill
              sizes="(max-width: 768px) 160px, 320px"
              className="object-contain"
              priority
            />
          </div>

          {/* Dark Mode Logo (Clean White with Orange Dot) */}
          <div className="relative w-full h-full hidden dark:flex items-center justify-center">
            <Image
              src="/images/logo-td-white.png"
              alt="D — TaherDevs Logo"
              fill
              sizes="(max-width: 768px) 160px, 320px"
              className="object-contain"
              priority
            />
          </div>
        </motion.div>

        {/* Second Half: "evs" */}
        <span
          className="transition-colors duration-300 select-none"
          style={{
            fontFamily: "'Varien', sans-serif",
            fontWeight: 900,
            letterSpacing: "0.01em",
            color: isDark ? "#ffffff" : "#0f172a",
            textShadow: isDark
              ? "0 4px 40px rgba(0,0,0,0.7)"
              : "0 2px 20px rgba(0,0,0,0.06)",
          }}
        >
          evs
        </span>
      </div>
    </div>
  );
}

