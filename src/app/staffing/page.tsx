import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { StaffingPage } from "@/components/pages/staffing";

export const metadata: Metadata = pageMetadata({
  title: "Staffing & Labour: Recruitment and Labour Supply",
  description:
    "JOTOFA Staffing & Labour offers recruitment, labour outsourcing, payroll management, training, HR consulting and executive search for businesses in Tanzania.",
  path: "/staffing",
  image: {
    url: "/images/og/staffing.jpg",
    width: 1200,
    height: 630,
    alt: "JOTOFA Staffing & Labour - workforce solutions",
  },
});

export default function StaffingPageRoute() {
  return (
    <div className="flex-1 pt-14 sm:pt-16">
      <StaffingPage />
    </div>
  );
}
