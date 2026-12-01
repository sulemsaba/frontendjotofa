"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Radio } from "lucide-react";
import { storeProductsPageUrl } from "@/lib/store-config";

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

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy dark:focus-visible:ring-jotofa-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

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
    <li>
      <a
        href={product.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`group flex flex-col h-full rounded-2xl border border-border bg-card overflow-hidden hover:border-foreground/25 transition-colors ${focusRing}`}
      >
        {/* Image - white plate in both themes so dark product shots stay visible */}
        <div className="relative aspect-square bg-white overflow-hidden">
          {product.image && !imgFailed ? (
            // Plain <img>: remote store images, host not in next/image remotePatterns.
            <img
              src={product.image}
              alt=""
              loading="lazy"
              className="absolute inset-0 w-full h-full object-contain p-5 transition-transform duration-200 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <Radio aria-hidden className="w-12 h-12 text-jotofa-navy/20" />
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex flex-col flex-1 p-4">
          <h4 className="text-sm font-semibold text-foreground leading-snug line-clamp-2 mb-2 min-h-[2.5rem]">
            {product.name}
          </h4>

          <p className="mt-auto flex items-baseline gap-2 flex-wrap tabular-nums">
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
          <span className="sr-only"> (opens the UTEC store in a new tab)</span>
        </div>
      </a>
    </li>
  );
}

function RowSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col h-full rounded-2xl border border-border bg-card overflow-hidden"
        >
          <div className="aspect-square bg-secondary animate-pulse motion-reduce:animate-none" />
          <div className="p-4 space-y-2">
            <div className="h-4 bg-secondary rounded animate-pulse motion-reduce:animate-none w-5/6" />
            <div className="h-4 bg-secondary rounded animate-pulse motion-reduce:animate-none w-3/4" />
            <div className="h-5 bg-secondary rounded animate-pulse motion-reduce:animate-none w-1/3 mt-3" />
          </div>
        </div>
      ))}
    </div>
  );
}

const primaryButton =
  "inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold transition-colors bg-jotofa-navy text-white hover:bg-jotofa-navy-deep dark:bg-white dark:text-jotofa-navy dark:hover:bg-white/90";

export function UtecProductRepeater() {
  const [rows, setRows] = useState<CatalogRow[]>([]);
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
        <div className="mb-12 max-w-2xl">
          <h2
            id="utec-catalog-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3"
          >
            Explore the catalog
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Real products, live prices, straight from the UTEC Solutions store.
            Browse by category - each item links to its store page for full specs
            and purchase.
          </p>
        </div>

        {/* Rows */}
        {status === "loading" && (
          <div className="space-y-12" aria-label="Loading the catalog">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i}>
                <div className="h-6 w-40 bg-secondary rounded animate-pulse motion-reduce:animate-none mb-4" />
                <RowSkeleton />
              </div>
            ))}
          </div>
        )}

        {status === "success" && (
          <div className="space-y-14 sm:space-y-16">
            {rows.map((row) => (
              <div key={row.key}>
                {/* Row header */}
                <div className="mb-6">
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

        {/* The one store call to action for the spotlight + catalog */}
        <div className="mt-12">
          <a
            href={storeProductsPageUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={`${primaryButton} ${focusRing}`}
          >
            {status === "error" ? "Visit the UTEC store" : "Browse all products"}
            <ArrowRight aria-hidden className="w-4 h-4" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
