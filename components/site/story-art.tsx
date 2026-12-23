"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { asset, type Art } from "@/lib/content";

type CameraMove = {
  src: string;
  alt: string;
  position: string;
  from: { scale: number; x: string; y: string };
  to: { scale: number; x: string; y: string };
  duration: number;
  grade: string;
  filter?: string;
};

export const STORY_MEDIA = [
  "/story/01-childhood.jpg",
  "/story/02-code.jpg",
  "/story/03-circuit.jpg",
  "/story/04-engineering.jpg",
  "/story/05-software.jpg",
  "/story/07-finale.jpg",
];

const SCENE_CONFIG: Record<Art, CameraMove> = {
  kid: {
    src: "/story/01-childhood.jpg",
    alt: "Young boy examining a vintage brass radio on a sunlit Chennai terrace",
    position: "48% 42%",
    from: { scale: 1.02, x: "-1.5%", y: "0%" },
    to: { scale: 1.11, x: "1.8%", y: "-1%" },
    duration: 14,
    grade: "radial-gradient(ellipse at 55% 40%, rgba(255,196,120,0.08) 0%, rgba(10,6,4,0.34) 100%)",
  },
  code: {
    src: "/story/02-code.jpg",
    alt: "Teenage protagonist illuminated by a vintage CRT monitor at dusk",
    position: "52% 40%",
    from: { scale: 1.1, x: "2%", y: "0%" },
    to: { scale: 1.02, x: "-1.5%", y: "0.5%" },
    duration: 14,
    grade: "radial-gradient(ellipse at 32% 45%, rgba(110,165,255,0.08) 0%, rgba(8,8,16,0.38) 100%)",
  },
  circuit: {
    src: "/story/03-circuit.jpg",
    alt: "Focused student soldering a green circuit board as a gentle ribbon of smoke rises",
    position: "50% 48%",
    from: { scale: 1.02, x: "1.5%", y: "1%" },
    to: { scale: 1.12, x: "-1.8%", y: "-1.5%" },
    duration: 14,
    grade: "radial-gradient(ellipse at 50% 62%, rgba(255,180,95,0.09) 0%, rgba(8,6,4,0.36) 100%)",
  },
  engineering: {
    src: "/story/04-engineering.jpg",
    alt: "Engineering student studying an IoT sensor prototype and oscilloscope in a blue-hour lab",
    position: "48% 36%",
    from: { scale: 1.06, x: "-2.2%", y: "0%" },
    to: { scale: 1.13, x: "1.6%", y: "-1%" },
    duration: 15,
    grade: "radial-gradient(ellipse at 48% 38%, rgba(120,180,210,0.07) 0%, rgba(6,10,14,0.38) 100%)",
  },
  software: {
    src: "/story/05-software.jpg",
    alt: "Young software engineer working late by a rain-streaked window with dual monitors",
    position: "46% 38%",
    from: { scale: 1.12, x: "-1%", y: "-0.8%" },
    to: { scale: 1.02, x: "1.2%", y: "0.5%" },
    duration: 15,
    grade: "radial-gradient(ellipse at 65% 40%, rgba(255,176,100,0.06) 0%, rgba(5,5,10,0.44) 100%)",
  },
  work: {
    src: "/story/05-software.jpg",
    alt: "Close-up of the engineer reviewing notes and design sketches under a warm amber desk lamp",
    position: "74% 38%",
    from: { scale: 1.28, x: "2.2%", y: "-1%" },
    to: { scale: 1.16, x: "-2%", y: "1%" },
    duration: 14,
    grade: "linear-gradient(125deg, rgba(255,178,96,0.14) 0%, rgba(20,12,6,0.28) 55%, rgba(0,0,0,0.52) 100%)",
    filter: "sepia(0.18) saturate(1.06) contrast(1.04) brightness(0.95)",
  },
  weave: {
    src: "/story/07-finale.jpg",
    alt: "Engineer seated calmly in a sunlit glass rooftop studio overlooking the Chennai skyline at dawn",
    position: "54% 40%",
    from: { scale: 1.13, x: "1.4%", y: "1%" },
    to: { scale: 1.01, x: "-0.8%", y: "-0.5%" },
    duration: 16,
    grade: "radial-gradient(ellipse at 25% 40%, rgba(255,212,140,0.1) 0%, rgba(8,6,4,0.3) 100%)",
  },
};

