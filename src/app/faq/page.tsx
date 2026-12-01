import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FAQ } from "@/components/faq";

export const metadata: Metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about JOTOFA GROUP: what our three subsidiaries do, where we operate, how to partner with us and how to apply for a job.",
  path: "/faq",
});

export default function FAQPage() {
  return (
    <div className="flex-1 pt-14 sm:pt-16">
      <FAQ />
    </div>
  );
}
