/* ──────────────────────────────────────────────────────────────────────────
   Template - wraps every route's content and remounts on each navigation.

   The page fades in over 150ms with a pure CSS animation (keyframes
   `fadeInFast` in globals.css). It used to be a framer-motion fade whose
   server HTML was `opacity:0`, so every page stayed invisible until the
   JavaScript bundle had downloaded and hydrated - a blank screen on slow
   phones. CSS runs on first paint, needs no JavaScript, and is skipped for
   users who prefer reduced motion.
   ────────────────────────────────────────────────────────────────────────── */

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-[fadeInFast_150ms_ease-out] motion-reduce:animate-none">
      {children}
    </div>
  );
}
