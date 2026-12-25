"use client";

import React from "react";
import { useSeasonalPalette } from "@/hooks/useSeasonalPalette";

interface ParticleSpec {
  left: string;
  top?: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
}

const SNOWFLAKES: ParticleSpec[] = [
  { left: "5%", size: 18, duration: "15s", delay: "-2s", opacity: 0.5 },
  { left: "14%", size: 12, duration: "19s", delay: "-7s", opacity: 0.35 },
  { left: "24%", size: 20, duration: "14s", delay: "-5s", opacity: 0.52 },
  { left: "34%", size: 14, duration: "21s", delay: "-11s", opacity: 0.38 },
  { left: "45%", size: 16, duration: "16s", delay: "-3s", opacity: 0.45 },
  { left: "56%", size: 22, duration: "18s", delay: "-9s", opacity: 0.5 },
  { left: "66%", size: 13, duration: "22s", delay: "-14s", opacity: 0.35 },
  { left: "76%", size: 18, duration: "15s", delay: "-6s", opacity: 0.48 },
  { left: "86%", size: 14, duration: "17s", delay: "-1s", opacity: 0.4 },
  { left: "94%", size: 17, duration: "20s", delay: "-12s", opacity: 0.45 },
];

const FIREWORKS: ParticleSpec[] = [
  { left: "12%", top: "14%", size: 120, duration: "4.6s", delay: "0s", opacity: 0.7 },
  { left: "78%", top: "18%", size: 140, duration: "5.2s", delay: "-1.8s", opacity: 0.75 },
  { left: "48%", top: "10%", size: 100, duration: "4.2s", delay: "-3.1s", opacity: 0.6 },
  { left: "86%", top: "48%", size: 110, duration: "5.6s", delay: "-2.4s", opacity: 0.55 },
  { left: "8%", top: "54%", size: 96, duration: "4.8s", delay: "-0.9s", opacity: 0.5 },
];

const EMBERS: ParticleSpec[] = [
  { left: "10%", size: 6, duration: "13s", delay: "-2s", opacity: 0.55 },
  { left: "22%", size: 8, duration: "16s", delay: "-6s", opacity: 0.45 },
  { left: "38%", size: 5, duration: "14s", delay: "-9s", opacity: 0.5 },
  { left: "54%", size: 7, duration: "18s", delay: "-4s", opacity: 0.48 },
  { left: "70%", size: 6, duration: "15s", delay: "-11s", opacity: 0.55 },
  { left: "82%", size: 9, duration: "17s", delay: "-7s", opacity: 0.42 },
  { left: "92%", size: 5, duration: "12s", delay: "-1s", opacity: 0.5 },
];

/**
 * Renders an unmistakable, non-intrusive festive atmosphere overlay
 * tailored to the active holiday season (snowflakes, fireworks, cobwebs, embers).
 */
