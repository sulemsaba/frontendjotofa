"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ShoppingBag,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
} from "lucide-react";
import { TestimonialSlider } from "../testimonial-slider";
import { utecTestimonials } from "@/lib/testimonials-data";
import { PageLink } from "@/lib/page-context";
import { UtecProductSpotlight } from "../utec-product-spotlight";
import { UtecProductRepeater } from "../utec-product-repeater";
import { UtecServices } from "../utec-services";
import { MediaMultiCol } from "../media-multi-col";
import { storeProductsPageUrl } from "@/lib/store-config";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy dark:focus-visible:ring-jotofa-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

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

type QuoteStatus = "idle" | "sending" | "sent" | "error";
type FieldErrors = Partial<Record<"name" | "email" | "phone" | "message", string>>;

const FALLBACK_ERROR =
  "We could not send your request just now. Please try again, or call 0773 383 800 or email info@jotofagroup.co.tz.";

const inputClass =
  "w-full px-3.5 py-2.5 rounded-xl border border-foreground/20 bg-background text-foreground text-sm placeholder:text-muted-foreground transition-colors focus:outline-none focus-visible:border-jotofa-navy focus-visible:ring-2 focus-visible:ring-jotofa-navy/40 dark:focus-visible:border-jotofa-accent dark:focus-visible:ring-jotofa-accent/50 aria-[invalid=true]:border-[#B42318] dark:aria-[invalid=true]:border-[#FDA29B]";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-xs font-medium text-[#B42318] dark:text-[#FDA29B]">
      {message}
    </p>
  );
}

