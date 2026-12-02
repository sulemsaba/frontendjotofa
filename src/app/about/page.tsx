import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { About } from "@/components/about";

export const metadata: Metadata = pageMetadata({
  title: "About Us: Our Story, Mission & Leadership",
  description:
    "Since 2015, JOTOFA GROUP has grown into a Tanzanian holding company with four subsidiaries in ICT, cleaning, staffing and food retail. Our story and mission.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="flex-1 pt-14 sm:pt-16">
      <About />
    </div>
  );
}
