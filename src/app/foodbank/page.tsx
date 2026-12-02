import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FoodBankPage } from "@/components/pages/foodbank";

export const metadata: Metadata = pageMetadata({
  title: "JOTOFA FoodBank: Food Shops and the MangiPlus App",
  description:
    "JOTOFA FoodBank runs food and grocery shops in Tanzania. Order groceries in the MangiPlus app for delivery or pickup, pay cash on delivery and track your order.",
  path: "/foodbank",
  image: {
    url: "/images/og/foodbank.jpg",
    width: 1200,
    height: 630,
    alt: "JOTOFA FoodBank - food shops and the MangiPlus app",
  },
});

export default function FoodBankPageRoute() {
  return (
    <div className="flex-1 pt-14 sm:pt-16">
      <FoodBankPage />
    </div>
  );
}
