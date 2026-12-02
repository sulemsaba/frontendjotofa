import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageLink, PageId } from "@/lib/page-context";
import { COMPANIES, type CompanySlug } from "@/lib/companies";

/* ──────────────────────────────────────────────────────────────────────────
   About JOTOFA GROUP - editorial and minimal. Headings carry each section on
   their own (no eyebrow labels), navy is the working colour, and content is
   static so it is readable on first paint.

   Sections: Hero, Our Journey (timeline), Our Purpose (mission/vision +
   values), Our Companies, Stats band, CTA.
   ────────────────────────────────────────────────────────────────────────── */

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy dark:focus-visible:ring-jotofa-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const primaryButton = `inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-jotofa-navy text-white dark:bg-white dark:text-jotofa-navy font-semibold transition-colors duration-150 hover:bg-jotofa-navy-deep dark:hover:bg-white/90 cursor-pointer ${focusRing}`;

const imageCard =
  "relative rounded-2xl overflow-hidden border border-border shadow-[0_20px_60px_rgba(0,20,40,0.12)]";

/* ─── Data ─── */

interface Milestone {
  year: string;
  title: string;
  description: string;
}

const timeline: Milestone[] = [
  {
    year: "2015",
    title: "The Foundation",
    description:
      "JOTOFA GROUP established to create a diversified holding company empowering Tanzanian businesses through specialized, reliable services.",
  },
  {
    year: "2017",
    title: "UTEC Solutions Launch",
    description:
      "First subsidiary launched to bring cutting-edge ICT infrastructure and telecommunications to businesses across Tanzania.",
  },
  {
    year: "2019",
    title: "The Ecosystem Grows",
    description:
      "Introduced Cleaning & Maids, adding professional facility services to the group's trusted network.",
  },
  {
    year: "2021",
    title: "Staffing & Labour",
    description:
      "Added a third pillar to the group by connecting skilled talent with opportunity across Tanzania.",
  },
];

interface Value {
  title: string;
  description: string;
}

const values: Value[] = [
  { title: "Integrity", description: "Honesty and transparency in every interaction" },
  { title: "Innovation", description: "Cutting-edge technology solving real problems" },
  { title: "Excellence", description: "Highest standards in everything we do" },
  { title: "Unity", description: "Four arms, one unified vision" },
  { title: "Impact", description: "Empowering communities across Tanzania" },
];

interface EcoSubsidiary {
  name: string;
  description: string;
  page: PageId;
  /** Real photo used as a consistent thumbnail for every subsidiary. */
  image: string;
}

/* Page-specific copy per company; names, routes and photos come from lib/companies. */
const aboutCopy: Record<CompanySlug, { description: string; sector: string }> = {
  utec: {
    description: "Cutting-edge ICT infrastructure, telecommunications, and digital transformation",
    sector: "ICT & Telecommunications",
  },
  cleaning: {
    description: "Premium cleaning for commercial, residential, and industrial spaces",
    sector: "Facility & Cleaning",
  },
  staffing: {
    description: "Connecting talent with opportunity - skilled and semi-skilled labour supply",
    sector: "Workforce Solutions",
  },
  foodbank: {
    description: "Food and grocery shops in Tanzania, and MangiPlus, the app for ordering from shops near you",
    sector: "Food & Grocery Retail",
  },
};

const ecosystem: EcoSubsidiary[] = COMPANIES.map((c) => ({
  name: c.name,
  description: aboutCopy[c.slug].description,
  page: c.page,
  image: c.image,
}));

/* Compact hero strip - the four arms with a short sector tag. */
const arms: { name: string; sector: string }[] = COMPANIES.map((c) => ({
  name: c.name,
  sector: aboutCopy[c.slug].sector,
}));

interface Stat {
  number: string;
  label: string;
}

const stats: Stat[] = [
  { number: "4", label: "Specialized Sectors" },
  { number: "500+", label: "Dedicated Employees" },
  { number: "10k+", label: "Clients Served" },
  { number: "24/7", label: "Operational Support" },
];

/* ─── Sections ─── */

