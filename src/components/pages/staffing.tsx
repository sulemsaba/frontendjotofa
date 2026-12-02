import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SubsidiaryPage } from "../subsidiary/subsidiary-page";
import { CtaBand, FormSection } from "../subsidiary/sections";
import { BRAND_FOCUS, CALL_ACTION } from "../subsidiary/action-link";
import type { CompanyAction, SubsidiaryPageData } from "../subsidiary/types";
import type { EnquiryFormConfig } from "../subsidiary/enquiry-form";
import { staffingTestimonials } from "@/lib/testimonials-data";

/* JOTOFA Staffing & Labour, in its own plum palette (companies.ts). Employers
   are sent to the request form (#hire); every service links to it with that
   service chosen. Job seekers get their own clear path to /careers. */

const HIRE: CompanyAction = { label: "Hire workers", href: "#hire" };
const CONSENT = "I agree that JOTOFA GROUP LIMITED may use these details to respond to my request.";
const JOBS: CompanyAction = { label: "See open positions", href: "/careers" };

const staffing: SubsidiaryPageData = {
  company: "staffing",
  bar: {
    sections: [
      { id: "services", label: "Services" },
      { id: "hire", label: "Hiring" },
      { id: "reviews", label: "Reviews" },
      { id: "contact", label: "Contact" },
    ],
    sell: HIRE,
  },
  hero: {
    heading: "Recruitment, labour supply and payroll for employers in Tanzania",
    intro:
      "Skilled and semi-skilled workers, recruitment, payroll and HR support for businesses across Tanzania, for short-term projects and long-term roles.",
    image: "/images/subsidiaries/staffing.jpg",
    imageAlt: "Colleagues shaking hands across a desk during an office meeting",
    primary: HIRE,
    note: { text: "Looking for work?", link: JOBS },
  },
  stats: [
    { value: "500+", label: "Workers placed" },
    { value: "80+", label: "Corporate clients" },
    { value: "95%", label: "Retention rate" },
    { value: "10+", label: "Industries served" },
  ],
  services: {
    heading: "Our services",
    intro: "Six services covering hiring, outsourced labour, payroll and HR advice.",
    serviceAction: { label: "Request this service", href: "#hire" },
    groups: [
      {
        image: "/images/showcase/staffing-recruitment.jpg",
        imageAlt: "Small team working together at a table with laptops",
        services: [
          {
            title: "Recruitment Services",
            description:
              "Sourcing, screening, and placing skilled and semi-skilled talent across industries.",
          },
          {
            title: "Executive Search",
            description:
              "Senior-level and specialized talent acquisition for leadership and technical roles.",
          },
        ],
      },
      {
        image: "/images/showcase/staffing-outsourcing.jpg",
        imageAlt: "Team gathered for a briefing in an open-plan office",
        services: [
          {
            title: "Labour Outsourcing",
            description:
              "Flexible workforce solutions providing trained personnel for short-term and long-term projects.",
          },
          {
            title: "Training & Development",
            description:
              "Skills development programs, safety training, and professional certification support.",
          },
        ],
      },
      {
        image: "/images/showcase/staffing-hr.jpg",
        imageAlt: "Two colleagues celebrating at a desk covered in paperwork",
        services: [
          {
            title: "Payroll Management",
            description:
              "End-to-end payroll processing, tax compliance, and benefits administration.",
          },
          {
            title: "HR Consulting",
            description:
              "Strategic HR advisory including policy development, compliance, and organizational design.",
          },
        ],
      },
    ],
  },
  testimonials: {
    title: "What Staffing & Labour clients say",
    subtitle:
      "Why Tanzanian employers rely on JOTOFA Staffing & Labour for talent, payroll, and workforce management.",
    items: staffingTestimonials,
  },
  closing: {
    heading: "Need reliable staff?",
    body: "Let JOTOFA Staffing & Labour connect you with the right talent for your business needs.",
    action: HIRE,
  },
};

const SERVICE_NAMES = staffing.services.groups.flatMap((g) => g.services.map((s) => s.title));

const hireForm: EnquiryFormConfig = {
  formId: "hire",
  anchor: "hire",
  subsidiary: "staffing",
  source: "staffing_request",
  title: "Worker request (from the Staffing & Labour page)",
  preselect: { field: "service" },
  fields: [
    {
      name: "service",
      label: "Service",
      kind: "select",
      options: [...SERVICE_NAMES, "Not sure yet"],
      placeholder: "Choose a service",
      required: true,
      requiredError: "Choose the service you need, or Not sure yet.",
    },
    {
      name: "roles",
      label: "Roles needed",
      kind: "text",
      placeholder: "e.g. Drivers, general labourers, a receptionist",
      required: true,
      requiredError: "Enter the role or roles you need.",
    },
    {
      name: "workers",
      label: "Number of workers",
      kind: "count",
      placeholder: "e.g. 10",
      required: true,
      requiredError: "Enter how many workers you need.",
      half: true,
    },
    { name: "start", label: "Start date", kind: "date", half: true },
    {
      name: "duration",
      label: "Duration",
      kind: "choice",
      options: ["Short-term", "Long-term", "Not sure"],
      required: true,
      requiredError: "Choose how long you need the workers for.",
    },
    {
      name: "location",
      label: "Work location",
      kind: "text",
      placeholder: "e.g. Ubungo, Dar es Salaam",
      required: true,
      requiredError: "Enter where the work is.",
      half: true,
    },
    { name: "company", label: "Company", kind: "text", autoComplete: "organization", half: true },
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
      requiredError: "Enter a phone number so we can call you back.",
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
      placeholder: "Skills, shifts, languages or anything else the workers will need",
    },
  ],
  consentLabel: CONSENT,
  submitLabel: "Send worker request",
  successTitle: "Your request has been sent.",
  successBody: "Our team will contact you to talk through the roles.",
};

function JobSeekers() {
  return (
    <div className="mt-8 rounded-2xl border border-border bg-card p-5 sm:p-6">
      <p className="text-base font-semibold text-foreground">Looking for work?</p>
      <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
        This form is for employers. To apply for a job, see our open positions.
      </p>
      <Link
        href={JOBS.href}
        className={`mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-sm font-semibold text-[var(--brand-text)] underline decoration-[color:var(--brand-text)]/40 underline-offset-4 hover:decoration-[color:var(--brand-text)] ${BRAND_FOCUS}`}
      >
        {JOBS.label}
        <ArrowRight aria-hidden className="h-4 w-4" />
      </Link>
    </div>
  );
}

export function StaffingPage() {
  return (
    <SubsidiaryPage data={staffing}>
      <CtaBand
        id="staffing-band-heading"
        heading="Need workers for a project or a long-term role?"
        body="Tell us the roles and how many people you need."
        action={HIRE}
        secondary={CALL_ACTION}
      />
      <FormSection
        id="hire"
        heading="Hire workers"
        intro="Tell us who you need, how many and from when. Our team will contact you to talk through the request."
        stepsHeading="How hiring works"
        steps={[
          { title: "Tell us the roles", text: "Send the roles, the number of workers and when they should start." },
          { title: "We shortlist", text: "We source and screen candidates for your roles." },
          { title: "Workers start", text: "Your workers start on the date you agree with us." },
        ]}
        aside={<JobSeekers />}
        form={hireForm}
      />
    </SubsidiaryPage>
  );
}
