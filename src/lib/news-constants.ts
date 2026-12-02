// Shared news shapes, category mapping, formatting helpers and demo articles.
// Used by: lib/news-data.ts (server loader), components/news.tsx,
// components/news-detail.tsx, components/news-section.tsx.
// Client-safe: nothing here touches the network.

import { resolveImageUrl } from "./api";
import { COMPANIES } from "./companies";

// --- Categories ---

export interface NewsCategory {
  key: string;
  label: string;
}

/** Ordered list for the /news filter. Only categories that have stories are shown. */
export const FILTER_CATEGORIES: NewsCategory[] = [
  { key: "group", label: "Group Update" },
  ...COMPANIES.map((c) => ({ key: c.slug, label: c.name })),
  { key: "csr", label: "CSR" },
  { key: "innovation", label: "Innovation" },
];

const byKey = (key: string) => FILTER_CATEGORIES.find((c) => c.key === key)!;

/** Backend category names (free text) mapped to a filter category, matched case-insensitively. */
const CATEGORY_ALIASES: Record<string, NewsCategory> = {
  "company news": byKey("group"),
  "group update": byKey("group"),
  "group": byKey("group"),
  "partnerships": { key: "group", label: "Partnerships" },
  "utec solutions": byKey("utec"),
  "utec": byKey("utec"),
  "technology": byKey("utec"),
  "cleaning & maids": byKey("cleaning"),
  "cleaning and maids": byKey("cleaning"),
  "cleaning": byKey("cleaning"),
  "staffing & labour": byKey("staffing"),
  "staffing and labour": byKey("staffing"),
  "staffing": byKey("staffing"),
  "jotofa foodbank": byKey("foodbank"),
  "foodbank": byKey("foodbank"),
  "food bank": byKey("foodbank"),
  "mangiplus": byKey("foodbank"),
  "mangi plus": byKey("foodbank"),
  "csr": byKey("csr"),
  "innovation": byKey("innovation"),
};

export function categoryFor(name: string | null | undefined): NewsCategory {
  const clean = (name || "").trim();
  if (!clean) return byKey("group");
  const known = CATEGORY_ALIASES[clean.toLowerCase()];
  if (known) return known;
  const key = clean.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "group";
  return { key, label: clean };
}

/** Filter chips for a set of articles: "All", then each category that has at least one story. */
export function filtersFor(articles: RawArticle[]): NewsCategory[] {
  const present = new Map<string, string>();
  for (const a of articles) if (!present.has(a.categoryKey)) present.set(a.categoryKey, a.category);
  const ordered = FILTER_CATEGORIES.filter((c) => present.has(c.key));
  const extra = [...present.entries()]
    .filter(([key]) => !FILTER_CATEGORIES.some((c) => c.key === key))
    .map(([key, label]) => ({ key, label }));
  return [{ key: "all", label: "All" }, ...ordered, ...extra];
}

// --- Article shape used by the UI ---

export interface RawArticle {
  id: string;
  slug: string;
  category: string;
  categoryKey: string;
  title: string;
  excerpt: string;
  /** Full body from the news backend. Empty for demo articles. */
  content: string;
  author: string;
  /** Human-readable date, e.g. "20 January 2026". */
  date: string;
  /** ISO date for <time dateTime>, or null when unknown. */
  publishedAt: string | null;
  /** e.g. "3 min read"; empty when there is no body text. */
  readTime: string;
  image: string;
}

