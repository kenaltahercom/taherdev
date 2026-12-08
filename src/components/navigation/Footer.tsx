"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { useLanguageTheme } from "@/context/LanguageThemeContext";
import InteractiveWordmark from "@/components/ui/InteractiveWordmark";
import { contactConfig } from "@/config/contact";
import {
  GithubIcon,
  LinkedinIcon,
  TikTokIcon,
  InstagramIcon,
} from "@/components/ui/Icons";
import { Mail } from "lucide-react";

export default function Footer() {
  const { theme } = useLanguageTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [localTime, setLocalTime] = useState("");

  // Live real-time clock for GMT+7 (Asia/Jakarta)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setLocalTime(timeStr);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // 5 Curved Arched Social Cards with direct redirection and platform icons
  const socialCards = [
    {
      title: "GitHub",
      handle: "@kenaltahercom",
      href: contactConfig.githubUrl,
      icon: <GithubIcon className="w-4 h-4 text-slate-800 shrink-0" />,
      desktop: { x: -330, y: 38, rotate: -11 },
    },
    {
      title: "LinkedIn",
      handle: "in/kenaltaher",
      href: contactConfig.linkedinUrl,
      icon: <LinkedinIcon className="w-4 h-4 text-sky-600 shrink-0" />,
      desktop: { x: -165, y: -4, rotate: -5 },
    },
    {
      title: "TikTok",
      handle: "@kenaltaher",
      href: contactConfig.tiktokUrl,
      icon: <TikTokIcon className="w-4 h-4 text-black shrink-0" />,
      desktop: { x: 0, y: -28, rotate: 0 },
    },
    {
      title: "Instagram",
      handle: "@taherdev",
      href: contactConfig.instagramUrl,
      icon: <InstagramIcon className="w-4 h-4 text-pink-600 shrink-0" />,
      desktop: { x: 165, y: -4, rotate: 5 },
    },
    {
      title: "Email",
      handle: contactConfig.email,
      href: contactConfig.emailUrl,
      icon: <Mail className="w-4 h-4 text-indigo-600 shrink-0" />,
      desktop: { x: 330, y: 38, rotate: 11 },
    },
  ];

  const cardVariants: Variants = {
    hidden: {
      opacity: 0,
      scale: 0.15,
      x: 0,
      y: 80,
      rotate: 0,
    },
    visible: (custom: { x: number; y: number; rotate: number }) => ({
      opacity: 1,
      scale: 1,
      x: custom.x,
      y: custom.y,
      rotate: custom.rotate,
      transition: {
        type: "spring" as const,
        stiffness: 420,
        damping: 20,
        mass: 0.7,
      },
    }),
    exit: {
      opacity: 0,
      scale: 0.2,
      x: 0,
      y: 50,
      rotate: 0,
      transition: { duration: 0.2, ease: "easeInOut" },
    },
  };

  return (
    <footer className="relative bg-transparent pt-6 sm:pt-10 pb-8 transition-colors duration-300 overflow-hidden">
      {/* Curved Arched Fan Menu Container directly above the wordmark */}
      <div className="relative w-full max-w-5xl mx-auto h-[120px] sm:h-[140px] flex items-center justify-center">
        {/* AnimatePresence for Curved Arched Cards */}
        <AnimatePresence>
          {isMenuOpen && (
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Backdrop Click Handler - behind the cards (z-10) */}
              <div
                role="button"
                tabIndex={-1}
                aria-label="Tutup menu"
                onClick={() => setIsMenuOpen(false)}
                className="fixed inset-0 z-10 bg-transparent cursor-default outline-none"
              />

              {/* Cards Container - above the backdrop (z-40) */}
              <div className="relative z-40 flex items-center justify-center pointer-events-none w-full h-full">
                {socialCards.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    custom={item.desktop}
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    whileHover={{
                      scale: 1.14,
                      y: item.desktop.y - 10,
                      rotate: item.desktop.rotate * 0.2,
                      zIndex: 60,
                      boxShadow:
                        "0 20px 35px -8px rgba(0, 0, 0, 0.35), 0 0 15px rgba(255, 255, 255, 0.2)",
                    }}
                    whileTap={{ scale: 0.96 }}
                    transition={{
                      delay: idx * 0.045,
                      type: "spring",
                      stiffness: 450,
                      damping: 18,
                    }}
                    className="absolute pointer-events-auto will-change-transform"
                  >
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                      className="flex items-center gap-2.5 px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl bg-[#faf6ee] text-slate-900 shadow-xl hover:shadow-2xl transition-all duration-200 select-none border border-black/10 text-left min-w-[130px] sm:min-w-[155px] cursor-pointer group"
                    >
                      <div className="w-8 h-8 rounded-xl bg-black/[0.05] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-xs sm:text-sm text-slate-900 tracking-tight leading-tight group-hover:text-black">
                          {item.title}
                        </div>
                        <div className="font-mono text-[9px] sm:text-[11px] text-slate-500 tracking-tight mt-0.5 truncate max-w-[110px] sm:max-w-[150px]">
                          {item.handle}
                        </div>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Full-Bleed Interactive TaherDevs Wordmark */}
      <div className="w-full relative z-20">
        <InteractiveWordmark
          theme={theme === "light" ? "light" : "dark"}
          onKClick={() => setIsMenuOpen((prev) => !prev)}
          isKActive={isMenuOpen}
        />
      </div>

      {/* Bottom Sub-Footer Bar (Exact Match with Reference Image) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 pt-6 border-t border-slate-200/60 dark:border-white/10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
          {/* Left: Copyright */}
          <div className="text-center md:text-left">
            <span>© 2026 Designed &amp; built by Taher</span>
          </div>

          {/* Center: Live Local Time GMT+7 */}
          <div className="flex items-center gap-2 text-center">
            <span className="uppercase tracking-widest text-[11px] opacity-75">
              MY LOCAL TIME
            </span>
            <span className="font-semibold text-slate-900 dark:text-white">
              {localTime || "00:22"} GMT+7
            </span>
          </div>

          {/* Right: Social & Navigation Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link
              href="/work"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Browse all projects
            </Link>
            <a
              href={contactConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={contactConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={contactConfig.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              TikTok
            </a>
            <a
              href={contactConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
