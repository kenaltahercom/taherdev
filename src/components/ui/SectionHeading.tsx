"use client";

import React from "react";
import RotatingText from "./RotatingText";

interface SectionHeadingProps {
  sentence: string;
  swapSentence?: string;
  className?: string;
  blurAmount?: number;
  animationDuration?: number;
  pauseBetweenAnimations?: number;
  focusStyle?: "brackets" | "box" | "underline" | "highlight";
}

const DEFAULT_SWAPS: Record<string, string> = {
  // English
  "Work Gallery": "Featured Works",
  "What I Can Do": "Services & Skills",
  "About Me": "Behind The Code",
  "Problem Solver. Digital Generalist.": "Fullstack Dev · Digital Builder",
  "Career Track": "Work Experience",
  "Education Background": "Academic Foundations",
  "Official Awards": "Verified Honors",
  "My Journey": "Official Honors & Events",
  "Official Awards & Documentation": "Verified Honors & Events",
  "Verified Quality & Documentation": "Official Honors & Events",
  "Verified Awards": "Official Honors",
  "Verified Quality &": "Official Records",
  "Let's Discuss": "Start A Project",

  // Indonesian
  "Galeri Karya": "Karya Pilihan",
  "What I Can Do ": "Layanan & Solusi",
  "Yang Bisa Saya Lakukan": "Layanan & Keahlian",
  "Tentang Saya": "Di Balik Kode",
  "Latar Belakang Pendidikan": "Fondasi Akademik",
  "Jejak Karier": "Pengalaman Kerja",
  "Perjalanan Karier": "Pengalaman Kerja",
  "Penghargaan Resmi": "Prestasi Terverifikasi",
  "Perjalanan Saya": "Prestasi & Dokumentasi",
  "Bukti Mutu & Dokumentasi": "Prestasi & Rekam Jejak",
  "Dokumentasi & Prestasi": "Penghargaan Resmi",
  "Bukti Mutu &": "Dokumentasi Resmi",
  "Mulai Diskusi": "Kolaborasi Proyek",
};

export default function SectionHeading({
  sentence,
  swapSentence,
  className = "",
}: SectionHeadingProps) {
  const targetSwap = swapSentence || DEFAULT_SWAPS[sentence] || sentence;
  const texts = targetSwap !== sentence ? [sentence, targetSwap] : [sentence];

  return (
    <h2
      className={`section-headline-gallery min-w-0 max-w-full overflow-visible pr-1 ${className}`}
    >
      <RotatingText
        texts={texts}
        effect="flip"
        direction="up"
        highlight={false}
        staggerFrom="first"
        staggerDuration={0.03}
        rotationInterval={2600}
        pauseOnHover={true}
        mainClassName="font-black tracking-tight text-blue-950 dark:text-white leading-[1.12]"
        splitLevelClassName="overflow-hidden pb-1"
      />
    </h2>
  );
}
