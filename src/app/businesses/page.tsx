import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BusinessesPage } from "@/components/pages/businesses";

export const metadata: Metadata = pageMetadata({
  title: "Our Businesses: ICT, Cleaning, Staffing & Food",
  description:
    "Explore JOTOFA GROUP's four subsidiaries: UTEC Solutions for ICT and telecom, Cleaning & Maids, Staffing & Labour, and JOTOFA FoodBank for food and groceries.",
  path: "/businesses",
});

export default function BusinessesPageRoute() {
  return (
    <div className="flex-1 pt-14 sm:pt-16">
      <BusinessesPage />
    </div>
  );
}
