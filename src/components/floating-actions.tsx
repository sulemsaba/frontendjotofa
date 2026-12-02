"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { WhatsAppButton } from "./whatsapp-button";

/* Floating actions, bottom-right, stacked in one narrow column so they cover as
   little content as possible. z-30 keeps them under the header (z-50) and the
   mobile menu drawer (z-40). Back-to-top only shows from md up: on phones the
   browser's own scroll-to-top gesture covers it and the button would sit over
   body copy. */
export function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > window.innerHeight);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div data-floating-actions className="fixed bottom-4 right-4 z-30 flex flex-col items-center gap-3 md:bottom-6 md:right-6">
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="hidden md:flex items-center justify-center w-11 h-11 rounded-full
              border border-jotofa-navy/15 bg-white text-jotofa-navy
              shadow-[0_4px_12px_-4px_rgba(0,30,60,0.25)]
              hover:border-jotofa-navy/40
              dark:border-white/20 dark:bg-jotofa-navy-deep dark:text-white dark:hover:border-white/50
              transition-colors cursor-pointer
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy dark:focus-visible:ring-jotofa-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ArrowUp aria-hidden className="w-5 h-5" strokeWidth={2} />
          </motion.button>
        )}
      </AnimatePresence>

      <WhatsAppButton />
    </div>
  );
}
