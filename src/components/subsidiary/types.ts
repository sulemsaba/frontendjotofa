import type { Testimonial } from "@/lib/testimonials-data";

/* Data shape for one JOTOFA subsidiary page. Each subsidiary page file builds
   one of these and hands it to <SubsidiaryPage />, so every company page
   shares the same structure: hero, facts, services, testimonials, closing CTA. */

export interface SubsidiaryService {
  title: string;
  description: string;
}

/** One photo with the services it illustrates (each photo is used once per page). */
export interface SubsidiaryServiceGroup {
  image: string;
  imageAlt: string;
  services: SubsidiaryService[];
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
    ctaLabel: string;
  };
  /** Only facts the company can stand behind. May be empty. */
  stats: SubsidiaryStat[];
  services: {
    heading: string;
    intro: string;
    groups: SubsidiaryServiceGroup[];
  };
  testimonials: {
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
