import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { UTECPage } from "@/components/pages/utec";

export const metadata: Metadata = pageMetadata({
  title: "UTEC Solutions: ICT, Security & Solar",
  description:
    "UTEC Solutions, a JOTOFA GROUP company, supplies two-way radio systems, security and safety installations, ICT services and solar solutions across Tanzania.",
  path: "/utec",
  image: {
    url: "/images/og/utec.jpg",
    width: 1200,
    height: 630,
    alt: "UTEC Solutions - ICT and telecommunications",
  },
});

export default function UTECPageRoute() {
  return (
    <div className="flex-1 pt-14 sm:pt-16">
      <UTECPage />
    </div>
  );
}
