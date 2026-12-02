import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/* MediaMultiCol - large image on one side, heading + two-column body + CTA on
   the other.

   Everything renders visible by default (no scroll-triggered reveal), so the
   heading and copy show up with or without JavaScript.

   Props:
     image        - src for the image
     imageAlt     - alt text describing the photo
     heading      - section heading
     col1         - first paragraph (ReactNode)
     col2         - second paragraph (ReactNode)
     ctaLabel     - button text
     ctaHref      - internal link target
     ctaOnClick   - or click handler (optional, overrides href)
     reversed     - image on right instead of left */

interface MediaMultiColProps {
  image: string;
  imageAlt: string;
  heading: string;
  col1: ReactNode;
  col2: ReactNode;
  ctaLabel: string;
  ctaHref?: string;
  ctaOnClick?: () => void;
  reversed?: boolean;
}

/* Colours come from the theme tokens (foreground, ring), so inside a company
   page the button takes that company's ink and focus colour. The cp-* classes
   only animate inside a company page (globals.css). */
const ctaClass =
  "inline-flex min-h-11 items-center px-6 py-3 rounded-full border border-foreground/25 text-foreground hover:bg-foreground/5 hover:border-foreground/45 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function MediaMultiCol({
  image,
  imageAlt,
  heading,
  col1,
  col2,
  ctaLabel,
  ctaHref,
  ctaOnClick,
  reversed = false,
}: MediaMultiColProps) {
  return (
    <section className="relative w-full bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Image */}
          <div className={`cp-reveal relative ${reversed ? "lg:order-2" : "lg:order-1"}`}>
            <div className="cp-media relative aspect-[5/4] w-full rounded-2xl overflow-hidden border border-border">
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div
            className={`cp-reveal flex flex-col gap-6 sm:gap-7 ${reversed ? "lg:order-1" : "lg:order-2"}`}
          >
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-foreground text-balance">
              {heading}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7">
              <p className="text-base text-muted-foreground leading-relaxed">
                {col1}
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                {col2}
              </p>
            </div>

            <div>
              {ctaOnClick ? (
                <button type="button" onClick={ctaOnClick} className={ctaClass}>
                  {ctaLabel}
                </button>
              ) : (
                <Link href={ctaHref ?? "/"} className={ctaClass}>
                  {ctaLabel}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
