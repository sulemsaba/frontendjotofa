import Link from "next/link";

export default function NewsArticleNotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-background px-4 pt-14 sm:pt-16">
      <div className="text-center max-w-md">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">Article not found</h1>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          The article you are looking for does not exist or has been removed.
          Please browse our latest news and insights.
        </p>
        <Link
          href="/news"
          className="inline-flex items-center min-h-[44px] px-6 rounded-full bg-jotofa-navy text-white font-semibold text-sm hover:bg-jotofa-navy-deep dark:bg-white dark:text-jotofa-navy dark:hover:bg-white/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy dark:focus-visible:ring-jotofa-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Back to News
        </Link>
      </div>
    </div>
  );
}
