// Skeleton matching the single-column article layout in news-detail.tsx.
export default function NewsDetailLoading() {
  return (
    <div className="flex-1 pt-14 sm:pt-16" aria-busy="true" aria-label="Loading article">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 pt-8 sm:pt-12">
        <div className="h-4 w-40 rounded bg-muted animate-pulse mb-8" />
        <div className="h-4 w-52 rounded bg-muted animate-pulse mb-4" />
        <div className="h-9 sm:h-11 rounded bg-muted animate-pulse mb-3" />
        <div className="h-9 sm:h-11 w-3/4 rounded bg-muted animate-pulse mb-5" />
        <div className="h-4 w-32 rounded bg-muted animate-pulse" />
      </div>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 mt-8 sm:mt-10">
        <div className="aspect-[3/2] sm:aspect-[16/9] rounded-2xl bg-muted animate-pulse" />
      </div>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 mt-8 sm:mt-12 space-y-3 pb-20">
        <div className="h-5 rounded bg-muted animate-pulse" />
        <div className="h-5 rounded bg-muted animate-pulse" />
        <div className="h-5 w-5/6 rounded bg-muted animate-pulse" />
        <div className="h-5 w-2/3 rounded bg-muted animate-pulse" />
      </div>
    </div>
  );
}
