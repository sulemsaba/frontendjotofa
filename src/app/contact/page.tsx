import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Contact } from "@/components/contact";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact JOTOFA GROUP at HT House, Ubungo, Dar es Salaam. Call 0773 383 800 or email info@jotofagroup.co.tz for ICT, cleaning, staffing or food retail enquiries.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="flex-1 pt-14 sm:pt-16 bg-background">
      <Contact />
    </div>
  );
}
