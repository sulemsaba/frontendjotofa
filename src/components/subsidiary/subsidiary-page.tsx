import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { PageLink } from "@/lib/page-context";
import { TestimonialSlider } from "../testimonial-slider";
import { ServiceRows } from "./service-rows";
import type { SubsidiaryPageData, SubsidiaryStat } from "./types";

/* Shared page template for the JOTOFA subsidiaries (Cleaning & Maids,
   Staffing & Labour, and any company added later). Content comes from a
   SubsidiaryPageData object; `children` render between the services and the
   testimonials for company-specific extras. No entrance animations: the page
   is fully visible without JavaScript. */

const PHONE_DISPLAY = "0773 383 800";
const PHONE_TEL = "+255773383800";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy focus-visible:ring-offset-2 dark:focus-visible:ring-jotofa-accent";

const PRIMARY_BUTTON =
  "inline-flex items-center justify-center gap-2 rounded-full bg-jotofa-navy px-7 py-3.5 font-semibold text-white transition-colors hover:bg-jotofa-navy-deep dark:bg-white dark:text-jotofa-navy dark:hover:bg-white/90 " +
  FOCUS_RING;

const SECONDARY_BUTTON =
  "inline-flex items-center justify-center gap-2 rounded-full border border-foreground/20 px-7 py-3.5 font-semibold text-foreground transition-colors hover:border-foreground/40 hover:bg-foreground/5 " +
  FOCUS_RING;

/* Static class strings so Tailwind can see them. */
const STAT_COLUMNS: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-4",
};

/* Contact link: plain /contact, or /contact?enquiry=... when the page
   preselects its company in the enquiry form. */
function ContactLink({ enquiry, className, children }: { enquiry?: string; className: string; children: ReactNode }) {
  if (!enquiry) {
    return (
      <PageLink page="contact" className={className}>
        {children}
      </PageLink>
    );
  }
  return (
    <Link href={`/contact?enquiry=${encodeURIComponent(enquiry)}`} className={className}>
      {children}
    </Link>
  );
}

function StatsRow({ stats }: { stats: SubsidiaryStat[] }) {
  if (stats.length === 0) return null;
  return (
    <dl
      className={`mt-14 sm:mt-20 grid gap-x-6 gap-y-8 sm:gap-x-10 ${STAT_COLUMNS[stats.length] ?? "grid-cols-2 sm:grid-cols-4"}`}
    >
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse justify-end border-t border-border pt-5">
          <dt className="mt-1.5 text-sm text-muted-foreground">{stat.label}</dt>
          <dd className="text-3xl sm:text-4xl font-bold tracking-tight tabular-nums text-foreground">
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function SubsidiaryPage({ data, children }: { data: SubsidiaryPageData; children?: ReactNode }) {
  const { name, hero, stats, services, testimonials, closing, enquiry } = data;
  const hasTestimonials = !!testimonials && testimonials.items.length > 0;

  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="bg-background">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-20 pb-16 sm:pb-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="flex items-center gap-3 text-lg sm:text-xl text-foreground">
                <span className="font-extrabold tracking-tight">JOTOFA</span>
                <span aria-hidden className="h-6 w-[3px] rounded-full bg-jotofa-accent" />
                <span className="font-semibold">{name}</span>
              </p>

              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.08] tracking-tight text-foreground text-balance">
                {hero.heading}
              </h1>

              <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-muted-foreground text-pretty">
                {hero.intro}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                {hero.primaryAction && (
                  <a
                    href={hero.primaryAction.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${PRIMARY_BUTTON} focus-visible:ring-offset-background`}
                  >
                    {hero.primaryAction.label}
                    <ArrowUpRight aria-hidden className="h-4 w-4" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
                <ContactLink
                  enquiry={enquiry}
                  className={`${hero.primaryAction ? SECONDARY_BUTTON : PRIMARY_BUTTON} focus-visible:ring-offset-background`}
                >
                  {hero.ctaLabel}
                  <ArrowRight aria-hidden className="h-4 w-4" />
                </ContactLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-muted">
                <Image
                  src={hero.image}
                  alt={hero.imageAlt}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <StatsRow stats={stats} />
        </div>
      </section>

      <ServiceRows heading={services.heading} intro={services.intro} groups={services.groups} />

      {children}

      {hasTestimonials && (
        <TestimonialSlider
          title={testimonials.title}
          subtitle={testimonials.subtitle}
          testimonials={testimonials.items}
        />
      )}

      {/* Closing call to action (needs its own top space when no testimonials precede it) */}
      <section className={`bg-background pb-16 sm:pb-24 ${hasTestimonials ? "" : "pt-16 sm:pt-24"}`}>
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 rounded-2xl border border-border bg-card px-6 py-10 sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-14 lg:py-14">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-card-foreground text-balance">
                {closing.heading}
              </h2>
              <p className="mt-3 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
                {closing.body}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <ContactLink enquiry={enquiry} className={`${PRIMARY_BUTTON} focus-visible:ring-offset-card`}>
                {closing.ctaLabel}
                <ArrowRight aria-hidden className="h-4 w-4" />
              </ContactLink>
              <a href={`tel:${PHONE_TEL}`} className={`${SECONDARY_BUTTON} focus-visible:ring-offset-card`}>
                <Phone aria-hidden className="h-4 w-4" />
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
