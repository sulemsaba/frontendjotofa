import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Strategy } from "@/components/strategy";

export const metadata: Metadata = pageMetadata({
  title: "Our Strategy & Core Values",
  description:
    "JOTOFA GROUP's strategic objectives and core values: market leadership, innovation, operational excellence, partnerships and regional expansion in East Africa.",
  path: "/strategy",
});

export default function StrategyPage() {
  return (
    <div className="flex-1 pt-14 sm:pt-16">
      <Strategy />
    </div>
  );
}
