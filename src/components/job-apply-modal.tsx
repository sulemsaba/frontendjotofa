"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import {
  X,
  MapPin,
  Briefcase,
  Building2,
  Clock,
  Upload,
  FileText,
  AlertCircle,
  Calendar,
  Plus,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { submitApplication } from "@/lib/api";

/* ─────────────────────────────────────────────
   TYPES
   ───────────────────────────────────────────── */

interface Job {
  id: string;
  /** Present only for jobs loaded from the careers backend. Demo openings have none. */
  backendId?: string;
  title: string;
  category: string;
  company: string;
  location: string;
  remote: boolean;
  type: string;
  deadline: string;
}

interface JobApplyModalProps {
  job: Job;
  isOpen: boolean;
  onClose: () => void;
}

/* ─────────────────────────────────────────────
   DEADLINES (shared with the careers list)
   ───────────────────────────────────────────── */

const DAY_MS = 24 * 60 * 60 * 1000;

/** Read a deadline ("YYYY-MM-DD" or an ISO timestamp) as a local calendar day. */
function parseDeadlineDay(deadline: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(deadline);
  const day = m
    ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
    : new Date(deadline);
  return Number.isNaN(day.getTime()) ? null : day;
}

export interface DeadlineInfo {
  status: "open" | "urgent" | "closed";
  daysLeft: number;
  /** e.g. "15 December 2026" */
  date: string;
  /** e.g. "Closes 15 December 2026", "Closes in 3 days", "Applications closed" */
  label: string;
}

/**
 * Applications stay open through the whole deadline day, so a role closes
 * only once that calendar day has passed.
 */
export function getDeadlineInfo(deadline?: string | null): DeadlineInfo | null {
  if (!deadline) return null;
  const day = parseDeadlineDay(deadline);
  if (!day) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const daysLeft = Math.round((day.getTime() - today.getTime()) / DAY_MS);
  const date = day.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  if (daysLeft < 0) {
    return { status: "closed", daysLeft, date, label: "Applications closed" };
  }
  if (daysLeft <= 7) {
    const label =
      daysLeft === 0
        ? "Closes today"
        : daysLeft === 1
          ? "Closes tomorrow"
          : `Closes in ${daysLeft} days`;
    return { status: "urgent", daysLeft, date, label };
  }
  return { status: "open", daysLeft, date, label: `Closes ${date}` };
}

/* ─────────────────────────────────────────────
   STYLES + FILE RULES
   ───────────────────────────────────────────── */

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy dark:focus-visible:ring-jotofa-accent";

const inputBase = `w-full rounded-lg border bg-background text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy dark:focus-visible:ring-jotofa-accent`;

const primaryButton = `inline-flex items-center justify-center rounded-full bg-jotofa-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-jotofa-navy-mid disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-jotofa-navy dark:hover:bg-white/90 ${focusRing} focus-visible:ring-offset-2 focus-visible:ring-offset-background`;

const secondaryButton = `inline-flex items-center justify-center rounded-full border border-input px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary dark:hover:bg-white/10 ${focusRing}`;

const uploadTile = `flex cursor-pointer items-center gap-3 rounded-lg border-2 border-dashed transition-colors hover:bg-secondary/50 dark:hover:bg-white/5 ${focusRing}`;

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const DOC_TYPES = ["pdf", "doc", "docx"];
const CERT_TYPES = ["pdf", "doc", "docx", "jpg", "jpeg", "png"];
const HR_EMAIL = "info@jotofagroup.co.tz";

/** Returns an error message, or "" when the file is acceptable. */
function checkFile(file: File, types: string[]) {
  const ext = file.name.split(".").pop()?.toLowerCase() || "";
  if (!types.includes(ext)) {
    return `Upload a ${types
      .map((t) => t.toUpperCase())
      .join(", ")
      .replace(/, ([^,]*)$/, " or $1")} file.`;
  }
  if (file.size > MAX_FILE_BYTES) {
    return `${file.name} is larger than 5 MB. Upload a smaller file.`;
  }
  return "";
}

function activateOnKey(e: React.KeyboardEvent<HTMLElement>) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    (e.currentTarget as HTMLElement).click();
  }
}

/* ─────────────────────────────────────────────
   FILE UPLOAD FIELD (outside render)
   ───────────────────────────────────────────── */

