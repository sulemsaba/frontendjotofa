"use client";

import { useState, useEffect, useCallback, useRef, useSyncExternalStore } from "react";
import { ScrollReveal } from "./scroll-reveal";
import type { Testimonial } from "@/lib/testimonials-data";

interface TestimonialSliderProps {
  title: React.ReactNode;
  subtitle?: string;
  testimonials: Testimonial[];
  /** Section id, for in-page links. */
  id?: string;
  /** "group" (default) draws the JOTOFA navy cards; "brand" uses the company
   *  theme variables of a company page (see subsidiary/company-theme.tsx). */
  tone?: "group" | "brand";
}

/* Class sets per tone. The group strings are the original ones. */
const TONES = {
  group: {
    frameFocus:
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background",
    card: "bg-jotofa-navy text-white dark:bg-jotofa-navy-card dark:border dark:border-white/10",
    dotFocus: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-accent",
    dotOn: "w-6 h-2.5 bg-jotofa-navy dark:bg-white",
    dotOff:
      "w-2.5 h-2.5 bg-jotofa-navy/30 dark:bg-white/30 group-hover/dot:bg-jotofa-navy/60 dark:group-hover/dot:bg-white/60",
  },
  brand: {
    frameFocus:
      "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--brand-ring)]",
    card: "bg-[var(--brand-ink)] text-white dark:border dark:border-white/10",
    dotFocus: "focus-visible:outline-2 focus-visible:outline-[color:var(--brand-ring)]",
    dotOn: "w-6 h-2.5 bg-[var(--brand-text)]",
    dotOff: "w-2.5 h-2.5 bg-foreground/30 group-hover/dot:bg-foreground/60",
  },
} as const;

/* ──────────────────────────────────────────────────────────────────────────
   Filmstrip carousel: one row of cards that slides one step at a time. The
   centre card is highlighted; the neighbours peek on each side. Two cloned
   cards on each end make the loop seamless - when a slide lands on a clone we
   jump (without animation) to the matching real card.

   Sizing is pure CSS: the frame is a size container and the track derives the
   card width and offset from container units (cqw), so the row is centred
   correctly from the server-rendered first paint, before any JavaScript runs
   (the home page hydrates this chunk late). Cards grow with their quote: no
   fixed height, no truncation.
   ────────────────────────────────────────────────────────────────────────── */
// prefers-reduced-motion as an external store (no setState inside an effect).
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
function getReducedMotion() {
  return window.matchMedia(REDUCED_MOTION).matches;
}

