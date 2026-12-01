import { SubsidiaryPage } from "../subsidiary/subsidiary-page";
import type { SubsidiaryPageData } from "../subsidiary/types";
import { staffingTestimonials } from "@/lib/testimonials-data";

const staffing: SubsidiaryPageData = {
  name: "Staffing & Labour",
  hero: {
    heading: "Recruitment, labour supply and payroll for employers in Tanzania",
    intro:
      "Skilled and semi-skilled workers, recruitment, payroll and HR support for businesses across Tanzania, for short-term projects and long-term roles.",
    image: "/images/subsidiaries/staffing.jpg",
    imageAlt: "Colleagues shaking hands across a desk during an office meeting",
    ctaLabel: "Contact our team",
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
    ctaLabel: "Contact us",
  },
};

export function StaffingPage() {
  return <SubsidiaryPage data={staffing} />;
}