function FileUploadField({
  label,
  required,
  accept,
  file,
  onFileChange,
  onFileRemove,
  error,
  helperText,
}: {
  label: string;
  required?: boolean;
  accept: string;
  file?: File | null;
  onFileChange: (f: File) => void;
  onFileRemove: () => void;
  error?: string;
  helperText: string;
}) {
  return (
    <div>
      {label && (
        <span className="mb-1.5 block text-xs font-medium text-foreground">
          {label} {required && <span className="text-red-600 dark:text-red-400">*</span>}
        </span>
      )}

      {file ? (
        <div className="flex items-center gap-3 rounded-lg border border-border bg-secondary/60 p-3 dark:border-white/15 dark:bg-white/5">
          <FileText className="h-4 w-4 shrink-0 text-jotofa-navy dark:text-white" aria-hidden />
          <div className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium text-foreground">
              {file.name}
            </span>
            <span className="text-xs text-muted-foreground">
              {(file.size / 1024).toFixed(0)} KB
            </span>
          </div>
          <button
            type="button"
            onClick={onFileRemove}
            aria-label={`Remove ${file.name}`}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-300 ${focusRing}`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <label
          tabIndex={0}
          className={`${uploadTile} p-4 ${error ? "border-red-500" : "border-input"}`}
          onKeyDown={activateOnKey}
        >
          <Upload className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
          <span className="text-sm text-muted-foreground">{helperText}</span>
          <input
            type="file"
            accept={accept}
            className="sr-only"
            tabIndex={-1}
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (f) onFileChange(f);
            }}
          />
        </label>
      )}

      {error && <FieldError message={error} />}
    </div>
  );
}

function FieldError({ id, message }: { id?: string; message: string }) {
  return (
    <p id={id} className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
      <AlertCircle className="h-3 w-3 shrink-0" aria-hidden />
      {message}
    </p>
  );
}

/* ─────────────────────────────────────────────
   CERTIFICATES FIELD (outside render)
   ───────────────────────────────────────────── */

function CertificatesField({
  inputId,
  files,
  onAdd,
  onRemove,
  error,
}: {
  inputId: string;
  files: File[];
  onAdd: (f: File) => void;
  onRemove: (index: number) => void;
  error?: string;
}) {
  const picker = (
    <input
      id={inputId}
      type="file"
      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
      className="sr-only"
      tabIndex={-1}
      onChange={(e) => {
        const f = e.target.files?.[0];
        e.target.value = "";
        if (f) onAdd(f);
      }}
    />
  );

  return (
    <div>
      <span className="mb-1.5 block text-xs font-medium text-foreground">
        Academic Certificates
      </span>
      {files.length > 0 ? (
        <div className="space-y-2">
          {files.map((f, i) => (
            <div
              key={`cert-${i}-${f.name}`}
              className="flex items-center gap-3 rounded-lg border border-border bg-secondary/60 p-2.5 dark:border-white/15 dark:bg-white/5"
            >
              <FileText className="h-4 w-4 shrink-0 text-jotofa-navy dark:text-white" aria-hidden />
              <div className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-foreground">
                  {f.name}
                </span>
                <span className="text-xs text-muted-foreground">
                  {(f.size / 1024).toFixed(0)} KB
                </span>
              </div>
              <button
                type="button"
                onClick={() => onRemove(i)}
                aria-label={`Remove ${f.name}`}
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-300 ${focusRing}`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
          <label tabIndex={0} className={`${uploadTile} border-input p-2.5`} onKeyDown={activateOnKey}>
            <Plus className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
            <span className="text-xs text-muted-foreground">Add another certificate</span>
            {picker}
          </label>
        </div>
      ) : (
        <label tabIndex={0} className={`${uploadTile} border-input p-4`} onKeyDown={activateOnKey}>
          <Upload className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
          <span className="text-sm text-muted-foreground">
            Upload certificates (PDF, DOC, DOCX, JPG or PNG, max 5 MB each)
          </span>
          {picker}
        </label>
      )}
      {error && <FieldError message={error} />}
    </div>
  );
}

/* ─────────────────────────────────────────────
   JOB SUMMARY (outside render)
   ───────────────────────────────────────────── */