export function computeReadTime(content: string): string {
  const text = content.trim();
  if (!text) return "";
  const words = text.split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

export function formatDate(isoString: string | null | undefined): string {
  if (!isoString) return "";
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export function mapArticle(api: {
  id: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  content: string;
  image?: string | null;
  author?: string;
  category?: string | null;
  published_at?: string | null;
}): RawArticle {
  const cat = categoryFor(api.category);
  const content = stripHtml(api.content || "");
  return {
    id: api.id,
    slug: api.slug,
    category: cat.label,
    categoryKey: cat.key,
    title: api.title,
    excerpt: api.excerpt || "",
    content,
    author: api.author || "JOTOFA GROUP",
    date: formatDate(api.published_at),
    publishedAt: api.published_at ?? null,
    readTime: computeReadTime(content),
    image: resolveImageUrl(api.image),
  };
}

/** Plain text for the article body: tags removed, block ends kept as paragraph breaks. */
function stripHtml(text: string): string {
  if (!/<\/?[a-z][^>]*>/i.test(text)) return text;
  return text
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|h[1-6]|li|blockquote)>/gi, "\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Split body text into paragraphs on blank lines. */
export function toParagraphs(content: string): string[] {
  return content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** Remote (backend-hosted) images skip the Next optimizer, whose host allow-list does not cover the API. */
export function isRemoteImage(src: string): boolean {
  return /^https?:\/\//i.test(src);
}

// --- Demo articles, shown only while the news backend is offline or empty ---
// They carry no body text, are marked noindex, and state only what the rest of
// the site already says about the group and its subsidiaries.

function demo(a: Omit<RawArticle, "content" | "readTime" | "category" | "date"> & { publishedAt: string }): RawArticle {
  const cat = byKey(a.categoryKey);
  return { ...a, category: cat.label, content: "", readTime: "", date: formatDate(a.publishedAt) };
}

export const FALLBACK_ARTICLES: RawArticle[] = [
  demo({
    id: "f-2",
    slug: "utec-radios-security-ict-solar",
    categoryKey: "utec",
    title: "UTEC Solutions: Two-Way Radios, Security Systems, ICT and Solar",
    excerpt:
      "UTEC Solutions supplies two-way radios, sells and installs security systems, and delivers general ICT and solar solutions for organisations in Tanzania.",
    author: "UTEC Solutions",
    publishedAt: "2026-02-28",
    image: "/images/showcase/utec-installations.jpg",
  }),
  demo({
    id: "f-3",
    slug: "csr-tree-planting-2026",
    categoryKey: "csr",
    title: "Tree Planting and Reforestation Drives",
    excerpt:
      "Tree planting and reforestation drives are part of JOTOFA GROUP's environmental programme, alongside sustainable waste management and greener day-to-day operations.",
    author: "JOTOFA GROUP",
    publishedAt: "2026-01-20",
    image: "/images/jotofa-hero-1.jpeg",
  }),
  demo({
    id: "f-7",
    slug: "cleaning-specialized-sanitization",
    categoryKey: "cleaning",
    title: "Specialized Sanitization for Healthcare and Food-Service Environments",
    excerpt:
      "Alongside commercial, residential and industrial cleaning, Cleaning & Maids provides hospital-grade sanitization and disinfection for healthcare and food-service environments.",
    author: "Cleaning & Maids",
    publishedAt: "2025-08-03",
    image: "/images/showcase/cleaning-commercial.jpg",
  }),
  demo({
    id: "f-9",
    slug: "csr-digital-literacy",
    categoryKey: "csr",
    title: "Digital Literacy Workshops in Rural Areas",
    excerpt:
      "As part of its education work, JOTOFA GROUP supports digital literacy workshops in rural areas and partnerships with local schools and universities.",
    author: "JOTOFA GROUP",
    publishedAt: "2025-06-05",
    image: "/images/news/team-office.jpg",
  }),
  demo({
    id: "f-10",
    slug: "staffing-skilled-labour-supply",
    categoryKey: "staffing",
    title: "Skilled and Semi-Skilled Labour for Industries Across Tanzania",
    excerpt:
      "Staffing & Labour supplies skilled and semi-skilled workers and handles recruitment and workforce management for clients across Tanzania.",
    author: "Staffing & Labour",
    publishedAt: "2025-05-22",
    image: "/images/showcase/staffing-recruitment.jpg",
  }),
  demo({
    id: "f-11",
    slug: "jotofa-group-four-subsidiaries",
    categoryKey: "group",
    title: "JOTOFA GROUP: Four Subsidiaries, One Group",
    excerpt:
      "Founded in 2015, JOTOFA GROUP brings together UTEC Solutions, Cleaning & Maids, Staffing & Labour and JOTOFA FoodBank, with more than 500 employees and over 10,000 clients served in Tanzania.",
    author: "JOTOFA GROUP",
    publishedAt: "2025-03-01",
    image: "/images/news/office-reception.jpg",
  }),
];
