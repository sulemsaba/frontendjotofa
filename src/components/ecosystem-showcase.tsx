"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { PageLink, PageId } from "@/lib/page-context";
import { companyBySlug } from "@/lib/companies";

/* ──────────────────────────────────────────────────────────────────────────
   Ecosystem Showcase - the home page's one authored motion moment.

   Each subsidiary is a short pinned section: while it is pinned, scrolling
   steps through that subsidiary's offerings (rail fills, copy and photo
   crossfade), then the page moves on. Every offering's photo and copy is
   rendered up front and stacked, so a step change only swaps opacity - the
   next photo is already loaded and there is never an empty frame.
   Desktop: vertical stepper. Mobile: the same scroll pans the offering cards
   sideways.
   ────────────────────────────────────────────────────────────────────────── */

interface Offering {
  image: string;
  title: string;
  description: string;
  benefits: string[];
}

interface Sub {
  name: string;
  page: PageId;
  description: string;
  offerings: Offering[];
}

const subs: Sub[] = [
  {
    name: companyBySlug("utec").name,
    page: companyBySlug("utec").page,
    description:
      "From safety and surveillance to solar and IT - UTEC protects and powers businesses across Tanzania.",
    offerings: [
      {
        image: "/images/showcase/utec-radios.jpg",
        title: "Safety & Security",
        description:
          "Certified protective equipment and detection systems that meet international standards.",
        benefits: [
          "Safety boots, helmets & high-visibility uniforms",
          "Walk-through metal detectors & screening mirrors",
          "Two-way radios & power backup",
        ],
      },
      {
        image: "/images/showcase/utec-installations.jpg",
        title: "Security Installations",
        description:
          "Integrated surveillance and access control that deters threats and captures evidence.",
        benefits: [
          "HD/UHD CCTV with remote mobile viewing",
          "Biometric access control & automated gates",
          "Intruder alarms & fire detection",
        ],
      },
      {
        image: "/images/showcase/utec-it-ict.jpg",
        title: "IT & ICT Solutions",
        description:
          "Reliable IT infrastructure that keeps your team productive and your data secure.",
        benefits: [
          "Enterprise laptops, desktops & peripherals",
          "Networking, switches & structured cabling",
          "Video conferencing & cloud storage",
        ],
      },
      {
        image: "/images/showcase/utec-solar.jpg",
        title: "Renewable Solar",
        description:
          "High-efficiency solar systems that cut electricity bills by up to 70%.",
        benefits: [
          "Home & office solar lighting",
          "Solar water heaters",
          "Solar street lights & water pumping",
        ],
      },
    ],
  },
  {
    name: companyBySlug("cleaning").name,
    page: companyBySlug("cleaning").page,
    description:
      "Premium cleaning and housekeeping for commercial, residential, and industrial spaces.",
    offerings: [
      {
        image: "/images/showcase/cleaning-commercial.jpg",
        title: "Commercial Cleaning",
        description:
          "Consistent, detail-oriented cleaning for offices, retail, and commercial facilities.",
        benefits: [
          "Daily, weekly, or custom schedules",
          "Trained cleaners with industrial-grade equipment",
          "Quality audits and feedback loops",
        ],
      },
      {
        image: "/images/showcase/cleaning-residential.jpg",
        title: "Residential Cleaning",
        description:
          "Routine and deep cleaning that treats every home with care and consistency.",
        benefits: [
          "Flexible scheduling incl. weekends & same-day",
          "Eco-friendly products safe for families & pets",
          "Vetted, insured, background-checked staff",
        ],
      },
      {
        image: "/images/subsidiaries/cleaning.jpg",
        title: "Industrial Cleaning",
        description:
          "Specialized equipment and processes to handle tough factory and warehouse jobs safely.",
        benefits: [
          "High-reach & machinery-safe methods",
          "Hazardous material handling & disposal",
          "After-hours availability to avoid downtime",
        ],
      },
    ],
  },
  {
    name: companyBySlug("staffing").name,
    page: companyBySlug("staffing").page,
    description:
      "Recruitment, labour outsourcing, and HR consulting - the right talent for the right role.",
    offerings: [
      {
        image: "/images/showcase/staffing-recruitment.jpg",
        title: "Recruitment",
        description:
          "We source, screen, and present candidates who match your skills and culture.",
        benefits: [
          "Permanent, contract & temporary placement",
          "Industry-specific candidate pools",
          "End-to-end onboarding support",
        ],
      },
      {
        image: "/images/showcase/staffing-outsourcing.jpg",
        title: "Labour Outsourcing",
        description:
          "Access trained workers on demand without the overhead of direct employment.",
        benefits: [
          "Skilled & semi-skilled workers across sectors",
          "Payroll, compliance & HR handled for you",
          "Rapid deployment for urgent needs",
        ],
      },
      {
        image: "/images/showcase/staffing-hr.jpg",
        title: "HR Consulting",
        description:
          "Policies, structures, and culture frameworks that attract and retain talent.",
        benefits: [
          "Policy design, org structuring & role profiling",
          "Performance & engagement frameworks",
          "Training tailored to your industry",
        ],
      },
    ],
  },
  {
    name: companyBySlug("foodbank").name,
    page: companyBySlug("foodbank").page,
    description:
      "Food and grocery shops in Tanzania, and MangiPlus - the app for ordering from the shops near you.",
    offerings: [
      {
        image: "/images/foodbank/groceries-box.jpg",
        title: "Food & Groceries",
        description:
          "Flour, rice, sugar, cooking oil, drinks, household items and more.",
        benefits: [
          "MangiPlus branches and local shops",
          "Browse by category or search",
          "This week's offers in the app",
        ],
      },
      {
        image: "/images/foodbank/app-home.jpg",
        title: "The MangiPlus App",
        description:
          "Pin your location and order from the shops that serve your area.",
        benefits: [
          "Delivery to your door or pickup from the shop",
          "Cash on delivery - check your order before you pay",
          "Follow your order until it is delivered",
        ],
      },
      {
        image: "/images/foodbank/app-wholesale.jpg",
        title: "For Shop Owners",
        description:
          "Shop owners can sell on MangiPlus and buy stock in the same app.",
        benefits: [
          "Register your shop on MangiPlus",
          "Manage it from the MangiPlus dashboard",
          "Buy stock at wholesale prices",
        ],
      },
    ],
  },
];


