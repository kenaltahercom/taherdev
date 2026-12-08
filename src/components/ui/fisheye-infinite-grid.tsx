"use client";

import React, {
  useRef,
  useState,
  useEffect,
  useMemo,
} from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { achievementsData } from "@/data/achievements";
import { ArrowUpRight, Move, Sparkles } from "lucide-react";

export interface FisheyeGridItem {
  id?: string;
  title?: string;
  image?: string;
  src?: string;
  badge?: string;
  organizer?: string;
  date?: string;
  description?: string;
  onClick?: () => void;
}

export interface FisheyeInfiniteGridProps {
  items?: FisheyeGridItem[];
  tileWidth?: number;
  tileHeight?: number;
  gap?: number;
  lensStrength?: number;
  theme?: "dark" | "light" | "system";
  hoverNudge?: number;
  inertia?: number;
  wheelSensitivity?: number;
  className?: string;
  showCustomCursor?: boolean;
  onItemClick?: (item: FisheyeGridItem, index: number) => void;
}

export function FisheyeInfiniteGrid({
  items: itemsProp,
  tileWidth = 280,
  tileHeight = 200,
  gap = 24,
  lensStrength = 0.24,
  inertia = 0.94,
  wheelSensitivity = 0.42,
  className = "",
  showCustomCursor = true,
  onItemClick,
}: FisheyeInfiniteGridProps) {
  const gridItems: FisheyeGridItem[] = useMemo(() => {
    if (itemsProp && itemsProp.length > 0) return itemsProp;
    return achievementsData.map((item) => ({
      id: item.id,
      title: item.title,
      image: item.image,
      src: item.image,
      badge: item.badge,
      organizer: item.organizer,
      date: item.date,
      description: item.description,
    }));
  }, [itemsProp]);

  const containerRef = useRef<HTMLDivElement>(null);

  const offsetRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const pointerStartRef = useRef({ x: 0, y: 0 });
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const rafIdRef = useRef<number | null>(null);
  const [viewport, setViewport] = useState({ w: 1200, h: 680 });
  const [offsetTick, setOffsetTick] = useState({ x: 0, y: 0 });

  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isPointerDown, setIsPointerDown] = useState(false);
  const [hoveredTileTitle, setHoveredTileTitle] = useState<string | null>(null);

  // Measure container size safely in an effect
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => {
      setViewport({ w: el.clientWidth || 1200, h: el.clientHeight || 680 });
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Inertia physics loop
  useEffect(() => {
    const step = () => {
      if (!isDraggingRef.current) {
        if (
          Math.abs(velocityRef.current.x) > 0.05 ||
          Math.abs(velocityRef.current.y) > 0.05
        ) {
          offsetRef.current.x += velocityRef.current.x;
          offsetRef.current.y += velocityRef.current.y;
          velocityRef.current.x *= inertia;
          velocityRef.current.y *= inertia;
          setOffsetTick({ x: offsetRef.current.x, y: offsetRef.current.y });
        }
      }
      rafIdRef.current = requestAnimationFrame(step);
    };
    rafIdRef.current = requestAnimationFrame(step);
    return () => {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [inertia]);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    setIsPointerDown(true);
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    velocityRef.current = { x: 0, y: 0 };
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setCursorPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }

    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;

    offsetRef.current.x += dx;
    offsetRef.current.y += dy;
    velocityRef.current.x = dx * 0.85;
    velocityRef.current.y = dy * 0.85;

    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    setOffsetTick({ x: offsetRef.current.x, y: offsetRef.current.y });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDraggingRef.current = false;
    setIsPointerDown(false);
    try {
      (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    // Allow normal vertical page scrolling unless holding Shift or scrolling horizontally
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) && !e.shiftKey) return;
    offsetRef.current.x -= e.deltaX * wheelSensitivity;
    offsetRef.current.y -= e.deltaY * wheelSensitivity;
    velocityRef.current.x = -e.deltaX * wheelSensitivity * 0.4;
    velocityRef.current.y = -e.deltaY * wheelSensitivity * 0.4;
    setOffsetTick({ x: offsetRef.current.x, y: offsetRef.current.y });
  };

  const cols = 4;

  const tiles = useMemo(() => {
    const vw = viewport.w;
    const vh = viewport.h;
    const cx = vw / 2;
    const cy = vh / 2;
    const maxR = Math.sqrt(cx * cx + cy * cy) || 1;

    const extraCols = 2;
    const extraRows = 2;
    const colCount = Math.ceil(vw / (tileWidth + gap)) + extraCols * 2;
    const rowCount = Math.ceil(vh / (tileHeight + gap)) + extraRows * 2;

    const baseCol = Math.floor(-offsetTick.x / (tileWidth + gap)) - extraCols;
    const baseRow = Math.floor(-offsetTick.y / (tileHeight + gap)) - extraRows;

    const result: React.ReactNode[] = [];

    for (let r = 0; r < rowCount; r++) {
      for (let c = 0; c < colCount; c++) {
        const gridCol = baseCol + c;
        const gridRow = baseRow + r;

        const rawX = gridCol * (tileWidth + gap) + offsetTick.x;
        const rawY = gridRow * (tileHeight + gap) + offsetTick.y;

        const tileCenterX = rawX + tileWidth / 2;
        const tileCenterY = rawY + tileHeight / 2;

        const dx = tileCenterX - cx;
        const dy = tileCenterY - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const normDist = Math.min(dist / maxR, 1.4);

        const bendFactor = 1 - lensStrength * (normDist * normDist);
        const projectedX = cx + dx * bendFactor - tileWidth / 2;
        const projectedY = cy + dy * bendFactor - tileHeight / 2;

        const scale = Math.max(0.68, 1.12 - lensStrength * 1.35 * normDist);
        const rotateX = -(dy / (cy || 1)) * 14 * lensStrength;
        const rotateY = (dx / (cx || 1)) * 14 * lensStrength;
        const opacity = Math.max(0.25, 1 - normDist * 0.68);

        const itemIndex =
          (((gridRow * cols + gridCol) % gridItems.length) + gridItems.length) %
          gridItems.length;
        const item = gridItems[itemIndex];
        if (!item) continue;

        const imageSrc = item.image || item.src || "/images/placeholder.jpg";

        result.push(
          <div
            key={`${gridCol}-${gridRow}-${itemIndex}`}
            className="absolute rounded-2xl overflow-hidden cursor-pointer select-none group"
            style={{
              width: tileWidth,
              height: tileHeight,
              transform: `translate3d(${projectedX}px, ${projectedY}px, 0) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
              opacity,
              zIndex: Math.round(100 - dist * 0.1),
            }}
            onClick={(e) => {
              const movedX = Math.abs(e.clientX - pointerStartRef.current.x);
              const movedY = Math.abs(e.clientY - pointerStartRef.current.y);
              if (movedX < 8 && movedY < 8) {
                item.onClick?.();
                onItemClick?.(item, itemIndex);
              }
            }}
            onMouseEnter={() => setHoveredTileTitle(item.title || "Dokumentasi")}
            onMouseLeave={() => setHoveredTileTitle(null)}
          >
            <div className="relative w-full h-full bg-slate-900/90 border border-blue-900/20 dark:border-white/15 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 group-hover:border-blue-600/50 dark:group-hover:border-white/40">
              <Image
                src={imageSrc}
                alt={item.title || "Dokumentasi Perjalanan"}
                fill
                unoptimized
                sizes="(max-width: 768px) 280px, 320px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-300" />

              <div className="absolute inset-0 p-3.5 flex flex-col justify-between z-10">
                <div className="flex items-center justify-between gap-2">
                  {item.badge ? (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-black/55 backdrop-blur-md text-white border border-white/15">
                      {item.badge}
                    </span>
                  ) : (
                    <span />
                  )}

                  <div className="w-6 h-6 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>

                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white line-clamp-2 leading-snug drop-shadow-md">
                    {item.title}
                  </h4>
                  {item.organizer ? (
                    <p className="text-[10px] text-slate-300 truncate mt-1">
                      {item.organizer}
                    </p>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        );
      }
    }
    return result;
  }, [
    viewport,
    offsetTick,
    gridItems,
    tileWidth,
    tileHeight,
    gap,
    lensStrength,
    onItemClick,
  ]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full h-full min-h-[620px] overflow-hidden select-none touch-none bg-transparent",
        showCustomCursor ? "cursor-none" : "cursor-grab active:cursor-grabbing",
        className
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsPointerDown(false);
        isDraggingRef.current = false;
        setHoveredTileTitle(null);
      }}
      onWheel={handleWheel}
    >
      {/* 3D Perspective Canvas Container with transparent radial edge mask (no solid background shadow box!) */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          perspective: 1200,
          maskImage:
            "radial-gradient(ellipse 90% 88% at 50% 50%, #000 64%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 88% at 50% 50%, #000 64%, transparent 100%)",
        }}
      >
        {tiles}
      </div>

      {/* Top Floating Badge */}
      <div className="absolute top-6 right-6 sm:right-10 z-30 pointer-events-none flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 dark:bg-white/10 backdrop-blur-md border border-white/15 shadow-lg">
        <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
        <span className="text-[11px] sm:text-xs font-mono font-bold tracking-wider uppercase text-white">
          Drag to Explore
        </span>
      </div>

      {/* Interactive Custom Animated Cursor Badge */}
      {showCustomCursor && isHovered && (
        <motion.div
          className="pointer-events-none absolute z-40 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 px-3.5 py-2 rounded-full bg-blue-950 text-white dark:bg-white dark:text-slate-950 font-mono text-xs font-black uppercase tracking-wider shadow-xl border border-white/25"
          style={{
            left: cursorPos.x,
            top: cursorPos.y,
          }}
          animate={{
            scale: isPointerDown ? 0.88 : hoveredTileTitle ? 1.08 : 1,
          }}
          transition={{
            type: "spring",
            stiffness: 450,
            damping: 32,
          }}
        >
          {hoveredTileTitle ? (
            <>
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>Buka</span>
            </>
          ) : isPointerDown ? (
            <span>Panning</span>
          ) : (
            <>
              <Move className="w-3.5 h-3.5" />
              <span>Drag</span>
            </>
          )}
        </motion.div>
      )}
    </div>
  );
}

export default FisheyeInfiniteGrid;
