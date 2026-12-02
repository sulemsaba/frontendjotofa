import type { Metadata, Viewport } from "next";
import dynamic from "next/dynamic";
import localFont from "next/font/local";
import "@/app/globals.css";
import { ThemeProvider } from "next-themes";
import { Analytics } from "@vercel/analytics/next";
import { PageProvider } from "@/lib/page-context";
import { RouteProgress } from "@/components/route-progress";
import { ClickTracking } from "@/components/click-tracking";
import { CompanyNavTransition } from "@/components/company-nav-transition";
import { JsonLd } from "@/components/json-ld";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  LEGAL_NAME,
  RSS_ALTERNATE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

// Non-critical chrome: only matters after a scroll (floating actions) or when a
// toast fires. Code-split so their JS is deferred off the critical path.
const FloatingActions = dynamic(() =>
  import("@/components/floating-actions").then((m) => m.FloatingActions)
);
const Toaster = dynamic(() =>
  import("@/components/ui/sonner").then((m) => m.Toaster)
);

// Open Sans is the JOTOFA brand web font (guide p.18: "Open Sans should be
// used for web and digital applications"). Self-hosted variable font, used for
// both body and headings.
const openSans = localFont({
  src: "../../public/fonts/OpenSans-Variable.woff2",
  variable: "--font-open-sans",
  display: "swap",
  weight: "300 800",
});

// Site-wide defaults. Each page sets its own title, description, canonical and
// share card through `pageMetadata()` (src/lib/seo.ts). No canonical here on
// purpose: a root canonical of "/" is inherited by any page that forgets its
// own and tells Google that page is a duplicate of the homepage.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  publisher: LEGAL_NAME,
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  alternates: {
    types: RSS_ALTERNATE,
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    type: "website",
    siteName: SITE_NAME,
    locale: "en_TZ",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: DEFAULT_OG_IMAGE.url, alt: DEFAULT_OG_IMAGE.alt }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// iPhone notch / safe-area support + theme color for browser chrome
export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#003B64" },
    { media: "(prefers-color-scheme: dark)", color: "#00253F" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={openSans.variable} suppressHydrationWarning>
      <body
        className="antialiased bg-background text-foreground"
      >
        {/* Skip-to-content link - first focusable element for keyboard users (WCAG 2.4.1) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-jotofa-navy focus:text-white focus:shadow-lg focus:outline-none"
        >
          Skip to content
        </a>

        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <PageProvider>
            <RouteProgress />
            {/* Site-wide behaviour, no markup: click tracking (src/lib/track.ts)
                and the view transition into company pages. */}
            <ClickTracking />
            <CompanyNavTransition />
            {/* JSON-LD structured data - Organization, WebSite, BreadcrumbList */}
            <JsonLd />
            <Navbar />
            {/* overflow-x-clip: contains stray horizontal overflow (e.g. the
                off-screen start position of scroll-reveal slide-ins) so pages
                never gain an accidental horizontal scroll / zoomed-out feel on
                mobile. `clip` (not `hidden`) does NOT create a scroll container,
                so position:sticky pinning and nested carousels still work. */}
            <main id="main-content" className="flex-1 overflow-x-clip">
              {children}
            </main>
            <Footer />
            <Toaster />
            <FloatingActions />
          </PageProvider>
        </ThemeProvider>

        {/* Vercel Web Analytics: page views on every plan; the custom events
            sent by track() need a plan that includes custom events. */}
        <Analytics />

        {/* Noscript fallback for users with JS disabled */}
        <noscript>
          <div className="p-8 text-center text-jotofa-navy" style={{ fontFamily: "system-ui, sans-serif" }}>
            {/* Not an <h1>: HTML parsers count <noscript> headings, which gave
                every page a duplicate "JOTOFA GROUP" h1. */}
            <p className="text-2xl mb-2 font-bold">
              JOTOFA GROUP
            </p>
            <p>
              This website requires JavaScript to run. Please enable JavaScript
              or contact us at{" "}
              <a href="mailto:info@jotofagroup.co.tz">info@jotofagroup.co.tz</a>{" "}
              or call <a href="tel:+255773383800">0773 383 800</a>.
            </p>
          </div>
        </noscript>
      </body>
    </html>
  );
}
