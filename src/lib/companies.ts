import type { PageId } from "@/lib/page-context";

/* ──────────────────────────────────────────────────────────────────────────
   Single source of truth for the JOTOFA GROUP subsidiaries.

   Everything that lists the companies (navbar, footer, sitemap, structured
   data, contact enquiry options, careers tabs, news categories, about and
   businesses pages, home showcase) reads this list, so adding or renaming a
   company happens here. Page-specific copy (long descriptions, service lists)
   stays with the page that shows it, keyed by `slug`.

   No React and no client-only code here: the /api/contact route imports it.
   ────────────────────────────────────────────────────────────────────────── */

export type CompanySlug = "utec" | "cleaning" | "staffing" | "foodbank";

/** One theme's colours for a company page (hex). Contrast ratios are noted
 *  next to each palette below (WCAG 2 relative luminance). */
export interface BrandTones {
  /** Fill for buttons and bands. */
  fill: string;
  fillHover: string;
  /** Text on `fill` (>= 4.5:1). */
  onFill: string;
  /** Brand-coloured text, links and small accents on the page background (>= 4.5:1). */
  text: string;
  /** Focus rings (>= 3:1 on the page background). */
  ring: string;
  /** Tinted section background (hero, form panels). */
  soft: string;
  /** Dark brand surface with white text (quote cards, ink bands). */
  ink: string;
  /** Headings and body text on the page. */
  pageText: string;
  /** Secondary text on the page and on `soft` (>= 4.5:1). */
  pageMuted: string;
  /** The sticky company bar under the group header. */
  barBg: string;
  barText: string;
  /** Brand-coloured wordmark and active-section marker on the bar. */
  barAccent: string;
  barBorder: string;
}

/** How the company identifies itself in its company bar. Logos are shown in
 *  their true colours (never CSS-filtered); `plate` puts a logo with a white
 *  background on a white plate so it reads on a dark bar; `caption` names the
 *  company beside a logo that does not spell it out. */
export type CompanyMark =
  | { kind: "logo"; src: string; width: number; height: number; plate?: boolean; caption?: string }
  | { kind: "wordmark" };

/** A company's own brand. The group pages stay JOTOFA navy; a company page is
 *  wrapped in <CompanyTheme>, which turns these tones into CSS variables
 *  (see the "COMPANY PAGES" block in globals.css). */
export interface CompanyBrand {
  /** Main brand colour (hex), as sampled. */
  primary: string;
  /** Ink / text colour used with the brand colour (hex). */
  ink: string;
  /** Where the values came from, so they can be checked against the logo. */
  source: string;
  light: BrandTones;
  dark: BrandTones;
  mark: CompanyMark;
}

export interface Company {
  slug: CompanySlug;
  /** Route id used by PageLink / page-context. */
  page: PageId;
  /** URL path, e.g. "/cleaning". */
  route: string;
  /** Label used in lists: navbar, footer, breadcrumbs, news categories. */
  name: string;
  /** Name without the group prefix, shown after "JOTOFA |" in page heroes. */
  shortName: string;
  /** Formal name for structured data and the contact enquiry mapping. */
  fullName: string;
  /** One line under the name in the Subsidiaries menu. */
  tagline: string;
  /** Option label in the contact form "Enquiry about" list. */
  enquiryLabel: string;
  /** Real photo used as the company's preview image. */
  image: string;
  /** The company's own logo asset, when it has one. */
  logo?: string;
  /** Brand colours and mark for the company's own page. */
  brand: CompanyBrand;
}

export const MANGIPLUS_PLAY_URL = "https://play.google.com/store/apps/details?id=app.mangi.mangi_plus";
export const MANGIPLUS_WEBSITE_URL = "https://mangiplus-app.web.app/";

