"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { COMPANIES } from "@/lib/companies";
import { track } from "@/lib/track";
import { SubmitMorph, type SubmitStatus } from "./submit-morph";

/* Values posted as `subsidiary` to /api/contact (the route maps them to labels). */
const ENQUIRY_OPTIONS: { value: string; label: string }[] = [
  ...COMPANIES.map((c) => ({ value: c.slug, label: c.enquiryLabel })),
  { value: "careers", label: "Careers" },
  { value: "general", label: "General enquiry" },
];

const ADDRESS = "HT House, 2nd Floor, Simu 2000 Road, Ubungo, P.O. Box 75075, Dar es Salaam";
const HOURS = "Mon - Fri, 8:00am - 6:00pm";
const MAP_QUERY = "HT House, Simu 2000 Road, Ubungo, Dar es Salaam";
const MAP_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&t=m&z=15&ie=UTF8&iwloc=&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;

type Field = "firstName" | "lastName" | "email" | "company" | "phone" | "service" | "message" | "consent";
type FormValues = Record<Exclude<Field, "consent">, string> & { consent: boolean };
type Errors = Partial<Record<Field, string>>;

const EMPTY: FormValues = {
  firstName: "",
  lastName: "",
  email: "",
  company: "",
  phone: "",
  service: "",
  message: "",
  consent: false,
};

/* Order used to move focus to the first problem after a failed submit. */
const FIELD_ORDER: Field[] = ["firstName", "lastName", "email", "company", "phone", "service", "message", "consent"];

function validate(v: FormValues): Errors {
  const errors: Errors = {};
  if (!v.firstName.trim()) errors.firstName = "Enter your first name.";
  if (!v.lastName.trim()) errors.lastName = "Enter your last name.";
  if (!v.email.trim()) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    errors.email = "Enter an email address like name@example.com.";
  if (!v.phone.trim()) errors.phone = "Enter a phone number so we can call you back.";
  else if (!/^[+\d\s().-]+$/.test(v.phone.trim()) || v.phone.replace(/\D/g, "").length < 9)
    errors.phone = "Enter a phone number with at least 9 digits.";
  if (!v.service) errors.service = "Choose what your enquiry is about.";
  if (!v.message.trim()) errors.message = "Tell us a little about your enquiry.";
  if (!v.consent) errors.consent = "Tick this box so we can use your details to reply.";
  return errors;
}

/* Submitting morphs the button in place (label, spinner, tick) without
   changing its width; on success the tick shows briefly, then a confirmation
   rises in where the form was; a failure shows a calm inline message. Each
   API answer is tracked as form_submit. */
type Status = SubmitStatus;
/** How long the tick shows on the button before the confirmation. */
const DONE_MS = 650;

