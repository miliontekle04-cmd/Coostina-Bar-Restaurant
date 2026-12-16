import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { alcoholFreeBeer, alcoholicDrinks, type DrinkGroup } from "@/config/drink-list";
import type { Locale } from "@/i18n/routes";
import { formatNok } from "@/lib/pricing";
import { getAvailableMenu } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

// Plain wording on purpose: see the legal note in config/drink-list.ts.
const text = {
  nb: {
    title: "Drikkeliste og priser",
    description: "Fullstendig oversikt over drikkevarene hos Coostina i Trondheimsveien 4A i Oslo, med priser.",
    heading: "Drikkeliste",
    intro: "Oversikt over det vi serverer, med priser i norske kroner.",
    alcoholFree: "Alkoholfritt",
    age: "Aldersgrensen er 18 år for øl, vin og annen drikk til og med 22 % alkohol, og 20 år for sterkere drikk.",
  },
  en: {
    title: "Drinks List and Prices",
    description: "Complete list of the drinks served at Coostina, Trondheimsveien 4A in Oslo, with prices.",
    heading: "Drinks list",
    intro: "What we serve, with prices in Norwegian kroner.",
    alcoholFree: "Alcohol-free",
    age: "The age limit is 18 for beer, wine and other drinks up to 22% alcohol, and 20 for stronger drinks.",
  },
};

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "drinkList", text[locale].title, text[locale].description);
}

export default async function DrinkListPage({ params }: Props) {
  const { locale } = await params;
  const t = text[locale];
  const menu = (await getAvailableMenu()).filter((item) => item.category === "drinks");
  const groups: DrinkGroup[] = [{ nb: text.nb.alcoholFree, en: text.en.alcoholFree, items: menu }, alcoholFreeBeer, ...alcoholicDrinks];

  return (
    <div className="page pb-16 pt-6">
      <Breadcrumbs locale={locale} page="drinkList" />
      <h1 className="display text-[clamp(2.5rem,8vw,5rem)] leading-none text-tomato">{t.heading}</h1>
      <p className="mt-4 text-lg">{t.intro}</p>
      <p className="field-hint mt-1">{t.age}</p>
      <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
        {groups.map((group) =>
          group.items.length > 0 ? (
            <section key={group.en}>
              <h2 className="text-xl font-bold">{group[locale]}</h2>
              <ul className="mt-2">
                {group.items.map((item) => (
                  <li key={item.name} className="flex justify-between gap-4 border-t border-line py-1.5">
                    <span>{item.name}</span>
                    <span className="whitespace-nowrap">{formatNok(item.priceNok, locale)}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null,
        )}
      </div>
    </div>
  );
}
