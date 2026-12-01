import { cache } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { NewsDetailClient } from "./client";
import { getNews, type PublicNewsArticle } from "@/lib/api";
import { FALLBACK_ARTICLES, mapArticle, type RawArticle } from "@/lib/news-constants";
import { absoluteUrl, pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import { StructuredData } from "@/components/structured-data";

interface Props { params: Promise<{ slug: string }> }

interface NewsData {
  articles: RawArticle[];
  raw: PublicNewsArticle[];
  /** True when the backend is unreachable or empty and demo articles are shown. */
  isFallback: boolean;
}

// One backend call per request, shared by generateMetadata and the page.
const loadNews = cache(async (): Promise<NewsData> => {
  try {
    const raw = await getNews();
    if (raw.length > 0) return { articles: raw.map(mapArticle), raw, isFallback: false };
  } catch { /* backend unreachable: fall through to the demo articles */ }
  return { articles: FALLBACK_ARTICLES, raw: [], isFallback: true };
});

function snippet(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 3).replace(/\s+\S*$/, "")}...`;
}

const ORG_AUTHOR = /jotofa|utec|cleaning|staffing/i;

// ─── Dynamic metadata per article ───
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { articles, raw, isFallback } = await loadNews();
  const article = articles.find((a) => a.slug === slug);
  if (!article) {
    return { title: "Article Not Found", robots: { index: false, follow: true } };
  }

  const source = raw.find((a) => a.slug === slug);
  return pageMetadata({
    title: article.title,
    description: snippet(article.excerpt || article.title),
    path: `/news/${article.slug}`,
    type: "article",
    publishedTime: source?.published_at ?? undefined,
    authors: [article.author],
    image: { url: article.image, alt: article.title },
    // Demo articles shown while the news backend is offline have no body text
    // and are not real announcements: keep them out of search results.
    noindex: isFallback,
  });
}

// ─── Server-rendered page ───
export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const { articles, raw, isFallback } = await loadNews();

  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const relatedArticles = articles.filter((a) => a.slug !== slug).slice(0, 3);
  const source = raw.find((a) => a.slug === slug);
  const url = `${SITE_URL}/news/${article.slug}`;

  return (
    <div className="flex-1 pt-14 sm:pt-16">
      {!isFallback && (
        <>
          <StructuredData
            data={{
              "@context": "https://schema.org",
              "@type": "NewsArticle",
              headline: article.title.slice(0, 110),
              description: snippet(article.excerpt || article.title),
              image: [absoluteUrl(article.image)],
              ...(source?.published_at ? { datePublished: source.published_at } : {}),
              author: {
                "@type": ORG_AUTHOR.test(article.author) ? "Organization" : "Person",
                name: article.author,
              },
              publisher: {
                "@type": "Organization",
                "@id": `${SITE_URL}/#organization`,
                name: SITE_NAME,
                logo: { "@type": "ImageObject", url: absoluteUrl("/icon-512.png") },
              },
              mainEntityOfPage: url,
            }}
          />
          <StructuredData
            data={{
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: "News & Insights", item: `${SITE_URL}/news` },
                { "@type": "ListItem", position: 3, name: article.title, item: url },
              ],
            }}
          />
        </>
      )}
      <NewsDetailClient article={article} relatedArticles={relatedArticles} />
    </div>
  );
}