export function TestimonialSlider({ title, subtitle, testimonials, id, tone = "group" }: TestimonialSliderProps) {
  const look = TONES[tone];
  const n = testimonials.length;
  const looped = n > 1;
  const CLONES = 2; // per side - enough for the neighbour peek at the seams

  const frameRef = useRef<HTMLDivElement>(null);

  // ── Build the filmstrip: [clones of the tail] + real + [clones of the head] ──
  const slides: Testimonial[] = looped
    ? [...testimonials.slice(n - CLONES), ...testimonials, ...testimonials.slice(0, CLONES)]
    : testimonials;
  const firstReal = looped ? CLONES : 0;
  const lastReal = looped ? CLONES + n - 1 : n - 1;

  const [pos, setPos] = useState(firstReal);
  const [animate, setAnimate] = useState(true);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const startX = useRef(0);
  const movedRef = useRef(false);


  // Centre card `pos` in the frame: 50cqw - half a card - pos * (card + gap).
  const translate = `translateX(calc(50cqw - var(--card-w) / 2 - ${pos} * (var(--card-w) + var(--gap)) + ${dragging ? dragX : 0}px))`;

  const goNext = useCallback(() => { setAnimate(true); setPos((p) => p + 1); }, []);
  const goPrev = useCallback(() => { setAnimate(true); setPos((p) => p - 1); }, []);
  const goToReal = useCallback((i: number) => { setAnimate(true); setPos(firstReal + i); }, [firstReal]);

  // After sliding onto a clone, jump to the real card with no animation.
  const handleTransitionEnd = () => {
    if (!looped) return;
    if (pos > lastReal) { setAnimate(false); setPos(pos - n); }
    else if (pos < firstReal) { setAnimate(false); setPos(pos + n); }
  };
  useEffect(() => {
    if (!animate) {
      const id = requestAnimationFrame(() => setAnimate(true));
      return () => cancelAnimationFrame(id);
    }
  }, [animate]);

  const activeReal = looped ? (((pos - firstReal) % n) + n) % n : pos;

  // ── Autoplay: off for reduced motion, paused on hover, focus or touch ──
  useEffect(() => {
    if (paused || reducedMotion || !looped) return;
    const id = setInterval(goNext, 7000);
    return () => clearInterval(id);
  }, [paused, reducedMotion, looped, goNext]);

  // ── Horizontal trackpad scroll navigates ──
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    let lock = false;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (lock) return;
      lock = true;
      setPaused(true);
      if (e.deltaX > 0) goNext();
      else goPrev();
      window.setTimeout(() => { lock = false; }, 400);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [goNext, goPrev]);

  // ── Drag / swipe ──
  const onDown = (x: number) => {
    setDragging(true);
    setPaused(true);
    startX.current = x;
    movedRef.current = false;
    setDragX(0);
  };
  const onMove = (x: number) => {
    if (!dragging) return;
    const d = x - startX.current;
    if (Math.abs(d) > 4) movedRef.current = true;
    setDragX(d);
  };
  const onUp = () => {
    if (!dragging) return;
    setDragging(false);
    const t = (frameRef.current?.clientWidth ?? 360) * 0.12;
    if (dragX > t) goPrev();
    else if (dragX < -t) goNext();
    setDragX(0);
  };

  if (!n) return null;

  return (
    <section
      id={id}
      className="relative py-14 sm:py-20 bg-background"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className={`text-center mb-10 sm:mb-12${tone === "brand" ? " cp-reveal" : ""}`}>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground text-balance">
            {title}
          </h2>
          {subtitle && (
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground text-base sm:text-lg text-pretty">{subtitle}</p>
          )}
        </ScrollReveal>

        <div
          ref={frameRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials - use the left and right arrow keys to move"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") { e.preventDefault(); setPaused(true); goPrev(); }
            if (e.key === "ArrowRight") { e.preventDefault(); setPaused(true); goNext(); }
          }}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onMouseDown={(e) => { e.preventDefault(); onDown(e.clientX); }}
          onMouseMove={(e) => onMove(e.clientX)}
          onMouseUp={onUp}
          onMouseLeave={onUp}
          onTouchStart={(e) => onDown(e.touches[0].clientX)}
          onTouchMove={(e) => onMove(e.touches[0].clientX)}
          onTouchEnd={onUp}
          onTouchCancel={onUp}
          className={`@container overflow-hidden select-none rounded-[20px] ${look.frameFocus}`}
          style={{ touchAction: "pan-y", cursor: dragging ? "grabbing" : "grab" }}
        >
          <div
            className="flex items-stretch gap-[var(--gap)] [--gap:12px] [--card-w:calc(100cqw-72px)] @min-[640px]:[--gap:20px] @min-[640px]:[--card-w:min(460px,calc(100cqw-168px))] @min-[960px]:[--gap:24px] @min-[960px]:[--card-w:calc((100cqw-48px)/3)]"
            onTransitionEnd={handleTransitionEnd}
            style={{
              transform: translate,
              transition: animate && !dragging ? "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)" : "none",
            }}
          >
            {slides.map((t, i) => {
              const isCenter = i === pos;
              return (
                <figure
                  key={i}
                  aria-hidden={!isCenter}
                  className={`flex-shrink-0 flex flex-col justify-between gap-6 rounded-[20px] p-6 sm:p-7 ${look.card}`}
                  style={{
                    width: "var(--card-w)",
                    opacity: isCenter ? 1 : 0.5,
                    transition: "opacity 0.4s ease",
                  }}
                  onClick={() => { if (!movedRef.current && !isCenter && looped) goToReal(((i - firstReal) % n + n) % n); }}
                >
                  <blockquote className="text-base sm:text-[17px] leading-relaxed text-white/95 text-pretty">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="border-t border-white/15 pt-4">
                    <div className="font-semibold text-sm text-white">{t.role}</div>
                    <div className="text-sm text-white/75">
                      {t.client}, {t.location}
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>

        {looped && (
          <div className="flex items-center justify-center gap-1 mt-6">
            {testimonials.map((t, i) => (
              <button
                key={`dot-${i}`}
                type="button"
                onClick={() => { setPaused(true); goToReal(i); }}
                aria-label={`Show testimonial ${i + 1} of ${n}: ${t.role}, ${t.client}`}
                aria-current={i === activeReal ? "true" : undefined}
                className={`group/dot grid place-items-center h-8 w-8 rounded-full ${look.dotFocus}`}
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    i === activeReal ? look.dotOn : look.dotOff
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
