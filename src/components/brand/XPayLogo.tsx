"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface XPayLogoProps {
  variant?: "full" | "compact" | "emblem";
  size?: "xs" | "sm" | "md" | "lg";
  animated?: boolean;
  className?: string;
}

const SIZE_MAP = {
  xs: { icon: 22, title: "text-xs", expert: "text-[7px] tracking-[0.22em]", gap: "gap-1.5" },
  sm: { icon: 28, title: "text-sm", expert: "text-[8px] tracking-[0.24em]", gap: "gap-2" },
  md: { icon: 34, title: "text-base", expert: "text-[9px] tracking-[0.26em]", gap: "gap-2.5" },
  lg: { icon: 44, title: "text-xl", expert: "text-[10px] tracking-[0.28em]", gap: "gap-3" },
};

export function XPayLogo({
  variant = "full",
  size = "sm",
  animated = true,
  className,
}: XPayLogoProps) {
  const uid = useId().replace(/:/g, "");
  const gradMain = `xpay-lime-${uid}`;
  const gradRing = `xpay-ring-${uid}`;
  const glowId = `xpay-glow-${uid}`;
  const cfg = SIZE_MAP[size];

  return (
    <div className={cn("inline-flex items-center select-none", cfg.gap, className)}>
      {/* Animated neon-emerald/lime X emblem */}
      <motion.div
        className="relative shrink-0"
        style={{ width: cfg.icon, height: cfg.icon }}
        whileHover={animated ? { scale: 1.06 } : undefined}
        transition={{ type: "spring", stiffness: 360, damping: 22 }}
      >
        {animated && (
          <motion.div
            className="pointer-events-none absolute -inset-1 rounded-full opacity-40 blur-md"
            style={{
              background:
                "radial-gradient(circle, rgba(132,204,22,0.55) 0%, rgba(16,185,129,0.28) 55%, transparent 75%)",
            }}
            animate={{ opacity: [0.28, 0.55, 0.28], scale: [0.94, 1.06, 0.94] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          />
        )}

        <svg
          width={cfg.icon}
          height={cfg.icon}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative block"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradMain} x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#bef264" />
              <stop offset="48%" stopColor="#84cc16" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
            <linearGradient id={gradRing} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#a3e635" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#10b981" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#84cc16" stopOpacity="0.85" />
            </linearGradient>
            <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Dark obsidian container */}
          <rect
            x="2"
            y="2"
            width="44"
            height="44"
            rx="13"
            fill="#090d0b"
            stroke={`url(#${gradRing})`}
            strokeWidth="1.5"
          />

          {/* Subtle circuit nodes */}
          <circle cx="10.5" cy="10.5" r="1" fill="#84cc16" opacity="0.45" />
          <circle cx="37.5" cy="10.5" r="1" fill="#10b981" opacity="0.45" />
          <circle cx="10.5" cy="37.5" r="1" fill="#10b981" opacity="0.45" />
          <circle cx="37.5" cy="37.5" r="1" fill="#84cc16" opacity="0.45" />

          {/* Interlocking X ribbon - back stroke */}
          <motion.path
            d="M14 14.5L34 33.5"
            stroke={`url(#${gradMain})`}
            strokeWidth="5.2"
            strokeLinecap="round"
            opacity="0.45"
            initial={animated ? { pathLength: 0.2, opacity: 0 } : false}
            animate={{ pathLength: 1, opacity: 0.45 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Interlocking X ribbon - primary crisp strokes */}
          <motion.path
            d="M14 14.5L34 33.5"
            stroke="#d9f99d"
            strokeWidth="2.1"
            strokeLinecap="round"
            filter={`url(#${glowId})`}
            initial={animated ? { pathLength: 0 } : false}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M34 14.5L14 33.5"
            stroke={`url(#${gradMain})`}
            strokeWidth="5.4"
            strokeLinecap="round"
            filter={`url(#${glowId})`}
            initial={animated ? { pathLength: 0 } : false}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M34 14.5L14 33.5"
            stroke="#ecfccb"
            strokeWidth="1.6"
            strokeLinecap="round"
            initial={animated ? { pathLength: 0 } : false}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      </motion.div>

      {/* Wordmark */}
      {variant !== "emblem" && (
        <div className="flex flex-col leading-none">
          <span className={cn("font-bold tracking-tight flex items-baseline", cfg.title)}>
            <span className="bg-gradient-to-r from-lime-500 via-emerald-500 to-emerald-600 dark:from-lime-300 dark:via-lime-400 dark:to-emerald-400 bg-clip-text text-transparent font-extrabold">
              X
            </span>
            <span className="text-foreground">Pay</span>
            {variant === "compact" && (
              <span className="ml-1 text-[0.62em] font-bold uppercase tracking-[0.16em] text-emerald-600 dark:text-lime-400">
                EXPERT
              </span>
            )}
          </span>
          {variant === "full" && (
            <span
              className={cn(
                "font-bold uppercase text-emerald-600 dark:text-lime-400 mt-0.5",
                cfg.expert
              )}
            >
              EXPERT
            </span>
          )}
        </div>
      )}
    </div>
  );
}