function JobSummarySidebar({ job }: { job: Job }) {
  const deadline = getDeadlineInfo(job.deadline);
  const rows = [
    {
      icon: MapPin,
      label: "Location",
      value: `${job.location}, Tanzania${job.remote ? " (remote)" : ""}`,
    },
    { icon: Briefcase, label: "Category", value: job.category },
    { icon: Building2, label: "Company", value: job.company },
    { icon: Clock, label: "Job type", value: job.type },
  ];

  return (
    <dl className="space-y-3 self-start rounded-2xl border border-border bg-secondary/50 p-4 dark:border-white/15 dark:bg-white/5">
      {rows.map(({ icon: Icon, label, value }) => (
        <div key={label} className="flex items-start gap-2">
          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
          <div>
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="text-sm font-medium text-foreground">{value}</dd>
          </div>
        </div>
      ))}
      {deadline && (
        <div className="flex items-start gap-2">
          <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
          <div>
            <dt className="text-xs text-muted-foreground">Deadline</dt>
            <dd className="text-sm font-medium text-foreground">{deadline.date}</dd>
            {deadline.status !== "open" && (
              <dd
                className={`text-sm font-semibold ${
                  deadline.status === "closed"
                    ? "text-red-700 dark:text-red-300"
                    : "text-foreground"
                }`}
              >
                {deadline.label}
              </dd>
            )}
          </div>
        </div>
      )}
    </dl>
  );
}

