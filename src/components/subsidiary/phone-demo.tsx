"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import { Pause, Play } from "lucide-react";
import { BRAND_FOCUS } from "./action-link";

/* A phone that steps through real app screens (crops of the official store
   screenshots), crossfading every few seconds, with a caption, one dot per
   screen and a pause button (WCAG 2.2.2).

   It only rotates while it is on screen, the tab is visible, the pointer is
   not over it and keyboard focus is not inside it. Pausing is the visitor's
   choice and sticks; Play restarts it even with focus inside. With reduced
   motion, and before the script runs, it is a still first screen whose dots
   still switch screens. The caption is announced only when the visitor
   changes screens themselves (aria-live is off while it rotates). */

export interface PhoneDemoScreen {
  /** Screen-only crop, 636 x 1380. */
  src: string;
  alt: string;
  /** Short caption shown under the phone. */
  caption: string;
}

const INTERVAL_MS = 3200;

export function PhoneDemo({ screens, label }: { screens: PhoneDemoScreen[]; label: string }) {
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  // Still until the browser says motion is welcome.
  const [reduced, setReduced] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sync = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  const autoplay = !reduced && !userPaused && !focusPaused;
  const playing = autoplay && !hovered && inView && pageVisible;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % screens.length), INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [playing, index, screens.length]);

  // Keyboard focus inside pauses; a mouse click on a control does not.
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).matches?.(":focus-visible")) setFocusPaused(true);
  };
  const onBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocusPaused(false);
  };

  const toggle = () => {
    if (autoplay) {
      setUserPaused(true);
    } else {
      setUserPaused(false);
      setFocusPaused(false);
    }
  };

  const current = screens[index];

  return (
    <div
      ref={rootRef}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={onFocus}
      onBlur={onBlur}
      className="flex aspect-[4/5] w-full flex-col gap-5 overflow-hidden rounded-2xl border border-border bg-[var(--brand-soft)] px-4 pt-8 pb-4 sm:aspect-[4/3] sm:px-6 sm:pt-10 sm:pb-5 lg:aspect-square"
    >
      <div className="relative min-h-0 w-full flex-1">
        <div className="absolute inset-0 flex justify-center">
          {/* Phone body (#16181D, the mockup's own colour) with the screen
              inset by the bezel; proportions from the 680 x 1424 mockup. */}
          <div className="relative aspect-[680/1424] h-full rounded-[9.85%/4.7%] bg-[#16181D] shadow-[0_24px_40px_-22px_rgba(0,0,0,0.55)]">
            <div className="absolute inset-[1.545%_3.235%] overflow-hidden rounded-[7.08%/3.26%] bg-white">
              {screens.map((screen, i) => (
                <Image
                  key={screen.src}
                  src={screen.src}
                  alt={screen.alt}
                  fill
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 200px, 45vw"
                  aria-hidden={i === index ? undefined : true}
                  className="cp-screen object-cover"
                  style={{ opacity: i === index ? 1 : 0 }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full items-center gap-2 sm:gap-3">
        <p
          aria-live={autoplay ? "off" : "polite"}
          className="min-w-0 flex-1 text-sm font-semibold leading-snug text-foreground sm:text-[15px]"
        >
          {current.caption}
        </p>
        <div className="flex shrink-0 items-center">
          {screens.map((screen, i) => {
            const on = i === index;
            return (
              <button
                key={screen.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Screen ${i + 1} of ${screens.length}: ${screen.caption}`}
                aria-current={on ? "true" : undefined}
                className={`group/dot flex h-8 w-6 cursor-pointer items-center justify-center rounded-full ${BRAND_FOCUS}`}
              >
                <span
                  aria-hidden
                  className={`h-2 w-2 rounded-full transition-[transform,background-color] duration-200 ease-out motion-reduce:transition-none ${
                    on ? "scale-[1.35] bg-[var(--brand-text)]" : "bg-foreground/30 group-hover/dot:bg-foreground/60"
                  }`}
                />
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={toggle}
          aria-label={autoplay ? "Pause the app screens" : "Play the app screens"}
          className={`flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-foreground/25 text-foreground transition-colors duration-150 ease-out hover:border-foreground/50 hover:bg-foreground/5 ${BRAND_FOCUS} ${
            reduced ? "invisible" : ""
          }`}
        >
          {autoplay ? <Pause aria-hidden className="h-4 w-4" /> : <Play aria-hidden className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}
