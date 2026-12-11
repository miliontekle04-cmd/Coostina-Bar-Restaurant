import type { Metadata } from "next";
import { LandingPage } from "@/components/site/LandingPage";
import { brand } from "@/config/brand";
import { landing } from "@/i18n/landing";
import type { Locale } from "@/i18n/routes";
import { addDays, restaurantNow } from "@/lib/booking";
import { getUpcomingEvents } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

const kinds: string[] = ["karaoke", "open_mic", "live_music"];

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const text = landing.karaoke[locale];
  return pageMetadata(locale, "karaoke", text.title, text.description);
}

export default async function KaraokePage({ params }: Props) {
  const { locale } = await params;
  const today = restaurantNow().date;
  const upcoming = await getUpcomingEvents(today, addDays(today, 60), 60);
  const events = upcoming.filter((item) => kinds.includes(item.kind)).slice(0, 6);
  return <LandingPage locale={locale} page="karaoke" today={today} events={events} photo={brand.photos[0]} />;
}
