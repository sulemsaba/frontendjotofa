import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { News } from "@/components/news";

export const metadata: Metadata = pageMetadata({
  title: "News & Insights",
  description:
    "The latest from JOTOFA GROUP and its subsidiaries: group announcements, project milestones, CSR updates and insights on ICT, cleaning and staffing.",
  path: "/news",
});

export default function NewsPage() {
  return (
    <div className="flex-1 pt-14 sm:pt-16">
      <News />
    </div>
  );
}
