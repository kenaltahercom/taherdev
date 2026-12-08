"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export interface OrbitStackItem {
  name: string;
  role: string;
  description: string;
  initials?: string;
  stat?: string;
  accent?: string;
  image?: string;
  icon?: React.ReactNode;
}

export interface OrbitCardStackProps {
  items: OrbitStackItem[];
  defaultActiveIndex?: number;
  spread?: number;
  lift?: number;
  onActiveChange?: (item: OrbitStackItem, index: number) => void;
  className?: string;
  cardClassName?: string;
}

export function OrbitCardStack({
  items,
  defaultActiveIndex = 0,
  spread = 150,
  lift = 40,
  onActiveChange,
  className,
  cardClassName,
}: OrbitCardStackProps) {
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex);
  const [isHovered, setIsHovered] = useState(false);

  const handleSelect = (index: number) => {
    setActiveIndex(index);
    if (items[index]) {
      onActiveChange?.(items[index]!, index);
    }
  };

  const centerIndex = (items.length - 1) / 2;

  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-visible py-8",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative flex h-[500px] w-full max-w-4xl items-center justify-center">
        {items.map((item, index) => {
          const isActive = index === activeIndex;
          const offsetFromCenter = index - centerIndex;
          const offsetFromActive = index - activeIndex;

          // When hovered, fan out widely; when resting, stay in a compact layered stack
          const targetX = isHovered
            ? offsetFromCenter * spread
            : offsetFromActive * 24;

          const targetY = isActive ? -lift : Math.abs(offsetFromActive) * 6;
          const targetRotate = isHovered
            ? offsetFromCenter * 5
            : offsetFromActive * 3;

          const targetScale = isActive ? 1.03 : 0.96;
          const zIndex = isActive
            ? 30
            : 20 - Math.abs(offsetFromActive);

          const accentColor = item.accent || "#6366f1";

          return (
            <motion.div
              key={item.name + index}
              onClick={() => handleSelect(index)}
              onMouseEnter={() => handleSelect(index)}
              className={cn(
                "absolute top-0 cursor-pointer select-none",
                "w-[290px] sm:w-[330px] md:w-[360px] h-[480px]",
                "rounded-[28px] p-6 sm:p-7 flex flex-col justify-between",
                "bg-slate-900/95 dark:bg-[#0c0d14]/95 text-white",
                "border border-slate-700/60 dark:border-white/15",
                "shadow-[0_25px_50px_-12px_rgba(0,0,0,0.6)] backdrop-blur-2xl",
                "transition-shadow duration-300",
                isActive
                  ? "ring-2 ring-offset-2 ring-offset-transparent shadow-2xl"
                  : "hover:border-slate-500/60 dark:hover:border-white/30",
                cardClassName
              )}
              style={{
                borderColor: isActive ? accentColor : undefined,
                boxShadow: isActive
                  ? `0 25px 50px -12px rgba(0,0,0,0.7), 0 0 25px ${accentColor}33`
                  : undefined,
              }}
              initial={false}
              animate={{
                x: targetX,
                y: targetY,
                rotate: targetRotate,
                scale: targetScale,
                zIndex,
              }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 24,
              }}
            >
              {/* Subtle top ambient glow from card accent */}
              <div
                className="absolute -top-24 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full blur-3xl opacity-20 pointer-events-none"
                style={{ backgroundColor: accentColor }}
              />

              {/* Card Header: Initials Badge & Stat Badge */}
              <div className="relative z-10 flex items-center justify-between gap-3">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center font-mono font-black text-slate-950 text-base shadow-lg"
                  style={{ backgroundColor: accentColor }}
                >
                  {item.icon ? (
                    <div className="w-6 h-6 flex items-center justify-center text-slate-950">
                      {item.icon}
                    </div>
                  ) : (
                    <span>{item.initials || item.name.slice(0, 2).toUpperCase()}</span>
                  )}
                </div>

                {item.stat ? (
                  <span className="px-3 py-1 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider bg-white/10 dark:bg-white/[0.08] border border-white/10 text-slate-200">
                    {item.stat}
                  </span>
                ) : null}
              </div>

              {/* Center Decorative Visual / Image */}
              <div className="relative z-10 my-4 flex-1 flex items-center justify-center">
                {item.image ? (
                  <div className="relative w-full h-40 rounded-2xl overflow-hidden border border-white/10 bg-black/40">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-full h-full min-h-[140px] rounded-2xl border border-dashed border-white/10 bg-white/[0.02] flex flex-col items-center justify-center p-4 text-center">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center mb-2 shadow-inner"
                      style={{ backgroundColor: `${accentColor}25` }}
                    >
                      <div
                        className="w-4 h-4 rounded-full animate-pulse"
                        style={{ backgroundColor: accentColor }}
                      />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                      Domain Capabilities
                    </span>
                  </div>
                )}
              </div>

              {/* Card Footer: Role, Name, Description */}
              <div className="relative z-10 pt-2 border-t border-white/10">
                <p
                  className="font-mono text-[11px] font-bold tracking-widest uppercase mb-1"
                  style={{ color: accentColor }}
                >
                  {item.role}
                </p>
                <h3 className="text-xl font-black tracking-tight text-white leading-snug mb-2">
                  {item.name}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-300 dark:text-slate-400 leading-relaxed line-clamp-3">
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default OrbitCardStack;
