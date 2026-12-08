"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface LayeredStackProps {
  children: React.ReactNode;
  className?: string;
}

export function LayeredStack({ children, className }: LayeredStackProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const childArray = React.Children.toArray(children);
  const count = childArray.length;
  const mid = (count - 1) / 2;

  return (
    <div
      className={cn("relative w-full", className)}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => {
        setIsExpanded(false);
        setHoveredIdx(null);
      }}
    >
      {childArray.map((child, idx) => {
        const offsetFromMid = idx - mid;
        const isCardHovered = hoveredIdx === idx;

        // Resting state on desktop: subtle tucked overlap + slight depth tilt.
        // Expanded state (hover on container): spreads cleanly into alignment.
        const restX = offsetFromMid * -18;
        const restY = Math.abs(offsetFromMid) * 10;
        const restRotate = offsetFromMid * -2.2;

        return (
          <motion.div
            key={idx}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="relative h-full will-change-transform"
            initial={false}
            animate={{
              x: isExpanded ? 0 : restX,
              y: isCardHovered ? -8 : isExpanded ? 0 : restY,
              rotate: isExpanded ? 0 : restRotate,
              scale: isCardHovered ? 1.02 : 1,
              zIndex: isCardHovered ? 30 : count - Math.abs(Math.round(offsetFromMid)),
            }}
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 24,
              mass: 0.85,
            }}
          >
            {child}
          </motion.div>
        );
      })}
    </div>
  );
}

export default LayeredStack;
