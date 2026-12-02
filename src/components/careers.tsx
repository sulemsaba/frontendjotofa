"use client";

import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import {
  Search,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Briefcase,
  ArrowRight,
  X,
  Globe,
  Share2,
  Check,
} from "lucide-react";
import { PageLink } from "@/lib/page-context";
import type { PageId } from "@/lib/page-context";
import { JobApplyModal, getDeadlineInfo } from "@/components/job-apply-modal";
import { getJobs, getSubsidiaries, type PublicJob, type PublicSubsidiary } from "@/lib/api";
import { COMPANIES } from "@/lib/companies";
import Image from "next/image";

/* ─────────────────────────────────────────────
   TYPES
   ───────────────────────────────────────────── */

interface Job {
  id: string;
  /** Set only for jobs loaded from the careers backend; demo openings have none. */
  backendId?: string;
  /** Subsidiary key from the backend, when it sends one. */
  subKey?: string;
  title: string;
  category: string;
  company: string;
  location: string;
  remote: boolean;
  type: string;
  description: string;
  qualifications: string[];
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  deadline: string;
}

interface SubsidiaryTab {
  key: string;
  label: string;
}

interface HeroData {
  name: string;
  tagline: string;
  /** Logo shown on a white plate. Leave empty to use the monogram instead. */
  logo: string;
  monogram?: string;
  heroImage: string;
  stats: { label: string; value: string }[];
}

/* ─────────────────────────────────────────────
   DATA
   ───────────────────────────────────────────── */

const defaultSubsidiaryTabs: SubsidiaryTab[] = [
  { key: "all", label: "All Jobs" },
  { key: "jotofa", label: "JOTOFA GROUP" },
  ...COMPANIES.map((c) => ({ key: c.slug, label: c.name })),
];

const groupHero: HeroData = {
  name: "JOTOFA GROUP",
  tagline:
    "Delivering excellence across industries through ICT, professional cleaning, staffing and food retail",
  logo: "/images/jotofa-logo-light.png",
  heroImage: "/images/jotofa-hero-1.jpeg",
  stats: [
    { label: "Employees", value: "500+" },
    { label: "Subsidiaries", value: String(COMPANIES.length) },
    { label: "Location", value: "Tanzania" },
  ],
};

/* ── Dynamic hero data per subsidiary ── */
const subsidiaryHeroData: Record<string, HeroData> = {
  jotofa: groupHero,
  all: {
    ...groupHero,
    tagline: "Explore career opportunities across all our subsidiaries",
  },
  utec: {
    name: "UTEC Solutions",
    tagline:
      "Driving digital transformation through innovative technology solutions",
    logo: "/images/utec-logo-trim.png",
    heroImage: "/images/jotofa-hero-4.jpeg",
    stats: [
      { label: "Focus", value: "ICT & telecoms" },
      { label: "Location", value: "Tanzania" },
    ],
  },
  cleaning: {
    name: "Cleaning & Maids",
    tagline:
      "Setting the standard for professional cleaning services across Tanzania",
    logo: "",
    monogram: "C&M",
    heroImage: "/images/subsidiaries/cleaning.jpg",
    stats: [
      { label: "Focus", value: "Cleaning services" },
      { label: "Location", value: "Tanzania" },
    ],
  },
  staffing: {
    name: "Staffing & Labour",
    tagline:
      "Connecting talent with opportunity - powering Tanzania's workforce",
    logo: "",
    monogram: "S&L",
    heroImage: "/images/subsidiaries/staffing.jpg",
    stats: [
      { label: "Focus", value: "Staffing & labour supply" },
      { label: "Location", value: "Tanzania" },
    ],
  },
  foodbank: {
    name: "JOTOFA FoodBank",
    tagline: "Food and grocery shops in Tanzania, and the MangiPlus shopping app",
    logo: "",
    monogram: "FB",
    heroImage: "/images/foodbank/groceries-home.jpg",
    stats: [
      { label: "Focus", value: "Food & grocery retail" },
      { label: "Location", value: "Tanzania" },
    ],
  },
};

/* Where the hero's "About" link goes for each tab. */
const heroAboutPage: Record<string, PageId> = {
  jotofa: "about",
  all: "about",
  ...Object.fromEntries(COMPANIES.map((c) => [c.slug, c.page])),
};

/* Company → subsidiary key mapping for filtering */
const fallbackCompanyToSubKey: Record<string, string> = {
  "JOTOFA GROUP": "jotofa",
  "JOTOFA Group": "jotofa", // older backend spelling
  ...Object.fromEntries(COMPANIES.flatMap((c) => [[c.name, c.slug], [c.fullName, c.slug]])),
};

