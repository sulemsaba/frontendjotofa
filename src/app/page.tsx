import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Hero } from "@/components/hero";
import { UnifyingExcellence } from "@/components/unifying-excellence";
import { homeTestimonials } from "@/lib/testimonials-data";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    path: "/",
    socialTitle: "JOTOFA GROUP | Delivering Excellence Across Industries",
  }),
  // The homepage title is already complete; skip the "| JOTOFA GROUP" template.
  title: { absolute: DEFAULT_TITLE },
};

/* ──────────────────────────────────────────────────────────────────────────
   Home route (`/`) - SERVER component shell.

   Above-the-fold (Hero, Unifying Excellence) ships in the main chunk. The
   below-the-fold sections are code-split via next/dynamic so their JavaScript
   loads AFTER the critical content instead of blocking first paint. They still
   server-render (content stays in the HTML for SEO); only their client hydration
   chunk is deferred.
   ────────────────────────────────────────────────────────────────────────── */

// The news section reads the news backend: refresh the cached page every 5 minutes.
export const revalidate = 300;

const EcosystemShowcase = dynamic(() =>
  import("@/components/ecosystem-showcase").then((m) => m.EcosystemShowcase)
);
const TestimonialSlider = dynamic(() =>
  import("@/components/testimonial-slider").then((m) => m.TestimonialSlider)
);
const NewsSection = dynamic(() =>
  import("@/components/news-section").then((m) => m.NewsSection)
);

export default function Home() {
  return (
    <div className="flex-1">
      <Hero />
      <UnifyingExcellence />
      <EcosystemShowcase />
      <TestimonialSlider
        title="What our clients say about working with JOTOFA GROUP"
        testimonials={homeTestimonials}
      />
      <NewsSection />
    </div>
  );
}
