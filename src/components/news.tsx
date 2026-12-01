"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageLink } from "@/lib/page-context";
import { filtersFor, isRemoteImage, type RawArticle } from "@/lib/news-constants";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy dark:focus-visible:ring-jotofa-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

// The title link stretches over its whole story block, so the block is one
// click target while the link's accessible name stays just the headline.
const STRETCHED_LINK =
  "after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-jotofa-navy dark:focus-visible:after:ring-jotofa-accent";

function ArticleMeta({ article }: { article: RawArticle }) {
  return (
    <p className="text-sm text-muted-foreground">
      <span className="font-semibold text-foreground">{article.category}</span>
      {article.date && (
        <>
          <span aria-hidden className="mx-2">&middot;</span>
          <time dateTime={article.publishedAt ?? undefined}>{article.date}</time>
        </>
      )}
      {article.readTime && (
        <>
          <span aria-hidden className="mx-2">&middot;</span>
          {article.readTime}
        </>
      )}
    </p>
  );
}

function StoryRow({ article }: { article: RawArticle }) {
  return (
    <li className="group relative flex gap-4 sm:gap-8 py-6 sm:py-8">
      <div className="relative w-28 h-20 sm:w-56 sm:h-36 lg:w-72 lg:h-44 shrink-0 overflow-hidden rounded-xl bg-muted">
        <Image
          src={article.image}
          alt=""
          fill
          unoptimized={isRemoteImage(article.image)}
          sizes="(min-width: 1024px) 288px, (min-width: 640px) 224px, 112px"
          className="object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="min-w-0 flex-1 sm:py-1">
        <ArticleMeta article={article} />
        <h3 className="mt-2 text-base sm:text-xl font-semibold leading-snug text-foreground text-balance">
          <Link
            href={`/news/${article.slug}`}
            className={`decoration-2 underline-offset-4 group-hover:underline ${STRETCHED_LINK}`}
          >
            {article.title}
          </Link>
        </h3>
        {article.excerpt && (
          <p className="mt-2 hidden sm:line-clamp-3 max-w-[65ch] text-muted-foreground leading-relaxed">
            {article.excerpt}
          </p>
        )}
      </div>
    </li>
  );
}

export function News({ articles }: { articles: RawArticle[] }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const filters = useMemo(() => filtersFor(articles), [articles]);

  const [featured, ...rest] = articles;
  // "All" lists everything after the featured story; a category lists every
  // story in it, the featured one included, so the filter result is complete.
  const listed = activeCategory === "all" ? rest : articles.filter((a) => a.categoryKey === activeCategory);
  const activeLabel = filters.find((f) => f.key === activeCategory)?.label ?? "All";

  return (
    <div className="bg-background">
      <header className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-8 sm:pb-10">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
          News &amp; Insights
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          Latest updates, industry insights, and stories from JOTOFA GROUP.
        </p>
      </header>

      {!featured ? (
        <p className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 text-muted-foreground">
          No stories have been published yet.
        </p>
      ) : (
        <>
          {/* Featured: the most recent story */}
          <section aria-label="Featured story" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <article className="group relative grid md:grid-cols-2 overflow-hidden rounded-2xl border border-border bg-card">
              <div className="relative aspect-[3/2] md:aspect-auto md:min-h-[420px] overflow-hidden bg-muted">
                <Image
                  src={featured.image}
                  alt=""
                  fill
                  priority
                  unoptimized={isRemoteImage(featured.image)}
                  sizes="(min-width: 1280px) 640px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-10">
                <ArticleMeta article={featured} />
                <h2 className="mt-3 text-2xl sm:text-3xl font-bold leading-snug tracking-tight text-foreground text-balance">
                  <Link
                    href={`/news/${featured.slug}`}
                    className={`decoration-2 underline-offset-4 group-hover:underline ${STRETCHED_LINK}`}
                  >
                    {featured.title}
                  </Link>
                </h2>
                {featured.excerpt && (
                  <p className="mt-4 max-w-[60ch] text-muted-foreground leading-relaxed">{featured.excerpt}</p>
                )}
                <span aria-hidden className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                  Read the story
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </span>
              </div>
            </article>
          </section>

          {/* Every other story, filterable by category */}
          {(rest.length > 0 || activeCategory !== "all") && (
            <section aria-labelledby="latest-stories" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-border pb-5">
                <h2 id="latest-stories" className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  Latest stories
                </h2>
                {filters.length > 2 && (
                  <div
                    role="group"
                    aria-label="Filter stories by category"
                    className="-mx-4 px-4 py-1 sm:mx-0 sm:px-1 flex gap-2 overflow-x-auto sm:flex-wrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {filters.map((f) => {
                      const active = activeCategory === f.key;
                      return (
                        <button
                          key={f.key}
                          type="button"
                          onClick={() => setActiveCategory(f.key)}
                          aria-pressed={active}
                          className={`shrink-0 min-h-[44px] px-4 rounded-full border text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${FOCUS_RING} ${
                            active
                              ? "bg-jotofa-navy border-jotofa-navy text-white dark:bg-white dark:border-white dark:text-jotofa-navy"
                              : "border-foreground/15 text-muted-foreground hover:text-foreground hover:border-foreground/40"
                          }`}
                        >
                          {f.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <p className="sr-only" aria-live="polite">
                {activeCategory === "all"
                  ? `Showing all stories`
                  : `Showing ${listed.length} ${listed.length === 1 ? "story" : "stories"} in ${activeLabel}`}
              </p>

              {listed.length === 0 ? (
                <p className="py-16 text-center text-muted-foreground">No articles in this category yet.</p>
              ) : (
                <ul className="divide-y divide-border">
                  {listed.map((article) => (
                    <StoryRow key={article.slug} article={article} />
                  ))}
                </ul>
              )}
            </section>
          )}
        </>
      )}

      {/* Media enquiries: a real route to the team, not a newsletter we do not send */}
      <section aria-labelledby="media-enquiries" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16 sm:pb-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-t border-border pt-10 sm:pt-12">
          <div>
            <h2 id="media-enquiries" className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Media enquiries
            </h2>
            <p className="mt-2 max-w-xl text-muted-foreground leading-relaxed">
              For statements, interviews or information about JOTOFA GROUP and its subsidiaries, contact our team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PageLink
              page="contact"
              className={`inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-jotofa-navy text-white font-semibold text-sm hover:bg-jotofa-navy-deep dark:bg-white dark:text-jotofa-navy dark:hover:bg-white/90 transition-colors ${FOCUS_RING}`}
            >
              Contact us
              <ArrowRight className="w-4 h-4" aria-hidden />
            </PageLink>
            <a
              href="mailto:info@jotofagroup.co.tz"
              className={`inline-flex items-center min-h-[44px] px-6 rounded-full border border-foreground/20 text-foreground font-medium text-sm hover:border-foreground/50 transition-colors ${FOCUS_RING}`}
            >
              info@jotofagroup.co.tz
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
