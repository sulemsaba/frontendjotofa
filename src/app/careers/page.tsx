import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import dynamic from "next/dynamic";

const Careers = dynamic(
  () => import("@/components/careers").then((m) => ({ default: m.Careers })),
  { ssr: true, loading: () => <CareersSkeleton /> }
);

function CareersSkeleton() {
  return (
    <div className="flex items-center justify-center min-h-[60vh] bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-jotofa-navy/15 border-t-jotofa-navy dark:border-white/15 dark:border-t-jotofa-accent" />
        <p className="text-muted-foreground text-sm">Loading opportunities...</p>
      </div>
    </div>
  );
}

export const metadata: Metadata = pageMetadata({
  title: "Careers & Job Openings",
  description:
    "Find job openings at JOTOFA GROUP and its subsidiaries in ICT, cleaning and staffing. Browse roles in Tanzania and apply online to grow your career with us.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <div className="flex-1 pt-14 sm:pt-16">
      <Careers />
    </div>
  );
}