const MOTES = [
  { left: "14%", top: "68%", size: 2.5, dur: 11, delay: 0, dx: 18, dy: -90 },
  { left: "26%", top: "48%", size: 2, dur: 14, delay: 1.5, dx: -14, dy: -76 },
  { left: "39%", top: "74%", size: 3, dur: 12, delay: 0.7, dx: 22, dy: -108 },
  { left: "52%", top: "56%", size: 2, dur: 15, delay: 2.4, dx: -18, dy: -82 },
  { left: "63%", top: "64%", size: 2.5, dur: 13, delay: 1.1, dx: 16, dy: -96 },
  { left: "74%", top: "42%", size: 2, dur: 16, delay: 3.1, dx: -20, dy: -72 },
  { left: "84%", top: "70%", size: 3, dur: 12.5, delay: 0.4, dx: -12, dy: -88 },
  { left: "20%", top: "30%", size: 1.8, dur: 15, delay: 2.8, dx: 12, dy: -60 },
  { left: "68%", top: "28%", size: 2, dur: 13.5, delay: 1.9, dx: 15, dy: -66 },
];

const GRAIN_DATA_URI =
  "data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";

export function FilmAtmosphere({ still, dim = false }: { still: boolean; dim?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Subtle optical vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: dim
            ? "radial-gradient(ellipse at center, rgba(10,9,8,0.35) 0%, rgba(5,5,5,0.88) 100%)"
            : "radial-gradient(ellipse at center, rgba(0,0,0,0) 46%, rgba(0,0,0,0.58) 100%)",
        }}
      />

      {/* Fine cinema film grain */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{ backgroundImage: `url("${GRAIN_DATA_URI}")`, backgroundSize: "180px 180px" }}
      />

      {/* Gentle sunlit dust motes */}
      {!still &&
        MOTES.map((m, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-[#fff5de]/60 will-change-transform"
            style={{
              left: m.left,
              top: m.top,
              width: m.size,
              height: m.size,
              filter: "blur(0.4px)",
            }}
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={{ opacity: [0, 0.55, 0], x: [0, m.dx], y: [0, m.dy] }}
            transition={{ duration: m.dur, repeat: Infinity, delay: m.delay, ease: "easeInOut" }}
          />
        ))}
    </div>
  );
}

export function StoryBackdrop({
  src,
  position = "50% 42%",
  still,
}: {
  src: string;
  position?: string;
  still: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-[#070706]">
      {!failed && (
        <motion.img
          src={asset(src)}
          alt=""
          referrerPolicy="no-referrer"
          draggable={false}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover opacity-[0.28] will-change-transform"
          style={{ objectPosition: position, filter: "blur(1.5px) saturate(0.85) contrast(1.06)" }}
          initial={still ? { scale: 1.04 } : { scale: 1.05 }}
          animate={still ? { scale: 1.04 } : { scale: 1.12 }}
          transition={{ duration: 20, ease: "linear" }}
        />
      )}
      <FilmAtmosphere still={still} dim />
    </div>
  );
}

export function StoryArt({ art, still }: { art: Art; still: boolean }) {
  const cfg = SCENE_CONFIG[art];
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0b0a09]">
      {!failed ? (
        <motion.div
          className="absolute inset-0 will-change-transform"
          initial={still ? { scale: 1.01, x: "0%", y: "0%" } : cfg.from}
          animate={still ? { scale: 1.01, x: "0%", y: "0%" } : cfg.to}
          transition={{ duration: cfg.duration, ease: "easeOut" }}
        >
          <img
            src={asset(cfg.src)}
            alt={cfg.alt}
            referrerPolicy="no-referrer"
            draggable={false}
            loading="eager"
            onError={() => setFailed(true)}
            className="h-full w-full select-none object-cover"
            style={{ objectPosition: cfg.position, filter: cfg.filter }}
          />
        </motion.div>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse at 50% 45%, #23201c 0%, #090807 100%)",
          }}
        />
      )}

      {/* Scene lighting grade */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: cfg.grade }} />

      {/* Optical vignette, film grain, and drifting motes */}
      <FilmAtmosphere still={still} />
    </div>
  );
}
