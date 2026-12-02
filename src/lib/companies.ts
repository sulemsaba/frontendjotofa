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

/** A company's own brand colours, sampled from its logo. Data only for now:
 *  the JOTOFA site chrome stays navy, these are for company-branded sections. */
export interface CompanyBrand {
  /** Main brand colour (hex). */
  primary: string;
  /** Ink / text colour used with the brand colour (hex). */
  ink: string;
  /** Where the values came from, so they can be checked against the logo. */
  source: string;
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
  /** Brand colours; omitted until the company's brand is confirmed. */
  brand?: CompanyBrand;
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
    brand: { primary: "#FC0009", ink: "#010101", source: "Sampled from /images/utec-logo.png" },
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
    },
  },
];

export function companyBySlug(slug: CompanySlug): Company {
  return COMPANIES.find((c) => c.slug === slug)!;
}
