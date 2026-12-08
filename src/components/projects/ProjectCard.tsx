"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Project } from "@/types";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { useLanguageTheme } from "@/context/LanguageThemeContext";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const { lang } = useLanguageTheme();

  // Clean domain or display tag for the top right
  const getDisplayDomain = () => {
    if (project.projectUrl && project.projectUrl !== "#") {
      try {
        const url = new URL(project.projectUrl);
        return url.hostname.replace("www.", "").toUpperCase();
      } catch {
        return project.slug.toUpperCase();
      }
    }
    return project.slug.toUpperCase();
  };

  // Metric or highlight badge for bottom left
  const getHighlightBadge = () => {
    if (project.slug === "rapiwash") return "WhatsApp Order Flow";
    if (project.slug === "pilihan-timur") return "ID / EN Bilingual NTT";
    if (project.caseStudy?.results) {
      if (project.slug === "saya-hadir") return "Validasi GPS Real-time";
      if (project.slug === "portofolio-project") return "Core Web Vitals 98+";
      if (project.slug === "bun-and-bite-semarang") return "+40% Order WhatsApp";
      if (project.slug === "kemewahan-interior-vorin") return "Editorial Luxury Studio";
      if (project.slug === "hero-kopi-seduh-dramatis") return "CSS 3D 60 FPS Engine";
    }
    return project.role || "Featured Project";
  };

  return (
    <div className="group relative rounded-3xl overflow-hidden flex flex-col md:flex-row transition-all duration-300 bg-white/90 dark:bg-[#0c1220]/95 backdrop-blur-md border border-blue-900/15 dark:border-white/10 hover:border-blue-900/30 dark:hover:border-white/25 shadow-xl hover:shadow-2xl hover:-translate-y-0.5">
      {/* Left: Mac OS Browser Frame Preview (Landscape) */}
      <Link
        href={`/work/${project.slug}`}
        className="relative md:w-[46%] lg:w-[44%] shrink-0 p-3.5 sm:p-4 flex items-center justify-center bg-gradient-to-br from-sky-400/15 via-blue-500/10 to-indigo-500/15 dark:from-sky-400/10 dark:to-indigo-500/10 transition-transform duration-300"
        aria-label={`Lihat studi kasus ${project.title}`}
      >
        {/* Mac OS Window Container */}
        <div className="w-full rounded-xl overflow-hidden shadow-xl border border-blue-900/15 dark:border-white/15 bg-slate-900/90 flex flex-col group-hover:scale-[1.01] transition-transform duration-300">
          {/* Window Header Bar (Traffic Lights) */}
          <div className="w-full bg-[#f4ede4] dark:bg-[#1e2330] px-3 py-2 flex items-center justify-between border-b border-black/5 dark:border-white/10 select-none">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56] inline-block shadow-sm" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e] inline-block shadow-sm" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f] inline-block shadow-sm" />
            </div>
            <span className="text-[10px] font-mono font-medium text-slate-500 dark:text-slate-400 opacity-75 truncate max-w-[180px]">
              {getDisplayDomain().toLowerCase()}
            </span>
            <div className="w-8" />
          </div>

          {/* Screenshot Thumbnail */}
          <div className="relative w-full aspect-[16/10] bg-slate-950 overflow-hidden">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              unoptimized
            />
          </div>
        </div>
      </Link>

      {/* Right: Project Details & Actions (Landscape) */}
      <div className="flex-1 flex flex-col justify-between p-5 sm:p-6 lg:p-7">
        <div>
          {/* Category, Year & Domain Tag */}
          <div className="flex items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-wider text-blue-900/60 dark:text-slate-400 mb-2">
            <span>
              {project.category} • {project.year}
            </span>
            <span className="text-blue-900/50 dark:text-slate-500 truncate font-semibold">
              {getDisplayDomain()}
            </span>
          </div>

          {/* Project Title with External Arrow */}
          <div className="flex items-start justify-between gap-3 mb-1.5">
            <Link
              href={`/work/${project.slug}`}
              className="text-xl sm:text-2xl font-black tracking-tight text-blue-950 dark:text-white hover:text-blue-700 dark:hover:text-indigo-300 transition-colors"
            >
              {project.title}
            </Link>
            {project.projectUrl && project.projectUrl !== "#" ? (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Kunjungi website live ${project.title}`}
                className="p-1.5 rounded-full text-blue-900/60 dark:text-slate-400 hover:text-blue-950 dark:hover:text-white hover:bg-blue-950/5 dark:hover:bg-white/10 transition-colors shrink-0"
              >
                <ArrowUpRight className="w-5 h-5" />
              </a>
            ) : (
              <Link
                href={`/work/${project.slug}`}
                className="p-1.5 rounded-full text-blue-900/60 dark:text-slate-400 hover:text-blue-950 dark:hover:text-white hover:bg-blue-950/5 dark:hover:bg-white/10 transition-colors shrink-0"
              >
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            )}
          </div>

          {/* Role Tag */}
          <p className="text-xs font-mono font-medium text-blue-800/70 dark:text-slate-400 mb-3">
            {project.role || project.category}
          </p>

          {/* Summary Description */}
          <p className="text-xs sm:text-sm text-blue-950/80 dark:text-slate-300/90 leading-relaxed line-clamp-3 mb-4">
            {project.summary}
          </p>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-blue-950/[0.05] dark:bg-white/[0.06] border border-blue-900/15 dark:border-white/10 text-blue-950 dark:text-slate-200"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 5 && (
              <span className="px-2 py-1 rounded-md text-[11px] font-mono bg-blue-950/[0.03] dark:bg-white/[0.04] border border-blue-900/10 dark:border-white/10 text-blue-900/60 dark:text-slate-400">
                +{project.technologies.length - 5}
              </span>
            )}
          </div>
        </div>

        {/* Bottom Footer: Highlight Badge + CASE STUDY link */}
        <div className="pt-4 border-t border-blue-900/10 dark:border-white/10 flex items-center justify-between gap-3">
          <span className="text-[11px] sm:text-xs font-mono text-blue-900/65 dark:text-slate-400 truncate">
            {getHighlightBadge()}
          </span>

          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold tracking-wider uppercase text-blue-950 dark:text-white hover:text-blue-700 dark:hover:text-indigo-300 transition-colors shrink-0 group/link"
          >
            <span>{lang === "en" ? "CASE STUDY" : "CASE STUDY"}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
