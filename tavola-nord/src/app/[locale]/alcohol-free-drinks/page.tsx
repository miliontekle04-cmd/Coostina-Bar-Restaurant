import type { Metadata } from "next";
import { LandingPage } from "@/components/site/LandingPage";
import { brand } from "@/config/brand";
import { landing } from "@/i18n/landing";
import type { Locale } from "@/i18n/routes";
import { restaurantNow } from "@/lib/booking";
import { formatNok } from "@/lib/pricing";
import { getAvailableMenu } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const text = landing.drinks[locale];
  return pageMetadata(locale, "drinks", text.title, text.description);
}

/** Only the "drinks" category, which is alcohol-free. Drinks with alcohol may not be promoted (alkoholloven § 9-2). */
export default async function DrinksPage({ params }: Props) {
  const { locale } = await params;
  const drinks = (await getAvailableMenu()).filter((item) => item.category === "drinks");
  const heading = locale === "nb" ? "Drikkene våre og prisene" : "Our drinks and prices";

  return (
    <LandingPage locale={locale} page="drinks" today={restaurantNow().date} events={[]} photo={brand.photos[0]}>
      {drinks.length > 0 ? (
        <section className="border-y border-line bg-paper" aria-labelledby="drinks-heading">
          <div className="page py-16">
            <h2 id="drinks-heading" className="display text-4xl">
              {heading}
            </h2>
            <ul className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
              {drinks.map((item) => (
                <li key={item.id} className="border-t border-line pt-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-lg font-bold">{item.name}</h3>
                    <p className="whitespace-nowrap font-semibold">{formatNok(item.priceNok, locale)}</p>
                  </div>
                  <p className="mt-1">{locale === "nb" ? item.descriptionNb : item.descriptionEn}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </LandingPage>
  );
}
