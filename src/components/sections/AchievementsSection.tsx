"use client";

import React, { useState } from "react";
import { achievementsData } from "@/data/achievements";
import { Achievement } from "@/types";
import LightboxModal from "@/components/ui/LightboxModal";
import { useLanguageTheme } from "@/context/LanguageThemeContext";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { FisheyeInfiniteGrid } from "@/components/ui/fisheye-infinite-grid";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import TextType from "@/components/ui/TextType";

export default function AchievementsSection() {
  const { lang, t, theme } = useLanguageTheme();
  const isDark = theme === "dark";
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);

  // Top highlight items for SpotlightCard showcase below the grid
  const highlightItems = achievementsData.slice(0, 4);

  return (
    <section
      id="awards"
      aria-label={lang === "id" ? "Perjalanan Saya" : "My Journey"}
      className="relative z-10 py-20 sm:py-28 overflow-hidden transition-colors duration-300 scroll-mt-24 sm:scroll-mt-28"
    >
      {/* Anchor alias to support both #awards and #achievements */}
      <div id="achievements" className="absolute -top-24 sm:-top-28 pointer-events-none invisible" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header: Headline & Description */}
        <ScrollReveal direction="up" delay={40}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <div className="min-w-0 flex-1">
              <SectionHeading
                sentence={`${t("awards.title")} ${t("awards.titleOutline")}`}
                swapSentence={lang === "id" ? "Prestasi & Dokumentasi" : "Official Honors & Events"}
              />
            </div>

            <p className="max-w-md text-blue-950/75 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
              <TextType
                as="span"
                text={[t("awards.desc")]}
                typingSpeed={25}
                pauseDuration={3000}
                deletingSpeed={15}
                showCursor={true}
                cursorStyle="bar"
                cursorGlide={true}
                loop={false}
                startOnVisible={true}
              />
            </p>
          </div>
        </ScrollReveal>

        {/* Seamless Borderless Fisheye Infinite Grid (No rectangular background shadow box) */}
        <ScrollReveal direction="up" delay={80}>
          <div className="relative w-full -mx-4 sm:-mx-6 md:w-screen md:relative md:left-1/2 md:-translate-x-1/2 h-[620px] sm:h-[680px] md:h-[740px] overflow-hidden select-none bg-transparent">
            <FisheyeInfiniteGrid
              className="h-full min-h-[620px] w-full"
              tileWidth={285}
              tileHeight={200}
              gap={22}
              lensStrength={0.24}
              showCustomCursor={true}
              onItemClick={(item) => {
                const match = achievementsData.find(
                  (a) => a.image === (item.image || item.src)
                );
                if (match) setSelectedAchievement(match);
              }}
            />
          </div>
        </ScrollReveal>

        {/* Bottom Showcase: SpotlightCard Grid */}
        <ScrollReveal direction="up" delay={120}>
          <div className="mt-12 sm:mt-16 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {highlightItems.map((item) => (
                <SpotlightCard
                  key={item.id}
                  theme={isDark ? "dark" : "light"}
                  spotlightColor={isDark ? "rgba(255, 255, 255, 0.16)" : "rgba(29, 78, 216, 0.10)"}
                  intensity={0.2}
                  spotlightSize={240}
                  softness={0.7}
                  shape="circle"
                  borderGlow={0.5}
                  proximity={80}
                  smoothing={0.3}
                  flare
                  className="p-5 flex flex-col justify-between cursor-pointer group transition-transform duration-300 hover:-translate-y-1 rounded-2xl glass-panel border border-blue-900/15 dark:border-white/10"
                  onClick={() => setSelectedAchievement(item)}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[10px] font-mono font-bold text-blue-950 dark:text-slate-200 bg-blue-950/[0.06] dark:bg-white/10 px-2 py-0.5 rounded border border-blue-900/15 dark:border-white/10">
                        {item.badge}
                      </span>
                      <span className="text-[10px] font-mono text-blue-900/60 dark:text-slate-500">
                        {item.date}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-blue-950 dark:text-white line-clamp-2 mb-2 leading-snug transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-xs text-blue-950/75 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-blue-900/10 dark:border-white/10 mt-2">
                    <span className="text-[11px] text-blue-900/65 dark:text-slate-400 truncate max-w-[160px]">
                      {item.organizer}
                    </span>
                    <div className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-blue-950 dark:text-slate-300 group-hover:text-blue-700 dark:group-hover:text-white transition-colors">
                      <span>{lang === "id" ? "Buka" : "View"}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Lightbox Modal for high-resolution inspection */}
      <LightboxModal
        isOpen={Boolean(selectedAchievement)}
        onClose={() => setSelectedAchievement(null)}
        imageSrc={selectedAchievement?.image || ""}
        title={selectedAchievement?.title || ""}
        description={selectedAchievement?.description}
      />
    </section>
  );
}
