import Link from "next/link";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import type { SellPlacement } from "@/lib/track";
import type { CompanyAction } from "./types";

/* Buttons for company pages, coloured from the company theme variables set by
   <CompanyTheme>. The href decides the element: "/path" is a Next link, "#id",
   "tel:" and external URLs are plain anchors (external ones open a new tab).
   Focus uses an outline with a transparent offset, so it reads on any surface. */

export const PHONE_DISPLAY = "0773 383 800";
export const PHONE_TEL = "+255773383800";

export const BRAND_FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--brand-ring)]";
export const INK_FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const BASE =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-semibold transition-colors duration-150 ease-out";

/** `primary` is the brand fill; `secondary` an outline on the page; the `ink`
 *  variants sit on the company's dark ink surface. */
export type ActionVariant = "primary" | "secondary" | "ink-primary" | "ink-secondary";

const VARIANTS: Record<ActionVariant, string> = {
  primary: `${BASE} bg-[var(--brand)] text-[var(--brand-on)] hover:bg-[var(--brand-hover)] ${BRAND_FOCUS}`,
  secondary: `${BASE} border border-foreground/30 text-foreground hover:border-foreground/60 hover:bg-foreground/5 ${BRAND_FOCUS}`,
  "ink-primary": `${BASE} bg-[var(--brand)] text-[var(--brand-on)] hover:bg-[var(--brand-hover)] ${INK_FOCUS}`,
  "ink-secondary": `${BASE} border border-white/45 text-white hover:border-white hover:bg-white/10 ${INK_FOCUS}`,
};

export function actionClass(variant: ActionVariant): string {
  return VARIANTS[variant];
}

export function ActionLink({
  action,
  variant,
  className = "",
  sell,
}: {
  action: CompanyAction;
  variant: ActionVariant;
  className?: string;
  /** Marks the company's sell button for click tracking (see click-tracking.tsx). */
  sell?: SellPlacement;
}) {
  const classes = `${VARIANTS[variant]} ${className}`;
  const { href, label } = action;
  const dataSell = sell ? { "data-sell": sell } : {};

  if (action.external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...dataSell}>
        {label}
        <ArrowUpRight aria-hidden className="h-4 w-4 shrink-0" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (href.startsWith("tel:")) {
    return (
      <a href={href} className={classes} {...dataSell}>
        <Phone aria-hidden className="h-4 w-4 shrink-0" />
        {label}
      </a>
    );
  }
  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes} {...dataSell}>
        {label}
        <ArrowRight aria-hidden className="h-4 w-4 shrink-0" />
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...dataSell}>
      {label}
      <ArrowRight aria-hidden className="h-4 w-4 shrink-0" />
    </Link>
  );
}

/** The phone action every company page offers beside its closing call to action. */
export const CALL_ACTION: CompanyAction = { label: `Call ${PHONE_DISPLAY}`, href: `tel:${PHONE_TEL}` };
