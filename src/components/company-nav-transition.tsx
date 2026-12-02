"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import { COMPANIES } from "@/lib/companies";
import { CLOSE_MENUS_EVENT, usePage } from "@/lib/page-context";

/* Shared-element navigation into a company page, with the View Transitions
   API. When any same-tab link to /utec, /cleaning, /staffing or /foodbank is
   followed (the Subsidiaries menu or drawer, the footer, a card...), the
   clicked link (when it is small enough to read as a name, like a menu row)
   moves into the company bar's mark, the company bar unrolls under the group
   header in the company's colours, and the rest of the page crossfades. The
   styles are in the "VIEW TRANSITION INTO A COMPANY PAGE" block of globals.css.

   How: the click is taken over before Next.js sees it, the old page is
   captured with the clicked link still on screen, then (inside the
   transition) the group menus are closed (CLOSE_MENUS_EVENT, page-context.tsx),
   the route is pushed, and the new page is captured once its company bar is
   in the DOM. If the new page takes longer than MAX_WAIT_MS (a cold route),
   the animation is skipped and the page simply appears.

   Without document.startViewTransition, with reduced motion, for modified
   clicks (new tab, etc.) or when a transition is already running, the click
   is left alone and Next.js navigates as usual. */

const COMPANY_ROUTES = new Map(COMPANIES.map((c) => [c.route, c.slug]));
/* Production routes are prefetched and land in well under this. Development
   does not prefetch and renders on demand, so it gets longer to be testable. */
const MAX_WAIT_MS = process.env.NODE_ENV === "development" ? 2500 : 700;
/** A clicked link larger than this is a card, not a name: it does not morph. */
const MAX_SOURCE = { width: 480, height: 140 };

export function CompanyNavTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const { setNavigating } = usePage();
  const pathRef = useRef(pathname);
  const waiterRef = useRef<(() => void) | null>(null);

  // Runs in the same commit as the new route, before the browser paints:
  // the moment the new state can be captured.
  useLayoutEffect(() => {
    pathRef.current = pathname;
    waiterRef.current?.();
  }, [pathname]);

  useEffect(() => {
    if (typeof document.startViewTransition !== "function") return;
    let running = false;

    const onClick = (e: MouseEvent) => {
      if (running || e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const slug = COMPANY_ROUTES.get(url.pathname);
      if (!slug || url.pathname === window.location.pathname) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      e.preventDefault();
      e.stopPropagation();
      running = true;

      const html = document.documentElement;
      const named: HTMLElement[] = [];
      const name = (el: HTMLElement | null, value: string) => {
        if (!el) return;
        el.style.viewTransitionName = value;
        named.push(el);
      };

      // Old state: the clicked link (if it reads as a name) and, coming from
      // another company page, that page's bar.
      const rect = link.getBoundingClientRect();
      const small = rect.width > 0 && rect.width <= MAX_SOURCE.width && rect.height <= MAX_SOURCE.height;
      if (small) name(link, "company-mark");
      name(document.querySelector<HTMLElement>("[data-company-bar]"), "company-bar");

      let landed = false;
      const href = url.pathname + url.search + url.hash;

      const update = async () => {
        // Close the group menus first, synchronously, so the drawer restores
        // the scroll position before the new page scrolls to the top.
        flushSync(() => window.dispatchEvent(new Event(CLOSE_MENUS_EVENT)));
        for (const el of named) el.style.viewTransitionName = "";
        named.length = 0;

        // Wait for the new page's company bar: checked in the commit that
        // changes the route and, in case the page streams in after a loading
        // state, every 25ms after that, up to MAX_WAIT_MS.
        const selector = `[data-company-bar="${slug}"]`;
        const bar = await new Promise<HTMLElement | null>((resolve) => {
          const deadline = window.setTimeout(() => finish(null), MAX_WAIT_MS);
          let poll = 0;
          function finish(found: HTMLElement | null) {
            window.clearTimeout(deadline);
            window.clearTimeout(poll);
            waiterRef.current = null;
            resolve(found);
          }
          const check = () => {
            const found = pathRef.current === url.pathname ? document.querySelector<HTMLElement>(selector) : null;
            window.clearTimeout(poll);
            if (found) finish(found);
            else poll = window.setTimeout(check, 25);
          };
          waiterRef.current = check;
          setNavigating(true);
          router.push(href);
          poll = window.setTimeout(check, 25);
        });
        if (!bar) return;

        // New state: the bar and its mark on the new page.
        landed = true;
        name(bar, "company-bar");
        if (small) name(bar.querySelector<HTMLElement>("[data-company-mark]"), "company-mark");
      };

      html.dataset.companyVt = "";
      let transition: ViewTransition;
      try {
        transition = document.startViewTransition(update);
      } catch {
        delete html.dataset.companyVt;
        running = false;
        for (const el of named) el.style.viewTransitionName = "";
        router.push(href);
        return;
      }
      transition.updateCallbackDone
        .then(() => {
          if (!landed) transition.skipTransition();
        })
        .catch(() => {});
      transition.finished
        .catch(() => {})
        .finally(() => {
          for (const el of named) el.style.viewTransitionName = "";
          delete html.dataset.companyVt;
          running = false;
        });
    };

    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router, setNavigating]);

  return null;
}
