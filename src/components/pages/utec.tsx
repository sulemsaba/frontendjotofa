import { TestimonialSlider } from "../testimonial-slider";
import { utecTestimonials } from "@/lib/testimonials-data";
import { UtecProductSpotlight } from "../utec-product-spotlight";
import { UtecProductRepeater } from "../utec-product-repeater";
import { UtecServices } from "../utec-services";
import { MediaMultiCol } from "../media-multi-col";
import { storeProductsPageUrl } from "@/lib/store-config";
import { CompanyShell } from "../subsidiary/company-shell";
import { ActionLink, CALL_ACTION } from "../subsidiary/action-link";
import { CtaBand, FormSection } from "../subsidiary/sections";
import type { CompanyAction, CompanyBarData } from "../subsidiary/types";
import type { EnquiryFormConfig } from "../subsidiary/enquiry-form";

/* UTEC Solutions, in its own red and black (companies.ts). Products lead: the
   curated spotlight and the live catalog come straight after the hero, and the
   company bar's sell button opens the UTEC online store. Installations sell
   through the free quote form (#quote), which every service links to. */

const SHOP: CompanyAction = { label: "Shop now", href: storeProductsPageUrl(), external: true };
const QUOTE: CompanyAction = { label: "Request a free quote", href: "#quote" };
const CONSENT = "I agree that JOTOFA GROUP LIMITED may use these details to respond to my request.";

const bar: CompanyBarData = {
  sections: [
    { id: "products", label: "Products" },
    { id: "services", label: "Services" },
    { id: "why-utec", label: "Why UTEC" },
    { id: "reviews", label: "Reviews" },
    { id: "quote", label: "Request a quote" },
  ],
  sell: SHOP,
};

const values = [
  {
    title: "Mission",
    text: "To continually improve our services by setting and achieving objectives in line with customers' requirements.",
  },
  {
    title: "Vision",
    text: "To be the provider customers value most for two-way radio communication, security and safety systems, solar power, generators, and general IT and ICT solutions.",
  },
  {
    title: "Core values",
    text: "To provide a multicultural workplace that encourages teamwork and continuous learning and development, and that rewards individual achievement.",
  },
];

const quoteForm: EnquiryFormConfig = {
  formId: "utec-quote",
  anchor: "quote",
  subsidiary: "utec",
  source: "utec_quote",
  title: "Quote request (from the UTEC Solutions page)",
  preselect: { field: "message", template: "I would like a quote for {value}." },
  fields: [
    {
      name: "name",
      label: "Full name",
      kind: "text",
      autoComplete: "name",
      required: true,
      requiredError: "Enter your name.",
    },
    {
      name: "email",
      label: "Email address",
      kind: "email",
      autoComplete: "email",
      required: true,
      requiredError: "Enter your email address.",
      half: true,
    },
    {
      name: "phone",
      label: "Phone number",
      kind: "tel",
      placeholder: "e.g. 0712 345 678",
      autoComplete: "tel",
      required: true,
      requiredError: "Enter a phone number so we can call you back.",
      half: true,
    },
    { name: "company", label: "Company", kind: "text", autoComplete: "organization" },
    {
      name: "message",
      label: "What do you need?",
      kind: "textarea",
      placeholder: "Tell us what you would like a quote for",
      required: true,
      requiredError: "Tell us what you would like a quote for.",
    },
  ],
  consentLabel: CONSENT,
  submitLabel: "Send quote request",
  successTitle: "Your quote request has been sent to UTEC Solutions.",
  successBody: "The UTEC Solutions team will get back to you.",
};

export function UTECPage() {
  return (
    <CompanyShell slug="utec" bar={bar} hideFor={["quote"]}>
      {/* Hero: UTEC black, compact so the products show in the first screen.
          No photo here: the radio photo belongs to the services below. */}
      <section className="bg-[var(--brand-ink)] text-white">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-16 lg:grid-cols-12 lg:items-end lg:gap-14 lg:px-8 lg:py-20">
          <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-balance sm:text-5xl lg:col-span-7 lg:text-6xl">
            Two-way radios, security, ICT and solar for businesses in Tanzania
          </h1>
          <div className="lg:col-span-5">
            <p className="max-w-xl text-lg leading-relaxed text-white/80 text-pretty">
              Delivering cutting-edge ICT infrastructure, telecommunications solutions, and digital
              transformation services that connect businesses and communities across Tanzania.
            </p>
            <div data-hero-actions className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <ActionLink action={SHOP} variant="ink-primary" sell="hero" />
              <ActionLink action={CALL_ACTION} variant="ink-secondary" />
            </div>
            <p className="mt-5 text-base text-white/80">
              Planning an installation?{" "}
              <a
                href={QUOTE.href}
                className="inline-flex min-h-11 items-center rounded-sm font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {QUOTE.label}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Products first: curated spotlight, then the live catalog */}
      <UtecProductSpotlight />
      <UtecProductRepeater />

      <CtaBand
        id="utec-band-heading"
        heading="Shop the UTEC Solutions online store"
        body="Radios, accessories and more, with prices and full details on every product page."
        action={SHOP}
        secondary={QUOTE}
      />

      <UtecServices />

      {/* Why UTEC: about the company, then mission, vision and values */}
      <div id="why-utec" className="border-t border-border">
        <MediaMultiCol
          image="/images/subsidiaries/utec.jpg"
          imageAlt="Technician with a laptop between server racks in a data centre"
          heading="Connectivity that keeps your operations running."
          col1={
            <>
              We deploy two-way radio networks, integrated security systems, and IT
              infrastructure built for the Tanzanian operating environment. Designed,
              installed, and maintained by a team that shows up.
            </>
          }
          col2={
            <>
              Commercial, industrial, and institutional clients across every region
              rely on us for communication, safety, and power. Reliable today,
              connected tomorrow.
            </>
          }
          ctaLabel="Learn more about us"
          ctaHref="/about"
        />

        <section className="pb-16 sm:pb-20 bg-background" aria-labelledby="utec-values-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 id="utec-values-heading" className="sr-only">
              Mission, vision and core values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {values.map((v) => (
                <div key={v.title} className="cp-reveal border-t-2 border-[color:var(--brand)] pt-5">
                  <h3 className="text-lg font-bold text-foreground mb-2">{v.title}</h3>
                  <p className="text-base text-muted-foreground leading-relaxed">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <TestimonialSlider
        id="reviews"
        tone="brand"
        title={<>What UTEC clients say</>}
        subtitle="Real outcomes from organizations that transformed their operations with UTEC Solutions."
        testimonials={utecTestimonials}
      />

      {/* Closing call to action: the free quote form, with the phone beside it */}
      <FormSection
        id="quote"
        heading="Request a free quote"
        intro="Need help with telecommunication services? Whether you're looking for a partnership, a service inquiry, or just want to learn more - we're here to help."
        form={quoteForm}
      />
    </CompanyShell>
  );
}
