import Image from "next/image";
import { PageLink } from "@/lib/page-context";

interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

const services: Service[] = [
  {
    id: "radio-calls",
    title: "Two-Way Radio Solutions",
    description:
      "Two-way radio networks for mission-critical communication. Coverage planning, deployment, and support across Tanzania.",
    image: "/images/utec-services/two-way-radios.jpg",
    imageAlt: "Three Motorola MOTOTRBO portable two-way radios",
    highlights: [
      "Two-way radio networks",
      "Coverage planning & optimization",
      "Field-ready deployment",
    ],
  },
  {
    id: "security-systems",
    title: "Security System Installations",
    description:
      "CCTV, access control, intrusion detection, and integrated security systems for commercial and industrial sites.",
    image: "/images/showcase/utec-installations.jpg",
    imageAlt: "Rows of wall-mounted CCTV cameras",
    highlights: [
      "HD/UHD CCTV with mobile viewing",
      "Biometric access control & gates",
      "Intruder alarms & fire detection",
    ],
  },
  {
    id: "safety-security-sales",
    title: "Safety and Security Systems Sales",
    description:
      "Trusted security and safety equipment for commercial, industrial, and institutional clients. Certified, standards-compliant.",
    image: "/images/showcase/utec-safety.jpg",
    imageAlt: "Technician testing equipment at a workbench",
    highlights: [
      "Safety boots, helmets & hi-vis gear",
      "Metal detectors & screening mirrors",
      "ICOM portable radios & power backup",
    ],
  },
  {
    id: "general-ict",
    title: "General ICT & IT",
    description:
      "IT infrastructure, hardware, software, and support for modern enterprises. Networking, cabling, and cloud solutions.",
    image: "/images/showcase/utec-it-ict.jpg",
    imageAlt: "Laptop on an office desk by a window",
    highlights: [
      "Enterprise laptops, desktops & peripherals",
      "Networking, switches & structured cabling",
      "Video conferencing & cloud storage",
    ],
  },
  {
    id: "solar",
    title: "Solar Solutions",
    description:
      "High-efficiency solar systems that cut electricity bills by up to 70%. Lighting, water heaters, and street lighting.",
    image: "/images/showcase/utec-solar.jpg",
    imageAlt: "Rows of solar panels in an open field",
    highlights: [
      "Home & office solar lighting",
      "Solar water heaters",
      "Solar street lights & water pumping",
    ],
  },
];

function ServiceBand({
  service,
  reversed,
}: {
  service: Service;
  reversed: boolean;
}) {
  return (
    <div className="relative w-full py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          {/* Text */}
          <div className={reversed ? "lg:order-2" : ""}>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-4 leading-tight">
              {service.title}
            </h3>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6 max-w-lg">
              {service.description}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 mb-8 max-w-lg">
              {service.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <span
                    aria-hidden
                    className="mt-[0.6em] w-1.5 h-1.5 rounded-full bg-foreground/40 shrink-0"
                  />
                  <span className="text-sm text-foreground/85">{h}</span>
                </li>
              ))}
            </ul>

            <PageLink
              page="contact"
              className="inline-flex items-center px-6 py-3 rounded-full border border-foreground/20 text-foreground hover:bg-foreground/5 hover:border-foreground/35 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jotofa-navy dark:focus-visible:ring-jotofa-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Talk to our team
            </PageLink>
          </div>

          {/* Image */}
          <div className={reversed ? "lg:order-1" : ""}>
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-border">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function UtecServices() {
  return (
    <section
      className="relative w-full bg-background border-t border-border"
      aria-labelledby="utec-services-heading"
    >
      {/* Section header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 lg:pt-24 pb-2">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <h2
            id="utec-services-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground"
          >
            Five core expertise areas
          </h2>
          <p className="text-muted-foreground max-w-md text-base leading-relaxed">
            Comprehensive ICT and telecom solutions designed for the modern enterprise - engineered, deployed, and supported locally.
          </p>
        </div>
      </div>

      {/* Full-width service bands, alternating image side */}
      <div className="divide-y divide-border">
        {services.map((s, i) => (
          <ServiceBand key={s.id} service={s} reversed={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