export const COMPANIES: readonly Company[] = [
  {
    slug: "utec",
    page: "utec",
    route: "/utec",
    name: "UTEC Solutions",
    shortName: "UTEC Solutions",
    fullName: "UTEC Solutions",
    tagline: "ICT & Telecommunications",
    enquiryLabel: "UTEC Solutions (ICT & telecom)",
    image: "/images/subsidiaries/utec.jpg",
    logo: "/images/utec-logo.png",
    brand: {
      primary: "#FC0009",
      ink: "#010101",
      source: "Sampled from /images/utec-logo.png; fills use the deeper #D60B0B so white text passes",
      // Light: white on #D60B0B 5.37:1, #B80A0A text on #F7F9FB 6.45:1 and on #FDECEC 5.96:1,
      // #55585E on #FDECEC 6.25:1. Dark: #FF8A8A on #00253F 6.92:1 and on #1E2138 6.96:1.
      light: {
        fill: "#D60B0B", fillHover: "#B00808", onFill: "#FFFFFF",
        text: "#B80A0A", ring: "#D60B0B", soft: "#FDECEC", ink: "#111111",
        pageText: "#111111", pageMuted: "#55585E",
        barBg: "#111111", barText: "#FFFFFF", barAccent: "#D60B0B", barBorder: "rgba(255, 255, 255, 0.12)",
      },
      dark: {
        fill: "#D60B0B", fillHover: "#B00808", onFill: "#FFFFFF",
        text: "#FF8A8A", ring: "#FF8A8A", soft: "#1E2138", ink: "#111111",
        pageText: "#FFFFFF", pageMuted: "#C7D1DA",
        barBg: "#111111", barText: "#FFFFFF", barAccent: "#FF5A5A", barBorder: "rgba(255, 255, 255, 0.14)",
      },
      mark: { kind: "logo", src: "/images/utec-logo.png", width: 480, height: 270, plate: true },
    },
  },
  {
    slug: "cleaning",
    page: "cleaning",
    route: "/cleaning",
    name: "Cleaning & Maids",
    shortName: "Cleaning & Maids",
    fullName: "JOTOFA Cleaning & Maids",
    tagline: "Professional Cleaning Services",
    enquiryLabel: "Cleaning & Maids",
    image: "/images/subsidiaries/cleaning.jpg",
    // No logo yet: the company bar shows a typographic wordmark.
    brand: {
      primary: "#0B7A54",
      ink: "#0E2A20",
      source: "Owner-approved emerald palette (no logo yet)",
      // Light: white on #0B7A54 5.35:1, #0A6E4B text on #E9F6F0 5.65:1 and on #F7F9FB 5.95:1,
      // #44594F on #E9F6F0 6.78:1. Dark: #5FD0A0 on #00253F 8.24:1 and on #0E2A20 8.04:1.
      light: {
        fill: "#0B7A54", fillHover: "#096444", onFill: "#FFFFFF",
        text: "#0A6E4B", ring: "#0B7A54", soft: "#E9F6F0", ink: "#0E2A20",
        pageText: "#0E2A20", pageMuted: "#44594F",
        barBg: "#E9F6F0", barText: "#0E2A20", barAccent: "#0A6E4B", barBorder: "rgba(14, 42, 32, 0.14)",
      },
      dark: {
        fill: "#0B7A54", fillHover: "#096444", onFill: "#FFFFFF",
        text: "#5FD0A0", ring: "#5FD0A0", soft: "#023142", ink: "#0E2A20",
        pageText: "#FFFFFF", pageMuted: "#C7D1DA",
        barBg: "#0E2A20", barText: "#FFFFFF", barAccent: "#5FD0A0", barBorder: "rgba(255, 255, 255, 0.14)",
      },
      mark: { kind: "wordmark" },
    },
  },
  {
    slug: "staffing",
    page: "staffing",
    route: "/staffing",
    name: "Staffing & Labour",
    shortName: "Staffing & Labour",
    fullName: "JOTOFA Staffing & Labour",
    tagline: "Workforce Solutions Partner",
    enquiryLabel: "Staffing & Labour",
    image: "/images/subsidiaries/staffing.jpg",
    // No logo yet: the company bar shows a typographic wordmark.
    brand: {
      primary: "#6B2D86",
      ink: "#231030",
      source: "Owner-approved plum palette (no logo yet)",
      // Light: white on #6B2D86 8.96:1, #6B2D86 text on #F3ECF7 7.74:1, #5B4E66 on #F3ECF7 6.66:1.
      // Dark: #D0A6E4 on #00253F 7.67:1 and on #231030 8.63:1.
      light: {
        fill: "#6B2D86", fillHover: "#57236E", onFill: "#FFFFFF",
        text: "#6B2D86", ring: "#6B2D86", soft: "#F3ECF7", ink: "#231030",
        pageText: "#231030", pageMuted: "#5B4E66",
        barBg: "#F3ECF7", barText: "#231030", barAccent: "#6B2D86", barBorder: "rgba(35, 16, 48, 0.14)",
      },
      dark: {
        fill: "#6B2D86", fillHover: "#57236E", onFill: "#FFFFFF",
        text: "#D0A6E4", ring: "#D0A6E4", soft: "#0F2549", ink: "#231030",
        pageText: "#FFFFFF", pageMuted: "#C7D1DA",
        barBg: "#231030", barText: "#FFFFFF", barAccent: "#D0A6E4", barBorder: "rgba(255, 255, 255, 0.14)",
      },
      mark: { kind: "wordmark" },
    },
  },
  {
    // Listed with the group prefix: "FoodBank" on its own reads like a charity.
    slug: "foodbank",
    page: "foodbank",
    route: "/foodbank",
    name: "JOTOFA FoodBank",
    shortName: "FoodBank",
    fullName: "JOTOFA FoodBank",
    tagline: "Food Shops & MangiPlus App",
    enquiryLabel: "JOTOFA FoodBank / MangiPlus",
    image: "/images/foodbank/groceries-home.jpg",
    brand: {
      primary: "#FD6002",
      ink: "#161614",
      source: "Sampled from /images/foodbank/mangiplus-logo.png (MangiPlus orange and cart ink)",
      // White on #FD6002 is 3.07:1 (fails), so orange fills carry #161614 text: 5.91:1.
      // Light: #B24300 text on #F7F9FB 5.38:1 and on #FFF1E8 5.14:1, #5E5A55 on #FFF1E8 6.19:1.
      // Dark: #FF9A5C on #00253F 7.50:1 and on #232D37 6.68:1; #FD6002 on the #161614 bar 5.91:1.
      light: {
        fill: "#FD6002", fillHover: "#E85602", onFill: "#161614",
        text: "#B24300", ring: "#B24300", soft: "#FFF1E8", ink: "#161614",
        pageText: "#161614", pageMuted: "#5E5A55",
        barBg: "#161614", barText: "#FFFFFF", barAccent: "#FD6002", barBorder: "rgba(255, 255, 255, 0.12)",
      },
      dark: {
        fill: "#FD6002", fillHover: "#E85602", onFill: "#161614",
        text: "#FF9A5C", ring: "#FF9A5C", soft: "#232D37", ink: "#161614",
        pageText: "#FFFFFF", pageMuted: "#C7D1DA",
        barBg: "#161614", barText: "#FFFFFF", barAccent: "#FD6002", barBorder: "rgba(255, 255, 255, 0.14)",
      },
      // The bar is ink in both themes, so it shows the logo version made for dark backgrounds.
      mark: {
        kind: "logo",
        src: "/images/foodbank/mangiplus-logo-dark.png",
        width: 560,
        height: 227,
        caption: "JOTOFA FoodBank",
      },
    },
  },
];

export function companyBySlug(slug: CompanySlug): Company {
  return COMPANIES.find((c) => c.slug === slug)!;
}
