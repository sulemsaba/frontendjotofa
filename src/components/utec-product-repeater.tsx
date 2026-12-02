"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Radio } from "lucide-react";
import { storeProductsPageUrl } from "@/lib/store-config";
import { actionClass, BRAND_FOCUS } from "./subsidiary/action-link";

/* The live UTEC catalog (repeaters, mobile and portable radios), drawn in the
   UTEC theme. Category chips filter the rows; every product opens its page on
   the UTEC store. Product images sit on a white plate in both themes.

   Cards lift 2px with a soft shadow on hover or keyboard focus, the photo
   grows to 1.04 and, on devices that hover, the "Buy on store" pill slides up
   into its (always reserved) slot; touch screens always show it (cp-lift,
   cp-card in globals.css). While the catalog loads, shimmering placeholders
   with the same layout and sizes hold its place, so nothing jumps when the
   products arrive. */

interface CatalogProduct {
  id: string;
  name: string;
  code?: string;
  image: string | null;
  originPrice: number | null;
  discountPrice: number | null;
  currency: string;
  hasDiscount: boolean;
  url: string;
}

interface CatalogRow {
  key: string;
  label: string;
  blurb: string;
  products: CatalogProduct[];
}


/** Whole amounts show no decimals; TZS never shows decimals. */
function formatPrice(value: number | null, currency: string): string | null {
  if (value == null) return null;
  const digits = currency === "TZS" || Number.isInteger(value) ? 0 : 2;
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(value);
  } catch {
    return `${currency} ${value.toLocaleString("en-US")}`;
  }
}

function CatalogCard({ product }: { product: CatalogProduct }) {
  const origin = formatPrice(product.originPrice, product.currency);
  const discount = formatPrice(product.discountPrice, product.currency);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <li className="cp-reveal">
      {/* The lift layer carries the card and its shadow together; the shadow
          is a separate layer so only its opacity animates. */}
      <div className="cp-lift relative h-full">
        <span aria-hidden className="cp-lift-shadow absolute inset-0 rounded-2xl" />
        <a
          href={product.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`cp-card group relative flex flex-col h-full rounded-2xl border border-border bg-card overflow-hidden hover:border-[color:var(--brand)] transition-colors duration-150 ease-out ${BRAND_FOCUS}`}
        >
          {/* Image - white plate in both themes so dark product shots stay visible */}
          <div className="relative aspect-square bg-white overflow-hidden">
            {product.image && !imgFailed ? (
              // Plain <img>: remote store images, host not in next/image remotePatterns.
              <img
                src={product.image}
                alt=""
                loading="lazy"
                className="cp-card-img absolute inset-0 w-full h-full object-contain p-5"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <Radio aria-hidden className="w-12 h-12 text-[var(--l-page-text)]/20" />
              </div>
            )}
          </div>

          {/* Body */}
          <div className="flex flex-col flex-1 p-4">
            <h4 className="text-sm font-semibold text-foreground leading-snug line-clamp-2 mb-2 min-h-[2.5rem]">
              {product.name}
            </h4>

            <p className="mt-auto flex items-baseline gap-x-2 gap-y-0.5 flex-wrap tabular-nums">
              {product.hasDiscount && discount ? (
                <>
                  <span className="text-base font-bold text-foreground">{discount}</span>
                  <span className="text-xs text-muted-foreground line-through">
                    <span className="sr-only">Was </span>
                    {origin}
                  </span>
                </>
              ) : origin ? (
                <span className="text-base font-bold text-foreground">{origin}</span>
              ) : (
                <span className="text-sm text-muted-foreground">Price on request</span>
              )}
            </p>
            {/* The pill's slot is always there; on hover devices the pill
                waits just below it, clipped, and slides up on hover or focus. */}
            <span className="mt-3 block self-start overflow-hidden rounded-full">
              <span className="cp-card-cta inline-flex min-h-9 items-center gap-1 rounded-full bg-[var(--brand)] px-3.5 text-[13px] font-semibold text-[var(--brand-on)] group-hover:bg-[var(--brand-hover)]">
                Buy on store
                <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
              </span>
            </span>
            <span className="sr-only"> (opens the UTEC store in a new tab)</span>
          </div>
        </a>
      </div>
    </li>
  );
}

/* Placeholders that mirror the loaded catalog: the category chips (they wrap
   to two lines on phones like the real ones), then three rows of a title, a
   blurb (two lines on phones) and four cards with the card's exact box sizes. */
const CHIP_WIDTHS = [130, 107, 137, 150];

