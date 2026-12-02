"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import type { CompanySlug } from "@/lib/companies";
import { BRAND_FOCUS, PHONE_DISPLAY, PHONE_TEL } from "./action-link";

/* One request form for the company pages (cleaning booking, staffing request,
   UTEC quote), configured with plain data so server components can describe
   it. Fields named name, email, phone and company go to /api/contact as their
   own keys; every other field is written into the message as "Label: value"
   lines (long text last), under a title line, so the team sees the full
   request. Errors show inline after the first submit and follow edits live.
   "Sent" is shown only when the API answers { success: true }.

   Links elsewhere on the page can preselect a choice: an <a href="#<anchor>"
   data-preselect="Commercial Cleaning"> sets the `preselect.field` value. */

export type EnquiryFieldKind = "text" | "email" | "tel" | "date" | "count" | "select" | "choice" | "textarea";

export interface EnquiryField {
  /** "name", "email", "phone" and "company" are sent as their own API keys. */
  name: string;
  label: string;
  kind: EnquiryFieldKind;
  required?: boolean;
  /** For select and choice. */
  options?: string[];
  placeholder?: string;
  autoComplete?: string;
  /** Message shown when a required field is left empty. */
  requiredError?: string;
  /** Half width from sm up; two half fields share a row. */
  half?: boolean;
}

export interface EnquiryFormConfig {
  /** Prefix for element ids, e.g. "book" gives "book-service". */
  formId: string;
  /** Id of the section that holds the form; preselect links point at it. */
  anchor: string;
  subsidiary: CompanySlug;
  source: string;
  /** First line of the stored message. */
  title: string;
  fields: EnquiryField[];
  consentLabel: string;
  submitLabel: string;
  successTitle: string;
  successBody: string;
  preselect?: { field: string; template?: string };
}

type Values = Record<string, string>;
type Errors = Record<string, string>;
type Status = "idle" | "sending" | "sent" | "failed";

const API_KEYS = new Set(["name", "email", "phone", "company"]);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FALLBACK_ERROR = `We could not send your request just now. Please try again, or call ${PHONE_DISPLAY} or email info@jotofagroup.co.tz.`;
const NETWORK_ERROR = `We could not reach our server. Check your connection and try again, or call ${PHONE_DISPLAY} or email info@jotofagroup.co.tz.`;

function todayIso(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function emptyValues(fields: EnquiryField[]): Values {
  return Object.fromEntries([...fields.map((f) => [f.name, ""]), ["consent", ""]]);
}

function validate(fields: EnquiryField[], v: Values): Errors {
  const errors: Errors = {};
  for (const f of fields) {
    const value = (v[f.name] ?? "").trim();
    if (!value) {
      if (f.required) {
        errors[f.name] =
          f.requiredError ??
          (f.kind === "select" || f.kind === "choice" ? "Choose one option." : `Enter your ${f.label.toLowerCase()}.`);
      }
      continue;
    }
    if (f.kind === "email" && !EMAIL_RE.test(value)) errors[f.name] = "Enter an email address like name@example.com.";
    if (f.kind === "tel" && (!/^[+\d\s().-]+$/.test(value) || value.replace(/\D/g, "").length < 9))
      errors[f.name] = "Enter a phone number with at least 9 digits.";
    if (f.kind === "date" && value < todayIso()) errors[f.name] = "Choose today or a later date.";
    if (f.kind === "count" && (!/^\d+$/.test(value) || Number(value) < 1 || Number(value) > 100000))
      errors[f.name] = "Enter a whole number, 1 or more.";
  }
  if (!v.consent) errors.consent = "Tick this box so we can use your details to reply.";
  return errors;
}

function composeMessage(title: string, fields: EnquiryField[], v: Values): string {
  const lines = [title];
  const blocks: string[] = [];
  for (const f of fields) {
    if (API_KEYS.has(f.name)) continue;
    const value = (v[f.name] ?? "").trim();
    if (!value) continue;
    if (f.kind === "textarea") blocks.push(`${f.label}:\n${value}`);
    else lines.push(`${f.label}: ${f.kind === "date" ? formatDate(value) : value}`);
  }
  return [lines.join("\n"), ...blocks].join("\n\n");
}

const LABEL = "mb-1.5 block text-sm font-semibold text-foreground";
const OPTIONAL = "font-normal text-muted-foreground";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="company-error mt-1.5 flex items-start gap-1.5 text-sm font-medium">
      <AlertCircle aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
      {message}
    </p>
  );
}

