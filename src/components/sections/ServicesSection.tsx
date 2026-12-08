"use client";

import React from "react";
import Link from "next/link";
import { useLanguageTheme } from "@/context/LanguageThemeContext";
import ScrollReveal from "@/components/ui/ScrollReveal";
import LogoLoop from "@/components/ui/LogoLoop";
import SectionHeading from "@/components/ui/SectionHeading";
import TextType from "@/components/ui/TextType";
import { LayeredStack } from "@/components/ui/layered-stack";
import { Code2, Compass, Cpu, ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  Html5Icon,
  Css3Icon,
  JavascriptIcon,
  TypescriptIcon,
  ReactIcon,
  NextjsIcon,
  TailwindIcon,
  NodejsIcon,
  PythonIcon,
  PhpIcon,
  GitIcon,
  GithubIcon,
  FigmaIcon,
  PostgresqlIcon,
  VercelIcon,
  VscodeIcon,
} from "@/components/ui/Icons";

export default function ServicesSection() {
  const { t, lang } = useLanguageTheme();

  // 16 verified technologies with enlarged dimensions
  const techLogos = [
    { title: "HTML5", node: <Html5Icon className="w-12 h-12" />, hoverColor: "#E34F26" },
    { title: "CSS3", node: <Css3Icon className="w-12 h-12" />, hoverColor: "#1572B6" },
    { title: "JavaScript", node: <JavascriptIcon className="w-12 h-12" />, hoverColor: "#F7DF1E" },
    { title: "TypeScript", node: <TypescriptIcon className="w-12 h-12" />, hoverColor: "#3178C6" },
    { title: "React", node: <ReactIcon className="w-12 h-12" />, hoverColor: "#61DAFB" },
    { title: "Next.js", node: <NextjsIcon className="w-12 h-12 text-blue-950 dark:text-white" />, hoverColor: "#1d4ed8" },
    { title: "Tailwind CSS", node: <TailwindIcon className="w-12 h-12" />, hoverColor: "#06B6D4" },
    { title: "Node.js", node: <NodejsIcon className="w-12 h-12" />, hoverColor: "#5FA04E" },
    { title: "Python", node: <PythonIcon className="w-12 h-12" />, hoverColor: "#3776AB" },
    { title: "PHP", node: <PhpIcon className="w-12 h-12" />, hoverColor: "#777BB4" },
    { title: "Git", node: <GitIcon className="w-12 h-12" />, hoverColor: "#F05032" },
    { title: "GitHub", node: <GithubIcon className="w-12 h-12 text-blue-950 dark:text-white" />, hoverColor: "#1d4ed8" },
    { title: "Figma", node: <FigmaIcon className="w-12 h-12" />, hoverColor: "#F24E1E" },
    { title: "PostgreSQL", node: <PostgresqlIcon className="w-12 h-12" />, hoverColor: "#4169E1" },
    { title: "Vercel", node: <VercelIcon className="w-12 h-12 text-blue-950 dark:text-white" />, hoverColor: "#1d4ed8" },
    { title: "VS Code", node: <VscodeIcon className="w-12 h-12" />, hoverColor: "#007ACC" },
  ];

  const services = [
    {
      number: "01",
      tag: "Engineering",
      icon: <Code2 className="w-5 h-5" />,
      title: "IT, Web Development & QA",
      role: lang === "id" ? "Fullstack & QA Specialist" : "Fullstack & QA Specialist",
      description:
        lang === "id"
          ? "Membangun dan menguji sistem web cepat, andal, responsif, dan kode berarsitektur bersih."
          : "Building and testing fast, reliable, responsive web systems with clean code architecture.",
      capabilities: [
        "Next.js, React & TypeScript",
        "Tailwind CSS & Responsive UI",
        "RESTful API & Database Integration",
        "Web QA, Testing & Bug Fixing",
      ],
      ctaLabel: lang === "id" ? "Diskusi IT & Web" : "Discuss Web Dev",
    },
    {
      number: "02",
      tag: "Operations",
      icon: <Compass className="w-5 h-5" />,
      title: "VA & Digital Operations",
      role: lang === "id" ? "Design & Workflow Ops" : "Design & Workflow Ops",
      description:
        lang === "id"
          ? "Mendukung kelancaran operasional digital melalui data akurat, riset, dan alur kerja terstruktur."
          : "Supporting digital operations through accurate data, research, and structured workflows.",
      capabilities: [
        "UI/UX Prototyping (Figma)",
        "Brand & Digital Visual Assets",
        "Spreadsheet & Data Systems",
        "Technical Documentation & SOPs",
      ],
      ctaLabel: lang === "id" ? "Konsultasi Digital" : "Consult Digital Ops",
    },
    {
      number: "03",
      tag: "Solutions",
      icon: <Cpu className="w-5 h-5" />,
      title: "Architecture & Solutions",
      role: lang === "id" ? "Cloud & SEO Performance" : "Cloud & SEO Performance",
      description:
        lang === "id"
          ? "Optimasi performa web berkelanjutan, version control terstruktur, dan integrasi andal."
          : "Sustainable web performance optimization, structured version control, and reliable integration.",
      capabilities: [
        "Performance Audit & SEO",
        "Git & GitHub Version Control",
        "Cloud Deployment (Vercel)",
        "WhatsApp Direct CTA Integration",
      ],
      ctaLabel: lang === "id" ? "Mulai Diskusi Solusi" : "Discuss Solutions",
    },
  ];

  return (
    <section
      id="services"
      aria-label="What I Can Do"
      className="relative z-10 py-24 sm:py-32 overflow-hidden transition-colors duration-300 scroll-mt-24 sm:scroll-mt-28"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header: FlippingWordSwap Title & Description */}
        <ScrollReveal direction="up" delay={40}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="min-w-0 flex-1">
              <SectionHeading
                sentence={lang === "en" ? "What I Can Do" : "Yang Bisa Saya Lakukan"}
                swapSentence={lang === "en" ? "Services & Solutions" : "Layanan & Keahlian"}
              />
            </div>
            <p className="max-w-md text-blue-950/75 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
              <TextType
                as="span"
                text={[
                  lang === "en"
                    ? "I combine technical engineering, digital operations, and problem-solving to build reliable systems and efficient workflows."
                    : t("services.desc"),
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
        </ScrollReveal>

        {/* LayeredStack Services Showcase */}
        <ScrollReveal direction="up" delay={80}>
          <LayeredStack className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 mb-16 sm:mb-20">
            {services.map((svc) => (
              <div
                key={svc.number}
                className="group relative h-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 glass-panel glass-panel-hover border border-blue-900/15 dark:border-white/12 shadow-xl"
              >
                <div>
                  {/* Top Header: Icon + Tag + Number */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-11 h-11 rounded-2xl bg-blue-950 text-white dark:bg-white/[0.10] dark:text-white border border-blue-900/15 dark:border-white/15 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                        {svc.icon}
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider bg-blue-950/[0.06] dark:bg-white/[0.08] text-blue-950 dark:text-slate-200 border border-blue-900/10 dark:border-white/10">
                        {svc.tag}
                      </span>
                    </div>
                    <span className="font-mono text-2xl font-black text-blue-950/20 dark:text-white/20 select-none">
                      {svc.number}
                    </span>
                  </div>

                  {/* Role & Title */}
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-700 dark:text-slate-400 mb-1">
                    {svc.role}
                  </p>
                  <h3 className="text-xl font-black tracking-tight text-blue-950 dark:text-white mb-2.5">
                    {svc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-blue-950/75 dark:text-slate-300 leading-relaxed mb-5">
                    {svc.description}
                  </p>

                  {/* Capabilities */}
                  <div className="space-y-2 pt-3 border-t border-blue-900/10 dark:border-white/10 mb-6">
                    {svc.capabilities.map((cap, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs text-blue-950/85 dark:text-slate-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-blue-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="pt-4 border-t border-blue-900/10 dark:border-white/10">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold tracking-wider uppercase text-blue-950 dark:text-white hover:text-blue-700 dark:hover:text-slate-300 transition-colors"
                  >
                    <span>{svc.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            ))}
          </LayeredStack>
        </ScrollReveal>

        {/* Continuous LogoLoop — Enlarged Tech Tooling Band */}
        <ScrollReveal direction="up" delay={120}>
          <div className="pt-4">
            <div className="py-6">
              <LogoLoop
                logos={techLogos}
                speed={70}
                direction="left"
                logoHeight={64}
                gap={68}
                hoverSpeed={0}
                scaleOnHover={true}
                labels="hover"
                ariaLabel="Verified programming languages and tooling"
                className="w-full"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
