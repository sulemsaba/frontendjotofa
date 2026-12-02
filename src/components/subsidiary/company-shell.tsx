import type { ReactNode } from "react";
import type { CompanySlug } from "@/lib/companies";
import { CompanyTheme } from "./company-theme";
import { CompanyBar } from "./company-bar";
import { CompanyActionBar } from "./company-action-bar";
import type { CompanyBarData } from "./types";

/* Everything a company page shares around its content: the company palette,
   the sticky company bar under the group header and, on phones, the bottom
   action bar. The action bar keeps out of the way of the section its sell
   button jumps to (when that is an anchor) and of any `hideFor` sections. */
export function CompanyShell({
  slug,
  bar,
  hideFor = [],
  children,
}: {
  slug: CompanySlug;
  bar: CompanyBarData;
  hideFor?: string[];
  children: ReactNode;
}) {
  const sellTarget = bar.sell.href.startsWith("#") ? [bar.sell.href.slice(1)] : [];
  return (
    <CompanyTheme slug={slug}>
      <CompanyBar slug={slug} bar={bar} />
      {children}
      <CompanyActionBar sell={bar.sell} hideFor={[...sellTarget, ...hideFor]} />
    </CompanyTheme>
  );
}
