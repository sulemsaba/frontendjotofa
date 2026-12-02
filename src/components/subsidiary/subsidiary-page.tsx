import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { TestimonialSlider } from "../testimonial-slider";
import { ActionLink, BRAND_FOCUS, CALL_ACTION } from "./action-link";
import { CompanyShell } from "./company-shell";
import { ServiceRows } from "./service-rows";
import type { SubsidiaryPageData, SubsidiaryStat } from "./types";

/* Shared page template for the JOTOFA subsidiaries. Content comes from a
   SubsidiaryPageData object and everything is drawn in the company's own
   palette (see company-theme.tsx). Order: company bar, hero, `afterHero`,
   services, `children` (company extras such as a request form), testimonials,
   closing call to action. Content is visible without JavaScript; the only
   motion is the scroll-driven reveal in globals.css. */

/* Static class strings so Tailwind can see them. */
const STAT_COLUMNS: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-4",
};

function StatsRow({ stats }: { stats: SubsidiaryStat[] }) {
  if (stats.length === 0) return null;
  return (
    <dl
      className={`mt-14 sm:mt-16 grid gap-x-6 gap-y-8 sm:gap-x-10 ${STAT_COLUMNS[stats.length] ?? "grid-cols-2 sm:grid-cols-4"}`}
    >
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse justify-end border-t border-foreground/15 pt-5">
          <dt className="mt-1.5 text-sm text-muted-foreground">{stat.label}</dt>
          <dd className="text-3xl sm:text-4xl font-bold tracking-tight tabular-nums text-foreground">
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function SubsidiaryPage({
  data,
  afterHero,
  children,
}: {
  data: SubsidiaryPageData;
  afterHero?: ReactNode;
  children?: ReactNode;
}) {
  const { hero, stats, services, testimonials, closing } = data;
  const hasTestimonials = !!testimonials && testimonials.items.length > 0;

  return (
    <CompanyShell slug={data.company} bar={data.bar}>
      {/* Hero */}
      <section className="bg-[var(--brand-soft)]">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-16 pb-14 sm:pb-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.08] tracking-tight text-foreground text-balance">
                {hero.heading}
              </h1>

              <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-muted-foreground text-pretty">
                {hero.intro}
              </p>

              <div data-hero-actions className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <ActionLink action={hero.primary} variant="primary" sell="hero" />
                <ActionLink action={hero.secondary ?? CALL_ACTION} variant="secondary" />
              </div>

              {hero.note && (
                <p className="mt-6 text-base text-foreground">
                  {hero.note.text}{" "}
                  <Link
                    href={hero.note.link.href}
                    className={`inline-flex min-h-11 items-center rounded-sm font-semibold text-[var(--brand-text)] underline decoration-[color:var(--brand-text)]/40 underline-offset-4 hover:decoration-[color:var(--brand-text)] ${BRAND_FOCUS}`}
                  >
                    {hero.note.link.label}
                  </Link>
                </p>
              )}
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

      {afterHero}

      <ServiceRows
        sectionId="services"
        heading={services.heading}
        intro={services.intro}
        groups={services.groups}
        serviceAction={services.serviceAction}
        flow={services.flowAction && <ActionLink action={services.flowAction} variant="primary" />}
      />

      {children}

      {hasTestimonials && (
        <TestimonialSlider
          id="reviews"
          tone="brand"
          title={testimonials.title}
          subtitle={testimonials.subtitle}
          testimonials={testimonials.items}
        />
      )}

      {/* Closing call to action, always with the phone number beside it */}
      <section
        id="contact"
        aria-labelledby="closing-heading"
        className={`bg-background pb-16 sm:pb-24 ${hasTestimonials ? "pt-4" : "pt-16 sm:pt-24"}`}
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="cp-reveal flex flex-col gap-8 rounded-2xl border border-border bg-[var(--brand-soft)] px-6 py-10 sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-14 lg:py-14">
            <div className="max-w-2xl">
              <h2
                id="closing-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground text-balance"
              >
                {closing.heading}
              </h2>
              <p className="mt-3 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
                {closing.body}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <ActionLink action={closing.action} variant="primary" sell="closing" />
              <ActionLink action={CALL_ACTION} variant="secondary" />
            </div>
          </div>
        </div>
      </section>
    </CompanyShell>
  );
}
