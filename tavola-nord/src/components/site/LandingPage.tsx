import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { OpeningHours } from "@/components/site/OpeningHours";
import { WhatsOn, type NightOut } from "@/components/site/WhatsOn";
import { brand, type Photo } from "@/config/brand";
import { getDictionary } from "@/i18n/dictionaries";
import { landing, type LandingKey } from "@/i18n/landing";
import { routes, type Locale } from "@/i18n/routes";

/** The karaoke, football and drinks pages: what it is, when it's on, how to get there. */
export function LandingPage({ locale, page, today, events, photo, children }: { locale: Locale; page: LandingKey; today: string; events: NightOut[]; photo?: Photo; children?: ReactNode }) {
  const t = getDictionary(locale);
  const text = landing[page][locale];

  return (
    <>
      <Breadcrumbs locale={locale} page={page} />
      <div className="page grid items-center gap-10 pb-16 pt-6 md:grid-cols-2">
        <div>
          <h1 className="display text-[clamp(2.25rem,5vw,4.25rem)] leading-none text-tomato">{text.heading}</h1>
          <p className="mt-5 max-w-[52ch] text-lg">{text.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={routes.book[locale]} className="btn btn-primary">
              {t.nav.book}
            </Link>
            <Link href={routes.menu[locale]} className="btn btn-outline">
              {t.home.ctaMenu}
            </Link>
          </div>
        </div>
        {photo ? (
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src={photo.src} alt={photo.alt[locale]} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        ) : null}
      </div>

      <WhatsOn locale={locale} today={today} items={events} />
      {children}

      <div className="page grid gap-10 py-16 md:grid-cols-2">
        {text.sections.map((section) => (
          <section key={section.h}>
            <h2 className="display text-3xl">{section.h}</h2>
            <p className="mt-3 max-w-[58ch]">{section.p}</p>
          </section>
        ))}
        <p className="md:col-span-2">
          <Link href={routes.events[locale]} className="btn btn-ink">
            {t.home.eventsCta}
          </Link>
        </p>
      </div>

      <section className="border-t border-line bg-paper" aria-labelledby="visit-heading">
        <div className="page grid gap-10 py-16 md:grid-cols-2">
          <div>
            <h2 id="visit-heading" className="display text-4xl">
              {t.home.visitHeading}
            </h2>
            <address className="mt-4 text-lg not-italic">
              {brand.address.street}, {brand.address.postalCode} {brand.address.city}
            </address>
            <p className="mt-2">
              <a className="link" href={brand.phone.href}>
                {brand.phone.display}
              </a>
            </p>
            {brand.mapsUrl ? (
              <p className="mt-2">
                <a className="link" href={brand.mapsUrl} rel="noopener noreferrer">
                  {t.home.directions}
                </a>
              </p>
            ) : null}
          </div>
          <div>
            <h3 className="eyebrow mb-4 text-ink-soft">{t.home.hoursHeading}</h3>
            <OpeningHours locale={locale} />
          </div>
        </div>
      </section>
    </>
  );
}
