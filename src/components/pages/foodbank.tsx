import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SubsidiaryPage } from "../subsidiary/subsidiary-page";
import { ServiceRows } from "../subsidiary/service-rows";
import { CtaBand } from "../subsidiary/sections";
import { ActionLink, BRAND_FOCUS, CALL_ACTION, INK_FOCUS } from "../subsidiary/action-link";
import { PhoneDemo, type PhoneDemoScreen } from "../subsidiary/phone-demo";
import type { CompanyAction, SubsidiaryPageData } from "../subsidiary/types";
import { companyBySlug, MANGIPLUS_PLAY_URL, MANGIPLUS_WEBSITE_URL } from "@/lib/companies";

/* JOTOFA FoodBank: food and grocery shops plus the MangiPlus app, in the
   MangiPlus palette (orange fills carry black text; see companies.ts). The
   images are the app's official Google Play screenshots (phone mockups cropped
   from them) and photos from the same set. Shop locations are not listed yet:
   visitors find their nearest shop in the app. No prices on this page. */

const company = companyBySlug("foodbank");
const ORDER: CompanyAction = { label: "Order on MangiPlus", href: MANGIPLUS_PLAY_URL, external: true };
const CONTACT_FOODBANK: CompanyAction = { label: "Contact us", href: `/contact?enquiry=${company.slug}` };

/* The MangiPlus phone demo in "How MangiPlus works": the screens are cropped
   from the app's official Google Play screenshots (play-shot-3 to 6) and the
   captions are those screenshots' own headlines. */
const APP_SCREENS: PhoneDemoScreen[] = [
  {
    src: "/images/foodbank/screen-map.jpg",
    alt: "MangiPlus screen for pinning a delivery location on a map",
    caption: "Delivered to your door",
  },
  {
    src: "/images/foodbank/screen-shops.jpg",
    alt: "MangiPlus home screen with the delivery address, product categories and best-selling items from nearby shops",
    caption: "Shops near you, in one app",
  },
  {
    src: "/images/foodbank/screen-categories.jpg",
    alt: "MangiPlus product list for the Cooking Oil & Fats category",
    caption: "Find it fast by category",
  },
  {
    src: "/images/foodbank/screen-account.jpg",
    alt: "MangiPlus account screen with the option to open a wholesale account",
    caption: "Buy wholesale for your business",
  },
];

/* The product groups the app is confirmed to carry. Each opens MangiPlus on
   Google Play (the app has no public category links). */
const CATEGORIES = ["Flour", "Rice", "Sugar", "Cooking oil", "Drinks", "Household items"];