function MobileJobSummary({ job }: { job: Job }) {
  const deadline = getDeadlineInfo(job.deadline);
  return (
    <div className="mb-5 rounded-2xl border border-border bg-secondary/50 p-3 dark:border-white/15 dark:bg-white/5">
      <p className="text-sm font-medium text-foreground">
        {job.company} · {job.location}
        {job.remote && " (remote)"} · {job.type}
      </p>
      {deadline && (
        <p
          className={`mt-1 text-xs ${
            deadline.status === "closed"
              ? "font-semibold text-red-700 dark:text-red-300"
              : deadline.status === "urgent"
                ? "font-semibold text-foreground"
                : "text-muted-foreground"
          }`}
        >
          {deadline.status === "open" ? deadline.label : `${deadline.label} (${deadline.date})`}
        </p>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   NO ONLINE APPLICATION (closed or demo listing)
   ───────────────────────────────────────────── */

function NoOnlineApplication({
  job,
  closedOn,
  onClose,
}: {
  job: Job;
  /** Set when the deadline has passed; otherwise the listing has no backend. */
  closedOn?: string;
  onClose: () => void;
}) {
  const mailto = `mailto:${HR_EMAIL}?subject=${encodeURIComponent(
    closedOn ? "CV for future openings" : `Application: ${job.title} - ${job.company}`
  )}`;

  return (
    <div className="max-w-xl">
      <h3 className="text-lg font-bold text-foreground">
        {closedOn ? "Applications for this role have closed" : "Apply by email"}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {closedOn ? (
          <>
            The deadline was {closedOn}. You can browse the other open positions,
            or send your CV to{" "}
            <a href={mailto} className={`font-medium text-foreground underline underline-offset-2 ${focusRing}`}>
              {HR_EMAIL}
            </a>{" "}
            for future openings.
          </>
        ) : (
          <>
            Online applications are not available for this listing. To apply,
            email your CV and a short cover note to{" "}
            <a href={mailto} className={`font-medium text-foreground underline underline-offset-2 ${focusRing}`}>
              {HR_EMAIL}
            </a>{" "}
            with the job title in the subject line.
          </>
        )}
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        {closedOn ? (
          <button type="button" onClick={onClose} className={primaryButton}>
            Browse open positions
          </button>
        ) : (
          <>
            <a href={mailto} className={primaryButton}>
              Email your application
            </a>
            <button type="button" onClick={onClose} className={secondaryButton}>
              Close
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN COMPONENT
   ───────────────────────────────────────────── */

export function JobApplyModal({ job, isOpen, onClose }: JobApplyModalProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    location: "",
    coverLetterText: "",
  });
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [coverLetterFile, setCoverLetterFile] = useState<File | null>(null);
  const [certificateFiles, setCertificateFiles] = useState<File[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");

  const deadline = getDeadlineInfo(job.deadline);
  const isClosed = deadline?.status === "closed";
  // Demo openings have no backend record, so the API could never accept an
  // application for them. Never show a form that is bound to be rejected.
  const isDemo = !job.backendId;
  const canApplyOnline = !isClosed && !isDemo;

  const setFieldError = useCallback((key: string, message: string) => {
    setErrors((prev) => {
      const next = { ...prev };
      if (message) next[key] = message;
      else delete next[key];
      return next;
    });
  }, []);

  const acceptCv = useCallback(
    (f: File) => {
      const problem = checkFile(f, DOC_TYPES);
      setFieldError("cv", problem);
      if (!problem) setCvFile(f);
    },
    [setFieldError]
  );

  const acceptCoverLetter = useCallback(
    (f: File) => {
      const problem = checkFile(f, DOC_TYPES);
      setFieldError("coverLetter", problem);
      if (!problem) setCoverLetterFile(f);
    },
    [setFieldError]
  );

  const addCertificateFile = useCallback(
    (f: File) => {
      const problem = checkFile(f, CERT_TYPES);
      setFieldError("certificates", problem);
      if (!problem) setCertificateFiles((prev) => [...prev, f]);
    },
    [setFieldError]
  );

  const removeCertificateFile = useCallback((index: number) => {
    setCertificateFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const validate = useCallback(() => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Enter a valid email address, for example name@example.com";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!cvFile) newErrors.cv = "Upload your CV or resume";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, cvFile]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!canApplyOnline || !validate()) return;

      setIsSubmitting(true);
      setSubmitError("");
      try {
        const payload = new FormData();
        payload.append("job_id", job.backendId || job.id);
        payload.append("first_name", formData.firstName);
        payload.append("last_name", formData.lastName);
        payload.append("email", formData.email);
        payload.append("phone", formData.phone);
        if (cvFile) payload.append("resume", cvFile);
        if (coverLetterFile) payload.append("cover_letter", coverLetterFile);
        if (formData.coverLetterText.trim()) {
          payload.append("cover_letter_text", formData.coverLetterText.trim());
        }
        certificateFiles.forEach((file) => {
          payload.append("certificates", file);
        });
        await submitApplication(payload);
        setSubmitted(true);
      } catch (error) {
        setSubmitError(
          error instanceof Error && error.message !== "Failed to fetch"
            ? error.message
            : `Your application could not be sent. Check your connection and try again, or email it to ${HR_EMAIL}.`
        );
      } finally {
        setIsSubmitting(false);
      }
    },
    [canApplyOnline, certificateFiles, coverLetterFile, cvFile, formData, job.backendId, job.id, validate]
  );

  const handleReset = useCallback(() => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      location: "",
      coverLetterText: "",
    });
    setCvFile(null);
    setCoverLetterFile(null);
    setCertificateFiles([]);
    setSubmitted(false);
    setSubmitError("");
    setErrors({});
  }, []);

  const handleClose = useCallback(() => {
    onClose();
    setTimeout(handleReset, 200);
  }, [onClose, handleReset]);

  const modalPanelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const panel = modalPanelRef.current;
    const visibleFocusable = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) ?? []
      ).filter((el) => el.offsetParent !== null);
    // Move focus into the modal shortly after the open animation
    const t = setTimeout(() => visibleFocusable()[0]?.focus(), 100);
    const trap = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); handleClose(); return; }
      if (e.key !== "Tab" || !panel) return;
      const focusable = visibleFocusable();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", trap);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", trap);
      document.body.style.overflow = "";
      previouslyFocused?.focus?.();
    };
  }, [isOpen, handleClose]);

  const fieldClass = (key: string, padding: string) =>
    `${inputBase} ${padding} ${errors[key] ? "border-red-500" : "border-input"}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[60] bg-black/60"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[61] flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && handleClose()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="job-apply-title"
          >
            <div ref={modalPanelRef} className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-white shadow-[0_24px_60px_-12px_rgba(0,37,63,0.35)] dark:border-white/15 dark:bg-jotofa-navy-deep lg:max-w-4xl">
              {/* ─── Header ─── */}
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border bg-white px-5 py-4 dark:border-white/10 dark:bg-jotofa-navy-deep sm:px-6">
                <div className="min-w-0">
                  <h2 id="job-apply-title" className="text-lg font-bold text-foreground sm:text-xl">
                    {submitted ? "Application submitted" : `Apply: ${job.title}`}
                  </h2>
                  {!submitted && (
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {!isDemo && `Req ID: ${job.id} · `}
                      {job.company}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary dark:hover:bg-white/10 ${focusRing}`}
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* ─── Content ─── */}
              {submitted ? (
                /* ═══ SUCCESS STATE ═══ */
                <div className="p-8 text-center sm:p-12">
                  <h3 className="mb-2 text-xl font-bold text-foreground">
                    Thank you for applying
                  </h3>
                  <p className="mx-auto mb-6 max-w-md text-sm leading-relaxed text-muted-foreground">
                    Your application for <strong>{job.title}</strong> at{" "}
                    <strong>{job.company}</strong> has been received. Our HR team
                    will review it and get back to you soon.
                  </p>
                  <button type="button" onClick={handleClose} className={primaryButton}>
                    Browse more jobs
                  </button>
                </div>
              ) : !canApplyOnline ? (
                /* ═══ NO ONLINE APPLICATION ═══ */
                <div className="p-5 sm:p-6">
                  <div className="hidden gap-6 lg:grid lg:grid-cols-[280px_1fr]">
                    <JobSummarySidebar job={job} />
                    <NoOnlineApplication
                      job={job}
                      closedOn={isClosed ? deadline?.date : undefined}
                      onClose={handleClose}
                    />
                  </div>
                  <div className="lg:hidden">
                    <MobileJobSummary job={job} />
                    <NoOnlineApplication
                      job={job}
                      closedOn={isClosed ? deadline?.date : undefined}
                      onClose={handleClose}
                    />
                  </div>
                </div>
              ) : (
                /* ═══ APPLICATION FORM ═══ */
                <div className="p-5 sm:p-6">
                  {/* ─── Desktop: Two-column layout ─── */}
                  <div className="hidden lg:grid lg:grid-cols-[280px_1fr] gap-6">
                    <JobSummarySidebar job={job} />

                    <form onSubmit={handleSubmit} noValidate className="space-y-4">
                      {submitError && (
                        <div role="alert" className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 dark:border-red-800 dark:bg-red-900/10">
                          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" aria-hidden />
                          <span className="text-sm text-red-700 dark:text-red-300">{submitError}</span>
                        </div>
                      )}
                      {/* First / Last Name */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="apply-firstName" className="block text-xs font-medium text-foreground mb-1.5">
                            First Name <span className="text-red-600 dark:text-red-400">*</span>
                          </label>
                          <input
                            id="apply-firstName"
                            type="text"
                            autoComplete="given-name"
                            value={formData.firstName}
                            onChange={(e) =>
                              setFormData({ ...formData, firstName: e.target.value })
                            }
                            className={fieldClass("firstName", "px-3 py-2.5")}
                            placeholder="John"
                            aria-invalid={errors.firstName ? "true" : undefined}
                            aria-describedby={errors.firstName ? "apply-firstName-error" : undefined}
                          />
                          {errors.firstName && (
                            <FieldError id="apply-firstName-error" message={errors.firstName} />
                          )}
                        </div>
                        <div>
                          <label htmlFor="apply-lastName" className="block text-xs font-medium text-foreground mb-1.5">
                            Last Name <span className="text-red-600 dark:text-red-400">*</span>
                          </label>
                          <input
                            id="apply-lastName"
                            type="text"
                            autoComplete="family-name"
                            value={formData.lastName}
                            onChange={(e) =>
                              setFormData({ ...formData, lastName: e.target.value })
                            }
                            className={fieldClass("lastName", "px-3 py-2.5")}
                            placeholder="Doe"
                            aria-invalid={errors.lastName ? "true" : undefined}
                            aria-describedby={errors.lastName ? "apply-lastName-error" : undefined}
                          />
                          {errors.lastName && (
                            <FieldError id="apply-lastName-error" message={errors.lastName} />
                          )}
                        </div>
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="apply-email" className="block text-xs font-medium text-foreground mb-1.5">
                          Email Address <span className="text-red-600 dark:text-red-400">*</span>
                        </label>
                        <input
                          id="apply-email"
                          type="email"
                          autoComplete="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className={fieldClass("email", "px-3 py-2.5")}
                          placeholder="john.doe@email.com"
                          aria-invalid={errors.email ? "true" : undefined}
                          aria-describedby={errors.email ? "apply-email-error" : undefined}
                        />
                        {errors.email && <FieldError id="apply-email-error" message={errors.email} />}
                      </div>

                      {/* Phone */}
                      <div>
                        <label htmlFor="apply-phone" className="block text-xs font-medium text-foreground mb-1.5">
                          Phone Number <span className="text-red-600 dark:text-red-400">*</span>
                        </label>
                        <input
                          id="apply-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className={fieldClass("phone", "px-3 py-2.5")}
                          placeholder="+255 7XX XXX XXX"
                          aria-invalid={errors.phone ? "true" : undefined}
                          aria-describedby={errors.phone ? "apply-phone-error" : undefined}
                        />
                        {errors.phone && <FieldError id="apply-phone-error" message={errors.phone} />}
                      </div>

                      {/* Location */}
                      <div>
                        <label htmlFor="apply-location" className="block text-xs font-medium text-foreground mb-1.5">
                          Current Location
                        </label>
                        <input
                          id="apply-location"
                          type="text"
                          value={formData.location}
                          onChange={(e) =>
                            setFormData({ ...formData, location: e.target.value })
                          }
                          className={fieldClass("location", "px-3 py-2.5")}
                          placeholder="Dar es Salaam, Tanzania"
                        />
                      </div>

                      {/* CV/Resume Upload */}
                      <FileUploadField
                        label="CV / Resume"
                        required
                        accept=".pdf,.doc,.docx"
                        file={cvFile}
                        onFileChange={acceptCv}
                        onFileRemove={() => setCvFile(null)}
                        error={errors.cv}
                        helperText="Click to upload PDF, DOC, or DOCX (max 5 MB)"
                      />

                      {/* Cover Letter - Upload or Type */}
                      <div>
                        <label htmlFor="apply-coverLetter" className="block text-xs font-medium text-foreground mb-1.5">
                          Cover Letter
                        </label>
                        <div className="space-y-3">
                          <FileUploadField
                            label=""
                            accept=".pdf,.doc,.docx"
                            file={coverLetterFile}
                            onFileChange={acceptCoverLetter}
                            onFileRemove={() => setCoverLetterFile(null)}
                            error={errors.coverLetter}
                            helperText="Upload cover letter (PDF, DOC, or DOCX, max 5 MB)"
                          />
                          <div className="flex items-center gap-3">
                            <div className="flex-1 h-px bg-border" />
                            <span className="text-xs text-muted-foreground font-medium">OR</span>
                            <div className="flex-1 h-px bg-border" />
                          </div>
                          <textarea
                            id="apply-coverLetter"
                            value={formData.coverLetterText}
                            onChange={(e) =>
                              setFormData({ ...formData, coverLetterText: e.target.value })
                            }
                            rows={4}
                            className={`${fieldClass("coverLetterText", "px-3 py-2.5")} resize-none`}
                            placeholder="Type your cover letter here..."
                          />
                        </div>
                      </div>

                      {/* Academic Certificates Upload */}
                      <CertificatesField
                        inputId="apply-certificates-desktop"
                        files={certificateFiles}
                        onAdd={addCertificateFile}
                        onRemove={removeCertificateFile}
                        error={errors.certificates}
                      />

                      <div className="flex items-center gap-3 pt-2">
                        <button type="submit" disabled={isSubmitting} className={`${primaryButton} flex-1`}>
                          {isSubmitting ? "Submitting..." : "Submit Application"}
                        </button>
                        <button type="button" onClick={handleClose} className={secondaryButton}>
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* ─── Mobile: Single-column layout ─── */}
                  <div className="lg:hidden">
                    <MobileJobSummary job={job} />

                    <form onSubmit={handleSubmit} noValidate className="space-y-4">
                      {submitError && (
                        <div role="alert" className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 dark:border-red-800 dark:bg-red-900/10">
                          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" aria-hidden />
                          <span className="text-xs text-red-700 dark:text-red-300">{submitError}</span>
                        </div>
                      )}
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="apply-firstName-m" className="block text-xs font-medium text-foreground mb-1">
                            First Name <span className="text-red-600 dark:text-red-400">*</span>
                          </label>
                          <input
                            id="apply-firstName-m"
                            type="text"
                            autoComplete="given-name"
                            value={formData.firstName}
                            onChange={(e) =>
                              setFormData({ ...formData, firstName: e.target.value })
                            }
                            className={fieldClass("firstName", "px-3 py-3")}
                            placeholder="John"
                            aria-invalid={errors.firstName ? "true" : undefined}
                            aria-describedby={errors.firstName ? "apply-firstName-m-error" : undefined}
                          />
                          {errors.firstName && (
                            <FieldError id="apply-firstName-m-error" message={errors.firstName} />
                          )}
                        </div>
                        <div>
                          <label htmlFor="apply-lastName-m" className="block text-xs font-medium text-foreground mb-1">
                            Last Name <span className="text-red-600 dark:text-red-400">*</span>
                          </label>
                          <input
                            id="apply-lastName-m"
                            type="text"
                            autoComplete="family-name"
                            value={formData.lastName}
                            onChange={(e) =>
                              setFormData({ ...formData, lastName: e.target.value })
                            }
                            className={fieldClass("lastName", "px-3 py-3")}
                            placeholder="Doe"
                            aria-invalid={errors.lastName ? "true" : undefined}
                            aria-describedby={errors.lastName ? "apply-lastName-m-error" : undefined}
                          />
                          {errors.lastName && (
                            <FieldError id="apply-lastName-m-error" message={errors.lastName} />
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="apply-email-m" className="block text-xs font-medium text-foreground mb-1">
                          Email <span className="text-red-600 dark:text-red-400">*</span>
                        </label>
                        <input
                          id="apply-email-m"
                          type="email"
                          autoComplete="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className={fieldClass("email", "px-3 py-3")}
                          placeholder="john@email.com"
                          aria-invalid={errors.email ? "true" : undefined}
                          aria-describedby={errors.email ? "apply-email-m-error" : undefined}
                        />
                        {errors.email && <FieldError id="apply-email-m-error" message={errors.email} />}
                      </div>

                      <div>
                        <label htmlFor="apply-phone-m" className="block text-xs font-medium text-foreground mb-1">
                          Phone <span className="text-red-600 dark:text-red-400">*</span>
                        </label>
                        <input
                          id="apply-phone-m"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className={fieldClass("phone", "px-3 py-3")}
                          placeholder="+255 7XX XXX XXX"
                          aria-invalid={errors.phone ? "true" : undefined}
                          aria-describedby={errors.phone ? "apply-phone-m-error" : undefined}
                        />
                        {errors.phone && <FieldError id="apply-phone-m-error" message={errors.phone} />}
                      </div>

                      {/* CV/Resume Upload */}
                      <FileUploadField
                        label="CV / Resume"
                        required
                        accept=".pdf,.doc,.docx"
                        file={cvFile}
                        onFileChange={acceptCv}
                        onFileRemove={() => setCvFile(null)}
                        error={errors.cv}
                        helperText="Upload PDF, DOC or DOCX (max 5 MB)"
                      />

                      {/* Cover Letter */}
                      <div>
                        <label htmlFor="apply-coverLetter-m" className="block text-xs font-medium text-foreground mb-1">
                          Cover Letter
                        </label>
                        <div className="space-y-3">
                          <FileUploadField
                            label=""
                            accept=".pdf,.doc,.docx"
                            file={coverLetterFile}
                            onFileChange={acceptCoverLetter}
                            onFileRemove={() => setCoverLetterFile(null)}
                            error={errors.coverLetter}
                            helperText="Upload cover letter (PDF, DOC or DOCX)"
                          />
                          <div className="flex items-center gap-3">
                            <div className="flex-1 h-px bg-border" />
                            <span className="text-xs text-muted-foreground font-medium">OR</span>
                            <div className="flex-1 h-px bg-border" />
                          </div>
                          <textarea
                            id="apply-coverLetter-m"
                            value={formData.coverLetterText}
                            onChange={(e) =>
                              setFormData({ ...formData, coverLetterText: e.target.value })
                            }
                            rows={3}
                            className={`${fieldClass("coverLetterText", "px-3 py-3")} resize-none`}
                            placeholder="Type your cover letter here..."
                          />
                        </div>
                      </div>

                      {/* Academic Certificates */}
                      <CertificatesField
                        inputId="apply-certificates-mobile"
                        files={certificateFiles}
                        onAdd={addCertificateFile}
                        onRemove={removeCertificateFile}
                        error={errors.certificates}
                      />

                      <button type="submit" disabled={isSubmitting} className={`${primaryButton} w-full`}>
                        {isSubmitting ? "Submitting..." : "Submit Application"}
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
