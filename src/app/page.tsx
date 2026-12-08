import React from "react";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import HeroSection from "@/components/sections/HeroSection";
import FeaturedSection from "@/components/sections/FeaturedSection";
import ServicesSection from "@/components/sections/ServicesSection";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import AchievementsSection from "@/components/sections/AchievementsSection";
import ContactSection from "@/components/sections/ContactSection";
import BackToTop from "@/components/ui/BackToTop";
import AfterHeroBackground from "@/components/backgrounds/AfterHeroBackground";
import SignatureIntro from "@/components/ui/SignatureIntro";
import { LanguageThemeProvider } from "@/context/LanguageThemeContext";
import { projectsData } from "@/data/projects";

export default function HomePage() {
  return (
    <LanguageThemeProvider>
      {/* Animated Handwriting Signature Opening Sequence */}
      <SignatureIntro text="Taherdevs" fontSize={48} duration={1.5} />

      <div
        className="relative min-h-screen flex flex-col transition-colors duration-300 selection:bg-blue-700 selection:text-white"
        style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
      >
        {/* Unified Atmospheric Cloud Theme Background (Dark & Light Mode) */}
        <AfterHeroBackground />

        {/* Translucent Floating Navbar */}
        <Navbar />

        <main className="relative z-10 flex-1 w-full">
          {/* Hero Section dengan Foto Asli Transparan Taher dan Marquee di Belakangnya */}
          <HeroSection />

          {/* All sections below Hero */}
          <div className="relative">
            {/* Showcase Proyek Unggulan */}
            <FeaturedSection projects={projectsData} />

            {/* What I Can Do / Services & Skills */}
            <ServicesSection />

            {/* About Taher Daeng Matora with Authentic Portrait */}
            <AboutSection />

            {/* Experience / Trainings */}
            <ExperienceSection />

            {/* Awards & Documentation with Lightbox */}
            <AchievementsSection />

            {/* Contact & Instant Messaging */}
            <ContactSection />
          </div>
        </main>

        {/* Back to Top Floating Button */}
        <BackToTop />

        {/* Footer */}
        <Footer />
      </div>
    </LanguageThemeProvider>
  );
}

