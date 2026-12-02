import type { ReactNode } from "react";
import type { CompanySlug } from "@/lib/companies";
import type { Testimonial } from "@/lib/testimonials-data";

/* Data shape for one JOTOFA subsidiary page. Each subsidiary page file builds
   one of these and hands it to <SubsidiaryPage />, so every company page
   shares the same structure: company bar, hero, services, extras,
   testimonials, closing call to action, all in the company's own palette.
   Facts and testimonials are optional (render nothing when absent). */

/** A link the page offers as a button. The href decides how it behaves:
 *  "#id" jumps to a section of the page, "/path" is a site page, "tel:" calls,
 *  and `external` links open in a new tab. */
export interface CompanyAction {
  label: string;
  href: string;
  external?: boolean;
}

/** A section of the page listed in the company bar. `id` is the section's id. */
export interface CompanySection {
  id: string;
  label: string;
}

/** The sticky company bar under the group header. */
export interface CompanyBarData {
  /** In page order. */
  sections: CompanySection[];
  /** The company's own sales action, shown as the brand-coloured button. */
  sell: CompanyAction;
}

export interface SubsidiaryService {
  title: string;
  description: string;
}

/** An app screenshot shown as a phone (transparent PNG of the phone mockup). */
export interface SubsidiaryPhone {
  src: string;
  alt: string;
}

/** One photo with the services it illustrates (each photo is used once per page).
 *  App companies can show one or two phone screenshots instead of the photo,
 *  or their own media (e.g. the MangiPlus phone demo), keyed by `mediaKey`. */
export type SubsidiaryServiceGroup = {
  services: SubsidiaryService[];
} & (
  | { image: string; imageAlt: string; phones?: undefined; media?: undefined }
  | { phones: SubsidiaryPhone[]; image?: undefined; imageAlt?: undefined; media?: undefined }
  | { media: ReactNode; mediaKey: string; image?: undefined; imageAlt?: undefined; phones?: undefined }
);

export interface SubsidiaryStat {
  value: string;
  label: string;
}

export interface SubsidiaryPageData {
  company: CompanySlug;
  bar: CompanyBarData;
  hero: {
    /** The h1: what the company does, in plain words. */
    heading: string;
    intro: string;
    image: string;
    imageAlt: string;
    primary: CompanyAction;
    secondary?: CompanyAction;
    /** A short line under the buttons with one link, e.g. for job seekers. */
    note?: { text: string; link: CompanyAction };
  };
  /** Only facts the company can stand behind. May be empty. */
  stats: SubsidiaryStat[];
  services: {
    heading: string;
    intro: string;
    groups: SubsidiaryServiceGroup[];
    /** Optional link under each service that jumps to the page's form with
     *  that service chosen (the form listens for `data-preselect`). */
    serviceAction?: { label: string; href: string };
    /** Shows the services as steps joined by a progress line that ends at
     *  this button (for a single group of services). */
    flowAction?: CompanyAction;
  };
  /** Omitted until the company has real client quotes. */
  testimonials?: {
    title: string;
    subtitle: string;
    items: Testimonial[];
  };
  /** The one closing call to action; the phone number is always offered beside it. */
  closing: {
    heading: string;
    body: string;
    action: CompanyAction;
  };
}