// Section heights (static literals so Tailwind can see them). Roughly 60vh of
// page per offering: long enough to read each step, short enough that the
// subsidiary sections do not dominate the home page.
const HEIGHT_BY_STEPS: Record<number, string> = {
  3: "h-[190vh] lg:h-[180vh]",
  4: "h-[250vh] lg:h-[240vh]",
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy dark:focus-visible:ring-jotofa-accent";

function ExploreLink({ page, name }: { page: PageId; name: string }) {
  return (
    <PageLink
      page={page}
      className={`group/exp inline-flex items-center gap-3 rounded-full text-sm font-semibold text-jotofa-navy dark:text-white cursor-pointer focus-visible:ring-offset-4 focus-visible:ring-offset-background ${focusRing}`}
    >
      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-jotofa-navy/25 dark:border-white/30 transition-colors duration-150 group-hover/exp:bg-jotofa-navy group-hover/exp:border-jotofa-navy group-hover/exp:text-white dark:group-hover/exp:bg-white dark:group-hover/exp:border-white dark:group-hover/exp:text-jotofa-navy">
        <ArrowRight className="w-4 h-4" aria-hidden />
      </span>
      Explore {name}
    </PageLink>
  );
}

function BenefitList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((b) => (
        <li key={b} className="flex items-start gap-2.5">
          <Check className="w-4 h-4 mt-0.5 flex-shrink-0 text-jotofa-navy dark:text-white/80" aria-hidden />
          <span className="text-sm text-jotofa-navy/85 dark:text-white/85">{b}</span>
        </li>
      ))}
    </ul>
  );
}

// ─── One offering rail (fills across its scroll segment) ────────────────────
function OfferingRail({
  i,
  n,
  active,
  label,
  progress,
  onSelect,
}: {
  i: number;
  n: number;
  active: boolean;
  label: string;
  progress: MotionValue<number>;
  onSelect: () => void;
}) {
  const fill = useTransform(progress, [i / n, (i + 1) / n], [0, 1], { clamp: true });
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-current={active ? "step" : undefined}
      className={`group/rail flex items-center gap-3 text-left cursor-pointer rounded-sm focus-visible:ring-offset-2 focus-visible:ring-offset-background ${focusRing}`}
    >
      <span aria-hidden className="relative w-[3px] h-8 rounded-full bg-jotofa-navy/15 dark:bg-white/15 overflow-hidden">
        <motion.span style={{ scaleY: fill }} className="absolute inset-0 origin-top rounded-full bg-jotofa-navy dark:bg-white" />
      </span>
      <span
        className={`text-sm transition-colors duration-200 whitespace-nowrap ${
          active
            ? "font-semibold text-jotofa-navy dark:text-white"
            : "font-medium text-jotofa-text-secondary dark:text-white/70 group-hover/rail:text-jotofa-navy dark:group-hover/rail:text-white"
        }`}
      >
        {label}
      </span>
    </button>
  );
}

