import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { BRAND_FOCUS } from "./action-link";
import type { SubsidiaryPhone, SubsidiaryServiceGroup } from "./types";

/* Image-led service rows: one real photo per row, with the services it
   illustrates set beside it. The photo side alternates on large screens;
   on small screens the photo always comes first. A row can show one or two
   app screenshots (phone mockups) on a tinted panel instead of a photo.
   Colours come from the company theme (see company-theme.tsx). */

interface ServiceRowsProps {
  heading: string;
  intro: string;
  groups: SubsidiaryServiceGroup[];
  /** Section id, used by the company bar and anchor links. */
  sectionId?: string;
  /** Heading id; set it when a page shows more than one ServiceRows. */
  id?: string;
  /** A link under each service that jumps to the page's form with that
   *  service preselected (the form listens for data-preselect). */
  serviceAction?: { label: string; href: string };
  /** Shown under the rows, e.g. the section's call to action. */
  footer?: ReactNode;
  /** Turns the services of a row into steps joined by a progress line that
   *  ends at this button (cp-flow-* in globals.css). */
  flow?: ReactNode;
  /** Section background: the page background or the company's soft tint. */
  tint?: boolean;
}

/* Phone mockups keep their own proportions (682 x 1425 crops of the store
   screenshots) and are sized by the panel height. */
function PhonePanel({ phones, onTint }: { phones: SubsidiaryPhone[]; onTint: boolean }) {
  return (
    <div
      className={`flex aspect-square w-full items-center justify-center gap-4 overflow-hidden rounded-2xl border border-border px-4 py-8 sm:aspect-[4/3] sm:gap-8 sm:py-10 lg:aspect-square ${
        onTint ? "bg-card" : "bg-[var(--brand-soft)]"
      }`}
    >
      {phones.map((phone) => (
        <div key={phone.src} className="relative h-full aspect-[682/1425]">
          <Image
            src={phone.src}
            alt={phone.alt}
            fill
            sizes="(min-width: 1024px) 300px, 45vw"
            className="object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.18)]"
          />
        </div>
      ))}
    </div>
  );
}

/* A step marker on the progress line: a ring in the brand colour, centred on
   the first line of the step title (14px down on phones, 16px from sm). It
   sits on the section colour so the line runs between markers. */
function FlowDot({ onTint }: { onTint: boolean }) {
  return (
    <span
      aria-hidden
      className={`absolute left-0 top-[7px] z-10 h-3.5 w-3.5 rounded-full border-2 border-[color:var(--brand-text)] sm:top-[9px] ${
        onTint ? "bg-[var(--brand-soft)]" : "bg-background"
      }`}
    />
  );
}

function ServiceRow({
  group,
  reversed,
  serviceAction,
  onTint,
  flow,
}: {
  group: SubsidiaryServiceGroup;
  reversed: boolean;
  serviceAction?: ServiceRowsProps["serviceAction"];
  onTint: boolean;
  flow?: ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <div className={`cp-reveal ${reversed ? "lg:col-span-7 lg:order-2" : "lg:col-span-7"}`}>
        {group.phones ? (
          <PhonePanel phones={group.phones} onTint={onTint} />
        ) : group.image !== undefined ? (
          <div className="cp-media relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-border bg-muted">
            <Image
              src={group.image}
              alt={group.imageAlt}
              fill
              sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, 100vw"
              className="object-cover"
            />
          </div>
        ) : (
          group.media
        )}
      </div>

      {flow ? (
        /* Steps: each service, then the button, joined by a line that fills
           as the reader moves through them. Each segment runs from its
           marker's centre to the next one (the button's marker is centred
           on the 48px button, 24px down). */
        <div className={reversed ? "lg:col-span-5 lg:order-1" : "lg:col-span-5"}>
          <ol>
            {group.services.map((service, i) => (
              <li key={service.title} className="cp-reveal relative pb-9 pl-9">
                <span
                  aria-hidden
                  className={`cp-flow-seg left-[6px] top-[14px] sm:top-[16px] ${
                    i < group.services.length - 1 ? "-bottom-[14px] sm:-bottom-[16px]" : "-bottom-[24px]"
                  }`}
                >
                  <span className="cp-flow-fill" />
                </span>
                <FlowDot onTint={onTint} />
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground text-balance">
                  {service.title}
                </h3>
                <p className="mt-2.5 max-w-prose text-base sm:text-[17px] leading-relaxed text-muted-foreground text-pretty">
                  {service.description}
                </p>
              </li>
            ))}
          </ol>
          <div className="cp-reveal relative flex min-h-12 items-center pl-9">
            <span
              aria-hidden
              className="absolute left-0 top-1/2 z-10 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-[var(--brand)]"
            />
            {flow}
          </div>
        </div>
      ) : (
      <ul className={`divide-y divide-border ${reversed ? "lg:col-span-5 lg:order-1" : "lg:col-span-5"}`}>
        {group.services.map((service) => (
          <li key={service.title} className="cp-reveal py-7 first:pt-0 last:pb-0">
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground text-balance">
              {service.title}
            </h3>
            <p className="mt-2.5 max-w-prose text-base sm:text-[17px] leading-relaxed text-muted-foreground text-pretty">
              {service.description}
            </p>
            {serviceAction && (
              <a
                href={serviceAction.href}
                data-preselect={service.title}
                data-sell="row"
                className={`group mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[color:var(--brand-text)]/40 px-5 text-[15px] font-semibold text-[var(--brand-text)] transition-colors duration-150 ease-out hover:border-[color:var(--brand)] hover:bg-[var(--brand)] hover:text-[var(--brand-on)] ${BRAND_FOCUS}`}
              >
                {serviceAction.label}
                <span className="sr-only">: {service.title}</span>
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                />
              </a>
            )}
          </li>
        ))}
      </ul>
      )}
    </div>
  );
}

export function ServiceRows({
  heading,
  intro,
  groups,
  sectionId,
  id = "services-heading",
  serviceAction,
  footer,
  flow,
  tint = false,
}: ServiceRowsProps) {
  return (
    <section
      id={sectionId}
      aria-labelledby={id}
      className={`border-t border-border ${tint ? "bg-[var(--brand-soft)]" : "bg-background"}`}
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
        <div className="cp-reveal max-w-2xl">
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
              key={group.image ?? (group.phones ? group.phones.map((p) => p.src).join() : group.mediaKey)}
              group={group}
              reversed={i % 2 === 1}
              serviceAction={serviceAction}
              onTint={tint}
              flow={flow}
            />
          ))}
        </div>

        {footer && <div className="cp-reveal mt-14 sm:mt-16">{footer}</div>}
      </div>
    </section>
  );
}
