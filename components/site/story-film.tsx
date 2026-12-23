"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { asset, profile, story } from "@/lib/content";
import { FilmAtmosphere, STORY_MEDIA, StoryArt, StoryBackdrop } from "./story-art";

// Scene -1 is the cold open, story.length is the credits. Each chapter plays a title slate, then the cinema frame.
type Beat = "title" | "scene";

const TYPE_MS = 32;
const TITLE_MS = 1450;

function Typed({ lines, count }: { lines: string[]; count: number }) {
  let left = count;
  return (
    <>
      {lines.map((line, i) => {
        const shown = line.slice(0, Math.max(0, left));
        left -= line.length;
        return (
          <p
            key={i}
            className={`[text-shadow:0_2px_12px_rgba(0,0,0,0.65)] ${shown ? "" : "invisible"}`}
          >
            {shown || line}
          </p>
        );
      })}
    </>
  );
}

export function StoryFilm() {
  const still = useReducedMotion() ?? false;
  const router = useRouter();
  const [scene, setScene] = useState(-1);
  const [beat, setBeat] = useState<Beat>("title");
  const [count, setCount] = useState(0);
  const touchX = useRef<number | null>(null);

  const chapter = scene >= 0 && scene < story.length ? story[scene] : null;
  const total = chapter ? chapter.lines.join("").length : 0;
  const typing = beat === "scene" && count < total;

  // Quietly preload all cinema frames so chapter transitions dissolve seamlessly.
  useEffect(() => {
    STORY_MEDIA.forEach((src) => {
      const img = new window.Image();
      img.src = asset(src);
    });
  }, []);

  const go = useCallback((to: number) => {
    setScene(Math.max(-1, Math.min(story.length, to)));
    setBeat("title");
    setCount(0);
  }, []);

  const next = useCallback(() => {
    if (!chapter) return scene < story.length && go(scene + 1);
    if (beat === "title") return setBeat("scene");
    if (typing) return setCount(total);
    go(scene + 1);
  }, [chapter, scene, beat, typing, total, go]);

  const prev = useCallback(() => go(scene - 1), [scene, go]);

  // Title slate holds briefly, then dissolves straight into the scene.
  useEffect(() => {
    if (!chapter || beat !== "title") return;
    const t = window.setTimeout(() => setBeat("scene"), still ? 500 : TITLE_MS);
    return () => window.clearTimeout(t);
  }, [chapter, beat, still]);

  useEffect(() => {
    if (beat !== "scene" || !chapter) return;
    if (still) {
      setCount(total);
      return;
    }
    if (count >= total) return;
    const t = window.setTimeout(() => setCount((c) => c + 1), TYPE_MS);
    return () => window.clearTimeout(t);
  }, [beat, chapter, count, total, still]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
        if ((e.target as HTMLElement | null)?.closest("a, button")) return;
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        prev();
      } else if (e.key === "Escape") {
        router.push("/");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, router]);

  useEffect(() => {
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  const fade = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: still ? 0.2 : 0.72, ease: "easeInOut" as const },
  };
  const key = chapter ? `${scene}-${beat}` : String(scene);

  return (
    <div
      role="region"
      aria-label="My story"
      className="fixed inset-0 z-50 flex cursor-pointer select-none flex-col bg-[#050505] text-[#f5f5f2]"
      onClick={(e) => !(e.target as HTMLElement).closest("a, button") && next()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current !== null) {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (dx > 60) {
            e.preventDefault();
            prev();
          } else if (dx < -60) {
            e.preventDefault();
            next();
          }
        }
        touchX.current = null;
      }}
    >
      {/* Top cinema letterbox */}
      <div className="h-[8vh] max-h-[72px] min-h-[40px] shrink-0 bg-[#050505]" />

      {/* Full-bleed widescreen cinema stage */}
      <div className="relative flex-1 overflow-hidden bg-[#070706]">
        <AnimatePresence mode="wait">
          <motion.div key={key} {...fade} className="absolute inset-0">
            {scene === -1 && (
              <div className="relative flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
                <StoryBackdrop src="/story/07-finale.jpg" position="54% 40%" still={still} />
                <p className="relative font-mono text-[0.75rem] uppercase tracking-[0.4em] text-neutral-300/90">
                  A film by {profile.name}
                </p>
                <h1 className="relative max-w-[18ch] font-serif text-[2rem] leading-[1.15] text-[#f5f5f2] [text-wrap:balance] [text-shadow:0_4px_24px_rgba(0,0,0,0.6)] md:text-[3.5rem]">
                  The answer hiding in the data
                </h1>
                <p className="relative mt-6 text-[0.875rem] tracking-[0.02em] text-neutral-400">
                  Click anywhere to begin
                </p>
              </div>
            )}

            {chapter && beat === "title" && (
              <div className="relative flex h-full flex-col items-center justify-center gap-3 bg-[#050505] px-6 text-center">
                <FilmAtmosphere still={still} dim />
                <p className="relative font-mono text-[0.75rem] uppercase tracking-[0.4em] text-neutral-400">
                  {chapter.label}
                </p>
                <h2 className="relative font-serif text-[2rem] leading-[1.15] text-[#f5f5f2] [text-wrap:balance] md:text-[3rem]">
                  {chapter.title}
                </h2>
              </div>
            )}

            {chapter && beat === "scene" && (
              <>
                <StoryArt art={chapter.art} still={still} />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-6 pb-8 pt-24 md:pb-10">
                  <div
                    aria-live="polite"
                    className="mx-auto max-w-[46ch] space-y-1 text-center text-[1.125rem] leading-[1.45] text-[#f5f5f2] md:text-[1.375rem]"
                  >
                    <Typed lines={chapter.lines} count={count} />
                  </div>
                </div>
              </>
            )}

            {scene === story.length && (
              <div className="relative flex h-full flex-col items-center justify-center gap-5 px-6 text-center">
                <StoryBackdrop src="/story/01-childhood.jpg" position="48% 42%" still={still} />
                <p className="relative font-mono text-[0.75rem] uppercase tracking-[0.4em] text-neutral-400">
                  To be continued
                </p>
                <h2 className="relative max-w-[20ch] font-serif text-[1.75rem] leading-[1.2] text-[#f5f5f2] [text-wrap:balance] [text-shadow:0_4px_24px_rgba(0,0,0,0.6)] md:text-[2.75rem]">
                  Building something with data or AI? Let&apos;s talk.
                </h2>
                <div className="relative mt-2 flex flex-wrap justify-center gap-3 text-[0.9375rem]">
                  <a
                    href={`mailto:${profile.email}`}
                    className="whitespace-nowrap rounded-lg bg-[#f5f5f2] px-4 py-2.5 text-neutral-900 transition-colors hover:bg-white"
                  >
                    Say hello
                  </a>
                  <Link
                    href="/"
                    className="whitespace-nowrap rounded-lg border border-neutral-600 px-4 py-2.5 text-[#f5f5f2] transition-colors hover:border-neutral-300"
                  >
                    See the work
                  </Link>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    className="whitespace-nowrap rounded-lg border border-neutral-600 px-4 py-2.5 text-[#f5f5f2] transition-colors hover:border-neutral-300"
                  >
                    Watch again
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom cinema letterbox with interactive chapter scrubber */}
      <div className="flex h-[8vh] max-h-[76px] min-h-[52px] shrink-0 items-center justify-between gap-4 bg-[#050505] px-5 font-mono text-[0.75rem] text-neutral-400 md:px-8">
        <Link href="/" className="whitespace-nowrap shrink-0 transition-colors hover:text-[#f5f5f2]">
          Esc to leave
        </Link>

        <nav aria-label="Story chapters" className="hidden items-center gap-2 sm:flex">
          {story.map((item, i) => {
            const active = i === scene;
            const visited = scene > i;
            return (
              <button
                key={item.label}
                type="button"
                aria-label={`Go to ${item.label}: ${item.title}`}
                aria-current={active ? "step" : undefined}
                onClick={(e) => {
                  e.stopPropagation();
                  go(i);
                }}
                className="group flex h-8 items-center px-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
              >
                <span
                  className={`block h-[2px] rounded-full transition-all duration-300 ${
                    active
                      ? "w-8 bg-[#f5f5f2]"
                      : visited
                        ? "w-5 bg-neutral-400 group-hover:bg-neutral-200"
                        : "w-5 bg-neutral-700 group-hover:bg-neutral-500"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3 whitespace-nowrap tabular-nums">
          {chapter ? (
            <span>
              {String(scene + 1).padStart(2, "0")} / {String(story.length).padStart(2, "0")}
            </span>
          ) : (
            <span className="text-neutral-500">{scene === -1 ? "Click to start" : "The end"}</span>
          )}
        </div>
      </div>
    </div>
  );
}
