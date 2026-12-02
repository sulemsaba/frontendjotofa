"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { PageLink } from "@/lib/page-context";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy dark:focus-visible:ring-jotofa-accent";

const faqs = [
  {
    question: "What industries does JOTOFA GROUP operate in?",
    answer:
      "JOTOFA GROUP operates across four key sectors: ICT & Telecommunications through UTEC Solutions, professional cleaning through Cleaning & Maids, workforce services through Staffing & Labour, and food and grocery retail through JOTOFA FoodBank and its MangiPlus shopping app.",
  },
  {
    question: "Where are JOTOFA GROUP's services available?",
    answer:
      "Our services are primarily available across Tanzania, with our headquarters in Dar es Salaam and operational reach extending to major cities and regions throughout the country.",
  },
  {
    question: "How can I partner with JOTOFA GROUP?",
    answer:
      "We welcome partnership opportunities. Please visit our Contact page or reach out directly to the specific subsidiary you're interested in partnering with. We'll connect you with the right team.",
  },
  {
    question: "Does JOTOFA GROUP offer corporate solutions?",
    answer:
      "Yes, all our subsidiaries offer tailored corporate solutions. From enterprise ICT infrastructure to corporate cleaning contracts and large-scale staffing, we have dedicated teams for business clients.",
  },
  {
    question: "How do I apply for a job at JOTOFA GROUP?",
    answer:
      "Visit our Careers page to view current openings across all subsidiaries. You can submit your application directly through the portal or send your CV to the relevant subsidiary's HR department.",
  },
  {
    question: "What is JOTOFA GROUP's approach to sustainability?",
    answer:
      "Sustainability is core to our operations. We integrate CSR principles across all subsidiaries, focusing on environmental stewardship, community development, and ethical business practices.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-jotofa-navy dark:text-white mb-3 text-balance">
            Frequently Asked Questions
          </h1>
          <p className="text-jotofa-text-secondary dark:text-white/75 text-sm sm:text-base max-w-2xl mx-auto">
            Find answers to common questions about JOTOFA GROUP, our subsidiaries, and how we serve Tanzania.
          </p>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const open = openIndex === index;
            return (
              <div key={faq.question} className="rounded-2xl border border-border bg-card overflow-hidden">
                <h2>
                  <button
                    type="button"
                    id={`faq-q-${index}`}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className={`flex items-center justify-between w-full text-left px-5 py-4 cursor-pointer rounded-2xl ${focusRing} focus-visible:ring-inset`}
                    aria-expanded={open}
                    aria-controls={`faq-a-${index}`}
                  >
                    <span className="text-sm sm:text-base font-medium text-jotofa-navy dark:text-white pr-4">{faq.question}</span>
                    <ChevronDown
                      aria-hidden
                      className={`w-4 h-4 flex-shrink-0 text-jotofa-navy/70 dark:text-white/70 transition-transform duration-200 ease-out ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h2>
                <div
                  id={`faq-a-${index}`}
                  role="region"
                  aria-labelledby={`faq-q-${index}`}
                  hidden={!open}
                  className="px-5 pb-4 pt-0"
                >
                  <p className="text-sm text-jotofa-text-secondary dark:text-white/75 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Closing call to action */}
        <div className="mt-14 sm:mt-16 pt-10 border-t border-jotofa-navy/10 dark:border-white/10 text-center">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-jotofa-navy dark:text-white mb-2">
            Still have a question?
          </h2>
          <p className="text-jotofa-text-secondary dark:text-white/75 text-sm sm:text-base mb-6">
            Our team can help with anything not covered here.
          </p>
          <PageLink
            page="contact"
            className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-jotofa-navy text-white dark:bg-white dark:text-jotofa-navy text-sm font-semibold transition-colors duration-150 hover:bg-jotofa-navy-deep dark:hover:bg-white/90 cursor-pointer ${focusRing} focus-visible:ring-offset-2 focus-visible:ring-offset-background`}
          >
            Contact us
            <ArrowRight className="w-4 h-4" aria-hidden />
          </PageLink>
        </div>
      </div>
    </div>
  );
}