export function Contact() {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [sendError, setSendError] = useState("");
  const [sentTo, setSentTo] = useState({ name: "", email: "" });
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  // Links such as /contact?enquiry=careers preselect the enquiry type.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("enquiry");
    if (wanted && ENQUIRY_OPTIONS.some((o) => o.value === wanted)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setValues((prev) => (prev.service ? prev : { ...prev, service: wanted }));
    }
  }, []);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  // The tick shows on the button for a moment, then the confirmation.
  useEffect(() => {
    if (status !== "done") return;
    const timer = window.setTimeout(() => {
      setValues(EMPTY);
      setErrors({});
      setAttempted(false);
      setStatus("sent");
    }, DONE_MS);
    return () => window.clearTimeout(timer);
  }, [status]);

  const update = (name: Field, value: string | boolean) => {
    const next = { ...values, [name]: value } as FormValues;
    setValues(next);
    // After the first submit attempt, errors follow the user's edits live.
    if (attempted) setErrors(validate(next));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending" || status === "done") return;
    setAttempted(true);
    const found = validate(values);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((f) => found[f]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      return;
    }

    setStatus("sending");
    setSendError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `${values.firstName.trim()} ${values.lastName.trim()}`,
          email: values.email.trim(),
          company: values.company.trim(),
          phone: values.phone.trim(),
          subsidiary: values.service,
          message: values.message.trim(),
          source: "contact",
        }),
      });
      const data = (await res.json().catch(() => null)) as
        | { success?: boolean; error?: string; fieldErrors?: Record<string, string> }
        | null;

      const company = values.service || "general";
      if (res.ok && data?.success) {
        track("form_submit", { form: "contact", company, result: "success" });
        setSentTo({ name: values.firstName.trim(), email: values.email.trim() });
        setStatus("done");
        return;
      }

      track("form_submit", { form: "contact", company, result: "error" });

      if (res.status === 400 && data?.fieldErrors) {
        const fe = data.fieldErrors;
        setErrors({
          ...(fe.name ? { firstName: fe.name } : {}),
          ...(fe.email ? { email: fe.email } : {}),
          ...(fe.phone ? { phone: fe.phone } : {}),
          ...(fe.message ? { message: fe.message } : {}),
        });
      }
      setSendError(
        data?.error ||
          "We could not send your message just now. Please try again, or call 0773 383 800 or email info@jotofagroup.co.tz."
      );
      setStatus("failed");
    } catch {
      track("form_submit", { form: "contact", company: values.service || "general", result: "error" });
      setSendError(
        "We could not reach our server. Check your connection and try again, or call 0773 383 800 or email info@jotofagroup.co.tz."
      );
      setStatus("failed");
    }
  };

  const fieldProps = (name: Exclude<Field, "consent">) => ({
    id: name,
    name,
    value: values[name],
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => update(name, e.target.value),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const errorText = (name: Field) =>
    errors[name] ? (
      <p id={`${name}-error`} className="contact-error">
        {errors[name]}
      </p>
    ) : null;

  return (
    <section className="contact-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="contact-grid">
          {/* Left: heading, intro and direct contact details */}
          <div className="contact-left">
            <h1 className="contact-title">Let us know how we can help</h1>
            <p className="contact-intro">
              Send us a message about any of our three businesses, a job, or anything else, and our
              team will get back to you. Prefer to talk? Call or email us directly.
            </p>

            <dl className="contact-details">
              <div>
                <dt>Head office</dt>
                <dd>
                  <span className="block">{ADDRESS}</span>
                  <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="contact-link mt-2 flex w-fit items-center gap-1 text-sm">
                    Open in Google Maps
                    <ArrowUpRight aria-hidden className="h-4 w-4" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href="tel:+255773383800" className="contact-link tabular-nums">0773 383 800</a>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href="mailto:info@jotofagroup.co.tz" className="contact-link">info@jotofagroup.co.tz</a>
                </dd>
              </div>
              <div>
                <dt>Business hours</dt>
                <dd>{HOURS}</dd>
              </div>
            </dl>
          </div>

          {/* Right: form */}
          <div className="contact-form-wrapper">
            {status === "sent" ? (
              <div role="status" className="motion-enter flex flex-col items-start py-6 sm:py-10">
                <span
                  aria-hidden
                  className="motion-pop mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-jotofa-navy text-white dark:bg-white dark:text-jotofa-navy"
                >
                  <Check className="h-6 w-6" strokeWidth={2.5} />
                </span>
                <h2 ref={successRef} tabIndex={-1} className="text-2xl font-bold text-jotofa-navy dark:text-white outline-none">
                  Thank you{sentTo.name ? `, ${sentTo.name}` : ""}. Your message has been sent.
                </h2>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                  We will reply to <span className="font-semibold text-foreground">{sentTo.email}</span>. If your
                  enquiry is urgent, call us on{" "}
                  <a href="tel:+255773383800" className="contact-link tabular-nums">0773 383 800</a>.
                </p>
                <button type="button" className="contact-secondary-btn mt-8" onClick={() => setStatus("idle")}>
                  Send another message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="contact-form" noValidate aria-describedby="form-note">
                <h2 className="text-xl font-bold text-jotofa-navy dark:text-white">Send us a message</h2>
                <p id="form-note" className="mt-1 mb-7 text-sm text-muted-foreground">
                  All fields are required unless marked optional.
                </p>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First name</label>
                    <input type="text" autoComplete="given-name" {...fieldProps("firstName")} />
                    {errorText("firstName")}
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">Last name</label>
                    <input type="text" autoComplete="family-name" {...fieldProps("lastName")} />
                    {errorText("lastName")}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email address</label>
                    <input type="email" inputMode="email" autoComplete="email" placeholder="name@example.com" {...fieldProps("email")} />
                    {errorText("email")}
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone number</label>
                    <input type="tel" inputMode="tel" autoComplete="tel" placeholder="07XX XXX XXX" {...fieldProps("phone")} />
                    {errorText("phone")}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="company">
                      Company <span className="font-normal text-muted-foreground">(optional)</span>
                    </label>
                    <input type="text" autoComplete="organization" {...fieldProps("company")} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="service">Enquiry about</label>
                    <select {...fieldProps("service")} data-empty={values.service ? undefined : ""}>
                      <option value="" disabled>
                        Choose one
                      </option>
                      {ENQUIRY_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                    {errorText("service")}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    rows={5}
                    placeholder="What do you need, where, and by when?"
                    {...fieldProps("message")}
                  />
                  {errorText("message")}
                </div>

                <div className="checkbox-group">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="consent"
                      name="consent"
                      checked={values.consent}
                      onChange={(e) => update("consent", e.target.checked)}
                      aria-invalid={errors.consent ? true : undefined}
                      aria-describedby={errors.consent ? "consent-error" : undefined}
                    />
                    <label htmlFor="consent">
                      I agree that JOTOFA GROUP LIMITED may use these details to respond to my enquiry.
                    </label>
                  </div>
                  {errorText("consent")}
                </div>

                {/* Announces the sending step; success moves focus to the
                    confirmation and a failure is announced by the alert. */}
                <p aria-live="polite" className="sr-only">
                  {status === "sending" ? "Sending your message." : status === "done" ? "Sent." : ""}
                </p>

                {status === "failed" && sendError && (
                  <div role="alert" className="contact-alert motion-fade">
                    {sendError}
                  </div>
                )}

                <SubmitMorph status={status} label="Send message" className="submit-btn" />
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="map-section mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-jotofa-navy dark:text-white">How to find us</h2>
            <p className="mt-2 text-[15px] text-muted-foreground">{ADDRESS}</p>
          </div>
          <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="contact-secondary-btn self-start sm:self-auto">
            Open in Google Maps
            <ArrowUpRight aria-hidden className="h-4 w-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <div className="map-wrapper">
          <iframe
            src={MAP_EMBED}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Map showing HT House, Simu 2000 Road, Ubungo, Dar es Salaam"
          />
        </div>
      </div>
    </section>
  );
}