export function UTECPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [quoteStatus, setQuoteStatus] = useState<QuoteStatus>("idle");
  const [quoteError, setQuoteError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const openModal = () => {
    setQuoteStatus("idle");
    setQuoteError("");
    setFieldErrors({});
    setIsModalOpen(true);
  };
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    if (!isModalOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const timer = setTimeout(() => closeBtnRef.current?.focus(), 50);
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const modal = modalRef.current;
      if (!modal) return;
      const focusable = modal.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    document.addEventListener("keydown", trap);
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", trap);
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
      previouslyFocused?.focus?.();
    };
  }, [isModalOpen]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (quoteStatus === "sending") return;
    // Read the form synchronously: React clears e.currentTarget after the handler yields.
    const form = new FormData(e.currentTarget);
    const field = (key: string) => String(form.get(key) ?? "").trim();

    setQuoteStatus("sending");
    setQuoteError("");
    setFieldErrors({});

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: field("name"),
          email: field("email"),
          phone: field("phone"),
          message: field("message"),
          subsidiary: "utec",
          source: "utec_quote",
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setFieldErrors((data?.fieldErrors as FieldErrors) ?? {});
        setQuoteError(typeof data?.error === "string" ? data.error : FALLBACK_ERROR);
        setQuoteStatus("error");
        return;
      }
      setQuoteStatus("sent");
    } catch {
      setQuoteError(FALLBACK_ERROR);
      setQuoteStatus("error");
    }
  };

  const sending = quoteStatus === "sending";

  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="relative flex items-center min-h-[60vh] py-20 sm:py-28 overflow-hidden bg-background">
        <div className="relative w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Dark logo on a white plate so the black "EC" stays visible in dark mode */}
          <div className="inline-flex mb-8 rounded-2xl bg-white border border-border px-4 py-3">
            <Image
              src="/images/utec-logo.png"
              alt="UTEC Solutions"
              width={180}
              height={101}
              loading="eager"
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </div>

          <h1 className="text-[1.75rem] leading-tight min-[400px]:text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-foreground mb-6">
            ICT &amp; Telecommunications
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl">
            Delivering cutting-edge ICT infrastructure, telecommunications solutions,
            and digital transformation services that connect businesses and communities across Tanzania.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={storeProductsPageUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold transition-colors bg-jotofa-navy text-white hover:bg-jotofa-navy-deep dark:bg-white dark:text-jotofa-navy dark:hover:bg-white/90 ${focusRing}`}
            >
              <ShoppingBag aria-hidden className="w-4 h-4" />
              Shop our products
              <ExternalLink aria-hidden className="w-4 h-4" />
              <span className="sr-only"> (opens the UTEC store in a new tab)</span>
            </a>
            <PageLink
              page="contact"
              className={`inline-flex items-center gap-2 px-7 py-3.5 border border-foreground/20 text-foreground hover:bg-foreground/5 rounded-full font-semibold transition-colors ${focusRing}`}
            >
              Talk to sales <ArrowRight aria-hidden className="w-4 h-4" />
            </PageLink>
          </div>
        </div>
      </section>

      {/* Why UTEC - media + multi-column content */}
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

      {/* Mission / Vision / Core Values */}
      <section className="pb-16 sm:pb-20 bg-background" aria-labelledby="utec-values-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="utec-values-heading" className="sr-only">
            Mission, vision and core values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {values.map((v) => (
              <div key={v.title} className="border-t border-foreground/15 pt-5">
                <h3 className="text-lg font-bold text-foreground mb-2">{v.title}</h3>
                <p className="text-base text-muted-foreground leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <UtecServices />

      {/* Featured products (curated, on a white plate) */}
      <UtecProductSpotlight />

      {/* Full catalog - Repeaters / Mobile / Portables, live from the store; holds the one store CTA */}
      <UtecProductRepeater />

      {/* Testimonials */}
      <TestimonialSlider
        title={<>What UTEC clients say</>}
        subtitle="Real outcomes from organizations that transformed their operations with UTEC Solutions."
        testimonials={utecTestimonials}
      />

      {/* UTEC CTA - red band (UTEC's own brand colour, allowed only inside this band) */}
      <section className="relative py-12 sm:py-14" style={{ backgroundColor: "#d60b0b" }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 md:gap-10">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 tracking-tight">
                Need help with telecommunication services?
              </h2>
              <p className="text-base text-white leading-relaxed">
                Whether you&apos;re looking for a partnership, a service inquiry, or just want to learn more - we&apos;re here to help.
              </p>
            </div>
            <div className="shrink-0">
              <button
                type="button"
                onClick={openModal}
                aria-haspopup="dialog"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-white hover:bg-white/90 text-[#d60b0b] font-semibold rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#d60b0b]"
              >
                Request a free quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quote modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
          style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
          onClick={(e) => {
            if (e.target === e.currentTarget && !sending) closeModal();
          }}
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="utec-quote-title"
            className="w-full max-w-md my-auto bg-card text-card-foreground rounded-2xl border border-border shadow-[0_24px_48px_-12px_rgba(0,0,0,0.35)] p-6 sm:p-8 relative"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeModal}
              className={`absolute top-3 right-3 w-11 h-11 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors cursor-pointer ${focusRing}`}
              aria-label="Close"
            >
              <X aria-hidden className="w-5 h-5" />
            </button>

            <div className="mb-6 pr-10">
              <h2 id="utec-quote-title" className="text-xl font-bold text-foreground">
                Request a free quote
              </h2>
              {quoteStatus !== "sent" && (
                <p className="mt-1 text-sm text-muted-foreground">
                  Tell UTEC Solutions what you need and the team will get back to you.
                </p>
              )}
            </div>

            {quoteStatus === "sent" ? (
              <div role="status">
                <div className="flex items-start gap-3 rounded-xl border border-border bg-secondary px-4 py-3.5 text-sm text-foreground">
                  <CheckCircle2 aria-hidden className="h-5 w-5 shrink-0 text-jotofa-navy dark:text-white" />
                  <p>Thank you. Your quote request has been sent to UTEC Solutions.</p>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  className={`mt-5 w-full py-3 rounded-full font-semibold transition-colors bg-jotofa-navy text-white hover:bg-jotofa-navy-deep dark:bg-white dark:text-jotofa-navy dark:hover:bg-white/90 cursor-pointer ${focusRing}`}
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} aria-busy={sending}>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="utec-name" className="block mb-1.5 text-sm font-semibold text-foreground">Full name</label>
                    <input
                      id="utec-name"
                      name="name"
                      type="text"
                      placeholder="e.g. John Doe"
                      required
                      autoComplete="name"
                      disabled={sending}
                      aria-invalid={fieldErrors.name ? true : undefined}
                      aria-describedby={fieldErrors.name ? "utec-name-error" : undefined}
                      className={inputClass}
                    />
                    <FieldError id="utec-name-error" message={fieldErrors.name} />
                  </div>

                  <div>
                    <label htmlFor="utec-email" className="block mb-1.5 text-sm font-semibold text-foreground">Email address</label>
                    <input
                      id="utec-email"
                      name="email"
                      type="email"
                      placeholder="john@domain.com"
                      required
                      autoComplete="email"
                      disabled={sending}
                      aria-invalid={fieldErrors.email ? true : undefined}
                      aria-describedby={fieldErrors.email ? "utec-email-error" : undefined}
                      className={inputClass}
                    />
                    <FieldError id="utec-email-error" message={fieldErrors.email} />
                  </div>

                  <div>
                    <label htmlFor="utec-phone" className="block mb-1.5 text-sm font-semibold text-foreground">Phone number</label>
                    <input
                      id="utec-phone"
                      name="phone"
                      type="tel"
                      placeholder="+255 700 000 000"
                      required
                      autoComplete="tel"
                      disabled={sending}
                      aria-invalid={fieldErrors.phone ? true : undefined}
                      aria-describedby={fieldErrors.phone ? "utec-phone-error" : undefined}
                      className={inputClass}
                    />
                    <FieldError id="utec-phone-error" message={fieldErrors.phone} />
                  </div>

                  <div>
                    <label htmlFor="utec-message" className="block mb-1.5 text-sm font-semibold text-foreground">What do you need?</label>
                    <textarea
                      id="utec-message"
                      name="message"
                      placeholder="Tell us what you would like a quote for"
                      rows={4}
                      required
                      disabled={sending}
                      aria-invalid={fieldErrors.message ? true : undefined}
                      aria-describedby={fieldErrors.message ? "utec-message-error" : undefined}
                      className={`${inputClass} resize-y`}
                    />
                    <FieldError id="utec-message-error" message={fieldErrors.message} />
                  </div>
                </div>

                {quoteStatus === "error" && quoteError && (
                  <div
                    role="alert"
                    className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#B42318]/30 bg-[#FEF3F2] px-4 py-3 text-sm text-[#7A271A] dark:border-[#FDA29B]/40 dark:bg-[#FDA29B]/10 dark:text-[#FECDCA]"
                  >
                    <AlertCircle aria-hidden className="h-4 w-4 mt-0.5 shrink-0" />
                    <p>{quoteError}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className={`mt-6 w-full inline-flex items-center justify-center gap-2 py-3 rounded-full font-semibold transition-colors bg-jotofa-navy text-white hover:bg-jotofa-navy-deep dark:bg-white dark:text-jotofa-navy dark:hover:bg-white/90 disabled:opacity-70 disabled:cursor-wait cursor-pointer ${focusRing}`}
                >
                  {sending && <Loader2 aria-hidden className="w-4 h-4 animate-spin motion-reduce:animate-none" />}
                  {sending ? "Sending..." : "Send request"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
