"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { asset, profile, projects } from "@/lib/content";

type Slide = {
  id: string;
  caption: string;
  src: string;
  href: string;
  tint: string;
  objectPosition?: string;
};

type TunnelItem = {
  el: HTMLDivElement;
  z: number;
  xb: number;
  yb: number;
  rz: number;
  ry: number;
  sf: number;
  asp: number;
};

const TINTS = ["#e8e7e2", "#e4e3de", "#ebeae5", "#e2e2dd", "#e6e6e1", "#e9e8e3", "#e5e4df"];
const ZMIN = -2350;
const ZMAX = 560;
const POOL_SIZE = 42;
const AUTOPLAY_PAUSE_SEC = 2.8;
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function seeded(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function buildMediaElement(slide: Slide, eager: boolean) {
  const wrap = document.createElement("div");
  wrap.className = "relative h-full w-full overflow-hidden";
  wrap.style.backgroundColor = slide.tint;

  const fallback = document.createElement("div");
  fallback.className =
    "absolute inset-0 flex items-center justify-center p-4 text-center font-serif text-sm text-neutral-600";
  fallback.textContent = slide.caption;
  fallback.style.display = "none";
  wrap.appendChild(fallback);

  const img = document.createElement("img");
  img.src = slide.src;
  img.alt = slide.caption;
  img.loading = eager ? "eager" : "lazy";
  img.decoding = "async";
  img.draggable = false;
  img.referrerPolicy = "no-referrer";
  img.className = "block h-full w-full object-cover pointer-events-none select-none";
  if (slide.objectPosition) img.style.objectPosition = slide.objectPosition;
  img.onerror = () => {
    img.style.display = "none";
    fallback.style.display = "flex";
  };
  wrap.appendChild(img);

  return wrap;
}

function DigitDrum({ digit }: { digit: number }) {
  return (
    <span className="inline-block h-[1.25em] w-[0.62em] overflow-hidden text-center leading-[1.25em]">
      <span
        className="flex flex-col transition-transform duration-[480ms] ease-[cubic-bezier(0.22,1.18,0.36,1)] motion-reduce:transition-none"
        style={{ transform: `translateY(-${digit * 1.25}em)` }}
      >
        {DIGITS.map((d) => (
          <span key={d} className="block h-[1.25em] leading-[1.25em]">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

export function AboutTeaser() {
  const reduced = useReducedMotion() ?? false;
  const slides = useMemo<Slide[]>(
    () => [
      {
        id: "mubarak",
        caption: profile.name,
        src: asset(profile.photo),
        href: "/about",
        tint: TINTS[0],
        objectPosition: "60% center",
      },
      ...projects.map((p, i) => ({
        id: p.slug,
        caption: p.title,
        src: asset(p.image.src),
        href: `/projects/${p.slug}`,
        tint: TINTS[(i + 1) % TINTS.length],
      })),
    ],
    []
  );

  const [activeIndex, setActiveIndex] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const perspRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  const activeHeroRef = useRef<HTMLDivElement | null>(null);
  const idxRef = useRef(0);
  const zVelRef = useRef(0);
  const targetPtrRef = useRef({ x: 0, y: 0 });
  const currentPtrRef = useRef({ x: 0, y: 0 });
  const dragXRef = useRef(0);
  const apElapsedRef = useRef(0);
  const pauseUntilRef = useRef(0);
  const inViewRef = useRef(false);
  const reducedRef = useRef(reduced);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    reducedRef.current = reduced;
  }, [reduced]);

  const showHero = useCallback(
    (index: number, dir: number, immediate: boolean) => {
      const stack = stackRef.current;
      if (!stack) return;

      const slide = slides[index];
      const inc = document.createElement("div");
      inc.className = "absolute inset-0 overflow-hidden will-change-[transform,opacity]";
      inc.style.borderRadius = "5.5%";
      inc.style.backfaceVisibility = "hidden";
      inc.style.boxShadow =
        "0 32px 72px -18px rgba(28,28,23,0.26), 0 8px 20px -6px rgba(28,28,23,0.12), inset 0 0 0 1px rgba(28,28,23,0.08)";
      inc.appendChild(buildMediaElement(slide, true));

      const sheen = document.createElement("div");
      sheen.className = "pointer-events-none absolute -inset-[20%]";
      sheen.style.background =
        "linear-gradient(112deg, rgba(255,255,255,0) 28%, rgba(255,255,255,0.34) 48%, rgba(255,255,255,0) 72%)";
      sheen.style.transform = "translateX(-120%) skewX(-12deg)";
      sheen.style.mixBlendMode = "screen";
      sheen.style.opacity = "0";
      inc.appendChild(sheen);

      const prev = activeHeroRef.current;
      activeHeroRef.current = inc;
      stack.appendChild(inc);

      if (immediate || reducedRef.current || dir === 0) {
        if (prev) prev.remove();
        return;
      }

      if (prev) {
        prev.style.transition =
          "transform 430ms cubic-bezier(0.32,0.72,0,1), opacity 340ms ease";
        requestAnimationFrame(() => {
          prev.style.transform = `rotateY(${dir * -64}deg) rotateX(5deg) translateZ(-130px) scale(0.87)`;
          prev.style.opacity = "0";
        });
        const t = window.setTimeout(() => prev.remove(), 460);
        timersRef.current.push(t);
      }

      inc.style.transform = `rotateY(${dir * 74}deg) rotateX(-4deg) translateZ(-95px) scale(0.91)`;
      inc.style.opacity = "0";

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          inc.style.transition =
            "transform 640ms cubic-bezier(0.22,1.24,0.36,1), opacity 320ms ease";
          inc.style.transform = "rotateY(0deg) rotateX(0deg) translateZ(0px) scale(1)";
          inc.style.opacity = "1";
          if (typeof sheen.animate === "function") {
            sheen.animate(
              [
                { transform: "translateX(-120%) skewX(-12deg)", opacity: 0 },
                { transform: "translateX(-50%) skewX(-12deg)", opacity: 1, offset: 0.25 },
                { transform: "translateX(130%) skewX(-12deg)", opacity: 0 },
              ],
              { duration: 680, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
            );
          }
        });
      });
    },
    [slides]
  );

  const step = useCallback(
    (delta: number, userInitiated: boolean) => {
      const next = (idxRef.current + delta + slides.length) % slides.length;
      idxRef.current = next;
      zVelRef.current += delta * (reducedRef.current ? 18 : 265);
      if (userInitiated) {
        apElapsedRef.current = 0;
        pauseUntilRef.current = performance.now() + 1800;
      }
      showHero(next, delta, false);
      setActiveIndex(next);
    },
    [showHero, slides.length]
  );

  useEffect(() => {
    const stage = stageRef.current;
    const field = fieldRef.current;
    const persp = perspRef.current;
    const word = wordRef.current;
    if (!stage || !field || !persp || !word) return;

    // Populate the 42-card 3D depth tunnel pool
    const pool: TunnelItem[] = [];
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < POOL_SIZE; i++) {
      const el = document.createElement("div");
      el.className = "pointer-events-none absolute left-1/2 top-1/2 overflow-hidden will-change-[transform,opacity]";
      el.style.borderRadius = "5.5%";
      el.style.backfaceVisibility = "hidden";
      el.style.boxShadow =
        "0 18px 40px -14px rgba(28,28,23,0.20), inset 0 0 0 1px rgba(28,28,23,0.06)";

      const g = i * 2.39996 + (seeded(i + 1) - 0.5) * 0.45;
      const r = 230 + seeded(i + 101) * 390;
      const slide = slides[i % slides.length];
      el.appendChild(buildMediaElement(slide, i < 14));
      fragment.appendChild(el);

      pool.push({
        el,
        z: ZMIN + (i / POOL_SIZE) * (ZMAX - ZMIN),
        xb: Math.cos(g) * r * 1.18,
        yb: Math.sin(g) * r * 0.78,
        rz: (seeded(i + 201) - 0.5) * 14,
        ry: (seeded(i + 301) - 0.5) * 18,
        sf: 0.82 + seeded(i + 401) * 0.38,
        asp: 0.76 + seeded(i + 501) * 0.22,
      });
    }
    field.appendChild(fragment);

    let baseWidth = 142;
    const sizeStage = () => {
      const rect = stage.getBoundingClientRect();
      const stageW = rect.width || window.innerWidth;
      const stageH = rect.height || window.innerHeight * 0.8;
      const h = Math.round(Math.min(stageH * 0.56, stageW * 0.68, 430));
      persp.style.width = `${Math.round(h * 0.8)}px`;
      persp.style.height = `${h}px`;
      baseWidth = stageW < 640 ? 96 : stageW < 1024 ? 120 : 142;
    };

    sizeStage();
    showHero(idxRef.current, 0, true);

    const observer = new IntersectionObserver(
      (entries) => {
        inViewRef.current = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(stage);

    let rafId = 0;
    let lastTime = performance.now();
    let tabHidden = document.hidden;

    const handleVisibility = () => {
      tabHidden = document.hidden;
      lastTime = performance.now();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;

      if (!tabHidden) {
        if (inViewRef.current && now > pauseUntilRef.current) {
          apElapsedRef.current += dt;
          if (apElapsedRef.current >= AUTOPLAY_PAUSE_SEC) {
            apElapsedRef.current = 0;
            step(1, false);
          }
        }

        const isReduced = reducedRef.current;
        const speedMult = isReduced ? 0.14 : 1;
        const speed = 145 * speedMult + zVelRef.current * (isReduced ? 0.2 : 1);
        zVelRef.current *= Math.pow(0.06, dt);

        if (!isReduced) {
          const smooth = Math.min(1, dt * 8);
          currentPtrRef.current.x += (targetPtrRef.current.x - currentPtrRef.current.x) * smooth;
          currentPtrRef.current.y += (targetPtrRef.current.y - currentPtrRef.current.y) * smooth;
        } else {
          currentPtrRef.current.x = 0;
          currentPtrRef.current.y = 0;
        }

        const cx = currentPtrRef.current.x;
        const cy = currentPtrRef.current.y;
        const dragX = dragXRef.current;

        persp.style.transform = `translate3d(${(dragX * 0.35).toFixed(1)}px, 0, 0) rotateY(${(
          cx * 7 +
          dragX * 0.06
        ).toFixed(2)}deg) rotateX(${(cy * -6).toFixed(2)}deg)`;
        word.style.transform = `translate3d(${(cx * -26).toFixed(1)}px, ${(cy * -18).toFixed(1)}px, 0)`;

        const depthSpan = ZMAX - ZMIN;
        for (let i = 0; i < pool.length; i++) {
          const it = pool[i];
          it.z += speed * it.sf * dt;
          if (it.z > ZMAX) it.z = ZMIN + (it.z - ZMAX);
          else if (it.z < ZMIN) it.z = ZMAX - (ZMIN - it.z);

          const dn = (it.z - ZMIN) / depthSpan;
          const rawOp = dn < 0.16 ? dn / 0.16 : dn > 0.82 ? (1 - dn) / 0.18 : 1;
          const op = Math.max(0, Math.min(0.92, rawOp));
          const h = baseWidth / it.asp;
          const pf = 0.25 + dn * 0.9;

          it.el.style.width = `${baseWidth}px`;
          it.el.style.height = `${h.toFixed(1)}px`;
          it.el.style.marginLeft = `${(-baseWidth / 2).toFixed(1)}px`;
          it.el.style.marginTop = `${(-h / 2).toFixed(1)}px`;
          it.el.style.opacity = op.toFixed(3);
          it.el.style.transform = `translate3d(${(it.xb + cx * -44 * pf).toFixed(1)}px, ${(
            it.yb +
            cy * -34 * pf
          ).toFixed(1)}px, ${it.z.toFixed(1)}px) rotateZ(${it.rz.toFixed(2)}deg) rotateY(${it.ry.toFixed(2)}deg)`;
        }
      }

      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    // Input handlers
    let startX = 0;
    let startY = 0;
    let dragging = false;
    let wheelAcc = 0;
    let wheelAt = 0;
    let lastScrollY = window.scrollY;

    const onStagePointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetPtrRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetPtrRef.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };

    const onStagePointerLeave = () => {
      targetPtrRef.current.x = 0;
      targetPtrRef.current.y = 0;
    };

    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement | null)?.closest("[data-ctc-pill]")) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      dragXRef.current = 0;
      persp.style.cursor = "grabbing";
    };

    const onWindowPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > Math.abs(dy)) {
        dragXRef.current = Math.max(-120, Math.min(120, dx));
      }
    };

    const onWindowPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      persp.style.cursor = "grab";
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      dragXRef.current = 0;

      if (Math.abs(dx) > 34 && Math.abs(dx) > Math.abs(dy)) {
        step(dx < 0 ? 1 : -1, true);
      } else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
        const rect = stage.getBoundingClientRect();
        const isLeft = e.clientX - rect.left < rect.width * 0.42;
        step(isLeft ? -1 : 1, true);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 6) {
        e.preventDefault();
        wheelAcc += e.deltaX;
        const now = performance.now();
        if (Math.abs(wheelAcc) > 36 && now - wheelAt > 320) {
          step(wheelAcc > 0 ? 1 : -1, true);
          wheelAcc = 0;
          wheelAt = now;
        }
      } else {
        zVelRef.current += e.deltaY * 1.9;
      }
    };

    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      zVelRef.current += dy * 2.4;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inEditable =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;
      if (inEditable) return;

      const stageFocused = stage.contains(document.activeElement);
      if (!inViewRef.current && !stageFocused) return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1, true);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1, true);
      }
    };

    stage.addEventListener("pointermove", onStagePointerMove);
    stage.addEventListener("pointerleave", onStagePointerLeave);
    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointermove", onWindowPointerMove);
    window.addEventListener("pointerup", onWindowPointerUp);
    window.addEventListener("pointercancel", onWindowPointerUp);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", sizeStage);

    const activeTimers = timersRef.current;

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      stage.removeEventListener("pointermove", onStagePointerMove);
      stage.removeEventListener("pointerleave", onStagePointerLeave);
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("pointerup", onWindowPointerUp);
      window.removeEventListener("pointercancel", onWindowPointerUp);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", sizeStage);
      activeTimers.forEach((id) => window.clearTimeout(id));
      activeTimers.length = 0;
      field.innerHTML = "";
      if (activeHeroRef.current) {
        activeHeroRef.current.remove();
        activeHeroRef.current = null;
      }
    };
  }, [showHero, slides, step]);

  const currentSlide = slides[activeIndex];
  const displayNum = activeIndex + 1;
  const tens = Math.floor(displayNum / 10);
  const ones = displayNum % 10;
  const totalLabel = String(slides.length).padStart(2, "0");
  const progressScale = displayNum / slides.length;

  return (
    <section aria-label="About" className="bg-neutral-100 text-neutral-900">
      <div
        ref={stageRef}
        tabIndex={0}
        aria-roledescription="carousel"
        aria-label="Portfolio showcase tunnel"
        className="relative h-[80dvh] max-h-[860px] min-h-[560px] w-full select-none overflow-hidden touch-pan-y focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-900/20"
      >
        {/* Faint parallax display wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center overflow-hidden"
        >
          <div
            ref={wordRef}
            className="font-serif text-[clamp(2.85rem,13vw,11.5rem)] uppercase leading-[0.9] tracking-[-0.03em] text-neutral-900 opacity-[0.06] whitespace-nowrap will-change-transform"
          >
            MUBARAK
          </div>
        </div>

        {/* 3D floating tunnel field */}
        <div
          ref={fieldRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[4]"
          style={{ perspective: "940px", transformStyle: "preserve-3d" }}
        />

        {/* Center hero deck + frosted pill control bar */}
        <div className="pointer-events-none absolute inset-0 z-[12] flex flex-col items-center justify-center px-4 pb-12 pt-6">
          <div
            ref={perspRef}
            className="pointer-events-auto relative cursor-grab will-change-transform"
            style={{ perspective: "1450px", transformStyle: "preserve-3d" }}
          >
            <div
              ref={stackRef}
              className="relative h-full w-full"
              style={{ transformStyle: "preserve-3d" }}
            />
          </div>

          <div data-ctc-pill className="pointer-events-auto z-[14] mt-6">
            <div className="relative inline-flex min-w-[260px] max-w-[min(90vw,420px)] items-center gap-3 overflow-hidden rounded-full border border-neutral-200/90 bg-white/75 px-3.5 pb-3 pt-2.5 shadow-[0_12px_32px_-8px_rgba(28,28,23,0.12)] backdrop-blur-md">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1, true);
                }}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-neutral-600 transition-colors hover:bg-neutral-900/5 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <Link
                href={currentSlide.href}
                onClick={(e) => e.stopPropagation()}
                onPointerDown={(e) => e.stopPropagation()}
                className="min-w-0 flex-1 truncate text-center text-[0.8125rem] font-medium text-neutral-900 transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:underline"
              >
                {currentSlide.caption}
              </Link>

              <span className="inline-flex shrink-0 items-center font-mono text-[0.71875rem] tabular-nums text-neutral-600">
                <DigitDrum digit={tens} />
                <DigitDrum digit={ones} />
                <span className="mx-1 text-neutral-400">/</span>
                <span>{totalLabel}</span>
              </span>

              <button
                type="button"
                aria-label="Next slide"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1, true);
                }}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-neutral-600 transition-colors hover:bg-neutral-900/5 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <div className="pointer-events-none absolute bottom-[3px] left-4 right-4 h-[2px] overflow-hidden rounded-full bg-neutral-200/80">
                <div
                  className="h-full w-full origin-left bg-neutral-900 transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  style={{ transform: `scaleX(${progressScale})` }}
                />
              </div>
            </div>
          </div>
        </div>

        <p className="pointer-events-none absolute bottom-4 left-1/2 z-[15] -translate-x-1/2 whitespace-nowrap text-[0.71875rem] tracking-[0.01em] text-neutral-500">
          {reduced ? "Tap, click or arrows to browse" : "Swipe, drag, tap or arrows · Scroll to surge"}
        </p>
      </div>

      {/* Editorial About copy positioned cleanly below the tunnel */}
      <div className="mx-auto max-w-[760px] px-6 pb-20 pt-8 text-center md:pb-28 md:pt-12">
        <h2 className="font-serif text-[1.75rem] leading-[1.2] text-neutral-900 [text-wrap:balance] md:text-[2.5rem]">
          Based in Chennai, looking for the answer hiding in the data.
        </h2>
        <p className="mx-auto mt-4 max-w-[60ch] text-[1rem] leading-[1.55] text-neutral-600 md:text-[1.125rem]">
          I studied electronics and communication, then moved into machine learning through internships in data science
          and web design. Now I build models for vision, recommendations and prediction, and the apps around them.
        </p>
        <div className="mt-8 flex justify-center gap-3 text-[0.9375rem] md:mt-10 md:text-[1rem]">
          <Link
            href="/about"
            className="inline-flex whitespace-nowrap rounded-lg bg-neutral-900 px-4 py-2 text-neutral-50 transition-colors hover:bg-neutral-750 md:py-2.5"
          >
            Know more
          </Link>
          <Link
            href="/me"
            className="inline-flex whitespace-nowrap rounded-lg border border-neutral-300 px-4 py-2 text-neutral-900 transition-colors hover:border-neutral-500 md:py-2.5"
          >
            Watch my story
          </Link>
        </div>
      </div>
    </section>
  );
}
