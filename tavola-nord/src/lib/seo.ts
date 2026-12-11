import type { Metadata } from "next";
import { brand, displayTime } from "@/config/brand";
import { routes, type Locale, type RouteKey } from "@/i18n/routes";

export function siteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

export function pageMetadata(locale: Locale, key: RouteKey, title: string, description: string): Metadata {
  const fullTitle = key === "home" ? title : `${title} | ${brand.name}`;
  return {
    title: fullTitle,
    description,
    // Allows large photo previews and full-length snippets in search results.
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    alternates: {
      canonical: routes[key][locale],
      languages: { nb: routes[key].nb, en: routes[key].en, "x-default": routes[key].nb },
    },
    openGraph: {
      title: fullTitle,
      description,
      url: routes[key][locale],
      siteName: brand.fullName,
      locale: locale === "nb" ? "nb_NO" : "en_GB",
      type: "website",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: brand.name }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/og-image.png"] },
  };
}

const schemaDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function restaurantId() {
  return `${siteUrl()}/#restaurant`;
}

/** Gives Google the site name to show above the address in results. */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl()}/#website`,
    name: brand.name,
    alternateName: [brand.fullName, "coostina.no"],
    url: `${siteUrl()}/`,
    inLanguage: ["nb", "en"],
    publisher: { "@id": restaurantId() },
  };
}

export function breadcrumbJsonLd(locale: Locale, key: RouteKey, homeName: string, pageName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: homeName, item: `${siteUrl()}${routes.home[locale]}` },
      { "@type": "ListItem", position: 2, name: pageName, item: `${siteUrl()}${routes[key][locale]}` },
    ],
  };
}

type MenuRow = { category: string; name: string; descriptionNb: string; descriptionEn: string; priceNok: number; vegetarian: boolean; glutenFree: boolean };

/** The dishes and prices, in a form search engines and AI assistants can read. */
export function menuJsonLd(locale: Locale, items: MenuRow[], categoryNames: Record<string, string>) {
  const categories = [...new Set(items.map((item) => item.category))];
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${siteUrl()}${routes.menu[locale]}#menu`,
    url: `${siteUrl()}${routes.menu[locale]}`,
    inLanguage: locale,
    hasMenuSection: categories.map((category) => ({
      "@type": "MenuSection",
      name: categoryNames[category] ?? category,
      hasMenuItem: items
        .filter((item) => item.category === category)
        .map((item) => {
          const description = locale === "nb" ? item.descriptionNb : item.descriptionEn;
          const diets = [...(item.vegetarian ? ["https://schema.org/VegetarianDiet"] : []), ...(item.glutenFree ? ["https://schema.org/GlutenFreeDiet"] : [])];
          return {
            "@type": "MenuItem",
            name: item.name,
            ...(description ? { description } : {}),
            ...(diets.length ? { suitableForDiet: diets } : {}),
            offers: { "@type": "Offer", price: item.priceNok, priceCurrency: "NOK" },
          };
        }),
    })),
  };
}

export function restaurantJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    // One identity for the restaurant, however many pages and languages mention it.
    "@id": restaurantId(),
    name: brand.name,
    legalName: brand.legalName,
    url: `${siteUrl()}/`,
    logo: `${siteUrl()}/apple-icon.png`,
    image: brand.photos.map((photo) => `${siteUrl()}${photo.src}`),
    menu: `${siteUrl()}${routes.menu[locale]}`,
    alternateName: brand.fullName,
    servesCuisine: locale === "nb" ? ["Karibisk", "Caribbean"] : ["Caribbean"],
    priceRange: "$$",
    currenciesAccepted: "NOK",
    acceptsReservations: `${siteUrl()}${routes.book[locale]}`,
    telephone: brand.phone.href.replace("tel:", ""),
    ...(brand.email ? { email: brand.email } : {}),
    // Lets search engines connect the website to the social profiles once they are added.
    sameAs: brand.socials.flatMap((social) => (social.href ? [social.href] : [])),
    ...(brand.mapsUrl ? { hasMap: brand.mapsUrl } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: brand.address.street,
      postalCode: brand.address.postalCode,
      addressLocality: brand.address.city,
      addressCountry: brand.address.country,
    },
    openingHoursSpecification: brand.hours.flatMap((hours, index) =>
      hours
        ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: schemaDays[index], opens: hours.open, closes: hours.close === "24:00" ? "23:59" : displayTime(hours.close) }]
        : [],
    ),
  };
}

/** "+01:00" in winter, "+02:00" in summer: the restaurant's UTC offset on a given date and time. */
export function utcOffset(date: string, time: string, timeZone = brand.timeZone): string {
  const [y = 0, m = 1, d = 1] = date.split("-").map(Number);
  const [h = 0, min = 0] = time.split(":").map(Number);
  const name = new Intl.DateTimeFormat("en-GB", { timeZone, timeZoneName: "longOffset" })
    .formatToParts(new Date(Date.UTC(y, m - 1, d, h, min)))
    .find((part) => part.type === "timeZoneName")?.value;
  const offset = name?.replace("GMT", "") ?? "";
  return offset === "" ? "+00:00" : offset;
}

/** Lets Google show the nights out as events in search and Maps. */
export function eventsJsonLd(
  locale: Locale,
  items: { titleNb: string; titleEn: string; descriptionNb: string; descriptionEn: string; date: string; startTime: string }[],
) {
  return items.map((item) => ({
    "@context": "https://schema.org",
    "@type": "Event",
    name: locale === "nb" ? item.titleNb : item.titleEn,
    ...((locale === "nb" ? item.descriptionNb : item.descriptionEn) ? { description: locale === "nb" ? item.descriptionNb : item.descriptionEn } : {}),
    startDate: `${item.date}T${item.startTime}:00${utcOffset(item.date, item.startTime)}`,
    url: `${siteUrl()}${routes.home[locale]}`,
    image: [`${siteUrl()}${brand.photos[0]?.src ?? "/og-image.png"}`],
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: brand.fullName,
      address: {
        "@type": "PostalAddress",
        streetAddress: brand.address.street,
        postalCode: brand.address.postalCode,
        addressLocality: brand.address.city,
        addressCountry: brand.address.country,
      },
    },
    organizer: { "@type": "Restaurant", "@id": restaurantId(), name: brand.fullName, url: `${siteUrl()}${routes.home[locale]}` },
  }));
}

/** Escapes "<" so that content can't close the surrounding script tag. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
