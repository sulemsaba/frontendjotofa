import type { CSSProperties, ReactNode } from "react";
import { companyBySlug, type BrandTones, type CompanySlug } from "@/lib/companies";

/* Wraps a company page in that company's own palette. The tones live in
   src/lib/companies.ts; they are written here as inline custom properties
   (--l-* for light, --d-* for dark) and the "COMPANY PAGES" block in
   globals.css turns them into the variables components use: --brand,
   --brand-hover, --brand-on, --brand-text, --brand-ring, --brand-soft,
   --brand-ink, --bar-*. It also re-points the shared text, border and tint
   tokens, so everything inside reads in the company's colours. */

const VAR_NAMES: Record<keyof BrandTones, string> = {
  fill: "fill",
  fillHover: "fill-hover",
  onFill: "on-fill",
  text: "text",
  ring: "ring",
  soft: "soft",
  ink: "ink",
  pageText: "page-text",
  pageMuted: "page-muted",
  barBg: "bar-bg",
  barText: "bar-text",
  barAccent: "bar-accent",
  barBorder: "bar-border",
};

function toVars(prefix: "l" | "d", tones: BrandTones): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const key of Object.keys(VAR_NAMES) as (keyof BrandTones)[]) {
    vars[`--${prefix}-${VAR_NAMES[key]}`] = tones[key];
  }
  return vars;
}

export function CompanyTheme({ slug, children }: { slug: CompanySlug; children: ReactNode }) {
  const { brand } = companyBySlug(slug);
  const style = { ...toVars("l", brand.light), ...toVars("d", brand.dark) } as CSSProperties;
  return (
    <div data-company={slug} style={style} className="bg-background text-foreground">
      {children}
    </div>
  );
}
