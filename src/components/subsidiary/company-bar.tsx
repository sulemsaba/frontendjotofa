"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { companyBySlug, type CompanySlug } from "@/lib/companies";
import type { CompanyBarData } from "./types";

/* The company's own navigation, stuck directly under the JOTOFA GROUP header
   (56px tall, 64px from sm). From lg it is one 56px row: mark, section links,
   sell button. Below lg it is two rows: mark and sell button (52px), then the
   section links in a swipeable row (44px). Those heights are mirrored by the
   scroll-padding-top rules in globals.css. The link for the section being
   read is marked as you scroll; only colours change, so nothing shifts. */

const BAR_FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[color:var(--bar-accent)]";

function CompanyMark({ slug }: { slug: CompanySlug }) {
  const company = companyBySlug(slug);
  const { mark } = company.brand;

  if (mark.kind === "wordmark") {
    return (
      <span className="flex flex-col leading-none">
        <span className="text-[17px] font-extrabold tracking-[-0.02em] text-[var(--bar-accent)] whitespace-nowrap">
          {company.shortName}
        </span>
        <span className="mt-1 text-xs font-semibold text-[var(--bar-text)]/80">by JOTOFA</span>
      </span>
    );
  }

  const logo = (
    <Image
      src={mark.src}
      alt={company.name}
      width={mark.width}
      height={mark.height}
      className={mark.plate ? "h-8 w-auto" : "h-8 w-auto sm:h-9"}
    />
  );

  return (
    <span className="flex items-center gap-3">
      {mark.plate ? <span className="flex items-center rounded-md bg-white px-1.5 py-0.5">{logo}</span> : logo}
      {mark.caption && (
        <span className="hidden whitespace-nowrap border-l border-[color:var(--bar-border)] pl-3 text-sm font-semibold text-[var(--bar-text)]/85 sm:block lg:hidden xl:block">
          {mark.caption}
        </span>
      )}
    </span>
  );
}

export function CompanyBar({ slug, bar }: { slug: CompanySlug; bar: CompanyBarData }) {
  const company = companyBySlug(slug);
  const { sections, sell } = bar;
  const [active, setActive] = useState<string | null>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLUListElement>(null);
  const idsKey = sections.map((s) => s.id).join(",");

  // Mark the section whose top has passed just under the bar.
  useEffect(() => {
    const ids = idsKey.split(",");
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = (barRef.current?.getBoundingClientRect().bottom ?? 0) + 32;
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // At the end of the page the last section wins, even when it is short.
      const last = document.getElementById(ids[ids.length - 1]);
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atEnd && last && last.getBoundingClientRect().top < window.innerHeight) current = ids[ids.length - 1];
      setActive(current);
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
  }, [idsKey]);

  // On phones, keep the active link inside the swipeable row.
  useEffect(() => {
    const row = rowRef.current;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    // Back above the first section: show the row from its start again.
    if (!active) {
      if (row.scrollLeft > 0) row.scrollTo({ left: 0, behavior });
      return;
    }
    const link = row.querySelector<HTMLElement>(`[data-section="${active}"]`);
    if (!link) return;
    const left = link.offsetLeft;
    const right = left + link.offsetWidth;
    if (left < row.scrollLeft || right > row.scrollLeft + row.clientWidth) {
      row.scrollTo({ left: Math.max(0, left - 16), behavior });
    }
  }, [active]);

  const sellClass = `order-2 ml-auto inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-[var(--brand)] px-4 text-sm font-semibold text-[var(--brand-on)] transition-colors duration-150 ease-out hover:bg-[var(--brand-hover)] sm:px-5 lg:order-3 lg:ml-0 lg:h-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--bar-accent)]`;

  return (
    <div
      ref={barRef}
      className="sticky top-14 z-30 border-b border-[color:var(--bar-border)] bg-[var(--bar-bg)] text-[var(--bar-text)] sm:top-16"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center px-4 sm:px-6 lg:flex-nowrap lg:gap-8 lg:px-8">
        <a
          href="#top"
          aria-label={`${company.fullName}, back to the top of the page`}
          className={`order-1 flex h-[52px] shrink-0 items-center rounded-md lg:h-14 ${BAR_FOCUS}`}
        >
          <CompanyMark slug={slug} />
        </a>

        {sell.external ? (
          <a href={sell.href} target="_blank" rel="noopener noreferrer" className={sellClass}>
            {sell.label}
            <ArrowUpRight aria-hidden className="h-4 w-4" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          <a href={sell.href} className={sellClass}>
            {sell.label}
            <ArrowRight aria-hidden className="h-4 w-4" />
          </a>
        )}

        <nav
          aria-label={`${company.name} page sections`}
          className="order-3 -mx-4 w-[calc(100%+2rem)] border-t border-[color:var(--bar-border)] sm:-mx-6 sm:w-[calc(100%+3rem)] lg:order-2 lg:mx-0 lg:w-auto lg:flex-1 lg:border-t-0"
        >
          <ul
            ref={rowRef}
            className="company-bar-row relative flex h-11 items-stretch overflow-x-auto px-2 sm:px-4 lg:h-14 lg:overflow-visible lg:px-0"
          >
            {sections.map((section) => {
              const isActive = active === section.id;
              return (
                <li key={section.id} className="flex">
                  <a
                    href={`#${section.id}`}
                    data-section={section.id}
                    aria-current={isActive ? "location" : undefined}
                    className={`group relative flex items-center whitespace-nowrap px-3 text-sm font-semibold transition-colors duration-150 ease-out ${BAR_FOCUS} ${
                      isActive ? "text-[var(--bar-text)]" : "text-[var(--bar-text)]/75 hover:text-[var(--bar-text)]"
                    }`}
                  >
                    {section.label}
                    <span
                      aria-hidden
                      className={`absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-[var(--bar-accent)] origin-center transition-transform duration-200 ease-out ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
