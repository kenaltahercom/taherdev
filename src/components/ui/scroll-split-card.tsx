"use client";

import React, { useRef, type RefObject } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export type SplitCard = {
  title: string;
  description: string;
  bgColor: string;
  textColor: string;
  kicker?: string;
};

export type ScrollSplitCardsProps = {
  items?: SplitCard[];
  cards?: SplitCard[];
  imageSrc?: string;
  className?: string;
  trackHeightClassName?: string;
  /** Scrollport to track. Omit to follow the page. */
  containerRef?: RefObject<HTMLElement | null>;
};

export const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1773058373644-74e4120bfc77?q=80&w=2832&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

export const DEFAULT_CARDS: SplitCard[] = [
  {
    title: "Going Zero to One",
    kicker: "01 · MVP",
    description:
      "If you're navigating a new business, validating product ideas, or breaking into a new digital market with speed.",
    bgColor: "#e2e2e2",
    textColor: "#111111",
  },
  {
    title: "Scaling from One to N",
    kicker: "02 · SCALE",
    description:
      "If you've achieved initial traction and need rock-solid fullstack architecture, QA testing, and high reliability.",
    bgColor: "#4f46e5",
    textColor: "#ffffff",
  },
  {
    title: "Need Quick Solutions",
    kicker: "03 · OPS",
    description:
      "If you know exactly what you want and need rapid turnaround for digital ops, automation, and targeted deployments.",
    bgColor: "#18181b",
    textColor: "#ffffff",
  },
];

export function clamp01(n: number) {
  return Math.min(1, Math.max(0, n));
}

export function remap(progress: number, from: number, to: number) {
  if (to === from) return progress >= to ? 1 : 0;
  return clamp01((progress - from) / (to - from));
}

export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/** Left/right panels peak at `peak` px, then close in a little for the flip. */
export function panelShiftX(progress: number, index: number, peak = 48) {
  const dir = index === 0 ? -1 : index === 2 ? 1 : 0;
  const out = remap(progress, 0, 0.4);
  const settle = remap(progress, 0.4, 0.8);
  return dir * lerp(0, peak, out) * (1 - settle * 0.5) || 0;
}

export function panelRotateY(progress: number) {
  return lerp(0, 180, remap(progress, 0.4, 0.8));
}

export function panelScale(progress: number) {
  return lerp(1, 0.94, remap(progress, 0, 0.4));
}

export function panelRadius(progress: number, index: number) {
  const inner = lerp(0, 16, remap(progress, 0, 0.2));
  if (index === 0) return `18px ${inner}px ${inner}px 18px`;
  if (index === 2) return `${inner}px 18px 18px ${inner}px`;
  return `${inner}px`;
}

function Panel({
  card,
  index,
  progress,
  imageSrc,
}: {
  card: SplitCard;
  index: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  imageSrc: string;
}) {
  const x = useTransform(progress, (p) => panelShiftX(p, index));
  const rotateY = useTransform(progress, panelRotateY);
  const radius = useTransform(progress, (p) => panelRadius(p, index));

  return (
    <motion.div
      className={`relative h-full min-w-0 flex-[1_1_0] [transform-style:preserve-3d] ${
        index > 0 ? "-ml-px" : ""
      }`}
      style={{ x, rotateY, zIndex: index }}
    >
      {/* Front Face: Split Photo Panel */}
      <motion.div
        className="absolute inset-0 overflow-hidden shadow-2xl [backface-visibility:hidden]"
        style={{ borderRadius: radius }}
      >
        <div
          className="absolute inset-0 h-full w-[300%]"
          style={{
            left: `${-100 * index}%`,
            backgroundImage: `url(${imageSrc})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-black/15" />
      </motion.div>

      {/* Back Face: Split Content Card */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-between overflow-hidden p-4 sm:p-6 antialiased shadow-2xl [backface-visibility:hidden]"
        style={{
          backgroundColor: card.bgColor,
          color: card.textColor,
          borderRadius: radius,
          transform: "rotateY(180deg)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18), 0 20px 40px -15px rgba(0,0,0,0.5)",
        }}
      >
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] tabular-nums opacity-65">
          <span>{String(index + 1).padStart(2, "0")}</span>
          {card.kicker ? <span className="truncate">{card.kicker}</span> : null}
        </div>
        <div>
          <div
            className="mb-3.5 h-0.5 w-8 opacity-40 rounded-full"
            style={{ backgroundColor: "currentColor" }}
          />
          <h3 className="text-base sm:text-xl md:text-2xl font-black leading-tight tracking-tight text-balance">
            {card.title}
          </h3>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-pretty opacity-85 line-clamp-4 sm:line-clamp-none">
            {card.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ScrollSplitCards({
  items,
  cards: cardsProp,
  imageSrc = DEFAULT_IMAGE,
  className = "",
  trackHeightClassName = "h-[280vh]",
  containerRef,
}: ScrollSplitCardsProps) {
  const cards = (cardsProp || items || DEFAULT_CARDS).slice(0, 3);
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    ...(containerRef ? { container: containerRef } : {}),
    offset: ["start start", "end end"],
  });
  const scale = useTransform(scrollYProgress, panelScale);
  const lift = useTransform(scrollYProgress, (p) =>
    lerp(0, -60, remap(p, 0.85, 1))
  );

  return (
    <div
      ref={trackRef}
      className={`relative w-full ${trackHeightClassName} ${className}`}
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden [perspective:1400px]">
        <motion.div
          className="flex h-[min(440px,58vh)] w-full max-w-4xl px-4 sm:px-6 [transform-style:preserve-3d]"
          style={{ scale, y: lift }}
        >
          {cards.map((card, index) => (
            <Panel
              key={card.title + index}
              card={card}
              index={index}
              progress={scrollYProgress}
              imageSrc={imageSrc}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export const ScrollSplitCard = ScrollSplitCards;
export default ScrollSplitCards;
