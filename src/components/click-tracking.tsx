"use client";

import { useEffect } from "react";
import { MANGIPLUS_PLAY_URL } from "@/lib/companies";
import { UTEC_STORE_FRONTEND_URL } from "@/lib/store-config";
import { track, type SellPlacement } from "@/lib/track";

/* One delegated click listener for the whole site, so server-rendered links
   need no client code to be tracked:
     a[data-sell="<placement>"]   sell_click   { company, placement }
     a[href^="tel:"]              call_click   { company }  ("group" off company pages)
     links to Google Play         app_store_click { company: "foodbank" }
     links to the UTEC store      store_click  { company: "utec" }
   The company is read from the nearest [data-company] (set by CompanyTheme).
   A link can fire more than one event: the UTEC hero "Shop now" is both a sell
   click and a store click. Listening on window in the capture phase means a
   handler that stops the click later on cannot hide it from tracking. */

const PLACEMENTS = new Set<SellPlacement>(["hero", "bar", "mobile_bar", "band", "closing", "row"]);
const PLAY_PREFIX = MANGIPLUS_PLAY_URL.split("?")[0];

export function ClickTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const company = link.closest<HTMLElement>("[data-company]")?.dataset.company ?? "group";

      const placement = link.dataset.sell as SellPlacement | undefined;
      if (placement && PLACEMENTS.has(placement)) track("sell_click", { company, placement });

      if (href.startsWith("tel:")) track("call_click", { company });
      else if (href.startsWith(PLAY_PREFIX)) track("app_store_click", { company: "foodbank" });
      else if (href.startsWith(UTEC_STORE_FRONTEND_URL)) track("store_click", { company: "utec" });
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
