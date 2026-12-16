export const locales = ["nb", "en"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export type RouteKey = "home" | "menu" | "book" | "events" | "karaoke" | "sport" | "drinks" | "drinkList" | "about" | "privacy";

/** Public addresses. The folder names under app/[locale] use the English slugs. */
export const routes: Record<RouteKey, Record<Locale, string>> = {
  home: { nb: "/", en: "/en" },
  menu: { nb: "/meny", en: "/en/menu" },
  book: { nb: "/bestill-bord", en: "/en/book" },
  events: { nb: "/selskap", en: "/en/events" },
  karaoke: { nb: "/karaoke", en: "/en/karaoke" },
  sport: { nb: "/fotball-pa-storskjerm", en: "/en/live-sports" },
  drinks: { nb: "/alkoholfrie-drikker", en: "/en/alcohol-free-drinks" },
  drinkList: { nb: "/drikkeliste", en: "/en/drink-list" },
  about: { nb: "/om-oss", en: "/en/about" },
  privacy: { nb: "/personvern", en: "/en/privacy" },
};

const NB_MANAGE = "/bestilling/";
const EN_MANAGE = "/en/reservation/";

export function managePath(locale: Locale, token: string): string {
  return `${locale === "nb" ? NB_MANAGE : EN_MANAGE}${token}`;
}

/** Maps a public Norwegian address to its internal route. Used by src/proxy.ts. */
export function internalPathForNorwegian(pathname: string): string {
  if (pathname.startsWith(NB_MANAGE)) return `/nb/reservation/${pathname.slice(NB_MANAGE.length)}`;
  const entry = (Object.entries(routes) as [RouteKey, Record<Locale, string>][]).find(([, r]) => r.nb === pathname);
  if (!entry) return `/nb${pathname}`;
  return entry[0] === "home" ? "/nb" : `/nb/${routes[entry[0]].en.replace("/en/", "")}`;
}

/**
 * The public Norwegian address for an internal one, such as /menu or /reservation/abc.
 * Without this, every Norwegian page also answers at its English slug and search engines see duplicates.
 */
export function publicPathForInternal(pathname: string): string | null {
  if (pathname.startsWith("/reservation/")) return `${NB_MANAGE}${pathname.slice("/reservation/".length)}`;
  const entry = Object.values(routes).find((r) => r.en === `/en${pathname}`);
  return entry && entry.nb !== pathname ? entry.nb : null;
}

/** The same page in the other language, for the language switch. */
export function translatePath(pathname: string, target: Locale): string {
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  for (const route of Object.values(routes)) {
    if (route.nb === clean || route.en === clean) return route[target];
  }
  if (clean.startsWith(NB_MANAGE)) return managePath(target, clean.slice(NB_MANAGE.length));
  if (clean.startsWith(EN_MANAGE)) return managePath(target, clean.slice(EN_MANAGE.length));
  return routes.home[target];
}
