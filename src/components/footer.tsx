"use client";

import Image from "next/image";
import Link from "next/link";
import { Facebook, Linkedin, Mail, Phone, MapPin, Clock } from "lucide-react";
import { PageLink, PageId } from "@/lib/page-context";

/* Site footer: brand, three link columns, contact details with social links,
   then a bottom bar with the copyright. Nothing sits in the bottom-right corner,
   where the floating WhatsApp button lives. Every column is left-aligned at every
   width; on phones the Our Businesses and Careers columns share one grid cell. */

interface FooterLink {
  label: string;
  /** Internal page, or a full href when the link needs a query string. */
  page?: PageId;
  href?: string;
}

const quickLinks: FooterLink[] = [
  { label: "About Us", page: "about" },
  { label: "Our Strategy", page: "strategy" },
  { label: "CSR Initiatives", page: "csr" },
  { label: "News & Insights", page: "news" },
  { label: "FAQ", page: "faq" },
];

const businessLinks: FooterLink[] = [
  { label: "UTEC Solutions", page: "utec" },
  { label: "Cleaning & Maids", page: "cleaning" },
  { label: "Staffing & Labour", page: "staffing" },
];

const careerLinks: FooterLink[] = [
  { label: "Open Positions", page: "careers" },
  { label: "Careers Enquiry", href: "/contact?enquiry=careers" },
];

/* X (formerly Twitter) mark drawn as a stroked outline so it matches the
   lucide icons beside it (24px grid, 2px stroke, round joins). */
function XMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768" />
      <path d="M13.232 10.768l6.768 -6.768" />
    </svg>
  );
}

const socialLinks = [
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/company/jotofagroup" },
  { icon: XMark, label: "X", href: "https://twitter.com/jotofagroup" },
  { icon: Facebook, label: "Facebook", href: "https://facebook.com/jotofagroup" },
];

const CORPORATE_PHONE = "0773 383 800";
const CORPORATE_PHONE_TEL = "+255773383800";
const CORPORATE_EMAIL = "info@jotofagroup.co.tz";
const CORPORATE_ADDRESS = "HT House, 2nd Floor, Simu 2000 Road, Ubungo, P.O. Box 75075, Dar es Salaam";
const CORPORATE_HOURS = "Mon - Fri, 8:00am - 6:00pm";

const FOCUS =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy dark:focus-visible:ring-jotofa-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const LINK_CLASS = `text-[15px] font-semibold text-foreground underline decoration-transparent underline-offset-4 hover:decoration-current transition-colors ${FOCUS}`;

function LinkColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-muted-foreground mb-4">{title}</h2>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            {link.page ? (
              <PageLink page={link.page} className={LINK_CLASS}>
                {link.label}
              </PageLink>
            ) : (
              <Link href={link.href!} className={LINK_CLASS}>
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-background border-t border-border pt-12 sm:pt-16 pb-8 sm:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex flex-col items-center mb-12 sm:mb-14">
          <PageLink page="home" aria-label="JOTOFA GROUP home" className={`relative block w-[160px] h-16 ${FOCUS}`}>
            <Image
              src="/images/jotofa-logo-light.png"
              alt=""
              width={222}
              height={73}
              className="absolute inset-0 w-full h-full object-contain dark:hidden"
            />
            <Image
              src="/images/jotofa-logo-dark.png"
              alt=""
              width={222}
              height={73}
              className="absolute inset-0 w-full h-full object-contain hidden dark:block"
            />
          </PageLink>
          <p className="mt-2 text-[15px] font-semibold text-foreground text-center">
            Diverse Expertise, Unified Excellence.
          </p>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-2 md:grid-cols-[1fr_1fr_1fr_1.35fr] gap-x-6 gap-y-10 lg:gap-x-10 mb-12">
          <LinkColumn title="Quick Links" links={quickLinks} />

          {/* Phones: one cell holding both columns. md+: two grid columns. */}
          <div className="space-y-10 md:contents">
            <LinkColumn title="Our Businesses" links={businessLinks} />
            <LinkColumn title="Careers" links={careerLinks} />
          </div>

          <div className="col-span-2 md:col-span-1">
            <h2 className="text-sm font-semibold text-muted-foreground mb-4">Contact Us</h2>
            <ul className="space-y-3 text-[15px] text-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin aria-hidden className="w-4 h-4 mt-1 text-foreground/60 flex-shrink-0" />
                <span className="leading-relaxed">{CORPORATE_ADDRESS}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone aria-hidden className="w-4 h-4 text-foreground/60 flex-shrink-0" />
                <a href={`tel:${CORPORATE_PHONE_TEL}`} className={`${LINK_CLASS} tabular-nums`}>
                  {CORPORATE_PHONE}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail aria-hidden className="w-4 h-4 text-foreground/60 flex-shrink-0" />
                <a href={`mailto:${CORPORATE_EMAIL}`} className={`${LINK_CLASS} break-words`}>
                  {CORPORATE_EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock aria-hidden className="w-4 h-4 mt-1 text-foreground/60 flex-shrink-0" />
                <span>{CORPORATE_HOURS}</span>
              </li>
            </ul>
            <ul className="mt-6 flex items-center gap-2" aria-label="JOTOFA GROUP on social media">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`JOTOFA GROUP on ${social.label} (opens in a new tab)`}
                    className="w-11 h-11 rounded-full border border-jotofa-navy/20 dark:border-white/25 text-jotofa-navy dark:text-white flex items-center justify-center transition-colors hover:bg-jotofa-navy hover:text-white hover:border-jotofa-navy dark:hover:bg-white dark:hover:text-jotofa-navy dark:hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy dark:focus-visible:ring-jotofa-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <social.icon className="w-[18px] h-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-6">
          <p className="text-[13px] font-semibold text-muted-foreground">
            &copy; {new Date().getFullYear()} JOTOFA GROUP LIMITED
          </p>
        </div>
      </div>
    </footer>
  );
}