const foodbank: SubsidiaryPageData = {
  company: "foodbank",
  bar: {
    sections: [
      { id: "categories", label: "Categories" },
      { id: "services", label: "How it works" },
      { id: "shop-owners", label: "Shop owners" },
      { id: "find-a-shop", label: "Find a shop" },
      { id: "contact", label: "Contact" },
    ],
    sell: ORDER,
  },
  hero: {
    heading: "Food and groceries from local shops, delivered to your door",
    intro:
      "JOTOFA FoodBank runs food and grocery shops in Tanzania. With MangiPlus, our shopping app, you order from the shops near you and choose delivery to your door or pickup from the shop.",
    image: company.image,
    imageAlt: "A woman unpacking a box of MangiPlus groceries at home",
    primary: ORDER,
  },
  stats: [],
  services: {
    heading: "How MangiPlus works",
    intro:
      "Order flour, rice, sugar, cooking oil, drinks, household items and more from your phone, in English or Kiswahili.",
    flowAction: ORDER,
    groups: [
      {
        media: <PhoneDemo screens={APP_SCREENS} label="MangiPlus app screens" />,
        mediaKey: "mangiplus-phone-demo",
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
    ],
  },
  closing: {
    heading: "Questions about JOTOFA FoodBank or MangiPlus?",
    body: "Talk to our team about the app, an order or selling on MangiPlus.",
    action: CONTACT_FOODBANK,
  },
};

function ShopByCategory() {
  return (
    <section id="categories" aria-labelledby="categories-heading" className="bg-background">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
        <div className="lg:col-span-7">
          <div className="cp-reveal max-w-2xl">
            <h2
              id="categories-heading"
              className="text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl"
            >
              Shop by category
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
              Everyday groceries from the shops near you. Choose a category to open MangiPlus on Google Play.
            </p>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {CATEGORIES.map((category) => (
              <li key={category} className="cp-reveal">
                <a
                  href={MANGIPLUS_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex h-full min-h-28 flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-4 transition-colors duration-150 ease-out hover:border-[color:var(--brand)] hover:bg-[var(--brand-soft)] sm:p-5 ${BRAND_FOCUS}`}
                >
                  <span className="text-lg font-bold leading-tight tracking-tight text-card-foreground sm:text-xl">
                    {category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--brand-text)]">
                    Shop now
                    <ArrowUpRight
                      aria-hidden
                      className="h-4 w-4 transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                  <span className="sr-only"> in the MangiPlus app on Google Play (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="cp-reveal cp-media relative aspect-[5/4] w-full overflow-hidden rounded-2xl border border-border bg-muted">
            <Image
              src="/images/foodbank/groceries-box.jpg"
              alt="A box of groceries: flour, cooking oil, juice, toothpaste and batteries"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* No shop list yet (the owner will supply it): point visitors to the app,
   which shows the shops that serve their area. */
function FindAShop() {
  return (
    <section
      id="find-a-shop"
      aria-labelledby="find-a-shop-heading"
      className="bg-[var(--brand-ink)] text-white dark:border-y dark:border-white/10"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
        <div className="cp-reveal lg:col-span-7">
          <h2
            id="find-a-shop-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-balance"
          >
            Find a shop near you
          </h2>
          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-white/85 text-pretty">
            To find your nearest FoodBank or MangiPlus shop, open the MangiPlus app and pin your
            delivery location. The app shows the MangiPlus branches and local shops that serve your
            area.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <ActionLink action={{ ...ORDER, label: "Get MangiPlus on Google Play" }} variant="ink-primary" />
            <a
              href={MANGIPLUS_WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/45 px-7 py-3 text-base font-semibold text-white transition-colors duration-150 ease-out hover:border-white hover:bg-white/10 ${INK_FOCUS}`}
            >
              Visit the MangiPlus website
              <ArrowUpRight aria-hidden className="h-4 w-4" />
              <span className="sr-only"> (opens in a new tab)</span>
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
    <SubsidiaryPage data={foodbank} afterHero={<ShopByCategory />}>
      <ServiceRows
        id="why-mangiplus-heading"
        sectionId="why-mangiplus"
        tint
        heading="Why order on MangiPlus"
        intro="Shop from your phone, get your order your way and pay when it arrives."
        groups={[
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
                description: "Pay in cash when your order arrives.",
              },
              {
                title: "Check before you pay",
                description: "Check your order when it arrives, before you pay.",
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
        ]}
        footer={<ActionLink action={ORDER} variant="primary" />}
      />
      <CtaBand
        id="foodbank-band-heading"
        heading="Your groceries, from shops near you"
        body="Flour, rice, sugar, cooking oil, drinks and household items, ordered in the MangiPlus app."
        action={ORDER}
        secondary={CALL_ACTION}
      />
      <ServiceRows
        id="shop-owners-heading"
        sectionId="shop-owners"
        heading="Sell on MangiPlus"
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
                title: "Register your shop",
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
        footer={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ActionLink action={{ label: "Talk to us about selling", href: CONTACT_FOODBANK.href }} variant="primary" />
            <ActionLink action={{ ...ORDER, label: "Get MangiPlus on Google Play" }} variant="secondary" />
          </div>
        }
      />
      <FindAShop />
    </SubsidiaryPage>
  );
}
