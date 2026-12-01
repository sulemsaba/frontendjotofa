"use client";

import { usePathname } from "next/navigation";
import { StructuredData } from "@/components/structured-data";
import { absoluteUrl, SITE_NAME, SITE_URL } from "@/lib/seo";

const ORG_ID = `${SITE_URL}/#organization`;

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: absoluteUrl("/icon-512.png"),
    width: 512,
    height: 512,
  },
  image: absoluteUrl("/images/og-image.jpg"),
  description:
    "A Tanzanian holding company delivering ICT and telecom, professional cleaning, and staffing solutions through three specialised subsidiaries.",
  foundingDate: "2015",
  address: {
    "@type": "PostalAddress",
    streetAddress: "HT House, 2nd Floor, Simu 2000 Road, Ubungo",
    postOfficeBoxNumber: "75075",
    addressLocality: "Dar es Salaam",
    addressRegion: "Dar es Salaam",
    addressCountry: "TZ",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+255-773-383-800",
      contactType: "customer service",
      email: "info@jotofagroup.co.tz",
      areaServed: "TZ",
      availableLanguage: ["English", "Swahili"],
    },
  ],
  sameAs: [
    "https://linkedin.com/company/jotofagroup",
    "https://twitter.com/jotofagroup",
    "https://facebook.com/jotofagroup",
  ],
  knowsAbout: [
    "Information and Communications Technology",
    "Two-way Radio Systems",
    "Security Systems",
    "Solar Solutions",
    "Commercial Cleaning",
    "Facility Management",
    "Staffing and Labour Supply",
  ],
  subOrganization: [
    { "@type": "Organization", name: "UTEC Solutions", url: `${SITE_URL}/utec` },
    { "@type": "Organization", name: "JOTOFA Cleaning & Maids", url: `${SITE_URL}/cleaning` },
    { "@type": "Organization", name: "JOTOFA Staffing & Labour", url: `${SITE_URL}/staffing` },
  ],
  numberOfEmployees: { "@type": "QuantitativeValue", minValue: 500 },
  areaServed: { "@type": "Country", name: "Tanzania" },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "en",
  publisher: { "@id": ORG_ID },
};

// Names match the visible page headings / navigation labels.
const PAGE_NAMES: Record<string, string> = {
  about: "About Us",
  businesses: "Our Businesses",
  utec: "UTEC Solutions",
  cleaning: "Cleaning & Maids",
  staffing: "Staffing & Labour",
  strategy: "Our Strategy",
  csr: "CSR & Community Impact",
  news: "News & Insights",
  faq: "FAQ",
  careers: "Careers",
  contact: "Contact Us",
};

/** Home > Page for top-level pages. Articles emit their own (with the title). */
function breadcrumbFor(pathname: string) {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length !== 1) return null;
  const name = PAGE_NAMES[segments[0]];
  if (!name) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}/${segments[0]}` },
    ],
  };
}

export function JsonLd() {
  const pathname = usePathname();
  const breadcrumb = breadcrumbFor(pathname);

  return (
    <>
      <StructuredData data={organizationSchema} />
      <StructuredData data={websiteSchema} />
      {breadcrumb && <StructuredData data={breadcrumb} />}
    </>
  );
}