function AboutHero() {
  return (
    <section className="relative border-b border-border">
      <div className="container-wide pt-8 sm:pt-12 lg:pt-16 pb-14 sm:pb-20 lg:pb-24">
        <div className="max-w-4xl">
          <h1 className="h-display text-foreground mb-6 sm:mb-8 text-balance">
            Four specialized arms.
            <br className="hidden sm:block" />{" "}
            <span className="text-jotofa-text-secondary dark:text-white/70">One unified standard.</span>
          </h1>
          <p className="text-base sm:text-lg leading-[1.7] text-jotofa-text-secondary dark:text-white/75 max-w-2xl mb-9 sm:mb-10">
            JOTOFA GROUP LIMITED is a diversified Tanzanian holding company delivering
            excellence through ICT &amp; telecommunications, professional
            cleaning, staffing and food retail - serving businesses and
            communities under one trusted standard of quality.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <PageLink page="contact" className={primaryButton}>
              Work with us <ArrowRight className="w-4 h-4" aria-hidden />
            </PageLink>
            <PageLink
              page="strategy"
              className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-jotofa-navy/25 dark:border-white/30 text-foreground font-semibold transition-colors duration-150 hover:bg-jotofa-navy/5 dark:hover:bg-white/10 cursor-pointer ${focusRing}`}
            >
              Our strategy
            </PageLink>
          </div>
        </div>

        {/* The four arms as a minimal typographic strip */}
        <ul className="mt-14 sm:mt-16 lg:mt-20 pt-8 sm:pt-10 border-t border-border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6">
          {arms.map((arm) => (
            <li key={arm.name}>
              <div className="text-lg font-semibold text-foreground leading-tight">{arm.name}</div>
              <div className="text-[15px] leading-relaxed text-jotofa-text-secondary dark:text-white/75 mt-0.5">{arm.sector}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="border-b border-border section-py">
      <div className="container-wide">
        <div className="max-w-[640px] mb-12 sm:mb-16 lg:mb-20">
          <h2 className="h2 text-foreground mb-5 sm:mb-6">Our Journey</h2>
          <p className="text-base sm:text-lg leading-[1.7] text-jotofa-text-secondary dark:text-white/75">
            What began as a vision to deliver integrated business solutions in
            Tanzania has grown into four specialized subsidiaries under one
            group.
          </p>
        </div>

        <ol className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 lg:gap-x-20">
          {timeline.map((item) => (
            <li
              key={item.year}
              className="grid grid-cols-[56px_1fr] sm:grid-cols-[80px_1fr] gap-4 sm:gap-8 py-6 sm:py-8 border-t border-border"
            >
              <div className="text-sm font-bold text-foreground pt-1 tabular-nums">{item.year}</div>
              <div>
                <h3 className="h3 text-foreground mb-2">{item.title}</h3>
                <p className="text-[15px] leading-relaxed text-jotofa-text-secondary dark:text-white/75">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Purpose() {
  return (
    <section className="section-py bg-muted/40 dark:bg-white/[0.02]">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 mb-16 sm:mb-20 lg:mb-24 items-center">
          <div>
            <h2 className="h2 text-foreground mb-8 sm:mb-10">
              Driven by Excellence, Guided by Impact
            </h2>

            <div className="mb-8 sm:mb-10 pl-5 sm:pl-6 border-l border-jotofa-navy/20 dark:border-white/20">
              <h3 className="text-lg font-semibold text-foreground mb-2">Our Mission</h3>
              <p className="text-[15px] leading-relaxed text-jotofa-text-secondary dark:text-white/75">
                To empower businesses and communities across Tanzania by
                delivering specialized, high-quality solutions in technology,
                facility management, human capital and food retail.
              </p>
            </div>

            <div className="pl-5 sm:pl-6 border-l border-jotofa-navy/20 dark:border-white/20">
              <h3 className="text-lg font-semibold text-foreground mb-2">Our Vision</h3>
              <p className="text-[15px] leading-relaxed text-jotofa-text-secondary dark:text-white/75">
                To be Tanzania&apos;s most trusted and integrated holding
                company, recognized for uniting four specialized arms under one
                commitment to quality, innovation, and impact.
              </p>
            </div>
          </div>

          {/* Portrait team photo: the focal point sits high so faces stay in
              frame in the landscape mobile crop. */}
          <div className={`${imageCard} aspect-[4/3] sm:aspect-square`}>
            <Image
              src="/images/jotofa-hero-3.jpeg"
              alt="JOTOFA GROUP team members at the office"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-[center_12%]"
            />
          </div>
        </div>

        <h3 className="text-xl font-semibold text-foreground mb-6">Our Values</h3>
        <dl className="grid grid-cols-1 lg:grid-cols-5 lg:gap-8 border-b border-border lg:border-b-0">
          {values.map((value) => (
            <div
              key={value.title}
              className="grid grid-cols-[120px_1fr] gap-4 lg:block py-4 lg:py-5 border-t border-border"
            >
              <dt className="text-base font-semibold text-foreground lg:mb-1.5">{value.title}</dt>
              <dd className="text-[15px] leading-relaxed text-jotofa-text-secondary dark:text-white/75">{value.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Ecosystem() {
  return (
    <section className="border-b border-border section-py">
      <div className="container-wide">
        <div className="max-w-[640px] mb-10 sm:mb-12 lg:mb-16">
          <h2 className="h2 text-foreground mb-5 sm:mb-6">Four Arms, One Vision</h2>
          <p className="text-base sm:text-lg leading-[1.7] text-jotofa-text-secondary dark:text-white/75">
            Each subsidiary is a pillar of our group - specialized, yet united
            by a commitment to quality, innovation, and impact.
          </p>
        </div>

        <ul className="grid gap-3 sm:gap-4">
          {ecosystem.map((item) => (
            <li key={item.page}>
              <PageLink
                page={item.page}
                className={`group grid grid-cols-[72px_1fr_auto] sm:grid-cols-[120px_1fr_auto] items-center gap-4 sm:gap-8 p-3 sm:p-4 pr-4 sm:pr-8 bg-card border border-border rounded-2xl text-left transition-colors duration-150 hover:border-jotofa-navy/30 dark:hover:border-white/30 cursor-pointer ${focusRing}`}
              >
                <span className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-jotofa-navy/5">
                  <Image src={item.image} alt="" fill sizes="(min-width: 640px) 120px, 72px" className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="block h3 text-foreground mb-0.5 sm:mb-1">{item.name}</span>
                  <span className="block text-[15px] leading-relaxed text-jotofa-text-secondary dark:text-white/75">{item.description}</span>
                </span>
                <ArrowRight
                  aria-hidden
                  className="w-5 h-5 sm:w-6 sm:h-6 text-jotofa-navy/60 dark:text-white/60 transition-[color,transform] duration-150 group-hover:text-jotofa-navy dark:group-hover:text-white group-hover:translate-x-1 flex-shrink-0"
                />
              </PageLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="border-b border-border section-py">
      <div className="container-wide">
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6">
          {stats.map((stat) => (
            <li key={stat.label} className="text-center">
              <div className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-foreground leading-none mb-2 tracking-tight tabular-nums">
                {stat.number}
              </div>
              <div className="text-[15px] leading-relaxed text-jotofa-text-secondary dark:text-white/75 text-sm sm:text-base font-medium">{stat.label}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="section-py text-center">
      <div className="container-wide">
        <h2 className="h2 text-foreground mb-5 sm:mb-6 max-w-[800px] mx-auto text-balance">
          Ready to Partner with JOTOFA GROUP?
        </h2>
        <p className="text-base sm:text-lg leading-[1.7] text-jotofa-text-secondary dark:text-white/75 mb-8 sm:mb-10 max-w-[600px] mx-auto">
          Whether you need ICT &amp; telecommunications, professional cleaning,
          staffing solutions or food and groceries - JOTOFA GROUP delivers
          excellence under one trusted roof.
        </p>
        <PageLink page="contact" className={primaryButton}>
          Contact JOTOFA GROUP
          <ArrowRight className="w-4 h-4" aria-hidden />
        </PageLink>
      </div>
    </section>
  );
}

export function About() {
  return (
    <>
      <AboutHero />
      <Story />
      <Purpose />
      <Ecosystem />
      <Stats />
      <CTA />
    </>
  );
}
