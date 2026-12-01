import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { productDetailUrl } from "@/lib/store-config";

interface FeaturedProduct {
  id: string;
  name: string;
  code?: string;
  image: string;
  originPrice: number | null;
  discountPrice: number | null;
  currency: string;
  hasDiscount: boolean;
  url: string;
}

/**
 * Level 1 (pre-admin) curated spotlight - REAL products from the UTEC store.
 *
 * "For now" (until the admin/CMS backend ships) these three Motorola MOTOTRBO
 * radios are hardcoded with their REAL images (served locally from /public so
 * they always render - the store's image URLs use a flaky ../shared_utils path
 * with spaces), REAL USD prices, and REAL deep-links to each product page on
 * the store. When the admin backend is ready, replace this constant with a
 * fetch from the managed spotlight table; the component below stays the same.
 *
 * The products sit on one white plate in light and dark mode, because the
 * black radio cut-outs disappear on a navy background.
 */
const SPOTLIGHT_PRODUCTS: FeaturedProduct[] = [
  {
    id: "ea507f03-f2d0-4f73-b7c5-821ef4838e33",
    name: "MOTOTRBO R5 VHF NKP Portable Radio",
    code: "PDA502A",
    image: "/images/utec-products/mototrbo-r5-vhf.png",
    originPrice: 540,
    discountPrice: 527,
    currency: "USD",
    hasDiscount: true,
    url: productDetailUrl("ea507f03-f2d0-4f73-b7c5-821ef4838e33"),
  },
  {
    id: "c97ab2e0-8f47-4409-ade7-2e2219fcb1fb",
    name: "MOTOTRBO R5 UHF1 NKP Portable Radio",
    code: "PDA502C",
    image: "/images/utec-products/mototrbo-r5-uhf.png",
    originPrice: 540,
    discountPrice: 527,
    currency: "USD",
    hasDiscount: true,
    url: productDetailUrl("c97ab2e0-8f47-4409-ade7-2e2219fcb1fb"),
  },
  {
    id: "639afb07-78b3-4db1-817f-e27e1088f36c",
    name: "MOTOTRBO R7Ex ATEX IIA FKP Radio",
    code: "PZA402HEEx",
    image: "/images/utec-products/mototrbo-r7ex.png",
    originPrice: 2312.5,
    discountPrice: 1850,
    currency: "USD",
    hasDiscount: true,
    url: productDetailUrl("639afb07-78b3-4db1-817f-e27e1088f36c"),
  },
];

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

function SpotlightItem({
  product,
  index,
}: {
  product: FeaturedProduct;
  index: number;
}) {
  const origin = formatPrice(product.originPrice, product.currency);
  const discount = formatPrice(product.discountPrice, product.currency);

  return (
    <li className="group flex flex-col px-6 sm:px-8 py-8 md:py-10">
      {/* Image (decorative duplicate of the product link below) */}
      <a
        href={product.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden
        className="relative block h-[220px] sm:h-[280px] lg:h-[320px] w-full"
      >
        <Image
          src={product.image}
          alt=""
          fill
          sizes="(max-width: 768px) 90vw, 30vw"
          className="object-contain transition-transform duration-200 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          loading={index === 0 ? "eager" : "lazy"}
        />
      </a>

      {/* Info */}
      <div className="flex flex-col flex-1 mt-6">
        <h3
          className="text-base sm:text-lg font-semibold text-jotofa-navy leading-snug mb-2 md:min-h-[2lh]"
          title={product.name}
        >
          {product.name}
        </h3>

        <p className="flex items-baseline gap-2 flex-wrap mb-5 tabular-nums">
          {product.hasDiscount && discount ? (
            <>
              <span className="text-xl font-bold text-jotofa-navy">{discount}</span>
              <span className="text-sm text-jotofa-navy/70 line-through">
                <span className="sr-only">Was </span>
                {origin}
              </span>
            </>
          ) : (
            <span className="text-xl font-bold text-jotofa-navy">{origin}</span>
          )}
        </p>

        <a
          href={product.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border border-jotofa-navy/20 text-jotofa-navy hover:bg-jotofa-navy hover:text-white hover:border-jotofa-navy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        >
          View product
          <span className="sr-only"> {product.name} on the UTEC store (opens in a new tab)</span>
          <ExternalLink aria-hidden className="w-3.5 h-3.5" />
        </a>
      </div>
    </li>
  );
}

export function UtecProductSpotlight() {
  const products = SPOTLIGHT_PRODUCTS;

  return (
    <section
      className="relative py-16 sm:py-20 bg-background border-t border-border"
      aria-labelledby="utec-spotlight-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 sm:mb-12 max-w-2xl">
          <h2
            id="utec-spotlight-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3"
          >
            Product spotlight
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            A hand-picked selection from the UTEC Solutions online store. Click
            any item to view full details and purchase on the store.
          </p>
        </div>

        {/* One white plate, products separated by hairlines */}
        <ul className="grid grid-cols-1 md:grid-cols-3 rounded-2xl border border-border bg-white divide-y md:divide-y-0 md:divide-x divide-jotofa-navy/10">
          {products.map((p, i) => (
            <SpotlightItem key={p.id} product={p} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
