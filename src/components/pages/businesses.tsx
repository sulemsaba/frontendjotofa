import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { PageId, PageLink } from "@/lib/page-context";
import { storeProductsPageUrl } from "@/lib/store-config";
import { COMPANIES, MANGIPLUS_PLAY_URL, type CompanySlug } from "@/lib/companies";

/* ──────────────────────────────────────────────────────────────────────────
   "Our Businesses" - the holding-company directory.

   Layout (top to bottom):
     1. Hero          headline + one-paragraph intro
     2. Subsidiaries  one image-led row per subsidiary (photo on alternating
                      sides): name, what it does, its service lines, a link
                      to its own page and, for UTEC and FoodBank, the online
                      store or app
     3. Group facts   the group's figures as plain typography on navy
     4. Contact CTA

   This page deliberately does NOT reuse the home page's scroll showcase: the
   home page tells the story, this page is the reference directory.
   Server component: no client JavaScript beyond PageLink.
   ────────────────────────────────────────────────────────────────────────── */

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy dark:focus-visible:ring-jotofa-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const primaryButton = `inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-jotofa-navy text-white dark:bg-white dark:text-jotofa-navy text-sm font-semibold transition-colors duration-150 hover:bg-jotofa-navy-deep dark:hover:bg-white/90 cursor-pointer ${focusRing}`;

/* Page-specific copy per company; names, routes and photos come from
   lib/companies so every list on the site stays in step. */
interface BusinessCopy {
  description: string;
  services: string[];
  imageAlt: string;
  /** Only subsidiaries that have a real logo asset get a logo plate. */
  logo?: { src: string; width: number; height: number };
  store?: { label: string; url: string };
}

interface Business extends BusinessCopy {
  id: PageId;
  name: string;
  image: string;
}

const copy: Record<CompanySlug, BusinessCopy> = {
  utec: {
    description:
      "Two-way radios, security system installation and sales, general ICT and solar power for businesses across Tanzania.",
    services: [
      "Two-way radios",
      "Security system installation",
      "Security equipment sales",
      "IT & ICT solutions",
      "Solar power systems",
    ],
    imageAlt: "A technician walking through a server room",
    logo: { src: "/images/utec-logo.png", width: 480, height: 270 },
    store: { label: "Visit the UTEC online store", url: storeProductsPageUrl() },
  },
  cleaning: {
    description:
      "Premium cleaning and housekeeping for commercial, residential, and industrial spaces. We deliver hygiene and pristine environments through trained, supervised crews.",
    services: [
      "Commercial cleaning",
      "Residential services",
      "Industrial cleaning",
      "Specialized sanitization",
      "Staffed housekeeping",
    ],
    imageAlt: "Two cleaners wiping down desks and windows in an office",
  },
  staffing: {
    description:
      "Connecting talent with opportunity - skilled and semi-skilled labour supply, recruitment, and workforce management for industries across Tanzania.",
    services: [
      "Recruitment services",
      "Labour outsourcing",
      "Payroll management",
      "Training & development",
      "HR consulting",
    ],
    imageAlt: "A candidate shaking hands with an interviewer",
  },
  foodbank: {
    description:
      "Food and grocery shops in Tanzania, and MangiPlus, the app for ordering groceries from MangiPlus branches and local shops near you, delivered to your door or ready to collect.",
    services: [
      "Food and grocery shops",
      "MangiPlus shopping app",
      "Delivery or pickup",
      "Selling on MangiPlus for shop owners",
      "Wholesale stock for shops",
    ],
    imageAlt: "A woman unpacking a box of MangiPlus groceries at home",
    store: { label: "Get MangiPlus on Google Play", url: MANGIPLUS_PLAY_URL },
  },
};

const businesses: Business[] = COMPANIES.map((c) => ({
  id: c.page,
  name: c.name,
  image: c.image,
  ...copy[c.slug],
}));

