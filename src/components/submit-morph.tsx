import type { ReactNode } from "react";
import { Check, Loader2 } from "lucide-react";

/* Submit button for the site's forms (company request forms and the contact
   page). The label, a spinner and a tick share one grid cell (.btn-morph in
   globals.css), so the button keeps its label's width while it changes. */

export type SubmitStatus = "idle" | "sending" | "done" | "sent" | "failed";

/** A submit button that keeps its label's width while it shows a spinner
 *  (sending) and then a tick (sent). It stays focusable while busy
 *  (aria-disabled) so focus is not lost; the form ignores repeat submits. */
export function SubmitMorph({
  status,
  label,
  className,
}: {
  status: SubmitStatus;
  label: ReactNode;
  className: string;
}) {
  const phase = status === "sending" ? "sending" : status === "done" || status === "sent" ? "done" : "idle";
  return (
    <button type="submit" aria-disabled={phase !== "idle" || undefined} className={`btn-morph ${className}`}>
      <span data-on={phase === "idle"} aria-hidden={phase !== "idle" || undefined}>
        {label}
      </span>
      <span data-on={phase === "sending"} aria-hidden={phase !== "sending" || undefined}>
        <Loader2 aria-hidden className="h-5 w-5 animate-spin motion-reduce:animate-none" />
        <span className="sr-only">Sending</span>
      </span>
      <span data-on={phase === "done"} aria-hidden={phase !== "done" || undefined}>
        <Check aria-hidden className="h-5 w-5" strokeWidth={2.75} />
        <span className="sr-only">Sent</span>
      </span>
    </button>
  );
}
