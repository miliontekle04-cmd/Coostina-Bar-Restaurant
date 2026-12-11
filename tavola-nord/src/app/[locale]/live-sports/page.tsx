import type { Metadata } from "next";
import { LandingPage } from "@/components/site/LandingPage";
import { brand } from "@/config/brand";
import { landing } from "@/i18n/landing";
import type { Locale } from "@/i18n/routes";
import { addDays, restaurantNow } from "@/lib/booking";
import { getUpcomingEvents } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const text = landing.sport[locale];
  return pageMetadata(locale, "sport", text.title, text.description);
}

export default async function LiveSportsPage({ params }: Props) {
  const { locale } = await params;
  const today = restaurantNow().date;
  const upcoming = await getUpcomingEvents(today, addDays(today, 60), 60);
  const events = upcoming.filter((item) => item.kind === "sport").slice(0, 6);
  return <LandingPage locale={locale} page="sport" today={today} events={events} photo={brand.photos[1]} />;
}
