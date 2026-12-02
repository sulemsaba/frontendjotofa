import { ArrowRight } from "lucide-react";
import { PageLink } from "@/lib/page-context";

/* Server component. The only interactive leaf is PageLink, so this section
   itself ships no JavaScript. */
export function UnifyingExcellence() {
  return (
    <section className="relative w-full bg-jotofa-navy dark:bg-jotofa-navy-card text-white overflow-hidden">
      {/* Inward corner: the page background curves down into the navy section */}
      <div aria-hidden className="h-8 w-full bg-background rounded-b-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-16 sm:pb-24">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
          {/* Left column */}
          <div className="w-full lg:w-[38%] flex-shrink-0">
            {/* h2: the hero owns the page's single h1. */}
            <h2
              className="font-semibold leading-[1.05] tracking-tight text-white mb-8 text-balance"
              style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.25rem)" }}
            >
              Unifying Excellence.
              <br />
              Empowering Growth.
            </h2>

            <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-md mb-10">
              Four specialized sectors. One shared commitment to quality, integrity, and lasting impact across Tanzania.
            </p>

            <PageLink
              page="about"
              className="group inline-flex items-center gap-3 rounded-full text-base sm:text-lg font-medium text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-accent focus-visible:ring-offset-4 focus-visible:ring-offset-jotofa-navy"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/30 transition-colors duration-150 group-hover:bg-white group-hover:border-white group-hover:text-jotofa-navy">
                <ArrowRight className="w-4 h-4" aria-hidden />
              </span>
              Explore the Group
            </PageLink>
          </div>

          {/* Right column - starts lower on desktop */}
          <div className="flex-1 lg:mt-24">
            <p
              className="font-medium leading-snug text-white mb-10 text-balance"
              style={{ fontSize: "clamp(1.4rem, 2.6vw, 2.25rem)" }}
            >
              ICT, cleaning, staffing and food retail - four subsidiaries united under one group.
            </p>

            <div className="space-y-6 text-white/80 leading-[1.8] max-w-2xl">
              <p className="text-base sm:text-lg">
                We empower businesses and communities by uniting four specialized subsidiaries under one trusted roof. From telecommunications infrastructure to professional cleaning, skilled staffing and food and grocery shops - every service is built to drive real impact.
              </p>
              <p className="text-base sm:text-lg">
                JOTOFA GROUP is committed to integrity, innovation, and excellence - building a stronger Tanzania through collaboration and forward-thinking solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
