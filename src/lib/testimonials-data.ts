/* ──────────────────────────────────────────────────────────────────────────
   Client testimonials.

   Client organisations and individuals are deliberately NOT named: a quote
   only carries a name once that client has approved it in writing. Each
   entry shows the person's role and a generic description of the client.
   ────────────────────────────────────────────────────────────────────────── */

export interface Testimonial {
  quote: string;
  /** Job title of the person quoted, e.g. "Facilities Manager". */
  role: string;
  /** Generic, non-identifying client description, e.g. "Commercial office tower". */
  client: string;
  location: string;
}

/* Group-level testimonials - used on the home page */
export const homeTestimonials: Testimonial[] = [
  {
    quote:
      "JOTOFA Group has been a trusted partner for over six years. Their diversified expertise means we can rely on a single group for ICT, security, and facility services - saving us time, cost, and coordination overhead.",
    role: "Chief Operations Officer",
    client: "Holding company",
    location: "Dar es Salaam",
  },
  {
    quote:
      "What sets JOTOFA apart is their consistency. Whether it is a cleaning contract in Mwanza or a network installation in Dodoma, the quality and professionalism is identical. They behave like a true national partner.",
    role: "Procurement Director",
    client: "Trading company",
    location: "Arusha",
  },
  {
    quote:
      "We chose JOTOFA because they understand the Tanzanian business environment. Their team is responsive, their reporting is transparent, and they genuinely invest in long-term relationships.",
    role: "Managing Director",
    client: "Trading company",
    location: "Tanga",
  },
];

/* Strategy page - investors and strategic partners */
export const strategyTestimonials: Testimonial[] = [
  {
    quote:
      "JOTOFA's strategic roadmap is one of the clearest I have seen from a mid-sized East African group. Their disciplined approach to capital allocation and regional expansion gives us real confidence as an investor.",
    role: "Investment Partner",
    client: "Investment firm",
    location: "Nairobi",
  },
  {
    quote:
      "Their decision to verticalize across ICT, cleaning, and staffing creates real moats. Each subsidiary feeds the others - and that integrated model is hard to replicate.",
    role: "Senior Analyst",
    client: "Equity research firm",
    location: "Dar es Salaam",
  },
  {
    quote:
      "We partnered with JOTOFA on a regional expansion initiative. Their governance, reporting cadence, and risk discipline are at the level of much larger groups - impressive for their size.",
    role: "Regional Director",
    client: "Investment fund",
    location: "Frankfurt",
  },
];

/* CSR page - community partners and beneficiaries */
export const csrTestimonials: Testimonial[] = [
  {
    quote:
      "JOTOFA's scholarship program put three of our top students through university. They did not just write a cheque - they mentored the students and offered internships. That is real social investment.",
    role: "Head Teacher",
    client: "Secondary school",
    location: "Dar es Salaam",
  },
  {
    quote:
      "When our district needed a community health screening drive, JOTOFA showed up with staff, transport, and supplies within a week. Their speed of response to community needs is unmatched.",
    role: "District Health Coordinator",
    client: "District hospital",
    location: "Pwani Region",
  },
  {
    quote:
      "The tree-planting drive JOTOFA ran in our ward changed how young people here think about the environment. Two years later, the trees are growing - and so is a generation of environmental stewards.",
    role: "Ward Executive Officer",
    client: "Ward office",
    location: "Pwani Region",
  },
];

/* UTEC - ICT & Telecom clients */
export const utecTestimonials: Testimonial[] = [
  {
    quote:
      "UTEC redesigned our entire campus network - fiber backbone, Wi-Fi coverage, and a unified VoIP system. Downtime has dropped from weekly outages to zero in eight months. Truly transformational.",
    role: "IT Manager",
    client: "University college",
    location: "Dodoma",
  },
  {
    quote:
      "We migrated 14 branches to UTEC's cloud infrastructure with zero data loss and no customer-facing downtime. Their migration playbook and 24/7 support team are best-in-class in East Africa.",
    role: "Chief Technology Officer",
    client: "Microfinance bank",
    location: "Arusha",
  },
  {
    quote:
      "After a ransomware scare, UTEC's cybersecurity team did a full audit, deployed endpoint protection, and trained our staff. Six months later, we passed our compliance audit on the first try.",
    role: "Operations Director",
    client: "Insurance company",
    location: "Dar es Salaam",
  },
];

/* Cleaning & Maids - commercial and residential clients */
export const cleaningTestimonials: Testimonial[] = [
  {
    quote:
      "We outsourced daily cleaning for our 9-floor office tower to JOTOFA. Their team is uniformed, ID-badged, supervised, and trained on safety. Our tenant complaints dropped to near zero.",
    role: "Facilities Manager",
    client: "Commercial office tower",
    location: "Dar es Salaam",
  },
  {
    quote:
      "After our factory renovation, JOTOFA's post-construction crew cleaned 4,500 m² of floor, machinery, and ducts in three days. The site was ready for production on schedule. Excellent work.",
    role: "Plant Manager",
    client: "Manufacturing plant",
    location: "Morogoro",
  },
  {
    quote:
      "JOTOFA's housekeeping team runs our 42-room lodge year-round. Linen, rooms, common areas, and kitchen - all spotless, every day, every season. Our guest reviews have never been better.",
    role: "General Manager",
    client: "Safari lodge",
    location: "Manyara",
  },
];

/* Staffing & Labour Supply - corporate clients */
export const staffingTestimonials: Testimonial[] = [
  {
    quote:
      "We needed 80 trained warehouse workers in 10 days for a seasonal peak. JOTOFA delivered 84 - vetted, inducted, and ready. Their payroll and compliance handling saved us weeks of admin.",
    role: "Human Resources Director",
    client: "Manufacturing company",
    location: "Tanga",
  },
  {
    quote:
      "JOTOFA handled our entire payroll for 240 contracted staff across 6 sites for two years. Tax, NSSF, allowances, payslips - all accurate, all on time, zero complaints from staff.",
    role: "Finance Manager",
    client: "Agricultural company",
    location: "Mbeya",
  },
  {
    quote:
      "When we needed a Plant Manager urgently, JOTOFA's executive search team presented three qualified candidates in two weeks. We hired one and he has been excellent. Real recruitment expertise.",
    role: "Managing Director",
    client: "Beverage manufacturer",
    location: "Dar es Salaam",
  },
];
