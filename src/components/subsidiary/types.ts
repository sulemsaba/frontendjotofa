import type { Testimonial } from "@/lib/testimonials-data";

/* Data shape for one JOTOFA subsidiary page. Each subsidiary page file builds
   one of these and hands it to <SubsidiaryPage />, so every company page
   shares the same structure: hero, facts, services, testimonials, closing CTA.
   Facts and testimonials are optional (render nothing when absent). */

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
 *  App companies can show one or two phone screenshots instead of the photo. */
export type SubsidiaryServiceGroup = {
  services: SubsidiaryService[];
} & (
  | { image: string; imageAlt: string; phones?: undefined }
  | { phones: SubsidiaryPhone[]; image?: undefined; imageAlt?: undefined }
);

/** An external link, e.g. an app store listing. Opens in a new tab. */
export interface SubsidiaryExternalAction {
  label: string;
  href: string;
}

export interface SubsidiaryStat {
  value: string;
  label: string;
}

export interface SubsidiaryPageData {
  /** Company name without the group prefix, e.g. "Cleaning & Maids". */
  name: string;
  hero: {
    /** The h1: what the company does, in plain words. */
    heading: string;
    intro: string;
    image: string;
    imageAlt: string;
    /** Label of the contact button. */
    ctaLabel: string;
    /** Optional external primary action; the contact button then becomes secondary. */
    primaryAction?: SubsidiaryExternalAction;
  };
  /** Contact form enquiry to preselect (a key accepted by /contact?enquiry=). */
  enquiry?: string;
  /** Only facts the company can stand behind. May be empty. */
  stats: SubsidiaryStat[];
  services: {
    heading: string;
    intro: string;
    groups: SubsidiaryServiceGroup[];
  };
  /** Omitted until the company has real client quotes. */
  testimonials?: {
    title: string;
    subtitle: string;
    items: Testimonial[];
  };
  closing: {
    heading: string;
    body: string;
    ctaLabel: string;
  };
}
