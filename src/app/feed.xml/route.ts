import { getNews } from "@/lib/api";
import { SITE_URL } from "@/lib/seo";

/** Escape text for XML element content and attributes. */
function xml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  try {
    const articles = await getNews();

    const items = articles
      .filter((a) => a.title && a.slug)
      .slice(0, 50) // Limit to last 50 articles for feed size
      .map((article) => {
        const link = `${SITE_URL}/news/${encodeURIComponent(article.slug)}`;
        const pubDate = article.published_at
          ? `\n      <pubDate>${new Date(article.published_at).toUTCString()}</pubDate>`
          : "";
        const category = article.category
          ? `\n      <category>${xml(article.category)}</category>`
          : "";

        // RSS <author> must be an email address; dc:creator carries a name.
        return `    <item>
      <title>${xml(article.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${xml(article.excerpt || article.title)}</description>${pubDate}
      <dc:creator>${xml(article.author || "JOTOFA GROUP")}</dc:creator>${category}
    </item>`;
      })
      .join("\n");

    const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>JOTOFA GROUP - News &amp; Insights</title>
    <link>${SITE_URL}/news</link>
    <description>Latest news, announcements, and insights from JOTOFA GROUP and its subsidiaries across Tanzania and East Africa.</description>
    <language>en-tz</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
    <generator>JOTOFA GROUP Website</generator>
    <webMaster>info@jotofagroup.co.tz (JOTOFA GROUP)</webMaster>
${items}
  </channel>
</rss>`;

    return new Response(body, {
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    });
  } catch {
    return new Response(
      `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>JOTOFA GROUP - News</title><link>${SITE_URL}/news</link><description>Temporarily unavailable</description></channel></rss>`,
      {
        status: 503,
        headers: {
          "Content-Type": "application/rss+xml; charset=utf-8",
          "Retry-After": "3600",
        },
      }
    );
  }
}
