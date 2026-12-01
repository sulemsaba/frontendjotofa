import type { ReactNode } from "react";

/* ──────────────────────────────────────────────────────────────────────────
   Reveal wrappers - intentionally static.

   These used to fade every section up on scroll. That identical entrance on
   every block read as template motion and hid content until JavaScript ran,
   so they now render their children as-is: content is visible on first paint
   (and without JS). The API is unchanged so existing call sites keep working;
   `delay`, `direction`, `duration` and `staggerDelay` are accepted and ignored.
   Pages that want motion should author one deliberate moment instead.
   ────────────────────────────────────────────────────────────────────────── */

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  duration?: number;
}

export function ScrollReveal({ children, className }: ScrollRevealProps) {
  return <div className={className}>{children}</div>;
}

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerContainer({ children, className }: StaggerContainerProps) {
  return <div className={className}>{children}</div>;
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
