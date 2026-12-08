"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp, ChevronDown, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type WheelCarouselItem = {
  label: string;
  image: string;
  imageAlt?: string;
  category?: string;
  year?: string;
  slug?: string;
};

export interface WheelCarouselProps {
  items: WheelCarouselItem[];
  radius?: number;
  spacing?: number;
  visibleItems?: number;
  photoRadius?: number;
  photoSide?: "left" | "right";
  photoAspect?: "3/4" | "1/1" | "4/3" | "3/2" | "16/10";
  className?: string;
  onActiveChange?: (index: number, item: WheelCarouselItem) => void;
  onItemClick?: (item: WheelCarouselItem, index: number) => void;
}

export function WheelCarousel({
  items,
  radius = 300,
  spacing = 16,
  visibleItems = 7,
  photoRadius = 20,
  photoSide = "left",
  photoAspect = "16/10",
  className,
  onActiveChange,
  onItemClick,
}: WheelCarouselProps) {
  const count = items.length;
  const [virtualIndex, setVirtualIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const dragStartY = useRef<number | null>(null);
  const dragStartIndex = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const lastYRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  const normalizeIndex = useCallback(
    (idx: number) => {
      if (count === 0) return 0;
      return ((Math.round(idx) % count) + count) % count;
    },
    [count]
  );

  // Sync activeIndex and notify parent when nearest whole item changes
  useEffect(() => {
    if (count === 0) return;
    const nextActive = normalizeIndex(virtualIndex);
    if (nextActive !== activeIndex) {
      setActiveIndex(nextActive);
      if (items[nextActive]) {
        onActiveChange?.(nextActive, items[nextActive]!);
      }
    }
  }, [virtualIndex, activeIndex, count, items, normalizeIndex, onActiveChange]);

  const animateTo = useCallback((target: number) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const step = () => {
      setVirtualIndex((curr) => {
        const diff = target - curr;
        if (Math.abs(diff) < 0.004) {
          return target;
        }
        rafRef.current = requestAnimationFrame(step);
        return curr + diff * 0.18;
      });
    };
    rafRef.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleStep = (delta: number) => {
    if (count === 0) return;
    const target = Math.round(virtualIndex) + delta;
    animateTo(target);
  };

  const handleSelectOffset = (offset: number) => {
    const target = Math.round(virtualIndex) + offset;
    animateTo(target);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    dragStartY.current = e.clientY;
    dragStartIndex.current = virtualIndex;
    lastYRef.current = e.clientY;
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (dragStartY.current === null) return;
    const dy = dragStartY.current - e.clientY;
    const now = performance.now();
    const dt = Math.max(1, now - lastTimeRef.current);
    velocityRef.current = ((lastYRef.current - e.clientY) / dt) * 16;
    lastYRef.current = e.clientY;
    lastTimeRef.current = now;
    setVirtualIndex(dragStartIndex.current + dy / 56);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartY.current === null) return;
    dragStartY.current = null;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture?.(e.pointerId);
    } catch {
      // ignore
    }
    const momentumTarget = Math.round(virtualIndex + velocityRef.current * 0.08);
    animateTo(momentumTarget);
  };

  const activeItem = items[activeIndex] || items[0];
  if (!activeItem || count === 0) return null;

  const aspectClass =
    photoAspect === "3/4"
      ? "aspect-[3/4]"
      : photoAspect === "1/1"
      ? "aspect-square"
      : photoAspect === "4/3"
      ? "aspect-[4/3]"
      : photoAspect === "3/2"
      ? "aspect-[3/2]"
      : "aspect-[16/10]";

  const halfVisible = Math.floor(visibleItems / 2);
  const offsets = Array.from({ length: visibleItems }, (_, i) => i - halfVisible);

  return (
    <div
      className={cn(
        "relative w-full rounded-3xl border border-blue-900/15 dark:border-white/10 glass-panel p-5 sm:p-8 lg:p-10 shadow-2xl overflow-hidden",
        className
      )}
    >
      <div
        className={cn(
          "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center",
          photoSide === "right" && "lg:[&>*:first-child]:order-2"
        )}
      >
        {/* Active Project Image Preview */}
        <div className="lg:col-span-6 w-full">
          <div
            onClick={() => onItemClick?.(activeItem, activeIndex)}
            className={cn(
              "relative w-full overflow-hidden border border-blue-900/15 dark:border-white/15 bg-slate-950/90 shadow-2xl group",
              onItemClick && "cursor-pointer",
              aspectClass
            )}
            style={{ borderRadius: `${photoRadius}px` }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.image + activeIndex}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={activeItem.image}
                  alt={activeItem.imageAlt || activeItem.label}
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
            </AnimatePresence>

            {/* Subtle top-left & top-right badges */}
            <div className="absolute inset-x-0 top-0 p-3.5 flex items-center justify-between bg-gradient-to-b from-black/60 via-black/20 to-transparent pointer-events-none">
              {activeItem.category ? (
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-black/55 backdrop-blur-md text-white border border-white/15">
                  {activeItem.category}
                  {activeItem.year ? ` · ${activeItem.year}` : ""}
                </span>
              ) : (
                <span />
              )}
              <span className="w-7 h-7 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>

        {/* Curved Inertial Wheel Picker */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          {/* Desktop Arc Wheel */}
          <div
            className="hidden sm:flex relative h-[320px] items-center select-none touch-none cursor-grab active:cursor-grabbing overflow-hidden"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            {/* Center Selection Guide Line */}
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-11 rounded-xl border border-blue-900/15 dark:border-white/15 bg-blue-950/[0.04] dark:bg-white/[0.05] pointer-events-none"
            />

            <div className="relative w-full h-full flex items-center">
              {offsets.map((slotOffset) => {
                const baseIdx = Math.round(virtualIndex);
                const frac = virtualIndex - baseIdx;
                const itemIdx = normalizeIndex(baseIdx + slotOffset);
                const item = items[itemIdx];
                if (!item) return null;

                const effectiveOffset = slotOffset - frac;
                const angleDeg = effectiveOffset * spacing;
                const angleRad = (angleDeg * Math.PI) / 180;

                // Arc coordinates on the wheel
                const y = Math.sin(angleRad) * (radius * 0.72);
                const x = (Math.cos(angleRad) - 1) * (radius * 0.28);
                const dist = Math.abs(effectiveOffset);
                const opacity = Math.max(0.16, 1 - dist * 0.26);
                const scale = Math.max(0.84, 1.04 - dist * 0.06);
                const isCenter = dist < 0.45;

                return (
                  <button
                    key={`${slotOffset}-${itemIdx}`}
                    type="button"
                    onClick={() => handleSelectOffset(slotOffset)}
                    className={cn(
                      "absolute left-4 right-12 text-left transition-colors duration-150 flex items-center justify-between gap-3 py-1.5 px-3 rounded-lg cursor-pointer",
                      isCenter
                        ? "text-blue-950 dark:text-white font-black"
                        : "text-blue-900/55 dark:text-slate-400 font-semibold hover:text-blue-950 dark:hover:text-slate-200"
                    )}
                    style={{
                      transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
                      opacity,
                    }}
                  >
                    <span className="truncate text-base md:text-lg tracking-tight">
                      {item.label}
                    </span>
                    <span className="font-mono text-[11px] opacity-60 shrink-0">
                      {String(itemIdx + 1).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Up / Down Controls */}
            <div className="absolute right-1 top-1/2 -translate-y-1/2 flex flex-col gap-1.5 z-10">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous project"
                className="p-2 rounded-full border border-blue-900/15 dark:border-white/15 bg-white/80 dark:bg-white/10 text-blue-950 dark:text-white hover:scale-105 active:scale-95 transition-all shadow-sm cursor-pointer"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next project"
                className="p-2 rounded-full border border-blue-900/15 dark:border-white/15 bg-white/80 dark:bg-white/10 text-blue-950 dark:text-white hover:scale-105 active:scale-95 transition-all shadow-sm cursor-pointer"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mobile Compact Wheel List */}
          <div className="flex sm:hidden flex-col gap-2">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-blue-900/60 dark:text-slate-400">
                {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label="Previous project"
                  className="p-1.5 rounded-full border border-blue-900/15 dark:border-white/15 bg-white/80 dark:bg-white/10 text-blue-950 dark:text-white"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label="Next project"
                  className="p-1.5 rounded-full border border-blue-900/15 dark:border-white/15 bg-white/80 dark:bg-white/10 text-blue-950 dark:text-white"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-1.5 max-h-[210px] overflow-y-auto pr-1">
              {items.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.label + idx}
                    type="button"
                    onClick={() => animateTo(idx)}
                    className={cn(
                      "w-full text-left px-3.5 py-2.5 rounded-xl border text-sm font-bold transition-all flex items-center justify-between gap-2",
                      isSelected
                        ? "bg-blue-950 text-white border-blue-950 dark:bg-white dark:text-slate-950 dark:border-white shadow-md"
                        : "bg-white/60 dark:bg-white/[0.04] text-blue-950/80 dark:text-slate-300 border-blue-900/10 dark:border-white/10"
                    )}
                  >
                    <span className="truncate">{item.label}</span>
                    <span className="font-mono text-[10px] opacity-70 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WheelCarousel;
