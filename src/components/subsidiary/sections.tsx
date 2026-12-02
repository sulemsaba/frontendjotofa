import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { BRAND_FOCUS, PHONE_DISPLAY, PHONE_TEL } from "./action-link";
import { EnquiryForm, type EnquiryFormConfig } from "./enquiry-form";
import type { CompanyAction } from "./types";

/* Shared sections for the company pages, coloured by the company theme. */

const BAND_FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--brand-on)]";
const BAND_BASE =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-semibold transition-colors duration-150 ease-out";

/** A button on the brand-coloured band: white with ink text, or an outline.
 *  The primary one is the band's sell button (tracked as placement "band"). */
function BandLink({ action, primary }: { action: CompanyAction; primary: boolean }) {
  const className = `${BAND_BASE} ${BAND_FOCUS} ${
    primary
      ? "bg-white text-[var(--brand-ink)] hover:bg-white/90"
      : "border border-[color:var(--brand-on)]/60 text-[var(--brand-on)] hover:border-[color:var(--brand-on)] hover:bg-[var(--brand-on)]/10"
  }`;
  const dataSell = primary ? { "data-sell": "band" } : {};
  if (action.external) {
    return (
      <a href={action.href} target="_blank" rel="noopener noreferrer" className={className} {...dataSell}>
        {action.label}
        <ArrowUpRight aria-hidden className="h-4 w-4 shrink-0" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (action.href.startsWith("tel:")) {
    return (
      <a href={action.href} className={className} {...dataSell}>
        <Phone aria-hidden className="h-4 w-4 shrink-0" />
        {action.label}
      </a>
    );
  }
  if (action.href.startsWith("/")) {
    return (
      <Link href={action.href} className={className} {...dataSell}>
        {action.label}
        <ArrowRight aria-hidden className="h-4 w-4 shrink-0" />
      </Link>
    );
  }
  return (
    <a href={action.href} className={className} {...dataSell}>
      {action.label}
      <ArrowRight aria-hidden className="h-4 w-4 shrink-0" />
    </a>
  );
}

/** Mid-page call to action on the company's brand colour. */
export function CtaBand({
  id,
  heading,
  body,
  action,
  secondary,
}: {
  id: string;
  heading: string;
  body?: string;
  action: CompanyAction;
  secondary?: CompanyAction;
}) {
  return (
    <section aria-labelledby={id} className="bg-[var(--brand)] text-[var(--brand-on)]">
      <div className="cp-reveal mx-auto flex max-w-7xl flex-col gap-7 px-4 py-12 sm:px-6 sm:py-14 md:flex-row md:items-center md:justify-between md:gap-10 lg:px-8">
        <div className="max-w-2xl">
          <h2 id={id} className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">
            {heading}
          </h2>
          {body && <p className="mt-2 text-base leading-relaxed text-pretty sm:text-lg">{body}</p>}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
          <BandLink action={action} primary />
          {secondary && <BandLink action={secondary} primary={false} />}
        </div>
      </div>
    </section>
  );
}

export interface Step {
  title: string;
  text: string;
}

/** The page's request form, with the steps that follow a request beside it. */
export function FormSection({
  id,
  heading,
  intro,
  stepsHeading,
  steps,
  aside,
  form,
}: {
  id: string;
  heading: string;
  intro: string;
  stepsHeading?: string;
  steps?: Step[];
  aside?: ReactNode;
  form: EnquiryFormConfig;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="border-t border-border bg-[var(--brand-soft)] dark:bg-background"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
        <div className="lg:col-span-5">
          <div className="cp-reveal">
            <h2
              id={`${id}-heading`}
              className="text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">{intro}</p>
          </div>

          {steps && steps.length > 0 && (
            <div className="mt-10">
              {stepsHeading && <h3 className="text-lg font-bold tracking-tight text-foreground">{stepsHeading}</h3>}
              {/* A thin line joins the step numbers and fills in the brand
                  colour as the steps are read (cp-flow-* in globals.css). The
                  numbers sit on the section colour, so the line runs between them. */}
              <ol className="mt-4 border-y border-border">
                {steps.map((step, i) => (
                  <li key={step.title} className="cp-reveal relative flex gap-5 py-5">
                    {i < steps.length - 1 && (
                      <span aria-hidden className="cp-flow-seg left-[13px] top-[34px] -bottom-[34px]">
                        <span className="cp-flow-fill" />
                      </span>
                    )}
                    <span
                      aria-hidden
                      className="relative z-10 w-7 shrink-0 bg-[var(--brand-soft)] py-0.5 -my-0.5 text-center text-2xl font-extrabold leading-7 tabular-nums text-[var(--brand-text)] dark:bg-background"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-base font-semibold text-foreground">
                        <span className="sr-only">Step {i + 1}: </span>
                        {step.title}
                      </p>
                      <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground text-pretty">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <p className="mt-8 text-base text-foreground">
            Prefer to talk?{" "}
            <a
              href={`tel:${PHONE_TEL}`}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-sm font-semibold text-[var(--brand-text)] underline decoration-[color:var(--brand-text)]/40 underline-offset-4 hover:decoration-[color:var(--brand-text)] ${BRAND_FOCUS}`}
            >
              <Phone aria-hidden className="h-4 w-4" />
              Call {PHONE_DISPLAY}
            </a>
          </p>
          {aside}
        </div>

        <div className="lg:col-span-7">
          <EnquiryForm config={form} />
        </div>
      </div>
    </section>
  );
}
