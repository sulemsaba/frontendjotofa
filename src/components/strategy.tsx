import { ArrowRight } from "lucide-react";
import { PageLink } from "@/lib/page-context";
import { TestimonialSlider } from "./testimonial-slider";
import { strategyTestimonials } from "@/lib/testimonials-data";

/* ──────────────────────────────────────────────────────────────────────────
   Strategy page - objectives and core values as editorial lists (hairline
   rules, no icon tiles), partner testimonials, then a closing contact CTA.
   Heading outline: h1 page title > h2 section > h3 item.
   ────────────────────────────────────────────────────────────────────────── */

const objectives = [
  {
    title: "Market Leadership",
    description:
      "Establish JOTOFA GROUP as the leading diversified holding company in Tanzania through strategic investments and operational excellence.",
  },
  {
    title: "Innovation & Growth",
    description:
      "Drive continuous innovation across all subsidiaries, adopting emerging technologies and expanding into new markets and service verticals.",
  },
  {
    title: "Operational Excellence",
    description:
      "Maintain the highest standards of quality, efficiency, and reliability in every service we deliver, setting benchmarks for the industry.",
  },
  {
    title: "Strategic Partnerships",
    description:
      "Build enduring partnerships with local and international organizations, fostering mutual growth and expanding our reach and capabilities.",
  },
  {
    title: "Sustainable Profitability",
    description:
      "Ensure long-term financial sustainability through prudent management, diversified revenue streams, and strategic capital allocation.",
  },
  {
    title: "Regional Expansion",
    description:
      "Extend our footprint beyond Tanzania into East and Central Africa, bringing our integrated service model to new markets and communities.",
  },
];

const values = [
  {
    title: "Integrity",
    description: "We conduct business with transparency, honesty, and accountability at every level.",
  },
  {
    title: "Excellence",
    description: "We pursue the highest standards in everything we do, from service delivery to stakeholder relationships.",
  },
  {
    title: "Innovation",
    description: "We embrace change and continuously seek better, smarter, and more efficient ways to serve.",
  },
  {
    title: "Community",
    description: "We are rooted in our communities and committed to creating shared value and lasting positive impact.",
  },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy dark:focus-visible:ring-jotofa-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function Strategy() {
  return (
    <>
      <section className="bg-background pt-16 sm:pt-24 pb-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Page header */}
          <div className="max-w-3xl mb-16 sm:mb-20">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-jotofa-navy dark:text-white leading-[1.08] mb-5 text-balance">
              Our Strategy
            </h1>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-jotofa-text-secondary dark:text-white/75">
              Our roadmap for growth, impact, and sustainable value creation -
              guiding every decision and investment across the group.
            </p>
          </div>

          {/* Objectives */}
          <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-8 lg:gap-16 mb-20 sm:mb-28">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-jotofa-navy dark:text-white">
              Strategic Objectives
            </h2>
            <ul className="grid sm:grid-cols-2 gap-x-10 border-b border-jotofa-navy/10 dark:border-white/10 sm:border-b-0">
              {objectives.map((obj) => (
                <li key={obj.title} className="py-6 border-t border-jotofa-navy/10 dark:border-white/10">
                  <h3 className="text-lg font-semibold text-jotofa-navy dark:text-white mb-2">
                    {obj.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-jotofa-text-secondary dark:text-white/75">
                    {obj.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Values */}
          <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-8 lg:gap-16">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-jotofa-navy dark:text-white mb-3">
                Our Core Values
              </h2>
              <p className="text-[15px] leading-relaxed text-jotofa-text-secondary dark:text-white/75 max-w-sm">
                The principles that define who we are and how we operate -
                non-negotiable foundations of the JOTOFA GROUP culture.
              </p>
            </div>
            <ul className="grid sm:grid-cols-2 gap-x-10 border-b border-jotofa-navy/10 dark:border-white/10 sm:border-b-0">
              {values.map((value) => (
                <li key={value.title} className="py-6 border-t border-jotofa-navy/10 dark:border-white/10">
                  <h3 className="text-lg font-semibold text-jotofa-navy dark:text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-jotofa-text-secondary dark:text-white/75">
                    {value.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <TestimonialSlider
        title={<>What Investors & Partners Say</>}
        subtitle="Feedback from investors and partners who work with JOTOFA GROUP."
        testimonials={strategyTestimonials}
      />

      {/* Closing call to action */}
      <section className="bg-background border-t border-jotofa-navy/10 dark:border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-jotofa-navy dark:text-white mb-4 text-balance">
            Partner with JOTOFA GROUP
          </h2>
          <p className="mx-auto max-w-xl text-base sm:text-lg leading-relaxed text-jotofa-text-secondary dark:text-white/75 mb-8">
            Talk to us about investment, partnership, or working with UTEC
            Solutions, Cleaning &amp; Maids, or Staffing &amp; Labour.
          </p>
          <PageLink
            page="contact"
            className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-jotofa-navy text-white dark:bg-white dark:text-jotofa-navy text-sm font-semibold transition-colors duration-150 hover:bg-jotofa-navy-deep dark:hover:bg-white/90 cursor-pointer ${focusRing}`}
          >
            Contact us
            <ArrowRight className="w-4 h-4" aria-hidden />
          </PageLink>
        </div>
      </section>
    </>
  );
}
