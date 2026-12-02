import { track as vercelTrack } from "@vercel/analytics";

/* Click and submit tracking for the conversion points of the site.

   track(event, props) sends a custom event to Vercel Web Analytics and, when
   a Google tag is on the page, to window.gtag as well. It never throws: a
   blocked or missing analytics script must never break a click or a form.
   In development each call is also logged to the console.

   Most clicks are tracked without per-link code: <ClickTracking /> (in the
   root layout) reads `data-sell` placements, tel: links and store links (see
   src/components/click-tracking.tsx). Forms call track("form_submit") with
   the API's answer. Vercel only stores custom events on plans that include
   them; page views work on every plan. */

/** Where a company page's sell button sits. */
export type SellPlacement = "hero" | "bar" | "mobile_bar" | "band" | "closing" | "row";

export interface TrackEvents {
  sell_click: { company: string; placement: SellPlacement };
  form_submit: { form: string; company: string; result: "success" | "error" };
  call_click: { company: string };
  app_store_click: { company: "foodbank" };
  store_click: { company: "utec" };
}

export type TrackEvent = keyof TrackEvents;

type Gtag = (command: "event", name: string, params: Record<string, string>) => void;

export function track<E extends TrackEvent>(event: E, props: TrackEvents[E]): void {
  const data = props as unknown as Record<string, string>;
  try {
    vercelTrack(event, data);
  } catch {
    // Analytics must never break the page.
  }
  try {
    const gtag = (window as unknown as { gtag?: Gtag }).gtag;
    if (typeof gtag === "function") gtag("event", event, data);
  } catch {
    // Same as above.
  }
  if (process.env.NODE_ENV === "development") {
    try {
      console.info("[track]", event, data);
    } catch {
      // Console can be unavailable in rare embedded browsers.
    }
  }
}