/* ─── 1. Hero ─── */
function BusinessesHero() {
  return (
    <section className="bg-background pt-16 sm:pt-24 pb-12 sm:pb-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-jotofa-navy dark:text-white leading-[1.08] mb-6 text-balance">
            Diversified Expertise. Shared Values.
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-jotofa-text-secondary dark:text-white/75 leading-relaxed">
            JOTOFA GROUP unites four specialized subsidiaries under one
            corporate umbrella - each an independent leader in its sector, all
            bound by the same commitment to quality, integrity, and lasting
            impact across Tanzania.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─── 2. One image-led row per subsidiary ─── */
function BusinessRow({ business, reversed }: { business: Business; reversed: boolean }) {
  const headingId = `business-${business.id}`;
  return (
    <article
      aria-labelledby={headingId}
      className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center py-12 sm:py-16 border-t border-jotofa-navy/10 dark:border-white/10"
    >
      <div className={reversed ? "lg:order-2" : ""}>
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-jotofa-navy/10 dark:border-white/10 bg-jotofa-navy/5">
          <Image
            src={business.image}
            alt={business.imageAlt}
            fill
            sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className={reversed ? "lg:order-1" : ""}>
        <div className="flex items-center gap-4 mb-4">
          {business.logo && (
            <span className="flex-shrink-0 inline-flex items-center justify-center h-14 w-20 rounded-xl bg-white border border-jotofa-navy/10 px-2">
              <Image
                src={business.logo.src}
                alt={`${business.name} logo`}
                width={business.logo.width}
                height={business.logo.height}
                className="h-auto w-full object-contain"
              />
            </span>
          )}
          <h2
            id={headingId}
            className="text-3xl sm:text-4xl font-semibold tracking-tight text-jotofa-navy dark:text-white leading-tight"
          >
            {business.name}
          </h2>
        </div>

        <p className="text-base text-jotofa-text-secondary dark:text-white/75 leading-relaxed max-w-xl mb-6">
          {business.description}
        </p>

        <ul className="max-w-xl mb-8 border-b border-jotofa-navy/10 dark:border-white/10">
          {business.services.map((service) => (
            <li
              key={service}
              className="py-3 border-t border-jotofa-navy/10 dark:border-white/10 text-[15px] font-medium text-jotofa-navy dark:text-white/90"
            >
              {service}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <PageLink page={business.id} className={primaryButton}>
            Explore {business.name}
            <ArrowRight className="w-4 h-4" aria-hidden />
          </PageLink>
          {business.store && (
            <a
              href={business.store.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-jotofa-navy dark:text-white underline-offset-4 hover:underline ${focusRing}`}
            >
              {business.store.label}
              <ExternalLink className="w-3.5 h-3.5" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function Subsidiaries() {
  return (
    <section aria-label="Our subsidiaries" className="bg-background pb-8 sm:pb-12">
      <div className="mx-auto max-w-7xl px-6 sm:px-6 lg:px-8">
        {businesses.map((business, i) => (
          <BusinessRow key={business.id} business={business} reversed={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}

/* ─── 3. Group facts ─── */
const groupFacts: { value: string; label: string; detail: string }[] = [
  { value: "4", label: "Subsidiaries", detail: "Across four specialized sectors" },
  { value: "500+", label: "Employees", detail: "Skilled professionals across Tanzania" },
  { value: "10,000+", label: "Clients served", detail: "Businesses and households in Tanzania" },
  { value: "10+", label: "Years of impact", detail: "Serving Tanzania since 2015" },
];

function GroupFacts() {
  return (
    <section className="bg-jotofa-navy dark:bg-jotofa-navy-deep text-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4">
            The Scale of JOTOFA GROUP
          </h2>
          <p className="text-white/80 text-lg leading-relaxed">
            Four subsidiaries working as one - the combined reach of our
            operations across Tanzania.
          </p>
        </div>

        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-y-10">
          {groupFacts.map((fact, i) => (
            <li
              key={fact.label}
              className={`pt-8 pr-4 border-t border-white/15 ${i % 2 === 1 ? "pl-4 sm:pl-6 border-l" : ""} ${
                i >= 1 ? "lg:pl-6 lg:border-l" : ""
              }`}
            >
              <p className="text-4xl sm:text-5xl font-semibold tracking-tight tabular-nums mb-2">{fact.value}</p>
              <p className="text-base font-semibold mb-1">{fact.label}</p>
              <p className="text-sm text-white/75 leading-relaxed">{fact.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─── 4. Contact CTA ─── */
function ContactCTA() {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-6 lg:px-8 text-center">
        <h2 className="h2 text-jotofa-navy dark:text-white mb-4 max-w-2xl mx-auto text-balance">
          Interested in our services? Let&rsquo;s talk.
        </h2>
        <p className="text-base sm:text-lg leading-[1.7] text-jotofa-text-secondary dark:text-white/75 mb-8 max-w-xl mx-auto">
          From ICT and telecom to cleaning, staffing and food retail - JOTOFA
          GROUP delivers excellence under one trusted roof.
        </p>
        <PageLink page="contact" className={primaryButton}>
          Contact JOTOFA GROUP
          <ArrowRight className="w-4 h-4" aria-hidden />
        </PageLink>
      </div>
    </section>
  );
}

export function BusinessesPage() {
  return (
    <>
      <BusinessesHero />
      <Subsidiaries />
      <GroupFacts />
      <ContactCTA />
    </>
  );
}
