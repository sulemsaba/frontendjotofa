"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "./action-link";
import type { CompanyAction } from "./types";

/* Slim action bar fixed to the bottom of the screen on phones (below md):
   call, plus the company's sell action. It stays out of the way while the
   hero buttons, the page's form or the site footer are on screen, so it never
   covers the form it points to. It starts hidden and only appears after the
   first check in the browser, so without JavaScript nothing is covered. While it shows,
   globals.css lifts the floating WhatsApp button above it.

   It also slides away while the visitor scrolls down (reading) and comes back
   as soon as they scroll up. The direction only flips after 12px of travel the
   same way, so small finger jitters do not make it bob. Transform only. */

/** Scroll travel (px) in one direction before the bar changes state. */
const DIRECTION_THRESHOLD = 12;

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--bar-accent)]";

export function CompanyActionBar({ sell, hideFor = [] }: { sell: CompanyAction; hideFor?: string[] }) {
  const [visible, setVisible] = useState(false);
  const hideKey = hideFor.join(",");

  // Checked on scroll (once per frame): hidden while any target is on screen.
  useEffect(() => {
    const targets: Element[] = [];
    document.querySelectorAll("[data-hero-actions], footer").forEach((el) => targets.push(el));
    for (const id of hideKey ? hideKey.split(",") : []) {
      const el = document.getElementById(id);
      if (el) targets.push(el);
    }
    if (targets.length === 0) return;

    let frame = 0;
    let lastY = window.scrollY;
    let travel = 0; // signed distance scrolled in the current direction
    let goingDown = false;
    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const dy = y - lastY;
      lastY = y;
      if (dy !== 0) {
        if (dy > 0 !== travel > 0) travel = 0;
        travel += dy;
        if (Math.abs(travel) >= DIRECTION_THRESHOLD) goingDown = travel > 0;
      }
      const anyOnScreen = targets.some((el) => {
        const r = el.getBoundingClientRect();
        return r.bottom > 0 && r.top < window.innerHeight;
      });
      setVisible(!anyOnScreen && !goingDown);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [hideKey]);

  const buttonBase =
    "inline-flex h-11 min-w-0 items-center justify-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors duration-150 ease-out";

  return (
    <div
      data-company-actionbar
      data-visible={visible ? "true" : "false"}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-[color:var(--bar-border)] bg-[var(--bar-bg)] px-4 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-16px_rgba(0,0,0,0.35)] transition-[translate,visibility] duration-200 ease-out motion-reduce:transition-none md:hidden ${
        visible ? "visible translate-y-0" : "invisible translate-y-full"
      }`}
    >
      <div className="mx-auto flex max-w-md gap-2">
        <a
          href={`tel:${PHONE_TEL}`}
          aria-label={`Call ${PHONE_DISPLAY}`}
          className={`${buttonBase} flex-1 border border-[color:var(--bar-text)]/35 text-[var(--bar-text)] hover:bg-[var(--bar-text)]/10 ${FOCUS}`}
        >
          <Phone aria-hidden className="h-4 w-4 shrink-0" />
          Call
        </a>
        {sell.external ? (
          <a
            href={sell.href}
            target="_blank"
            rel="noopener noreferrer"
            data-sell="mobile_bar"
            className={`${buttonBase} flex-[2] bg-[var(--brand)] text-[var(--brand-on)] hover:bg-[var(--brand-hover)] ${FOCUS}`}
          >
            <span className="truncate">{sell.label}</span>
            <ArrowUpRight aria-hidden className="h-4 w-4 shrink-0" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          <a
            href={sell.href}
            data-sell="mobile_bar"
            className={`${buttonBase} flex-[2] bg-[var(--brand)] text-[var(--brand-on)] hover:bg-[var(--brand-hover)] ${FOCUS}`}
          >
            <span className="truncate">{sell.label}</span>
            <ArrowRight aria-hidden className="h-4 w-4 shrink-0" />
          </a>
        )}
      </div>
    </div>
  );
}
