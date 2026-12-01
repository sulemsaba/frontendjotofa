import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CleaningPage } from "@/components/pages/cleaning";

export const metadata: Metadata = pageMetadata({
  title: "Cleaning & Maids: Cleaning Services in Tanzania",
  description:
    "JOTOFA Cleaning & Maids delivers commercial, residential and industrial cleaning, specialized sanitization, staffed housekeeping and post-construction cleanup.",
  path: "/cleaning",
  image: {
    url: "/images/og/cleaning.jpg",
    width: 1200,
    height: 630,
    alt: "JOTOFA Cleaning & Maids - professional cleaning services",
  },
});

export default function CleaningPageRoute() {
  return (
    <div className="flex-1 pt-14 sm:pt-16">
      <CleaningPage />
    </div>
  );
}