// ─── Mobile: pinned, scroll-driven HORIZONTAL pan of a subsidiary's offerings.
//     Same mechanic as the desktop stepper (the section is tall, the content
//     pins, and vertical page scroll drives it) but the offering cards pan
//     sideways. `progress` is the section's scrollYProgress. ────────────────
function MobileOfferings({
  sub,
  progress,
  scrollToProgress,
}: {
  sub: Sub;
  progress: MotionValue<number>;
  scrollToProgress: (p: number) => void;
}) {
  const offerings = sub.offerings;
  const n = offerings.length;
  const [active, setActive] = useState(0);
  const tabsRef = useRef<HTMLDivElement>(null);

  useMotionValueEvent(progress, "change", (v) => {
    setActive(Math.min(n - 1, Math.max(0, Math.round(v * (n - 1)))));
  });

  // Keep the active tab visible in the horizontally scrolling tab row.
  useEffect(() => {
    const row = tabsRef.current;
    const tab = row?.children[active] as HTMLElement | undefined;
    if (!row || !tab) return;
    row.scrollTo({ left: Math.max(0, tab.offsetLeft - 24), behavior: "smooth" });
  }, [active]);

  // Each card DWELLS centred for a stretch of scroll, then pans to the next,
  // so every card settles properly centred instead of being caught half-way.
  // Card = 78vw, gap = 4vw (step 82vw); centre offset = (100-78)/2 = 11vw, so
  // card i is centred at x = 11 - i*82 (vw).
  const step = n > 1 ? 1 / (n - 1) : 1;
  const hold = step * 0.3;
  const inputRange: number[] = [];
  const outputRange: string[] = [];
  for (let i = 0; i < n; i++) {
    const p = i * step;
    const xi = `${11 - i * 82}vw`;
    inputRange.push(i === 0 ? 0 : Math.max(0, p - hold));
    outputRange.push(xi);
    inputRange.push(i === n - 1 ? 1 : Math.min(1, p + hold));
    outputRange.push(xi);
  }
  const x = useTransform(progress, inputRange, outputRange);

  return (
    <div className="lg:hidden sticky top-0 h-screen overflow-hidden flex flex-col">
      <div className="px-6 sm:px-8 pt-20 pb-1 flex-shrink-0">
        <h3 className="text-2xl font-semibold leading-tight tracking-tight text-jotofa-navy dark:text-white mb-3">
          {sub.name}
        </h3>

        {/* Offering tabs (mirror the desktop rail) */}
        <div ref={tabsRef} className="relative flex gap-5 overflow-x-auto border-b border-jotofa-navy/10 dark:border-white/15 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {offerings.map((o, i) => (
            <button
              key={o.title}
              type="button"
              onClick={() => scrollToProgress(n > 1 ? i / (n - 1) : 0)}
              aria-current={active === i ? "step" : undefined}
              className={`shrink-0 -mb-px border-b-2 py-2 text-[13px] whitespace-nowrap transition-colors rounded-t-sm ${focusRing} ${
                active === i
                  ? "border-jotofa-navy dark:border-white font-semibold text-jotofa-navy dark:text-white"
                  : "border-transparent font-medium text-jotofa-text-secondary dark:text-white/70"
              }`}
            >
              {o.title}
            </button>
          ))}
        </div>
        {/* Scroll-linked progress: the one accent marker on this screen */}
        <div aria-hidden className="mt-3 h-[3px] rounded-full bg-jotofa-navy/10 dark:bg-white/10 overflow-hidden">
          <motion.div style={{ scaleX: progress }} className="h-full origin-left rounded-full bg-jotofa-accent" />
        </div>
      </div>

      {/* Horizontal track panned by the vertical page scroll */}
      <div className="flex-1 min-h-0 flex items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-[4vw] items-start will-change-transform">
          {offerings.map((o, i) => (
            <div
              key={o.title}
              className={`w-[78vw] shrink-0 transition-opacity duration-200 ${active === i ? "opacity-100" : "opacity-40"}`}
            >
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-jotofa-navy/10 dark:border-white/10 bg-jotofa-navy/5">
                <Image src={o.image} alt="" fill sizes="80vw" className="object-cover" />
              </div>
              <h4 className="text-base font-semibold text-jotofa-navy dark:text-white mt-3 mb-1.5">{o.title}</h4>
              <p className="text-jotofa-text-secondary dark:text-white/75 text-sm leading-relaxed mb-3">
                {o.description}
              </p>
              <BenefitList items={o.benefits} />
            </div>
          ))}
        </motion.div>
      </div>

      <div className="px-6 sm:px-8 py-5 flex-shrink-0">
        <ExploreLink page={sub.page} name={sub.name} />
      </div>
    </div>
  );
}

