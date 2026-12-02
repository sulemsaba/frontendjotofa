import type { MetadataRoute } from "next";
import { getNews } from "@/lib/api";
import { SITE_URL } from "@/lib/seo";
import { COMPANIES } from "@/lib/companies";

type Entry = MetadataRoute.Sitemap[number];

// No `lastModified` on static pages: stamping them with "now" on every request
// tells search engines everything changed constantly, so they learn to ignore
// the date. Articles carry their real publish date instead.
const STATIC_ROUTES: Array<[path: string, changeFrequency: Entry["changeFrequency"], priority: number]> = [
  ["", "weekly", 1.0],
  ["/about", "monthly", 0.9],
  ["/businesses", "monthly", 0.9],
  ...COMPANIES.map((c): [string, Entry["changeFrequency"], number] => [c.route, "monthly", 0.9]),
  ["/careers", "weekly", 0.8],
  ["/news", "weekly", 0.8],
  ["/contact", "yearly", 0.7],
  ["/strategy", "yearly", 0.6],
  ["/csr", "monthly", 0.6],
  ["/faq", "yearly", 0.5],
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = STATIC_ROUTES.map(([path, changeFrequency, priority]) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  }));

  // Only real articles from the news backend. The demo articles shown when the
  // backend is offline are noindex and stay out of the sitemap.
  let articles: MetadataRoute.Sitemap = [];
  try {
    const news = await getNews();
    articles = news
      .filter((a) => a.slug)
      .map((a) => ({
        url: `${SITE_URL}/news/${a.slug}`,
        ...(a.published_at ? { lastModified: new Date(a.published_at) } : {}),
        changeFrequency: "yearly" as const,
        priority: 0.6,
      }));
  } catch {
    /* backend unreachable: publish the static pages only */
  }

  return [...pages, ...articles];
}
