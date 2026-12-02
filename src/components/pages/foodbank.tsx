import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SubsidiaryPage } from "../subsidiary/subsidiary-page";
import { ServiceRows } from "../subsidiary/service-rows";
import type { SubsidiaryPageData } from "../subsidiary/types";
import { companyBySlug, MANGIPLUS_PLAY_URL, MANGIPLUS_WEBSITE_URL } from "@/lib/companies";

/* JOTOFA FoodBank: food and grocery shops plus the MangiPlus app. Built on the
   shared subsidiary template; the images are the app's official Google Play
   screenshots (phone mockups cropped from them) and a photo from the same set.
   Shop locations are not listed yet: visitors find their nearest shop in the app. */

const company = companyBySlug("foodbank");
const PLAY_LABEL = "Get MangiPlus on Google Play";

const foodbank: SubsidiaryPageData = {
  name: company.shortName,
  enquiry: company.slug,
  hero: {
    heading: "Food and groceries from local shops, delivered to your door",
    intro:
      "JOTOFA FoodBank runs food and grocery shops in Tanzania. With MangiPlus, our shopping app, you order from the shops near you and choose delivery to your door or pickup from the shop.",
    image: company.image,
    imageAlt: "A woman unpacking a box of MangiPlus groceries at home",
    ctaLabel: "Contact us",
    primaryAction: { label: PLAY_LABEL, href: MANGIPLUS_PLAY_URL },
  },
  stats: [],
  services: {
    heading: "How MangiPlus works",
    intro:
      "Order flour, rice, sugar, cooking oil, drinks, household items and more from your phone, in English or Kiswahili.",
    groups: [
      {
        phones: [
          {
            src: "/images/foodbank/phone-home.png",
            alt: "MangiPlus home screen with product categories and best-selling items",
          },
          {
            src: "/images/foodbank/phone-categories.png",
            alt: "MangiPlus product list for the Cooking Oil & Fats category",
          },
        ],
        services: [
          {
            title: "Shops that serve your area",
            description:
              "Pin your delivery location and MangiPlus shows the shops that serve your area: MangiPlus branches and independent local shops that sell on MangiPlus.",
          },
          {
            title: "Browse, search and save",
            description:
              "Browse by category, search for what you need and see this week's offers. Save the products you buy often so they are quick to find next time.",
          },
        ],
      },
      {
        phones: [
          {
            src: "/images/foodbank/phone-delivery-location.png",
            alt: "MangiPlus screen for pinning a delivery location on a map",
          },
        ],
        services: [
          {
            title: "Delivery or pickup",
            description: "Choose delivery to your door, or collect your order from the shop.",
          },
          {
            title: "Pay cash on delivery",
            description: "Pay in cash when your order arrives, and check it before you pay.",
          },
          {
            title: "Follow your order",
            description: "See each step: confirmed, prepared, out for delivery and delivered.",
          },
          {
            title: "English and Kiswahili",
            description: "Use the app in English or Kiswahili.",
          },
        ],
      },
    ],
  },
  closing: {
    heading: "Questions about JOTOFA FoodBank or MangiPlus?",
    body: "Talk to our team about the app, an order or selling on MangiPlus.",
    ctaLabel: "Contact us",
  },
};

const FOCUS_ON_NAVY =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-jotofa-navy dark:focus-visible:ring-offset-jotofa-navy-card";

/* No shop list yet (the owner will supply it): point visitors to the app,
   which shows the shops that serve their area. */
function FindAShop() {
  return (
    <section
      aria-labelledby="find-a-shop-heading"
      className="bg-jotofa-navy text-white dark:bg-jotofa-navy-card"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
        <div className="lg:col-span-7">
          <h2
            id="find-a-shop-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-balance"
          >
            Find a shop near you
          </h2>
          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-white/80 text-pretty">
            To find your nearest FoodBank or MangiPlus shop, open the MangiPlus app and pin your
            delivery location. The app shows the MangiPlus branches and local shops that serve your
            area.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={MANGIPLUS_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-jotofa-navy transition-colors duration-150 hover:bg-white/90 ${FOCUS_ON_NAVY}`}
            >
              {PLAY_LABEL}
              <ArrowUpRight aria-hidden className="h-4 w-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href={MANGIPLUS_WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-7 py-3.5 font-semibold text-white transition-colors duration-150 hover:bg-white/10 ${FOCUS_ON_NAVY}`}
            >
              Visit the MangiPlus website
              <ArrowUpRight aria-hidden className="h-4 w-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
        <div className="hidden lg:col-span-5 lg:flex lg:justify-end">
          <Image
            src="/images/foodbank/mangiplus-logo-dark.png"
            alt="MangiPlus"
            width={560}
            height={227}
            className="h-auto w-[300px]"
          />
        </div>
      </div>
    </section>
  );
}

export function FoodBankPage() {
  return (
    <SubsidiaryPage data={foodbank}>
      <ServiceRows
        id="shop-owners-heading"
        heading="For shop owners"
        intro="Run a shop? Sell on MangiPlus and buy stock for your shop in the same app."
        groups={[
          {
            phones: [
              {
                src: "/images/foodbank/phone-wholesale.png",
                alt: "MangiPlus account screen with the option to open a wholesale account",
              },
            ],
            services: [
              {
                title: "Sell on MangiPlus",
                description:
                  "Register your shop on MangiPlus so customers in your area can find it and order from it.",
              },
              {
                title: "Manage your shop",
                description: "Manage your shop from the MangiPlus dashboard.",
              },
              {
                title: "Buy stock at wholesale prices",
                description: "Buy stock for your shop at wholesale prices in the app.",
              },
            ],
          },
        ]}
      />
      <FindAShop />
    </SubsidiaryPage>
  );
}
