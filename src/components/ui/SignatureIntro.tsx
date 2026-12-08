"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Signature } from "@/components/ui/signature";

interface SignatureIntroProps {
  text?: string;
  fontSize?: number;
  duration?: number;
  onComplete?: () => void;
}

export default function SignatureIntro({
  text = "Taherdevs",
  fontSize = 48,
  duration = 1.5,
  onComplete,
}: SignatureIntroProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Total animation time: duration + pause for viewing signature before revealing page
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onComplete) onComplete();
    }, (duration + 1.2) * 1000);

    return () => clearTimeout(timer);
  }, [duration, onComplete]);

  const handleDismiss = () => {
    setIsVisible(false);
    if (onComplete) onComplete();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.02,
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070709] text-white overflow-hidden select-none cursor-pointer"
          onClick={handleDismiss}
        >
          {/* Subtle Ambient Radial Glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[320px] rounded-full blur-[130px] pointer-events-none"
            style={{ backgroundColor: "rgba(99, 102, 241, 0.12)" }}
            aria-hidden="true"
          />

          {/* Animated Handwriting Signature */}
          <div className="relative z-10 flex flex-col items-center px-4">
            <Signature
              text={text}
              fontSize={fontSize}
              duration={duration}
              color="#ffffff"
              fontUrl="/LastoriaBoldRegular.otf"
            />

            {/* Subtitle tag fading in softly */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.6, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
              className="text-xs sm:text-sm font-mono tracking-[0.25em] uppercase text-slate-400 mt-2"
            >
              Taher Daeng Matora
            </motion.p>
          </div>

          {/* Quick Skip hint at bottom */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="absolute bottom-8 text-[11px] font-mono tracking-wider text-slate-500 uppercase hover:text-white transition-colors"
          >
            Klik di mana saja untuk masuk →
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