function CatalogSkeleton() {
  return (
    <div aria-hidden>
      <div className="mb-10 flex flex-wrap gap-2">
        {CHIP_WIDTHS.map((w) => (
          <span key={w} className="cp-skel block h-11 rounded-full" style={{ width: w }} />
        ))}
      </div>
      <div className="space-y-14 sm:space-y-16">
        {Array.from({ length: 3 }).map((_, row) => (
          <div key={row}>
            <div className="mb-6">
              <div className="flex h-[25px] items-center">
                <span className="cp-skel block h-5 w-40 rounded-md" />
              </div>
              <div className="mt-1 flex h-10 flex-col justify-center gap-1.5 sm:h-5">
                <span className="cp-skel block h-3.5 w-full max-w-xl rounded-md sm:w-96" />
                <span className="cp-skel block h-3.5 w-2/3 rounded-md sm:hidden" />
              </div>
            </div>
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <li key={i} className="flex flex-col rounded-2xl border border-border bg-card overflow-hidden">
                  <div className="cp-skel aspect-square" />
                  <div className="flex flex-col p-4">
                    <div className="mb-2 flex min-h-[2.5rem] flex-col justify-center gap-2">
                      <span className="cp-skel block h-3.5 w-5/6 rounded-md" />
                      <span className="cp-skel block h-3.5 w-3/5 rounded-md" />
                    </div>
                    <div className="flex h-6 items-center">
                      <span className="cp-skel block h-4 w-1/3 rounded-md" />
                    </div>
                    <span className="cp-skel mt-3 block h-9 w-28 rounded-full" />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export function UtecProductRepeater() {
  const [rows, setRows] = useState<CatalogRow[]>([]);
  const [filter, setFilter] = useState<string>("all");
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading"
  );

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        // The API route caches the upstream store call and sends Cache-Control,
        // so let the browser reuse a recent response.
        const res = await fetch("/api/utec-store/catalog");
        const data = await res.json();
        if (cancelled) return;
        if (!res.ok || !data.rows?.length) {
          setStatus("error");
          return;
        }
        // Only keep rows that actually have products.
        const filled = data.rows.filter((r: CatalogRow) => r.products.length > 0);
        if (!filled.length) {
          setStatus("error");
          return;
        }
        setRows(filled);
        setStatus("success");
      } catch {
        if (!cancelled) setStatus("error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      className="relative py-16 sm:py-20 bg-background border-t border-border"
      aria-labelledby="utec-catalog-heading"
      aria-busy={status === "loading"}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="cp-reveal mb-8 max-w-2xl">
          <h2
            id="utec-catalog-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3"
          >
            Shop by category
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Real products, live prices, straight from the UTEC Solutions store.
            Browse by category - each item links to its store page for full specs
            and purchase.
          </p>
        </div>

        {/* Rows */}
        <p role="status" className="sr-only">
          {status === "loading" ? "Loading the catalog" : ""}
        </p>
        {status === "loading" && <CatalogSkeleton />}

        {status === "success" && rows.length > 1 && (
          <div role="group" aria-label="Show products by category" className="mb-10 flex flex-wrap gap-2">
            {[{ key: "all", label: "All products" }, ...rows].map((chip) => {
              const on = filter === chip.key;
              return (
                <button
                  key={chip.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(chip.key)}
                  className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-[15px] font-semibold transition-colors duration-150 ease-out ${BRAND_FOCUS} ${
                    on
                      ? "border-[color:var(--brand)] bg-[var(--brand)] text-[var(--brand-on)]"
                      : "border-foreground/25 text-foreground hover:border-foreground/50 hover:bg-foreground/5"
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        )}

        {status === "success" && (
          <div className="space-y-14 sm:space-y-16">
            {rows.filter((row) => filter === "all" || row.key === filter).map((row) => (
              <div key={row.key}>
                {/* Row header */}
                <div className="cp-reveal mb-6">
                  <h3 className="text-xl font-bold text-foreground leading-tight">
                    {row.label}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1 max-w-xl">
                    {row.blurb}
                  </p>
                </div>

                <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                  {row.products.map((p) => (
                    <CatalogCard key={p.id} product={p} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {status === "error" && (
          <div className="max-w-xl p-8 rounded-2xl border border-border bg-card">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Catalog preview unavailable
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We couldn&apos;t load the live catalog right now. You can still
              browse the full UTEC Solutions store directly.
            </p>
          </div>
        )}

        {/* The store call to action for the spotlight and the catalog */}
        <div className="mt-12">
          <a
            href={storeProductsPageUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={actionClass("primary")}
          >
            {status === "error" ? "Visit the UTEC store" : "Browse all products"}
            <ArrowUpRight aria-hidden className="w-4 h-4" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
