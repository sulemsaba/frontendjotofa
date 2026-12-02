import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { loadNews } from "@/lib/news-data";
import { News } from "@/components/news";

export const metadata: Metadata = pageMetadata({
  title: "News & Insights",
  description:
    "The latest from JOTOFA GROUP and its subsidiaries: group announcements, project milestones, CSR updates and insights on ICT, cleaning, staffing and food retail.",
  path: "/news",
});

// Re-check the news backend every 5 minutes so new stories appear without a redeploy.
export const revalidate = 300;

export default async function NewsPage() {
  // Same source as /news/[slug]: the news backend, or the demo set while it is offline.
  const { articles } = await loadNews();
  return (
    <div className="flex-1 pt-14 sm:pt-16">
      <News articles={articles} />
    </div>
  );
}
