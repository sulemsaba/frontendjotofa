import { SubsidiaryPage } from "../subsidiary/subsidiary-page";
import type { SubsidiaryPageData } from "../subsidiary/types";
import { cleaningTestimonials } from "@/lib/testimonials-data";

const cleaning: SubsidiaryPageData = {
  name: "Cleaning & Maids",
  hero: {
    heading: "Cleaning and housekeeping for offices, homes and industrial sites",
    intro:
      "Scheduled cleaning, deep cleaning, sanitization and staffed housekeeping for businesses, homes and industrial facilities in Tanzania.",
    image: "/images/subsidiaries/cleaning.jpg",
    imageAlt: "Two cleaners wiping down desks and windows in an open-plan office",
    ctaLabel: "Contact our team",
  },
  stats: [
    { value: "200+", label: "Clients served" },
    { value: "300+", label: "Staff members" },
    { value: "24/7", label: "Availability" },
  ],
  services: {
    heading: "Our services",
    intro: "Six services for workplaces, homes and industrial sites, from daily cleaning to post-construction cleanup.",
    groups: [
      {
        image: "/images/showcase/cleaning-commercial.jpg",
        imageAlt: "Cleaner in a mask and gloves wiping a window frame",
        services: [
          {
            title: "Commercial Cleaning",
            description:
              "Office buildings, retail spaces, and corporate facilities maintained to the highest standards.",
          },
          {
            title: "Specialized Sanitization",
            description:
              "Hospital-grade sanitization and disinfection for healthcare and food-service environments.",
          },
        ],
      },
      {
        image: "/images/showcase/cleaning-residential.jpg",
        imageAlt: "Bright, freshly cleaned bathroom in a private home",
        services: [
          {
            title: "Residential Services",
            description:
              "Home cleaning, deep cleaning, and regular housekeeping tailored to your schedule.",
          },
          {
            title: "Staffed Housekeeping",
            description:
              "Dedicated, trained housekeeping staff for hotels, lodges, and residential complexes.",
          },
        ],
      },
      {
        image: "/images/showcase/cleaning-industrial.jpg",
        imageAlt: "Worker in a hard hat and work gloves on an industrial site",
        services: [
          {
            title: "Industrial Cleaning",
            description:
              "Factory floors, warehouses, and industrial facilities requiring specialized equipment.",
          },
          {
            title: "Post-Construction Cleanup",
            description:
              "Thorough cleanup after construction and renovation projects, ready for occupancy.",
          },
        ],
      },
    ],
  },
  testimonials: {
    title: "What Cleaning & Maids clients say",
    subtitle:
      "From office towers to lodges - why organizations across Tanzania choose JOTOFA Cleaning & Maids.",
    items: cleaningTestimonials,
  },
  closing: {
    heading: "Need a spotless space?",
    body: "Let JOTOFA Cleaning & Maids deliver pristine environments for your business or home.",
    ctaLabel: "Contact us",
  },
};

export function CleaningPage() {
  return <SubsidiaryPage data={cleaning} />;
}
