import { NextRequest, NextResponse } from "next/server";
import { COMPANIES } from "@/lib/companies";

/**
 * POST /api/contact
 *
 * Intake for the site's enquiry forms (the /contact form and the UTEC quote
 * form). Validates the request, normalises the enquiry type and forwards it to
 * the JOTOFA backend (`POST {API_BASE}/public/contacts`), which stores it for
 * the admin. The route only reports success when the backend accepted the
 * enquiry, so a form never shows "sent" for a message that went nowhere.
 *
 * Request body (JSON). `name`, `email` and `message` are required; the rest
 * are optional so older callers keep working:
 *   { name, email, message, company?, subsidiary?, phone?, source? }
 *
 * `subsidiary` accepts an enquiry key (a company slug from lib/companies,
 * careers or general) or its label; it is stored as the label.
 *
 * Responses:
 *   200 { success: true, message }
 *   400 { error, fieldErrors }          invalid input
 *   502 { error }                       backend unreachable or refused it
 */

export const dynamic = "force-dynamic";

const ENQUIRY_TYPES: Record<string, string> = {
  ...Object.fromEntries(COMPANIES.map((c) => [c.slug, c.enquiryLabel])),
  careers: "Careers",
  general: "General enquiry",
};

const BACKEND_BASE = (
  process.env.CONTACT_API_BASE_URL ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "http://localhost:8000/api"
).replace(/\/$/, "");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FALLBACK_CONTACT = "call 0773 383 800 or email info@jotofagroup.co.tz";

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** Map a key ("cleaning") or a label ("Cleaning & Maids", "UTEC Solutions") to the stored label. */
function enquiryLabel(value: unknown): string {
  const raw = text(value, 120);
  if (!raw) return ENQUIRY_TYPES.general;
  const lower = raw.toLowerCase();
  if (Object.prototype.hasOwnProperty.call(ENQUIRY_TYPES, lower)) return ENQUIRY_TYPES[lower];
  for (const label of Object.values(ENQUIRY_TYPES)) {
    const short = label.replace(/\s*\(.*\)$/, "").toLowerCase();
    if (lower === label.toLowerCase() || lower === short) return label;
  }
  for (const c of COMPANIES) {
    if (lower === c.name.toLowerCase() || lower === c.fullName.toLowerCase()) return c.enquiryLabel;
  }
  if (lower.startsWith("utec")) return ENQUIRY_TYPES.utec;
  if (/foodbank|food bank|mangi/.test(lower)) return ENQUIRY_TYPES.foodbank;
  return raw;
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "The request could not be read. Please try again." }, { status: 400 });
  }

  const name = text(body.name, 160);
  const email = text(body.email, 200);
  const message = text(body.message, 5000);
  const company = text(body.company, 200);
  const phone = text(body.phone, 40);
  const source = text(body.source, 40) || "contact";
  const subsidiary = enquiryLabel(body.subsidiary);

  const fieldErrors: Record<string, string> = {};
  if (!name) fieldErrors.name = "Enter your name.";
  if (!email) fieldErrors.email = "Enter your email address.";
  else if (!EMAIL_RE.test(email)) fieldErrors.email = "Enter an email address like name@example.com.";
  if (!message) fieldErrors.message = "Tell us a little about your enquiry.";
  if (phone && phone.replace(/\D/g, "").length < 9) fieldErrors.phone = "Enter a phone number with at least 9 digits.";

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  // The backend has no phone column yet, so the number is also written at the
  // top of the stored message where the team will see it.
  const storedMessage = phone ? `Phone: ${phone}\n\n${message}` : message;

  try {
    const upstream = await fetch(`${BACKEND_BASE}/public/contacts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        company: company || null,
        subsidiary,
        message: storedMessage,
        phone: phone || null,
        source,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!upstream.ok) {
      console.error(`[contact] backend rejected enquiry: HTTP ${upstream.status}`);
      return NextResponse.json(
        { error: `We could not send your message just now. Please try again, or ${FALLBACK_CONTACT}.` },
        { status: 502 }
      );
    }
  } catch (error) {
    console.error("[contact] backend unreachable:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: `We could not send your message just now. Please try again, or ${FALLBACK_CONTACT}.` },
      { status: 502 }
    );
  }

  return NextResponse.json(
    { success: true, message: "Thank you. Your message has been sent." },
    { status: 200 }
  );
}
