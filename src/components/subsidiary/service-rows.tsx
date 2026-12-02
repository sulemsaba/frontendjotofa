import Image from "next/image";
import type { SubsidiaryPhone, SubsidiaryServiceGroup } from "./types";

/* Image-led service rows: one real photo per row, with the services it
   illustrates set beside it. The photo side alternates on large screens;
   on small screens the photo always comes first. A row can show one or two
   app screenshots (phone mockups) on a tinted panel instead of a photo. */

interface ServiceRowsProps {
  heading: string;
  intro: string;
  groups: SubsidiaryServiceGroup[];
  /** Heading id; set it when a page shows more than one ServiceRows. */
  id?: string;
}

/* Phone mockups keep their own proportions (682 x 1425 crops of the store
   screenshots) and are sized by the panel height. */
function PhonePanel({ phones }: { phones: SubsidiaryPhone[] }) {
  return (
    <div className="flex aspect-square w-full items-center justify-center gap-4 overflow-hidden rounded-2xl border border-border bg-muted px-4 py-8 sm:aspect-[4/3] sm:gap-8 sm:py-10 lg:aspect-square">
      {phones.map((phone) => (
        <div key={phone.src} className="relative h-full aspect-[682/1425]">
          <Image
            src={phone.src}
            alt={phone.alt}
            fill
            sizes="(min-width: 1024px) 300px, 45vw"
            className="object-contain drop-shadow-[0_12px_20px_rgba(0,20,40,0.18)]"
          />
        </div>
      ))}
    </div>
  );
}

function ServiceRow({ group, reversed }: { group: SubsidiaryServiceGroup; reversed: boolean }) {
  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <div className={reversed ? "lg:col-span-7 lg:order-2" : "lg:col-span-7"}>
        {group.phones ? (
          <PhonePanel phones={group.phones} />
        ) : (
          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-border bg-muted">
            <Image
              src={group.image}
              alt={group.imageAlt}
              fill
              sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </div>

      <ul className={`divide-y divide-border ${reversed ? "lg:col-span-5 lg:order-1" : "lg:col-span-5"}`}>
        {group.services.map((service) => (
          <li key={service.title} className="py-7 first:pt-0 last:pb-0">
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground text-balance">
              {service.title}
            </h3>
            <p className="mt-2.5 max-w-prose text-base sm:text-[17px] leading-relaxed text-muted-foreground text-pretty">
              {service.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ServiceRows({ heading, intro, groups, id = "services-heading" }: ServiceRowsProps) {
  return (
    <section aria-labelledby={id} className="border-t border-border bg-background">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
        <div className="max-w-2xl">
          <h2
            id={id}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground text-balance"
          >
            {heading}
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
            {intro}
          </p>
        </div>

        <div className="mt-12 sm:mt-16 space-y-16 sm:space-y-20 lg:space-y-24">
          {groups.map((group, i) => (
            <ServiceRow
              key={group.image ?? group.phones.map((p) => p.src).join()}
              group={group}
              reversed={i % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