export function SeasonalBackdrop() {
  const { id: season } = useSeasonalPalette();

  if (season === "default") return null;

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 overflow-hidden z-0"
      style={{ opacity: "var(--seasonal-backdrop-opacity)" }}
    >
      {/* Top festive dual ambient glow */}
      <div
        className="absolute -top-32 -left-24 w-[520px] h-[360px] rounded-full blur-[120px]"
        style={{ background: "var(--hero-glow)" }}
      />
      <div
        className="absolute -top-24 right-0 w-[460px] h-[340px] rounded-full blur-[120px]"
        style={{ background: "var(--hero-glow-secondary)" }}
      />

      {season === "christmas" && (
        <>
          {/* Detailed 6-pointed crystalline snowflakes */}
          {SNOWFLAKES.map((flake, idx) => (
            <svg
              key={idx}
              viewBox="0 0 32 32"
              width={flake.size}
              height={flake.size}
              className="seasonal-fall absolute -top-8"
              style={{
                left: flake.left,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
                opacity: flake.opacity,
                color: idx % 2 === 0 ? "var(--seasonal-flake-a)" : "var(--seasonal-flake-b)",
              }}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Main 3 axes */}
              <line x1="16" y1="2" x2="16" y2="30" />
              <line x1="3.88" y1="9" x2="28.12" y2="23" />
              <line x1="3.88" y1="23" x2="28.12" y2="9" />
              {/* Dendritic crystal tips */}
              <path d="M13 6 L16 9 L19 6" />
              <path d="M13 26 L16 23 L19 26" />
              <path d="M6.5 13.5 L10 12.5 L9 9" />
              <path d="M23 23 L22 19.5 L25.5 18.5" />
              <path d="M9 23 L10 19.5 L6.5 18.5" />
              <path d="M25.5 13.5 L22 12.5 L23 9" />
            </svg>
          ))}
        </>
      )}

      {season === "new-year" && (
        <>
          {/* Radiating geometric firework bursts */}
          {FIREWORKS.map((fw, idx) => (
            <svg
              key={idx}
              viewBox="0 0 120 120"
              width={fw.size}
              height={fw.size}
              className="seasonal-firework absolute"
              style={{
                left: fw.left,
                top: fw.top,
                animationDuration: fw.duration,
                animationDelay: fw.delay,
                opacity: fw.opacity,
                color: idx % 2 === 0 ? "var(--accent-soft)" : "var(--seasonal-spark-b)",
              }}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <circle cx="60" cy="60" r="3" fill="currentColor" stroke="none" />
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const x1 = 60 + Math.cos(rad) * 14;
                const y1 = 60 + Math.sin(rad) * 14;
                const x2 = 60 + Math.cos(rad) * (deg % 60 === 0 ? 48 : 36);
                const y2 = 60 + Math.sin(rad) * (deg % 60 === 0 ? 48 : 36);
                const tx = 60 + Math.cos(rad) * (deg % 60 === 0 ? 54 : 42);
                const ty = 60 + Math.sin(rad) * (deg % 60 === 0 ? 54 : 42);
                return (
                  <g key={deg}>
                    <line x1={x1} y1={y1} x2={x2} y2={y2} strokeDasharray="4 4" />
                    <circle cx={tx} cy={ty} r="1.75" fill="currentColor" stroke="none" />
                  </g>
                );
              })}
            </svg>
          ))}
        </>
      )}

      {season === "halloween" && (
        <>
          {/* Top-right geometric cobweb */}
          <svg
            viewBox="0 0 180 180"
            className="absolute top-14 right-0 w-40 h-40 sm:w-56 sm:h-56 opacity-25"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.15"
          >
            <line x1="180" y1="0" x2="18" y2="162" />
            <line x1="180" y1="0" x2="68" y2="176" />
            <line x1="180" y1="0" x2="128" y2="180" />
            <line x1="180" y1="0" x2="0" y2="108" />
            <line x1="180" y1="0" x2="0" y2="48" />
            <path d="M 142 0 Q 146 34 180 38" />
            <path d="M 104 0 Q 114 66 180 76" />
            <path d="M 64 0 Q 82 98 180 116" />
            <path d="M 24 0 Q 52 132 180 156" />
          </svg>

          {/* Bottom-left subtle cobweb */}
          <svg
            viewBox="0 0 160 160"
            className="absolute bottom-0 left-0 w-32 h-32 sm:w-44 sm:h-44 opacity-20"
            fill="none"
            stroke="#a855f7"
            strokeWidth="1.1"
          >
            <line x1="0" y1="160" x2="140" y2="20" />
            <line x1="0" y1="160" x2="105" y2="0" />
            <line x1="0" y1="160" x2="48" y2="0" />
            <line x1="0" y1="160" x2="160" y2="85" />
            <line x1="0" y1="160" x2="160" y2="130" />
            <path d="M 0 120 Q 34 124 38 160" />
            <path d="M 0 78 Q 68 90 78 160" />
            <path d="M 0 34 Q 104 54 122 160" />
          </svg>

          {/* Rising subtle Halloween bats */}
          {EMBERS.map((bat, idx) => (
            <svg
              key={idx}
              viewBox="0 0 32 18"
              width={bat.size * 3.2}
              height={bat.size * 1.8}
              className="seasonal-rise absolute bottom-0"
              style={{
                left: bat.left,
                color: idx % 2 === 0 ? "var(--accent-soft)" : "#a855f7",
                animationDuration: bat.duration,
                animationDelay: bat.delay,
                opacity: bat.opacity * 0.85,
              }}
              fill="currentColor"
            >
              <path d="M16 11c-2.2 0-3.5-1.5-5-3-2.5 2-6 1.5-10-3 1.5 4.5 4 7 7.5 7.5 1.5.2 3 1 4.5 2.5 1-1.2 2-2 3-2 1 0 2 .8 3 2 1.5-1.5 3-2.3 4.5-2.5C27 12 29.5 9.5 31 5c-4 4.5-7.5 5-10 3-1.5 1.5-2.8 3-5 3z" />
            </svg>
          ))}
        </>
      )}

      {season === "valentine" && (
        <>
          {/* Floating Valentine hearts */}
          {EMBERS.map((heart, idx) => (
            <svg
              key={idx}
              viewBox="0 0 24 24"
              width={heart.size * 2.4}
              height={heart.size * 2.4}
              className="seasonal-rise absolute bottom-0"
              style={{
                left: heart.left,
                color: idx % 2 === 0 ? "var(--accent)" : "var(--accent-soft)",
                animationDuration: heart.duration,
                animationDelay: heart.delay,
                opacity: heart.opacity,
              }}
              fill="currentColor"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ))}
        </>
      )}
    </div>
  );
}