// ─── Subsidiary as a pinned scroll-stepper of its offerings ─────────────────
function SubsidiaryStepper({ sub, reversed }: { sub: Sub; reversed: boolean }) {
  const offerings = sub.offerings;
  const n = offerings.length;
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(n - 1, Math.max(0, Math.floor(v * n))));
  });

  // Scroll the page so this pinned section's progress lands on `p` (0..1).
  const scrollToProgress = (p: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    window.scrollTo({ top: Math.round(top + scrollable * p), behavior: "smooth" });
  };
  // Desktop: a step is active for v in [i/n, (i+1)/n), so jump to its centre.
  const goTo = (i: number) => scrollToProgress(n <= 1 ? 0 : (i + 0.5) / n);

  const heightClass = HEIGHT_BY_STEPS[n] ?? "h-[220vh] lg:h-[210vh]";

  return (
    <section ref={ref} aria-label={sub.name} className={`relative w-full ${heightClass}`}>
      {/* DESKTOP: pinned + stepping */}
      <div className="hidden lg:flex sticky top-0 h-screen items-center overflow-hidden">
        <div className="mx-auto w-full max-w-7xl px-8 xl:px-10 grid grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-14 xl:gap-20 items-center">
          {/* Copy */}
          <div className={reversed ? "order-2" : ""}>
            <h3 className="text-4xl xl:text-5xl font-semibold leading-[1.08] tracking-tight text-jotofa-navy dark:text-white mb-4">
              {sub.name}
            </h3>
            <p className="text-jotofa-text-secondary dark:text-white/75 text-base leading-relaxed max-w-md mb-8">
              {sub.description}
            </p>

            <div className="flex gap-8">
              {/* Offering rail */}
              <div className="flex flex-col gap-3.5 pt-1">
                {offerings.map((o, i) => (
                  <OfferingRail
                    key={o.title}
                    i={i}
                    n={n}
                    active={active === i}
                    label={o.title}
                    progress={scrollYProgress}
                    onSelect={() => goTo(i)}
                  />
                ))}
              </div>

              {/* Offering copy: all steps stacked in one grid cell, so the
                  block keeps the tallest step's height and never jumps. */}
              <div className="grid flex-1">
                {offerings.map((o, i) => (
                  <div
                    key={o.title}
                          className={`[grid-area:1/1] transition-[opacity,transform] ease-out ${
                      active === i
                        ? "opacity-100 translate-y-0 duration-200 delay-100"
                        : "opacity-0 translate-y-2 duration-100 pointer-events-none"
                    }`}
                  >
                    <h4 className="text-xl font-semibold text-jotofa-navy dark:text-white mb-3">{o.title}</h4>
                    <p className="text-jotofa-text-secondary dark:text-white/75 text-[15px] leading-relaxed mb-5 max-w-md">
                      {o.description}
                    </p>
                    <BenefitList items={o.benefits} />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-9">
              <ExploreLink page={sub.page} name={sub.name} />
            </div>
          </div>

          {/* Photos: stacked and preloaded. The active one fades in on top
              while the previous one stays fully opaque underneath until the
              fade completes, so the frame is never empty. */}
          <div className={reversed ? "order-1" : ""}>
            <div className="relative aspect-[5/4] w-full rounded-2xl overflow-hidden border border-jotofa-navy/10 dark:border-white/10 bg-jotofa-navy/5 shadow-[0_24px_60px_-20px_rgba(0,20,40,0.25)]">
              {offerings.map((o, i) => (
                <Image
                  key={o.image}
                  src={o.image}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 640px, 52vw"
                  className={`object-cover ${
                    active === i
                      ? "z-[2] opacity-100 transition-opacity duration-300 ease-out"
                      : "z-[1] opacity-0 transition-opacity duration-0 delay-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE: pinned, scroll-driven horizontal pan of offerings */}
      <MobileOfferings sub={sub} progress={scrollYProgress} scrollToProgress={scrollToProgress} />
    </section>
  );
}

export function EcosystemShowcase() {
  return (
    <section className="relative w-full bg-background" aria-labelledby="ecosystem-heading">
      {/* Intro */}
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10 pt-20 sm:pt-24 pb-4 text-center">
        <h2
          id="ecosystem-heading"
          className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-jotofa-navy dark:text-white mb-4 text-balance"
        >
          Four Arms, One Group
        </h2>
        <p className="mx-auto max-w-2xl text-jotofa-text-secondary dark:text-white/75 text-lg">
          Each subsidiary is a pillar of JOTOFA GROUP - specialized, yet united by a shared
          commitment to quality, integrity, and lasting impact.
        </p>
      </div>

      {/* One section per subsidiary, alternating sides */}
      <div className="divide-y divide-jotofa-navy/10 dark:divide-white/10">
        {subs.map((sub, i) => (
          <SubsidiaryStepper key={sub.page} sub={sub} reversed={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
