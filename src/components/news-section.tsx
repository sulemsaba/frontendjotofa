import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageLink } from "@/lib/page-context";
import { loadNews } from "@/lib/news-data";
import { isRemoteImage, type RawArticle } from "@/lib/news-constants";

/* Home-page news teaser. A server component: it reads the same stories as
   /news (backend, or the demo set while it is offline) and links each one to
   its own article page. */

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy dark:focus-visible:ring-jotofa-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function Story({ article }: { article: RawArticle }) {
  return (
    <li className="group relative flex gap-4 md:flex-col">
      <div className="relative w-28 h-20 shrink-0 md:w-full md:h-auto md:aspect-[3/2] overflow-hidden rounded-xl bg-muted">
        <Image
          src={article.image}
          alt=""
          fill
          unoptimized={isRemoteImage(article.image)}
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 33vw, 112px"
          className="object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{article.category}</span>
          {article.date && (
            <>
              <span aria-hidden className="mx-2">&middot;</span>
              <time dateTime={article.publishedAt ?? undefined}>{article.date}</time>
            </>
          )}
        </p>
        <h3 className="mt-2 text-base sm:text-lg font-semibold leading-snug text-foreground text-balance">
          <Link
            href={`/news/${article.slug}`}
            className="decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-jotofa-navy dark:focus-visible:after:ring-jotofa-accent"
          >
            {article.title}
          </Link>
        </h3>
        {article.excerpt && (
          <p className="mt-2 hidden md:line-clamp-3 text-sm text-muted-foreground leading-relaxed">
            {article.excerpt}
          </p>
        )}
      </div>
    </li>
  );
}

export async function NewsSection() {
  const { articles } = await loadNews();
  const latest = articles.slice(0, 3);
  if (latest.length === 0) return null;

  return (
    <section aria-labelledby="home-news" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 sm:mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="home-news" className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              News &amp; Insights
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Stay informed about our group&apos;s latest developments and community impact.
            </p>
          </div>
          <PageLink
            page="news"
            className={`inline-flex shrink-0 items-center gap-2 self-start sm:self-auto min-h-[44px] px-5 rounded-full border border-foreground/20 text-sm font-semibold text-foreground hover:border-foreground/50 transition-colors ${FOCUS_RING}`}
          >
            View all news
            <ArrowRight className="w-4 h-4" aria-hidden />
          </PageLink>
        </div>

        <ul className="grid gap-6 md:grid-cols-3 md:gap-8">
          {latest.map((article) => (
            <Story key={article.slug} article={article} />
          ))}
        </ul>
      </div>
    </section>
  );
}
