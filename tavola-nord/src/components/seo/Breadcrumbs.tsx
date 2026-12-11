import { getDictionary } from "@/i18n/dictionaries";
import type { Locale, RouteKey } from "@/i18n/routes";
import { breadcrumbJsonLd, jsonLdString } from "@/lib/seo";

/** Tells search engines where a page sits, so results can show "Coostina › Meny" instead of a raw address. */
export function Breadcrumbs({ locale, page }: { locale: Locale; page: Exclude<RouteKey, "home"> }) {
  const t = getDictionary(locale);
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd(locale, page, t.nav.home, t.nav[page])) }} />;
}
