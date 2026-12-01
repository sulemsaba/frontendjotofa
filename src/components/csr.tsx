import { TestimonialSlider } from "./testimonial-slider";
import { csrTestimonials } from "@/lib/testimonials-data";

/* ──────────────────────────────────────────────────────────────────────────
   CSR page - three focus areas as editorial columns (hairline rules, no icon
   tiles), the group's statement, then community testimonials.
   Heading outline: h1 page title > h2 section > h3 focus area.
   ────────────────────────────────────────────────────────────────────────── */

const csrPillars = [
  {
    title: "Education",
    description:
      "Investing in the future by supporting schools, scholarships, digital literacy programs, and vocational training that empower the next generation of Tanzanian leaders.",
    initiatives: [
      "Scholarship programs for underprivileged students",
      "Digital literacy workshops in rural areas",
      "Partnerships with local schools and universities",
      "Vocational training and skill development",
    ],
    stat: { value: "500+", label: "Students supported" },
  },
  {
    title: "Health",
    description:
      "Contributing to healthier communities through healthcare access initiatives, wellness programs, and partnerships with health organizations across the regions we serve.",
    initiatives: [
      "Community health screening programs",
      "Support for local healthcare facilities",
      "Employee wellness initiatives",
      "Health awareness campaigns",
    ],
    stat: { value: "12", label: "Communities reached" },
  },
  {
    title: "Environment",
    description:
      "Championing environmental stewardship through sustainable business practices, green initiatives, and community-driven conservation efforts that protect Tanzania's natural heritage.",
    initiatives: [
      "Tree planting and reforestation drives",
      "Sustainable waste management programs",
      "Green office and operations initiatives",
      "Environmental awareness education",
    ],
    stat: { value: "2,000+", label: "Trees planted" },
  },
];

export function CSR() {
  return (
    <>
      <section className="bg-background pt-16 sm:pt-24 pb-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Page header */}
          <div className="max-w-3xl mb-16 sm:mb-20">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-jotofa-navy dark:text-white leading-[1.08] mb-5 text-balance">
              Corporate Social Responsibility
            </h1>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-jotofa-text-secondary dark:text-white/75">
              We believe that true success is measured not just in profits, but in
              the positive impact we create for our communities and environment.
            </p>
          </div>

          {/* Focus areas */}
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-jotofa-navy dark:text-white mb-8">
            Our Focus Areas
          </h2>
          <ul className="grid md:grid-cols-3 gap-x-10 lg:gap-x-14">
            {csrPillars.map((pillar) => (
              <li key={pillar.title} className="pt-6 pb-10 md:pb-0 border-t border-jotofa-navy/15 dark:border-white/15">
                <h3 className="text-xl font-semibold text-jotofa-navy dark:text-white mb-1">
                  {pillar.title}
                </h3>
                <p className="text-sm font-medium text-jotofa-navy/80 dark:text-white/80 mb-4">
                  <span className="tabular-nums">{pillar.stat.value}</span> {pillar.stat.label.toLowerCase()}
                </p>
                <p className="text-[15px] leading-relaxed text-jotofa-text-secondary dark:text-white/75 mb-6">
                  {pillar.description}
                </p>
                <ul className="border-b border-jotofa-navy/10 dark:border-white/10">
                  {pillar.initiatives.map((initiative) => (
                    <li
                      key={initiative}
                      className="py-2.5 border-t border-jotofa-navy/10 dark:border-white/10 text-sm text-jotofa-navy dark:text-white/85"
                    >
                      {initiative}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          {/* Group statement. Attributed to the leadership team (not a named
              person), so it carries the group's neutral monogram rather than a
              portrait. */}
          <figure className="mt-16 sm:mt-24 mx-auto max-w-4xl rounded-2xl border border-jotofa-navy/10 dark:border-white/10 bg-card px-6 py-10 sm:px-12 sm:py-12 text-center">
            <blockquote className="text-lg sm:text-xl font-medium leading-relaxed text-jotofa-navy dark:text-white text-balance">
              &ldquo;At JOTOFA GROUP, we don&apos;t just do business in
              Tanzania - we invest in its people, its health, and its
              environment. Our growth is intertwined with the prosperity of
              the communities we serve.&rdquo;
            </blockquote>
            <figcaption className="mt-6 flex items-center justify-center gap-3">
              <span
                aria-hidden
                className="w-10 h-10 rounded-full bg-jotofa-navy text-white dark:bg-white dark:text-jotofa-navy flex items-center justify-center text-sm font-bold"
              >
                JG
              </span>
              <span className="text-left">
                <span className="block text-sm font-semibold text-jotofa-navy dark:text-white">JOTOFA GROUP</span>
                <span className="block text-xs text-jotofa-text-secondary dark:text-white/75">Leadership Team</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <TestimonialSlider
        title={<>What Our Community Partners Say</>}
        subtitle="Real impact, told by the schools, health partners, and communities we serve."
        testimonials={csrTestimonials}
      />
    </>
  );
}
