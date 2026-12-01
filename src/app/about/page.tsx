import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { About } from "@/components/about";

export const metadata: Metadata = pageMetadata({
  title: "About Us: Our Story, Mission & Leadership",
  description:
    "Since 2015, JOTOFA GROUP has grown into a Tanzanian holding company with three subsidiaries in ICT, cleaning and staffing. Meet our leadership and mission.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="flex-1 pt-14 sm:pt-16">
      <About />
    </div>
  );
}