/** A date `days` from today as "YYYY-MM-DD", so demo openings never go stale. */
function daysFromToday(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/* ── Demo openings ──
   Shown when no live careers backend is reachable (e.g. the public
   preview/demo deployment) so the page is fully populated instead of empty.
   Real API jobs always take precedence when available. Deadlines are relative
   to the day the page loads, so the openings always read as open. Demo jobs
   have no backendId: the apply modal offers email instead of a form the API
   would reject. "JOTOFA GROUP" roles show under the JOTOFA GROUP tab. */
function buildDemoJobs(): Job[] {
  return [
    {
      id: "demo-utec-network-engineer",
      title: "Network Engineer",
      category: "Information Technology",
      company: "UTEC Solutions",
      location: "Dar es Salaam",
      remote: false,
      type: "Full-time",
      description:
        "Design, deploy, and maintain enterprise networks and two-way radio infrastructure for clients across Tanzania.",
      qualifications: [
        "Bachelor's degree in Telecommunications, IT, or a related field",
        "3+ years in network engineering or a similar role",
        "CCNA/CCNP certification is an added advantage",
      ],
      responsibilities: [
        "Plan and configure LAN/WAN, VoIP, and radio networks",
        "Monitor network performance and resolve incidents",
        "Support field deployments and client site surveys",
      ],
      requirements: [
        "Strong knowledge of routing, switching, and network security",
        "Willingness to travel to client sites",
        "Fluent in English and Kiswahili",
      ],
      benefits: [
        "Competitive salary",
        "Health insurance",
        "Professional certification support",
        "Career growth within UTEC",
      ],
      deadline: daysFromToday(21),
    },
    {
      id: "demo-utec-field-technician",
      title: "Field Technician (Radio & Security Systems)",
      category: "Engineering & Field Services",
      company: "UTEC Solutions",
      location: "Arusha",
      remote: false,
      type: "Full-time",
      description:
        "Install, commission, and service CCTV, access control, and two-way radio systems at commercial and industrial sites.",
      qualifications: [
        "Diploma in Electronics, Electrical, or Telecommunications",
        "2+ years installing security or radio systems",
      ],
      responsibilities: [
        "Install and configure CCTV, alarms, and radio equipment",
        "Carry out preventive maintenance and fault repair",
        "Document work and train clients on basic use",
      ],
      requirements: [
        "Comfortable working at heights and on-site",
        "Valid driving licence preferred",
        "Available for regional travel",
      ],
      benefits: [
        "Competitive salary",
        "Field allowance",
        "Tools and uniform provided",
        "On-the-job training",
      ],
      deadline: daysFromToday(28),
    },
    {
      id: "demo-utec-solar-technician",
      title: "Solar Installation Technician",
      category: "Engineering & Field Services",
      company: "UTEC Solutions",
      location: "Dodoma",
      remote: false,
      type: "Contract",
      description:
        "Install and maintain solar power systems, water heaters, and street lighting for homes, offices, and institutions.",
      qualifications: [
        "Certificate or Diploma in Electrical or Renewable Energy",
        "Hands-on solar installation experience",
      ],
      responsibilities: [
        "Mount panels, wiring, inverters, and batteries",
        "Test and commission installed systems",
        "Advise clients on system care and safety",
      ],
      requirements: [
        "Knowledge of electrical safety standards",
        "Physically fit for installation work",
        "Regional travel as required",
      ],
      benefits: [
        "Attractive contract rate",
        "Field allowance",
        "Path to a permanent role",
        "Renewable-energy training",
      ],
      deadline: daysFromToday(35),
    },
    {
      id: "demo-cleaning-supervisor",
      title: "Cleaning Site Supervisor",
      category: "Operations",
      company: "Cleaning & Maids",
      location: "Dar es Salaam",
      remote: false,
      type: "Full-time",
      description:
        "Lead cleaning teams at client sites, ensuring quality, safety, and consistent service standards every day.",
      qualifications: [
        "Certificate in facility management or equivalent experience",
        "2+ years supervising cleaning or facility teams",
      ],
      responsibilities: [
        "Schedule, brief, and supervise cleaning crews",
        "Conduct quality checks and client walkthroughs",
        "Manage supplies, equipment, and safety compliance",
      ],
      requirements: [
        "Strong leadership and communication skills",
        "Attention to detail",
        "Reliable and punctual",
      ],
      benefits: [
        "Competitive salary",
        "Health cover",
        "Uniform provided",
        "Team leadership training",
      ],
      deadline: daysFromToday(14),
    },
    {
      id: "demo-cleaning-cleaner",
      title: "Professional Cleaner",
      category: "Operations",
      company: "Cleaning & Maids",
      location: "Mwanza",
      remote: false,
      type: "Full-time",
      description:
        "Deliver high-standard commercial, residential, and industrial cleaning as part of a supervised, uniformed team.",
      qualifications: [
        "Primary or secondary education",
        "Prior cleaning experience is an advantage",
      ],
      responsibilities: [
        "Perform daily cleaning to set checklists",
        "Handle equipment and chemicals safely",
        "Report issues to your site supervisor",
      ],
      requirements: [
        "Reliable, honest, and hardworking",
        "Able to follow safety procedures",
        "Available for shift work",
      ],
      benefits: [
        "Steady monthly pay",
        "Uniform and PPE provided",
        "On-the-job training",
        "Opportunities to advance",
      ],
      deadline: daysFromToday(30),
    },
    {
      id: "demo-cleaning-qa",
      title: "Quality Assurance Officer",
      category: "Quality Assurance",
      company: "Cleaning & Maids",
      location: "Dar es Salaam",
      remote: false,
      type: "Full-time",
      description:
        "Audit cleaning sites against service standards and drive continuous improvement across client contracts.",
      qualifications: [
        "Diploma or Degree in a relevant field",
        "Experience in quality control or facility auditing",
      ],
      responsibilities: [
        "Conduct scheduled and surprise site audits",
        "Track KPIs and client satisfaction",
        "Recommend and follow up on corrective actions",
      ],
      requirements: [
        "Detail-oriented with good reporting skills",
        "Comfortable using checklists and simple software",
        "Willing to travel between sites",
      ],
      benefits: [
        "Competitive salary",
        "Health insurance",
        "Performance bonus",
        "Career development",
      ],
      deadline: daysFromToday(42),
    },
    {
      id: "demo-staffing-recruiter",
      title: "Recruitment Consultant",
      category: "Human Resources",
      company: "Staffing & Labour",
      location: "Dar es Salaam",
      remote: false,
      type: "Full-time",
      description:
        "Source, screen, and place skilled and semi-skilled talent for corporate clients across Tanzania.",
      qualifications: [
        "Degree in HR, Business, or a related field",
        "1-3 years in recruitment or HR",
      ],
      responsibilities: [
        "Manage the full recruitment cycle",
        "Build candidate pipelines and client relationships",
        "Coordinate interviews, onboarding, and placements",
      ],
      requirements: [
        "Excellent communication and negotiation skills",
        "Strong organisation and follow-through",
        "Fluent in English and Kiswahili",
      ],
      benefits: [
        "Base salary plus placement commission",
        "Health cover",
        "HR certification support",
        "Fast-track growth",
      ],
      deadline: daysFromToday(18),
    },
    {
      id: "demo-staffing-payroll",
      title: "HR & Payroll Officer",
      category: "Human Resources",
      company: "Staffing & Labour",
      location: "Dar es Salaam",
      remote: false,
      type: "Full-time",
      description:
        "Run accurate payroll and HR administration for outsourced staff across multiple client sites.",
      qualifications: [
        "Degree or Diploma in HR, Accounting, or a related field",
        "Experience with payroll and statutory filings (PAYE, NSSF)",
      ],
      responsibilities: [
        "Process monthly payroll and payslips",
        "Maintain staff records and contracts",
        "Ensure statutory and labour-law compliance",
      ],
      requirements: [
        "Strong numeracy and confidentiality",
        "Proficiency in spreadsheets and payroll tools",
        "High accuracy under deadlines",
      ],
      benefits: [
        "Competitive salary",
        "Health insurance",
        "Training in HR systems",
        "Stable, professional environment",
      ],
      deadline: daysFromToday(25),
    },
    {
      id: "demo-group-finance",
      title: "Group Finance Officer",
      category: "Finance & Administration",
      company: "JOTOFA GROUP",
      location: "Dar es Salaam",
      remote: false,
      type: "Full-time",
      description:
        "Support group-level financial reporting, budgeting, and controls across all four subsidiaries.",
      qualifications: [
        "Degree in Accounting or Finance",
        "CPA(T) or ACCA (part-qualified acceptable)",
        "2+ years in a finance role",
      ],
      responsibilities: [
        "Prepare management accounts and reconciliations",
        "Assist with budgeting and cash-flow monitoring",
        "Support audits and statutory reporting",
      ],
      requirements: [
        "Solid knowledge of accounting standards",
        "Strong Excel and accounting-software skills",
        "High integrity and attention to detail",
      ],
      benefits: [
        "Competitive salary",
        "Health insurance",
        "Study and CPD support",
        "Group-wide career path",
      ],
      deadline: daysFromToday(45),
    },
    {
      id: "demo-group-marketing",
      title: "Marketing Executive",
      category: "Sales & Marketing",
      company: "JOTOFA GROUP",
      location: "Dar es Salaam",
      remote: true,
      type: "Full-time",
      description:
        "Grow the JOTOFA GROUP brand and generate leads across the group's ICT, cleaning, and staffing services.",
      qualifications: [
        "Degree in Marketing, Communications, or a related field",
        "1-3 years in marketing or business development",
      ],
      responsibilities: [
        "Plan and run digital and offline campaigns",
        "Manage social media and content",
        "Support proposals and client outreach",
      ],
      requirements: [
        "Creative with strong writing skills",
        "Familiar with social and design tools",
        "Fluent in English and Kiswahili",
      ],
      benefits: [
        "Competitive salary",
        "Performance bonus",
        "Health cover",
        "Room to grow the function",
      ],
      deadline: daysFromToday(32),
    },
  ];
}
const PAGE_SIZE_OPTIONS = [10, 50, 100] as const;
const CAREERS_EMAIL = "info@jotofagroup.co.tz";
const API_TIMEOUT_MS = 6000;

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy dark:focus-visible:ring-jotofa-accent";

const primaryButton = `inline-flex min-h-[44px] items-center justify-center rounded-full bg-jotofa-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-jotofa-navy-mid dark:bg-white dark:text-jotofa-navy dark:hover:bg-white/90 ${focusRing} focus-visible:ring-offset-2 focus-visible:ring-offset-card`;

const secondaryButton = `inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-input px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary dark:border-white/20 dark:hover:bg-white/10 ${focusRing}`;

const filterButton = `flex min-h-[44px] w-full items-center gap-2 rounded-xl border border-input bg-card px-4 py-3 text-sm text-foreground transition-colors hover:border-jotofa-navy/30 dark:border-white/15 dark:hover:border-white/30 ${focusRing}`;

function uniqueSorted(values: string[]) {
  return Array.from(new Set(values.filter(Boolean))).sort((a, b) => a.localeCompare(b));
}

function isClosed(job: Job) {
  return getDeadlineInfo(job.deadline)?.status === "closed";
}

/** Keep the original order, but move closed roles to the end. */
function closedLast(jobs: Job[]) {
  return [...jobs].sort((a, b) => Number(isClosed(a)) - Number(isClosed(b)));
}

/** Reject if the careers API has not answered in time, so a hung backend
    falls back to the demo openings instead of loading forever. */
function withTimeout<T>(promise: Promise<T>, ms: number) {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error("Request timed out")), ms);
    promise.then(
      (value) => {
        window.clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        window.clearTimeout(timer);
        reject(error);
      }
    );
  });
}

