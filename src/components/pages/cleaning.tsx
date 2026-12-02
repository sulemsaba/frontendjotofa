import { SubsidiaryPage } from "../subsidiary/subsidiary-page";
import { CtaBand, FormSection } from "../subsidiary/sections";
import { CALL_ACTION } from "../subsidiary/action-link";
import type { CompanyAction, SubsidiaryPageData } from "../subsidiary/types";
import type { EnquiryFormConfig } from "../subsidiary/enquiry-form";
import { cleaningTestimonials } from "@/lib/testimonials-data";

/* JOTOFA Cleaning & Maids, in its own emerald palette (companies.ts). It sells
   through the booking form (#book): every service links to it with that
   service chosen, and the company bar, hero, band and closing all lead there. */

const BOOK: CompanyAction = { label: "Book a cleaning", href: "#book" };
const CONSENT = "I agree that JOTOFA GROUP LIMITED may use these details to respond to my request.";

const cleaning: SubsidiaryPageData = {
  company: "cleaning",
  bar: {
    sections: [
      { id: "services", label: "Services" },
      { id: "book", label: "Booking" },
      { id: "reviews", label: "Reviews" },
      { id: "contact", label: "Contact" },
    ],
    sell: BOOK,
  },
  hero: {
    heading: "Cleaning and housekeeping for offices, homes and industrial sites",
    intro:
      "Scheduled cleaning, deep cleaning, sanitization and staffed housekeeping for businesses, homes and industrial facilities in Tanzania.",
    image: "/images/subsidiaries/cleaning.jpg",
    imageAlt: "Two cleaners wiping down desks and windows in an open-plan office",
    primary: BOOK,
  },
  stats: [
    { value: "200+", label: "Clients served" },
    { value: "300+", label: "Staff members" },
    { value: "24/7", label: "Availability" },
  ],
  services: {
    heading: "Our services",
    intro: "Six services for workplaces, homes and industrial sites, from daily cleaning to post-construction cleanup.",
    serviceAction: { label: "Book this service", href: "#book" },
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
    action: BOOK,
  },
};

const SERVICE_NAMES = cleaning.services.groups.flatMap((g) => g.services.map((s) => s.title));

const bookingForm: EnquiryFormConfig = {
  formId: "book",
  anchor: "book",
  subsidiary: "cleaning",
  source: "cleaning_booking",
  title: "Cleaning booking request (from the Cleaning & Maids page)",
  preselect: { field: "service" },
  fields: [
    {
      name: "service",
      label: "Service",
      kind: "select",
      options: SERVICE_NAMES,
      placeholder: "Choose a service",
      required: true,
      requiredError: "Choose the service you need.",
    },
    {
      name: "property",
      label: "Property type",
      kind: "choice",
      options: ["Office", "Home", "Industrial site", "Other"],
      required: true,
      requiredError: "Choose the type of property.",
    },
    {
      name: "area",
      label: "Area or town",
      kind: "text",
      placeholder: "e.g. Ubungo, Dar es Salaam",
      autoComplete: "address-level2",
      required: true,
      requiredError: "Enter the area or town where we will clean.",
      half: true,
    },
    { name: "date", label: "Preferred date", kind: "date", half: true },
    {
      name: "name",
      label: "Full name",
      kind: "text",
      autoComplete: "name",
      required: true,
      requiredError: "Enter your name.",
    },
    {
      name: "phone",
      label: "Phone number",
      kind: "tel",
      placeholder: "e.g. 0712 345 678",
      autoComplete: "tel",
      required: true,
      requiredError: "Enter a phone number so we can confirm by phone.",
      half: true,
    },
    {
      name: "email",
      label: "Email address",
      kind: "email",
      autoComplete: "email",
      required: true,
      requiredError: "Enter your email address.",
      half: true,
    },
    {
      name: "notes",
      label: "Notes",
      kind: "textarea",
      placeholder: "Size of the space, how often you need cleaning, access times or anything else we should know",
    },
  ],
  consentLabel: CONSENT,
  submitLabel: "Send booking request",
  successTitle: "Your booking request has been sent.",
  successBody: "Our team will call you to confirm the date and the details.",
};

export function CleaningPage() {
  return (
    <SubsidiaryPage data={cleaning}>
      <CtaBand
        id="cleaning-band-heading"
        heading="Tell us what needs cleaning"
        body="Choose a service, pick a date and we will confirm your booking by phone."
        action={BOOK}
        secondary={CALL_ACTION}
      />
      <FormSection
        id="book"
        heading="Book a cleaning"
        intro="Send us the details below and our team will confirm the booking with you by phone."
        stepsHeading="How booking works"
        steps={[
          { title: "Choose a service", text: "Pick one of our six services for your office, home or site." },
          { title: "Pick a date", text: "Tell us where the cleaning is and the date that suits you." },
          { title: "We confirm by phone", text: "Our team calls you to confirm the booking and the details." },
        ]}
        form={bookingForm}
      />
    </SubsidiaryPage>
  );
}