export function EnquiryForm({ config }: { config: EnquiryFormConfig }) {
  const { formId, fields } = config;
  const [values, setValues] = useState<Values>(() => emptyValues(fields));
  const [errors, setErrors] = useState<Errors>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [sendError, setSendError] = useState("");
  const [sentName, setSentName] = useState("");
  const [minDate, setMinDate] = useState<string | undefined>(undefined);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const attemptedRef = useRef(false);

  const id = (name: string) => `${formId}-${name}`;

  useEffect(() => {
    attemptedRef.current = attempted;
  }, [attempted]);

  // Today's date is only known in the browser; set it after hydration.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMinDate(todayIso());
  }, []);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  // "Book this service" style links preselect a choice before the jump.
  const preselectField = config.preselect?.field;
  const preselectTemplate = config.preselect?.template;
  useEffect(() => {
    if (!preselectField) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>(
        `a[data-preselect][href="#${config.anchor}"]`
      );
      const wanted = link?.dataset.preselect;
      if (!wanted) return;
      const value = preselectTemplate ? preselectTemplate.replace("{value}", wanted) : wanted;
      // A templated text (e.g. "I would like a quote for X.") never overwrites
      // what the visitor typed; it only replaces an empty field or an earlier template.
      const prefix = preselectTemplate ? preselectTemplate.split("{value}")[0] : "";
      setStatus((s) => (s === "sent" ? "idle" : s));
      setValues((prev) => {
        const current = prev[preselectField] ?? "";
        if (prefix && current.trim() && !current.startsWith(prefix)) return prev;
        return { ...prev, [preselectField]: value };
      });
      // A preselected choice is valid: clear its error if one was showing.
      if (attemptedRef.current) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[preselectField];
          return next;
        });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [preselectField, preselectTemplate, config.anchor]);

  const update = (name: string, value: string) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (attempted) setErrors(validate(fields, next));
  };

  const focusField = (name: string) => {
    const el =
      formRef.current?.querySelector<HTMLElement>(`#${id(name)}`) ??
      formRef.current?.querySelector<HTMLElement>(`[name="${id(name)}"]`);
    el?.focus();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setAttempted(true);
    const found = validate(fields, values);
    setErrors(found);
    const firstInvalid = [...fields.map((f) => f.name), "consent"].find((n) => found[n]);
    if (firstInvalid) {
      focusField(firstInvalid);
      return;
    }

    setStatus("sending");
    setSendError("");
    const v = Object.fromEntries(Object.entries(values).map(([k, val]) => [k, val.trim()]));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: v.name ?? "",
          email: v.email ?? "",
          phone: v.phone ?? "",
          company: v.company ?? "",
          subsidiary: config.subsidiary,
          source: config.source,
          message: composeMessage(config.title, fields, v),
        }),
      });
      const data = (await res.json().catch(() => null)) as
        | { success?: boolean; error?: string; fieldErrors?: Record<string, string> }
        | null;

      if (res.ok && data?.success) {
        setSentName((v.name ?? "").split(/\s+/)[0] ?? "");
        setValues(emptyValues(fields));
        setErrors({});
        setAttempted(false);
        setStatus("sent");
        return;
      }

      if (res.status === 400 && data?.fieldErrors) {
        const fe = data.fieldErrors;
        const mapped: Errors = {};
        for (const key of ["name", "email", "phone"]) if (fe[key]) mapped[key] = fe[key];
        setErrors(mapped);
      }
      setSendError(data?.error || FALLBACK_ERROR);
      setStatus("failed");
    } catch {
      setSendError(NETWORK_ERROR);
      setStatus("failed");
    }
  };

  const sending = status === "sending";

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        <CheckCircle2 aria-hidden className="h-8 w-8 text-[var(--brand-text)]" />
        <h3
          ref={successRef}
          tabIndex={-1}
          className="mt-4 text-2xl font-bold tracking-tight text-card-foreground focus:outline-none"
        >
          {sentName ? `Thank you, ${sentName}. ` : "Thank you. "}
          {config.successTitle}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty">
          {config.successBody} If it is urgent, call{" "}
          <a href={`tel:${PHONE_TEL}`} className={`font-semibold text-[var(--brand-text)] underline underline-offset-4 rounded-sm ${BRAND_FOCUS}`}>
            {PHONE_DISPLAY}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className={`mt-6 inline-flex min-h-12 items-center justify-center rounded-full border border-foreground/30 px-6 text-base font-semibold text-foreground transition-colors duration-150 ease-out hover:border-foreground/60 hover:bg-foreground/5 ${BRAND_FOCUS}`}
        >
          Send another request
        </button>
      </div>
    );
  }

  const fieldProps = (f: EnquiryField) => ({
    id: id(f.name),
    name: id(f.name),
    disabled: sending,
    required: f.required,
    "aria-invalid": errors[f.name] ? true : undefined,
    "aria-describedby": errors[f.name] ? `${id(f.name)}-error` : undefined,
  });

  const labelText = (f: EnquiryField) => (
    <>
      {f.label}
      {!f.required && <span className={OPTIONAL}> (optional)</span>}
    </>
  );

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-busy={sending}
      className="rounded-2xl border border-border bg-card p-5 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.45)] sm:p-8"
    >
      <p className="mb-6 text-sm text-muted-foreground">All fields are needed unless marked optional.</p>

      <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
        {fields.map((f) => {
          const span = f.half ? "" : "sm:col-span-2";
          const errorId = `${id(f.name)}-error`;

          if (f.kind === "choice") {
            return (
              <fieldset
                key={f.name}
                className={span}
                aria-describedby={errors[f.name] ? errorId : undefined}
              >
                <legend className={LABEL}>{labelText(f)}</legend>
                <div className="flex flex-wrap gap-2">
                  {f.options?.map((option) => {
                    const checked = values[f.name] === option;
                    return (
                      <label
                        key={option}
                        className={`relative inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-[15px] font-semibold transition-colors duration-150 ease-out has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[color:var(--brand-ring)] ${
                          checked
                            ? "border-[color:var(--brand)] bg-[var(--brand)] text-[var(--brand-on)]"
                            : errors[f.name]
                              ? "border-[color:var(--error-text)] text-foreground hover:bg-foreground/5"
                              : "border-[color:var(--field-border)] text-foreground hover:bg-foreground/5"
                        }`}
                      >
                        <input
                          type="radio"
                          name={id(f.name)}
                          value={option}
                          checked={checked}
                          onChange={() => update(f.name, option)}
                          disabled={sending}
                          className="sr-only"
                        />
                        {option}
                      </label>
                    );
                  })}
                </div>
                <FieldError id={errorId} message={errors[f.name]} />
              </fieldset>
            );
          }

          return (
            <div key={f.name} className={span}>
              <label htmlFor={id(f.name)} className={LABEL}>
                {labelText(f)}
              </label>
              {f.kind === "select" ? (
                <div className="relative">
                  <select
                    {...fieldProps(f)}
                    value={values[f.name]}
                    data-empty={values[f.name] ? undefined : ""}
                    onChange={(e) => update(f.name, e.target.value)}
                    className="company-field"
                  >
                    <option value="">{f.placeholder ?? "Choose one"}</option>
                    {f.options?.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden
                    className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground"
                  />
                </div>
              ) : f.kind === "textarea" ? (
                <textarea
                  {...fieldProps(f)}
                  value={values[f.name]}
                  rows={4}
                  placeholder={f.placeholder}
                  onChange={(e) => update(f.name, e.target.value)}
                  className="company-field"
                />
              ) : (
                <input
                  {...fieldProps(f)}
                  value={values[f.name]}
                  type={f.kind === "count" ? "number" : f.kind}
                  inputMode={f.kind === "count" ? "numeric" : undefined}
                  min={f.kind === "count" ? 1 : f.kind === "date" ? minDate : undefined}
                  step={f.kind === "count" ? 1 : undefined}
                  placeholder={f.placeholder}
                  autoComplete={f.autoComplete}
                  onChange={(e) => update(f.name, e.target.value)}
                  className="company-field"
                />
              )}
              <FieldError id={errorId} message={errors[f.name]} />
            </div>
          );
        })}
      </div>

      <div className="mt-6">
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            id={id("consent")}
            checked={values.consent === "yes"}
            onChange={(e) => update("consent", e.target.checked ? "yes" : "")}
            disabled={sending}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${id("consent")}-error` : undefined}
            className={`mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded ${BRAND_FOCUS}`}
          />
          <label htmlFor={id("consent")} className="cursor-pointer text-[15px] leading-normal text-foreground">
            {config.consentLabel}
          </label>
        </div>
        <FieldError id={`${id("consent")}-error`} message={errors.consent} />
      </div>

      {status === "failed" && sendError && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#B42318]/30 bg-[#FEF3F2] px-4 py-3 text-sm leading-relaxed text-[#7A271A] dark:border-[#FDA29B]/40 dark:bg-[#B42318]/20 dark:text-[#FEE4E2]"
        >
          <AlertCircle aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{sendError}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={sending}
        className={`mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-7 text-base font-semibold text-[var(--brand-on)] transition-colors duration-150 ease-out hover:bg-[var(--brand-hover)] disabled:cursor-progress disabled:opacity-75 sm:w-auto ${BRAND_FOCUS}`}
      >
        {sending && <Loader2 aria-hidden className="h-4 w-4 animate-spin motion-reduce:animate-none" />}
        {sending ? "Sending..." : config.submitLabel}
      </button>
    </form>
  );
}
