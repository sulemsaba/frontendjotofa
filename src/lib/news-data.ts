// Server-only news loader shared by /news, /news/[slug] and the home page
// news section, so every surface shows the same stories and links.

import { cache } from "react";
import { getNews, type PublicNewsArticle } from "./api";
import { FALLBACK_ARTICLES, mapArticle, type RawArticle } from "./news-constants";

export interface NewsData {
  articles: RawArticle[];
  raw: PublicNewsArticle[];
  /** True when the backend is unreachable or empty and demo articles are shown. */
  isFallback: boolean;
}

// A slow backend should not hold up the page: after this, show the demo set.
const BACKEND_TIMEOUT_MS = 5000;

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("News backend timed out")), ms);
    promise.then(
      (value) => { clearTimeout(timer); resolve(value); },
      (error) => { clearTimeout(timer); reject(error); },
    );
  });
}

// One backend call per request, shared by generateMetadata and the page.
export const loadNews = cache(async (): Promise<NewsData> => {
  try {
    const raw = await withTimeout(getNews(), BACKEND_TIMEOUT_MS);
    if (raw.length > 0) return { articles: raw.map(mapArticle), raw, isFallback: false };
  } catch { /* backend unreachable: fall through to the demo articles */ }
  return { articles: FALLBACK_ARTICLES, raw: [], isFallback: true };
});
