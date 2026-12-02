import type { Metadata } from "next";

/* ──────────────────────────────────────────────────────────────────────────
   Single source of truth for SEO.

   Next.js merges metadata SHALLOWLY: a page that sets `openGraph` replaces the
   root layout's whole `openGraph` object (losing siteName, url, images...), and
   a page that sets no `alternates` inherits the root canonical. So every page
   builds its full metadata through `pageMetadata()` instead of hand-writing
   partial objects.
   ────────────────────────────────────────────────────────────────────────── */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://jotofagroup.co.tz"
).replace(/\/+$/, "");

export const SITE_NAME = "JOTOFA GROUP";

/** Registered company name, for legal and formal mentions. */
export const LEGAL_NAME = "JOTOFA GROUP LIMITED";

export const DEFAULT_TITLE = "JOTOFA GROUP | ICT, Cleaning, Staffing & Food Retail";

export const DEFAULT_DESCRIPTION =
  "JOTOFA GROUP is a Tanzanian holding company in ICT and telecom, professional cleaning, staffing and food retail, run through four specialised subsidiaries.";

export interface SeoImage {
  url: string;
  width?: number;
  height?: number;
  alt: string;
}

/** Branded 1200x630 share card (logo on JOTOFA navy). */
export const DEFAULT_OG_IMAGE: SeoImage = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "JOTOFA GROUP - Delivering Excellence Across Industries",
};

export const RSS_ALTERNATE = {
  "application/rss+xml": [{ url: "/feed.xml", title: "JOTOFA GROUP News" }],
};

interface PageSeo {
  /** Short page title; the root layout template appends " | JOTOFA GROUP". */
  title: string;
  /** 120-160 characters, written for the search result snippet. */
  description: string;
  /** Path of the page, e.g. "/about". Used for canonical and og:url. */
  path: string;
  /** Title for social cards when it should differ from `title`. */
  socialTitle?: string;
  image?: SeoImage;
  type?: "website" | "article";
  publishedTime?: string;
  authors?: string[];
  /** Keep the page out of search results (e.g. demo/placeholder content). */
  noindex?: boolean;
}

export function pageMetadata({
  title,
  description,
  path,
  socialTitle,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  publishedTime,
  authors,
  noindex,
}: PageSeo): Metadata {
  const shareTitle = socialTitle ?? `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: path, types: RSS_ALTERNATE },
    openGraph: {
      type,
      siteName: SITE_NAME,
      locale: "en_TZ",
      url: path,
      title: shareTitle,
      description,
      images: [image],
      ...(type === "article" ? { publishedTime, authors } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Absolute URL for a site path or an already-absolute URL. */
export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}
