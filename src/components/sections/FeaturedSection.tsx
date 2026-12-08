"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types";
import { useLanguageTheme } from "@/context/LanguageThemeContext";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ScrollStack, { ScrollStackItem } from "@/components/ui/ScrollStack";
import StarBorder from "@/components/ui/StarBorder";
import SectionHeading from "@/components/ui/SectionHeading";
import TextType from "@/components/ui/TextType";
import { GithubIcon } from "@/components/ui/Icons";
import { ArrowUpRight, ArrowRight } from "lucide-react";

interface FeaturedSectionProps {
  projects: Project[];
}

export default function FeaturedSection({ projects }: FeaturedSectionProps) {
  const { lang, theme } = useLanguageTheme();

  return (
    <section
      id="work"
      aria-label="Work Gallery"
      className="relative z-10 py-20 sm:py-28 overflow-x-clip transition-colors duration-300 scroll-mt-24 sm:scroll-mt-28"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header: Work Gallery + View More Projects Button */}
        <ScrollReveal direction="up" delay={40}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-14">
            <div className="space-y-2 min-w-0 flex-1">
              <SectionHeading
                sentence={lang === "en" ? "Work Gallery" : "Galeri Karya"}
              />
              <p className="text-blue-950/75 dark:text-slate-400 text-sm sm:text-base font-normal max-w-xl">
                <TextType
                  as="span"
                  text={[
                    lang === "en"
                      ? "A collection of systems, digital projects, and technical work I've built."
                      : "Koleksi sistem, proyek digital, dan karya teknis yang telah saya bangun.",
                  ]}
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

            <StarBorder
              as={Link}
              href="/work"
              theme={theme === "light" ? "light" : "dark"}
              color={theme === "light" ? "#0b1f4b" : "#ffffff"}
              duration={3.5}
              thickness={1}
              radius={9999}
              glow={0.5}
              className="self-start sm:self-auto !px-5 !py-2.5 !text-xs sm:!text-sm font-semibold tracking-wide"
            >
              <span>{lang === "en" ? "View More Projects" : "Lihat Semua Proyek"}</span>
              <ArrowUpRight className="w-4 h-4 ml-1 inline-block" />
            </StarBorder>
          </div>
        </ScrollReveal>

        {/* React Bits ScrollStack Project Showcase */}
        <div className="w-full">
          <ScrollStack
            useWindowScroll={true}
            smoothScroll={false}
            itemDistance={72}
            itemStackDistance={20}
            stackPosition="15%"
            itemScale={0.035}
            baseScale={0.86}
            dimAmount={0.14}
            tiltAmount={1.5}
            holdDistance={140}
          >
            {projects.map((project, index) => (
              <ScrollStackItem
                key={project.slug}
                itemClassName="glass-panel border border-blue-900/15 dark:border-white/12 shadow-2xl p-5 sm:p-8 lg:p-9 bg-white/90 dark:bg-[#0d1018]/92 text-blue-950 dark:text-white"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                  {/* Left: Project Thumbnail Preview */}
                  <Link
                    href={`/work/${project.slug}`}
                    className="lg:col-span-5 relative block w-full aspect-[16/10] rounded-2xl overflow-hidden border border-blue-900/15 dark:border-white/15 bg-slate-950 shadow-lg group"
                    aria-label={`Lihat studi kasus ${project.title}`}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-black/65 backdrop-blur-md text-white border border-white/15">
                      {String(index + 1).padStart(2, "0")} · {project.category}
                    </div>
                  </Link>

                  {/* Right: Project Info, Tech Stack & Actions */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider text-blue-800/70 dark:text-slate-400 mb-2">
                        <span>{project.role}</span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-blue-950 dark:text-white mb-2.5">
                        {project.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-blue-950/80 dark:text-slate-300 leading-relaxed mb-4 line-clamp-3">
                        {project.summary}
                      </p>

                      {/* Tech Stack Pills */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.technologies.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-blue-950/[0.06] dark:bg-white/[0.08] border border-blue-900/15 dark:border-white/10 text-blue-950 dark:text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-blue-900/10 dark:border-white/10">
                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-blue-950 text-white dark:bg-white dark:text-slate-950 hover:opacity-90 transition-all group shadow-sm"
                      >
                        <span>{lang === "en" ? "Case Study" : "Studi Kasus"}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>

                      {project.projectUrl && project.projectUrl !== "#" && (
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border border-blue-900/20 dark:border-white/15 bg-white/75 dark:bg-white/[0.06] text-blue-950 dark:text-white hover:bg-blue-50 dark:hover:bg-white/15 transition-all"
                        >
                          <span>{lang === "en" ? "Live Demo" : "Kunjungi Live"}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.githubUrl && project.githubUrl !== "#" && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border border-blue-900/20 dark:border-white/15 bg-white/75 dark:bg-white/[0.06] text-blue-950 dark:text-white hover:bg-blue-50 dark:hover:bg-white/15 transition-all"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>Repository</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>
      </div>
    </section>
  );
}