/** DOM id (and share-link hash) for a job row. */
function jobDomId(job: Job) {
  return `job-${job.id.replace(/[^A-Za-z0-9_-]/g, "-")}`;
}

function detailsFor(job: PublicJob, section: string) {
  return job.details
    .filter((detail) => detail.section.toLowerCase() === section)
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((detail) => detail.content);
}

function mapPublicJob(job: PublicJob): Job {
  return {
    id: job.job_id,
    backendId: job.id,
    subKey: job.subsidiary_key || undefined,
    title: job.title,
    category: job.category_name || "Uncategorized",
    company: job.company_name,
    location: job.location,
    remote: job.remote,
    type: job.type,
    description: job.description || "",
    qualifications: detailsFor(job, "qualifications"),
    responsibilities: detailsFor(job, "responsibilities"),
    requirements: detailsFor(job, "requirements"),
    benefits: detailsFor(job, "benefits"),
    deadline: job.deadline || "",
  };
}

/* Logo on a white plate (never recoloured); a monogram when no logo exists. */
function HeroMark({ hero }: { hero: HeroData }) {
  return (
    <div
      aria-hidden
      className="flex h-12 min-w-12 shrink-0 items-center justify-center rounded-xl bg-white px-3 sm:h-16 sm:min-w-16"
    >
      {hero.logo ? (
        <Image
          src={hero.logo}
          alt=""
          width={160}
          height={64}
          className="h-7 w-auto max-w-[96px] object-contain sm:h-10 sm:max-w-[128px]"
        />
      ) : (
        <span className="text-base font-bold tracking-tight text-jotofa-navy sm:text-lg">
          {hero.monogram || hero.name.charAt(0)}
        </span>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN CAREERS COMPONENT
   ───────────────────────────────────────────── */

export function Careers() {

  /* ── State ── */
  const [activeTab, setActiveTab] = useState("all");
  const [keyword, setKeyword] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedCompany, setSelectedCompany] = useState("All Companies");
  const [expandedJob, setExpandedJob] = useState<string | null>(null); // preview mode
  const [expandedFullJob, setExpandedFullJob] = useState<string | null>(null); // full details mode
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [showCompanyDropdown, setShowCompanyDropdown] = useState(false);
  const [applyJob, setApplyJob] = useState<Job | null>(null);
  const [copiedJobId, setCopiedJobId] = useState<string | null>(null);
  const [jobsData, setJobsData] = useState<Job[]>([]);
  const [apiSubsidiaries, setApiSubsidiaries] = useState<PublicSubsidiary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const scrollTarget = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    /* Show the jobs (closed roles last). A shared link (#job-...) opens that
       job's full details on the right page. */
    function showJobs(list: Job[]) {
      const sorted = closedLast(list);
      setJobsData(sorted);
      const hash = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      if (!hash.startsWith("job-")) return;
      const index = sorted.findIndex((job) => jobDomId(job) === hash);
      if (index < 0) return;
      scrollTarget.current = hash;
      setCurrentPage(Math.floor(index / PAGE_SIZE_OPTIONS[0]) + 1);
      setExpandedJob(sorted[index].id);
      setExpandedFullJob(sorted[index].id);
    }

    async function loadCareers() {
      setIsLoading(true);
      try {
        const [jobList, subsidiaryList] = await withTimeout(
          Promise.all([getJobs(), getSubsidiaries()]),
          API_TIMEOUT_MS
        );
        if (cancelled) return;
        const mapped = jobList.map(mapPublicJob);
        // Fall back to sample openings when the live API returns nothing, so
        // the demo/preview is never an empty page.
        showJobs(mapped.length ? mapped : buildDemoJobs());
        setApiSubsidiaries(subsidiaryList);
      } catch {
        if (!cancelled) {
          // No live careers backend reachable (e.g. the public preview) - show
          // demo openings instead of an error so the page stays presentable.
          showJobs(buildDemoJobs());
          setApiSubsidiaries([]);
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    loadCareers();

    return () => {
      cancelled = true;
    };
  }, []);

  const subsidiaryTabs = useMemo<SubsidiaryTab[]>(() => {
    if (!apiSubsidiaries.length) return defaultSubsidiaryTabs;
    return [
      { key: "all", label: "All Jobs" },
      { key: "jotofa", label: "JOTOFA GROUP" },
      ...apiSubsidiaries
        .filter((sub) => sub.key !== "jotofa" && sub.key !== "all")
        .sort((a, b) => a.sort_order - b.sort_order)
        .map((sub) => ({ key: sub.key, label: sub.label })),
    ];
  }, [apiSubsidiaries]);

  const categories = useMemo(
    () => ["All Categories", ...uniqueSorted(jobsData.map((job) => job.category))],
    [jobsData]
  );

  const companies = useMemo(
    () => ["All Companies", ...uniqueSorted(jobsData.map((job) => job.company))],
    [jobsData]
  );

  const companyToSubKey = useMemo(() => {
    const map: Record<string, string> = { ...fallbackCompanyToSubKey };
    apiSubsidiaries.forEach((sub) => {
      map[sub.name] = sub.key;
      map[sub.label] = sub.key;
    });
    return map;
  }, [apiSubsidiaries]);

  /* Which tab a job belongs to: "jotofa" means a group-level role. */
  const subKeyFor = useCallback(
    (job: Job) =>
      job.subKey ||
      companyToSubKey[job.company] ||
      (/jotofa/i.test(job.company) ? "jotofa" : ""),
    [companyToSubKey]
  );

  const heroDataByKey = useMemo(() => {
    const data: Record<string, HeroData> = { ...subsidiaryHeroData };
    apiSubsidiaries.forEach((sub) => {
      const fallback = subsidiaryHeroData[sub.key] || subsidiaryHeroData.jotofa;
      data[sub.key] = {
        name: sub.name,
        tagline: sub.tagline || fallback.tagline,
        logo: sub.logo || fallback.logo,
        monogram: fallback.monogram,
        heroImage: sub.hero_image || fallback.heroImage,
        stats: sub.stats?.length
          ? [...sub.stats]
              .sort((a, b) => a.sort_order - b.sort_order)
              .map((stat) => ({ label: stat.label, value: stat.value }))
          : fallback.stats,
      };
    });
    return data;
  }, [apiSubsidiaries]);

  /* ── Determine which hero to show based on tab OR company filter ── */
  const activeHeroKey = useMemo(() => {
    // If a specific company is selected via filter, use that
    if (selectedCompany !== "All Companies") {
      return companyToSubKey[selectedCompany] || activeTab;
    }
    return activeTab;
  }, [activeTab, selectedCompany, companyToSubKey]);

  /* ── Filtered Jobs (closed roles always sit at the end) ── */
  const filteredJobs = useMemo(() => {
    let result = [...jobsData];

    if (activeTab !== "all") {
      result = result.filter((job) => subKeyFor(job) === activeTab);
    }

    if (keyword.trim()) {
      const kw = keyword.toLowerCase();
      result = result.filter(
        (j) =>
          j.title.toLowerCase().includes(kw) ||
          j.category.toLowerCase().includes(kw) ||
          j.company.toLowerCase().includes(kw) ||
          (!!j.backendId && j.id.toLowerCase().includes(kw))
      );
    }

    if (selectedCategory !== "All Categories") {
      result = result.filter((j) => j.category === selectedCategory);
    }

    if (selectedCompany !== "All Companies") {
      result = result.filter((j) => j.company === selectedCompany);
    }

    return closedLast(result);
  }, [activeTab, keyword, selectedCategory, selectedCompany, subKeyFor, jobsData]);

  /* ── Pagination ── */
  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / pageSize));
  const paginatedJobs = filteredJobs.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  /* ── After a shared link opens a job, bring it into view ── */
  useEffect(() => {
    if (!scrollTarget.current) return;
    document.getElementById(scrollTarget.current)?.scrollIntoView({ block: "start" });
    scrollTarget.current = null;
  }, [expandedFullJob]);

  /* ── Handlers ── */
  const handleTabChange = useCallback((tab: string) => {
    setActiveTab(tab);
    setCurrentPage(1);
    setExpandedJob(null);
    setExpandedFullJob(null);
  }, []);

  const handleCategorySelect = useCallback((cat: string) => {
    setSelectedCategory(cat);
    setShowCategoryDropdown(false);
    setCurrentPage(1);
    setExpandedJob(null);
    setExpandedFullJob(null);
  }, []);

  const handleCompanySelect = useCallback((comp: string) => {
    setSelectedCompany(comp);
    setShowCompanyDropdown(false);
    setCurrentPage(1);
    setExpandedJob(null);
    setExpandedFullJob(null);
  }, []);

  const handleKeywordChange = useCallback((val: string) => {
    setKeyword(val);
    setCurrentPage(1);
  }, []);

  const handlePageSizeChange = useCallback((size: number) => {
    setPageSize(size);
    setCurrentPage(1);
  }, []);

  const toggleJob = useCallback(
    (id: string) => {
      if (expandedFullJob === id) {
        setExpandedFullJob(null);
        setExpandedJob(null);
      } else if (expandedJob === id) {
        setExpandedJob(null);
      } else {
        setExpandedJob(id);
        setExpandedFullJob(null);
      }
    },
    [expandedJob, expandedFullJob]
  );

  const shareJob = useCallback(async (job: Job) => {
    const url = `${window.location.origin}${window.location.pathname}#${jobDomId(job)}`;
    if (navigator.share) {
      await navigator
        .share({
          title: `${job.title} at ${job.company}`,
          text: `Check out this role: ${job.title} at ${job.company} - JOTOFA GROUP`,
          url,
        })
        .catch(() => {});
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopiedJobId(job.id);
      window.setTimeout(
        () => setCopiedJobId((current) => (current === job.id ? null : current)),
        2500
      );
    } catch {
      window.prompt("Copy this link to share the job:", url);
    }
  }, []);

  const closeAllDropdowns = useCallback(() => {
    setShowCategoryDropdown(false);
    setShowCompanyDropdown(false);
  }, []);

  const resetFilters = useCallback(() => {
    setSelectedCategory("All Categories");
    setSelectedCompany("All Companies");
    setKeyword("");
    setCurrentPage(1);
  }, []);

  /* ── Hero data for current key ── */
  const heroData = heroDataByKey[activeHeroKey] || heroDataByKey.jotofa;
  const hasFilters =
    selectedCategory !== "All Categories" ||
    selectedCompany !== "All Companies" ||
    keyword.trim() !== "";

  return (
    <section
      className="relative min-h-screen bg-background"
      onClick={closeAllDropdowns}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          closeAllDropdowns();
        }
      }}
    >
      {/* ═══════════════════════════════════════
          1. HERO BANNER
          ═══════════════════════════════════════ */}
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-jotofa-navy">
          <Image
            src={heroData.heroImage}
            alt=""
            fill
            preload
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-jotofa-navy/95 via-jotofa-navy/80 to-jotofa-navy/55" />

          <div className="relative flex min-h-[200px] flex-col justify-center gap-6 px-5 py-7 sm:min-h-[260px] sm:px-10 md:flex-row md:items-center md:justify-between">
            <div className="flex min-w-0 items-center gap-4 sm:gap-6">
              <HeroMark hero={heroData} />
              <div className="min-w-0">
                <h1 className="text-2xl font-bold tracking-tight text-white text-balance sm:text-3xl lg:text-4xl">
                  Careers at {heroData.name}
                </h1>
                <p className="mt-2 hidden max-w-xl text-sm leading-relaxed text-white/80 sm:block sm:text-base">
                  {heroData.tagline}
                </p>
              </div>
            </div>
            <dl className="flex flex-wrap gap-x-8 gap-y-2 md:hidden">
              {heroData.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs text-white/70">{stat.label}</dt>
                  <dd className="text-sm font-semibold text-white">{stat.value}</dd>
                </div>
              ))}
            </dl>

            <div className="hidden shrink-0 flex-col items-end gap-5 md:flex">
              <dl className="flex gap-8 text-right">
                {heroData.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-xs text-white/70">{stat.label}</dt>
                    <dd className="text-base font-semibold text-white">{stat.value}</dd>
                  </div>
                ))}
              </dl>
              <PageLink
                page={heroAboutPage[activeHeroKey] || "about"}
                className="rounded-full border border-white/40 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white dark:focus-visible:ring-jotofa-accent"
              >
                About {heroData.name}
              </PageLink>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════
          2. SUB NAVIGATION BAR
          ═══════════════════════════════════════ */}
      <div className="relative mt-6 border-b border-border bg-card dark:border-white/10">
        <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
          <div
            role="group"
            aria-label="Show jobs by company"
            className="scrollbar-hide -mx-1 flex items-center overflow-x-auto"
          >
            {subsidiaryTabs.map((sub) => {
              const isActive = activeTab === sub.key;
              return (
                <button
                  key={sub.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabChange(sub.key);
                  }}
                  className={`relative flex min-h-[44px] shrink-0 items-center whitespace-nowrap px-3.5 py-3 text-sm font-medium transition-colors sm:px-4 ${focusRing} focus-visible:ring-inset ${
                    isActive
                      ? "text-jotofa-navy dark:text-white"
                      : "text-jotofa-navy/70 hover:text-jotofa-navy dark:text-white/70 dark:hover:text-white"
                  }`}
                >
                  {sub.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-jotofa-navy dark:bg-white" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
        {/* Scroll hint on the right edge - mobile only */}
        <div className="pointer-events-none absolute bottom-0 right-0 top-0 w-8 bg-gradient-to-l from-card to-transparent sm:hidden" />
      </div>

      {/* ═══════════════════════════════════════
          3. SEARCH + FILTERS (one compact bar)
          ═══════════════════════════════════════ */}
      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-2">
          {/* Search input */}
          <div className="relative lg:flex-[3]">
            <label htmlFor="job-search" className="sr-only">
              Search jobs
            </label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input
              id="job-search"
              type="search"
              placeholder="Search keyword, category, or job title"
              value={keyword}
              onChange={(e) => handleKeywordChange(e.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-input bg-card py-3 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy dark:border-white/15 dark:focus-visible:ring-jotofa-accent"
            />
          </div>

          {/* Filters row: Category + Company + Clear */}
          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center lg:flex-[4]">
            {/* Category filter */}
            <div className="relative flex-1">
              <button
                type="button"
                aria-expanded={showCategoryDropdown}
                aria-label={`Category: ${selectedCategory}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setShowCategoryDropdown(!showCategoryDropdown);
                  setShowCompanyDropdown(false);
                }}
                className={filterButton}
              >
                <Briefcase className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden />
                <span className="flex-1 truncate text-left">{selectedCategory}</span>
                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden />
              </button>
              {showCategoryDropdown && (
                <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-60 overflow-y-auto rounded-2xl border border-border bg-card shadow-[0_12px_32px_-8px_rgba(0,37,63,0.25)] dark:border-white/15">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCategorySelect(cat);
                      }}
                      className={`w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-secondary dark:hover:bg-white/10 ${focusRing} focus-visible:ring-inset ${
                        cat === "All Categories" ? "hidden sm:block" : ""
                      } ${
                        selectedCategory === cat
                          ? "font-semibold text-jotofa-navy dark:text-white"
                          : "text-foreground"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Company filter */}
            <div className="relative flex-1">
              <button
                type="button"
                aria-expanded={showCompanyDropdown}
                aria-label={`Company: ${selectedCompany}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setShowCompanyDropdown(!showCompanyDropdown);
                  setShowCategoryDropdown(false);
                }}
                className={filterButton}
              >
                <Globe className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden />
                <span className="flex-1 truncate text-left">{selectedCompany}</span>
                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden />
              </button>
              {showCompanyDropdown && (
                <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-60 overflow-y-auto rounded-2xl border border-border bg-card shadow-[0_12px_32px_-8px_rgba(0,37,63,0.25)] dark:border-white/15">
                  {companies.map((comp) => (
                    <button
                      key={comp}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCompanySelect(comp);
                      }}
                      className={`w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-secondary dark:hover:bg-white/10 ${focusRing} focus-visible:ring-inset ${
                        comp === "All Companies" ? "hidden sm:block" : ""
                      } ${
                        selectedCompany === comp
                          ? "font-semibold text-jotofa-navy dark:text-white"
                          : "text-foreground"
                      }`}
                    >
                      {comp}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Clear filters */}
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className={`flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-sm font-medium text-jotofa-navy transition-colors hover:bg-secondary dark:text-white dark:hover:bg-white/10 ${focusRing}`}
              >
                <X className="h-3.5 w-3.5" aria-hidden />
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════
          4. JOB LISTINGS
          ═══════════════════════════════════════ */}
      <div className="mx-auto mb-16 mt-8 max-w-7xl px-4 sm:mb-20 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            Open positions
          </h2>
          {!isLoading && filteredJobs.length > 0 && (
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{filteredJobs.length}</span>{" "}
              {filteredJobs.length === 1 ? "position" : "positions"}
            </p>
          )}
        </div>

        {isLoading ? (
          <div
            role="status"
            className="rounded-2xl border border-border bg-card px-6 py-12 text-center dark:border-white/15"
          >
            <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-jotofa-navy/20 border-t-jotofa-navy motion-reduce:animate-none dark:border-white/20 dark:border-t-white" />
            <p className="text-sm text-muted-foreground">Loading open positions...</p>
          </div>
        ) : filteredJobs.length > 0 ? (
          <div>
            {/* Job list - one container, hairline-separated rows */}
            <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card dark:divide-white/10 dark:border-white/15">
              {paginatedJobs.map((job) => {
                const isPreview = expandedJob === job.id;
                const isFullExpanded = expandedFullJob === job.id;
                const isExpanded = isPreview || isFullExpanded;
                const deadlineInfo = getDeadlineInfo(job.deadline);
                const closed = deadlineInfo?.status === "closed";
                const domId = jobDomId(job);
                const panelId = `${domId}-details`;
                const meta = [
                  job.company,
                  job.category,
                  job.location,
                  job.remote ? "Remote" : null,
                  job.type,
                ].filter(Boolean);
                const details = [
                  { title: "Position Responsibilities", items: job.responsibilities },
                  { title: "Qualifications", items: job.qualifications },
                  { title: "Requirements", items: job.requirements },
                  { title: "Benefits", items: job.benefits },
                ].filter((section) => section.items.length > 0);

                return (
                  <article key={job.id} id={domId} className="scroll-mt-24">
                    {/* ─── Row: title + meta left, deadline + Apply right ─── */}
                    <div className="relative flex flex-col gap-3 px-4 py-4 transition-colors hover:bg-secondary/60 sm:px-6 lg:flex-row lg:items-center lg:gap-8 dark:hover:bg-white/[0.04]">
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[15px] font-semibold leading-snug text-jotofa-navy sm:text-base dark:text-white">
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            aria-controls={isExpanded ? panelId : undefined}
                            onClick={() => toggleJob(job.id)}
                            className="flex items-start gap-2 text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-jotofa-navy dark:focus-visible:after:ring-jotofa-accent"
                          >
                            <ChevronRight
                              aria-hidden
                              className={`mt-0.5 h-4 w-4 shrink-0 transition-transform duration-200 ${
                                isExpanded
                                  ? "rotate-90 text-jotofa-navy dark:text-white"
                                  : "text-muted-foreground"
                              }`}
                            />
                            <span>{job.title}</span>
                          </button>
                        </h3>
                        <p className="mt-1 pl-6 text-sm text-muted-foreground">
                          {meta.join(" · ")}
                        </p>
                        {job.backendId && (
                          <p className="mt-0.5 pl-6 text-xs text-muted-foreground">
                            Req ID: {job.id}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-4 pl-6 lg:shrink-0 lg:justify-end lg:pl-0">
                        {deadlineInfo ? (
                          <p
                            className={`whitespace-nowrap text-sm ${
                              deadlineInfo.status === "urgent"
                                ? "font-semibold text-foreground"
                                : "text-muted-foreground"
                            }`}
                          >
                            {deadlineInfo.label}
                          </p>
                        ) : (
                          <span />
                        )}
                        {!closed && (
                          <button
                            type="button"
                            onClick={() => setApplyJob(job)}
                            className={`${primaryButton} relative z-10`}
                          >
                            Apply Now<span className="sr-only"> for {job.title}</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* ─── Preview Mode (first click) ─── */}
                    {isPreview && !isFullExpanded && (
                      <div
                        id={panelId}
                        className="border-t border-border pb-5 pl-10 pr-4 pt-4 sm:pl-12 sm:pr-6 dark:border-white/10"
                      >
                        <p className="line-clamp-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                          {job.description}
                        </p>
                        <button
                          type="button"
                          onClick={() => setExpandedFullJob(job.id)}
                          className={`${secondaryButton} mt-4`}
                        >
                          See full details
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden />
                        </button>
                      </div>
                    )}

                    {/* ─── Full Details Mode ─── */}
                    {isFullExpanded && (
                      <div
                        id={panelId}
                        className="border-t border-border pb-6 pl-10 pr-4 pt-5 sm:pl-12 sm:pr-6 dark:border-white/10"
                      >
                        <div className="max-w-4xl">
                          {job.remote && (
                            <p className="mb-5 rounded-lg border border-border px-4 py-3 text-sm leading-relaxed text-foreground dark:border-white/15">
                              This is a remote role. You can work from anywhere
                              in Tanzania with reliable internet access.
                              Occasional travel to the {job.location} office may
                              be required for team meetings and collaboration.
                            </p>
                          )}

                          <p className="mb-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                            {job.description}
                          </p>

                          <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
                            {details.map((section) => (
                              <div key={section.title}>
                                <h4 className="mb-3 text-sm font-semibold text-foreground">
                                  {section.title}
                                </h4>
                                <ul className="space-y-2">
                                  {section.items.map((item, i) => (
                                    <li
                                      key={i}
                                      className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                                    >
                                      <span
                                        aria-hidden
                                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-jotofa-navy dark:bg-white/70"
                                      />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>

                          <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center dark:border-white/10">
                            {deadlineInfo && (
                              <p
                                className={`text-sm sm:mr-auto ${
                                  deadlineInfo.status === "open"
                                    ? "text-muted-foreground"
                                    : "font-semibold text-foreground"
                                }`}
                              >
                                {closed
                                  ? `Applications closed. The deadline was ${deadlineInfo.date}.`
                                  : deadlineInfo.status === "urgent"
                                    ? `${deadlineInfo.label} (${deadlineInfo.date})`
                                    : deadlineInfo.label}
                              </p>
                            )}
                            {!closed && (
                              <button
                                type="button"
                                onClick={() => setApplyJob(job)}
                                className={primaryButton}
                              >
                                Apply Now<span className="sr-only"> for {job.title}</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => shareJob(job)}
                              className={secondaryButton}
                            >
                              {copiedJobId === job.id ? (
                                <>
                                  <Check className="h-3.5 w-3.5" aria-hidden />
                                  Link copied
                                </>
                              ) : (
                                <>
                                  <Share2 className="h-3.5 w-3.5" aria-hidden />
                                  Share
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {/* ═══════════════════════════════════════
                PAGINATION
                ═══════════════════════════════════════ */}
            <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-border pt-4 sm:flex-row dark:border-white/10">
              {/* Items per page + Range text */}
              <div className="flex w-full items-center justify-between sm:w-auto sm:gap-4">
                <label className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="hidden sm:inline">Items per page:</span>
                  <span className="sm:hidden">Per page:</span>
                  <select
                    value={pageSize}
                    onChange={(e) =>
                      handlePageSizeChange(Number(e.target.value))
                    }
                    className={`min-h-[44px] rounded-lg border border-input bg-background px-2 py-1.5 text-sm text-foreground dark:border-white/15 ${focusRing}`}
                  >
                    {PAGE_SIZE_OPTIONS.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </label>

                <span className="text-sm text-muted-foreground">
                  {(currentPage - 1) * pageSize + 1}-
                  {Math.min(currentPage * pageSize, filteredJobs.length)} of{" "}
                  {filteredJobs.length}
                </span>
              </div>

              {/* Navigation arrows - compact on mobile */}
              <nav aria-label="Job list pages" className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((p) => Math.max(1, p - 1))
                  }
                  disabled={currentPage === 1}
                  className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-30 dark:hover:bg-white/10 ${focusRing}`}
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-4 w-4 text-foreground" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter((page) => {
                    // Show first, last, current, and neighbors
                    if (totalPages <= 5) return true;
                    if (page === 1 || page === totalPages) return true;
                    if (Math.abs(page - currentPage) <= 1) return true;
                    return false;
                  })
                  .map((page, idx, arr) => {
                    // Insert ellipsis where there are gaps
                    const prevPage = arr[idx - 1];
                    const hasGap = prevPage && page - prevPage > 1;
                    return (
                      <span key={page} className="flex items-center">
                        {hasGap && (
                          <span className="px-1 text-sm text-muted-foreground">...</span>
                        )}
                        <button
                          type="button"
                          onClick={() => setCurrentPage(page)}
                          aria-current={currentPage === page ? "page" : undefined}
                          aria-label={`Page ${page}`}
                          className={`h-11 w-11 rounded-lg text-sm font-medium transition-colors ${focusRing} ${
                            currentPage === page
                              ? "bg-jotofa-navy text-white dark:bg-white dark:text-jotofa-navy"
                              : "text-foreground hover:bg-secondary dark:hover:bg-white/10"
                          }`}
                        >
                          {page}
                        </button>
                      </span>
                    );
                  })}
                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={currentPage === totalPages}
                  className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-30 dark:hover:bg-white/10 ${focusRing}`}
                  aria-label="Next page"
                >
                  <ChevronRight className="h-4 w-4 text-foreground" />
                </button>
              </nav>
            </div>
          </div>
        ) : (
          /* ═══════════════════════════════════════
             EMPTY STATE
             ═══════════════════════════════════════ */
          <div className="rounded-2xl border border-border bg-card px-6 py-12 text-center sm:py-16 dark:border-white/15">
            <h3 className="text-lg font-bold text-foreground">
              {hasFilters ? "No positions found" : `No open positions at ${heroData.name} right now`}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              {hasFilters
                ? "We couldn't find any positions matching your criteria. Try adjusting your filters or search terms."
                : "New roles are posted here when they open. You can also send us your CV and we will keep it on file."}
            </p>
            <button
              type="button"
              onClick={() => {
                resetFilters();
                handleTabChange("all");
              }}
              className={`${primaryButton} mt-6`}
            >
              View all positions
            </button>
          </div>
        )}
      </div>

      {/* ═══════════════════════════════════════
          5. CV ON FILE
          ═══════════════════════════════════════ */}
      <div id="talent-community" className="scroll-mt-20 bg-jotofa-navy">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:gap-10 sm:px-6 sm:py-20 md:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white text-balance sm:text-3xl lg:text-4xl">
              Don&apos;t see the right role?
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Send us your CV and a short note about the work you are looking
              for. We welcome experienced professionals and people starting
              their careers, across UTEC Solutions, Cleaning &amp; Maids,
              Staffing &amp; Labour and JOTOFA FoodBank.
            </p>
            <a
              href={`mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent("CV - JOTOFA GROUP careers")}`}
              className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-jotofa-navy transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-jotofa-navy dark:focus-visible:ring-jotofa-accent"
            >
              Email your CV
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <p className="mt-3 text-sm text-white/70">{CAREERS_EMAIL}</p>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl sm:aspect-[4/3]">
            <Image
              src="/images/jotofa-hero-2.jpeg"
              alt="JOTOFA GROUP team members at the office"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[50%_35%]"
            />
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════
          6. APPLY MODAL
          ═══════════════════════════════════════ */}
      {applyJob && (
        <JobApplyModal
          job={applyJob}
          isOpen={!!applyJob}
          onClose={() => setApplyJob(null)}
        />
      )}
    </section>
  );
}
