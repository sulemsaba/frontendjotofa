"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Link as LinkIcon, Linkedin, Mail, MessageCircle, Phone } from "lucide-react";
import { PageLink } from "@/lib/page-context";
import { isRemoteImage, toParagraphs, type RawArticle } from "@/lib/news-constants";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy dark:focus-visible:ring-jotofa-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const STRETCHED_LINK =
  "after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-jotofa-navy dark:focus-visible:after:ring-jotofa-accent";

const SHARE_BUTTON = `inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-foreground/15 text-sm font-medium text-foreground hover:border-foreground/40 transition-colors cursor-pointer ${FOCUS_RING}`;

interface NewsDetailProps {
  article: RawArticle;
  relatedArticles: RawArticle[];
  /** Canonical URL to share. Omitted for demo articles, which are not real announcements. */
  shareUrl?: string;
}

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

function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Clipboard blocked: the other share options still work. */
    }
  }, [url]);

  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  return (
    <div className="mt-12 border-t border-border pt-6">
      <h2 className="text-base font-semibold text-foreground">Share this story</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer" className={SHARE_BUTTON}>
          <Linkedin className="w-4 h-4" aria-hidden />
          LinkedIn
        </a>
        <a href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noopener noreferrer" className={SHARE_BUTTON}>
          <MessageCircle className="w-4 h-4" aria-hidden />
          WhatsApp
        </a>
        <a href={`mailto:?subject=${t}&body=${u}`} className={SHARE_BUTTON}>
          <Mail className="w-4 h-4" aria-hidden />
          Email
        </a>
        <button type="button" onClick={copy} className={SHARE_BUTTON}>
          {copied ? <Check className="w-4 h-4" aria-hidden /> : <LinkIcon className="w-4 h-4" aria-hidden />}
          {copied ? "Link copied" : "Copy link"}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">{copied ? "Link copied to clipboard" : ""}</p>
    </div>
  );
}

export function NewsDetail({ article, relatedArticles, shareUrl }: NewsDetailProps) {
  // Only real content: the backend body when there is one. Demo articles have
  // no body, so they show the excerpt alone.
  const paragraphs = toParagraphs(article.content);

  return (
    <div className="bg-background">
      <article className="pb-16 sm:pb-20">
        <header className="mx-auto max-w-3xl px-4 sm:px-6 pt-8 sm:pt-12">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
              <li>
                <PageLink page="home" className={`rounded-sm hover:text-foreground hover:underline underline-offset-4 ${FOCUS_RING}`}>
                  Home
                </PageLink>
              </li>
              <li aria-hidden>
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li>
                <PageLink page="news" className={`rounded-sm hover:text-foreground hover:underline underline-offset-4 ${FOCUS_RING}`}>
                  News &amp; Insights
                </PageLink>
              </li>
            </ol>
          </nav>

          <ArticleMeta article={article} />
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-foreground text-balance">
            {article.title}
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            By <span className="font-medium text-foreground">{article.author}</span>
          </p>
        </header>

        <div className="mx-auto max-w-5xl px-4 sm:px-6 mt-8 sm:mt-10">
          <div className="relative aspect-[3/2] sm:aspect-[16/9] overflow-hidden rounded-2xl bg-muted">
            <Image
              src={article.image}
              alt=""
              fill
              priority
              unoptimized={isRemoteImage(article.image)}
              sizes="(min-width: 1024px) 976px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 sm:px-6 mt-8 sm:mt-12">
          <div className="max-w-[68ch] space-y-6 text-base sm:text-lg leading-relaxed text-foreground/85">
            {article.excerpt && (
              <p className="text-lg sm:text-xl leading-relaxed font-medium text-foreground">{article.excerpt}</p>
            )}
            {paragraphs.map((paragraph, i) => (
              <p key={i} className="whitespace-pre-line">{paragraph}</p>
            ))}
          </div>

          {shareUrl && <ShareLinks url={shareUrl} title={article.title} />}
        </div>
      </article>

      {relatedArticles.length > 0 && (
        <section aria-labelledby="more-stories" className="border-t border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 id="more-stories" className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                More stories
              </h2>
              <PageLink
                page="news"
                className={`inline-flex items-center gap-1.5 rounded-full text-sm font-semibold text-foreground hover:underline underline-offset-4 ${FOCUS_RING}`}
              >
                All news
                <ArrowRight className="w-4 h-4" aria-hidden />
              </PageLink>
            </div>
            <ul className="grid gap-6 md:grid-cols-3 md:gap-8">
              {relatedArticles.map((related) => (
                <li key={related.slug} className="group relative flex gap-4 md:flex-col">
                  <div className="relative w-28 h-20 shrink-0 md:w-full md:h-auto md:aspect-[3/2] overflow-hidden rounded-xl bg-muted">
                    <Image
                      src={related.image}
                      alt=""
                      fill
                      unoptimized={isRemoteImage(related.image)}
                      sizes="(min-width: 768px) 33vw, 112px"
                      className="object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <div className="min-w-0">
                    <ArticleMeta article={related} />
                    <h3 className="mt-2 text-base sm:text-lg font-semibold leading-snug text-foreground text-balance">
                      <Link
                        href={`/news/${related.slug}`}
                        className={`decoration-2 underline-offset-4 group-hover:underline ${STRETCHED_LINK}`}
                      >
                        {related.title}
                      </Link>
                    </h3>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="talk-to-us" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-t border-border pt-10 sm:pt-12">
          <div>
            <h2 id="talk-to-us" className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Prefer to talk to us directly?
            </h2>
            <p className="mt-2 max-w-xl text-muted-foreground leading-relaxed">
              Get tailored support from our team for specific inquiries or quick questions.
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
              href="tel:+255773383800"
              className={`inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full border border-foreground/20 text-foreground font-medium text-sm hover:border-foreground/50 transition-colors ${FOCUS_RING}`}
            >
              <Phone className="w-4 h-4" aria-hidden />
              Call 0773 383 800
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
