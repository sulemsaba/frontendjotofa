import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BusinessesPage } from "@/components/pages/businesses";

export const metadata: Metadata = pageMetadata({
  title: "Our Businesses: ICT, Cleaning & Staffing",
  description:
    "Explore JOTOFA GROUP's three subsidiaries: UTEC Solutions for ICT and telecom, Cleaning & Maids for facility hygiene, and Staffing & Labour for workforce supply.",
  path: "/businesses",
});

export default function BusinessesPageRoute() {
  return (
    <div className="flex-1 pt-14 sm:pt-16">
      <BusinessesPage />
    </div>
  );
}
