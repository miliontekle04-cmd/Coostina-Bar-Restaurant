/**
 * Everything specific to the business lives here.
 * Sources: Brønnøysund via proff.no (company, address, phone) and norgeguide.com (hours).
 * Opening hours confirmed by the owner (11 Nov 2026): Sunday to Thursday 14:00 to 01:00, Friday and Saturday 14:00 to 03:00.
 * `isDemo` is false: the owner confirmed the opening hours (Nov 2026), so the "provisional" footer note is gone.
 */

export type DayHours = { open: string; close: string } | null;

export type Review = { author: string; source: string; text: string; url?: string };

/** A photo in /public/photos. The home page shows illustrations until photos are added here. */
export type Social = { platform: "instagram" | "facebook" | "tiktok"; label: string; href: string | null };

export type Photo ={ src: string; alt: { nb: string; en: string } };

export const brand = {
  name: "Coostina",
  /** The full name, used in titles and the footer. */
  fullName: "Coostina Bar & Restaurant",
  /** Shows a notice in the footer saying the menu and prices are not confirmed yet. */
  isDemo: false,
  legalName: "Coostina AS",
  orgNumber: "924 325 534" as string | null,
  address: { street: "Trondheimsveien 4A", postalCode: "0560", city: "Oslo", country: "NO", area: "Grünerløkka" },
  phone: { display: "+47 412 54 422", href: "tel:+4741254422" },
  eventsPhone: { display: "+47 412 54 422", href: "tel:+4741254422" },
  /** No public address found. Set it to show email links across the site. */
  email: null as string | null,
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Coostina+Bar+%26+Restaurant,+Trondheimsveien+4A,+0560+Oslo" as string | null,
  /** Opens Coostina's Google profile, where guests read and write reviews. */
  googleReviewsUrl: "https://www.google.com/search?q=Coostina+Bar+%26+Restaurant+Trondheimsveien+4A+Oslo+anmeldelser" as string | null,
  /**
   * Shown as icons in the footer and the contact section. Paste each profile address into href,
   * such as "https://www.instagram.com/coostina". Icons without an address show faded and aren't links.
   */
  socials: [
    { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/coostina_oslo" },
    { platform: "facebook", label: "Facebook", href: "https://www.facebook.com/coostina.bar.og.restaurant" },
    { platform: "tiktok", label: "TikTok", href: null },
  ] as Social[],
  /** Real reviews only, with permission to show them. The section stays hidden while this is empty. */
  reviews: [] as Review[],
  /** Enhanced from the restaurant's own photos. The first one opens the home page slideshow. */
  photos: [
    { src: "/photos/dining-room.jpg", alt: { nb: "Spisesalen med kobberlamper og store vinduer mot Trondheimsveien", en: "The dining room with copper lamps and big windows onto Trondheimsveien" } },
    { src: "/photos/live-sport.jpg", alt: { nb: "Fotballkamp på storskjerm i lokalet", en: "A football match on the big screen" } },
  ] as Photo[],
  /**
   * The slideshow behind the home page heading. Free stock photos from Pexels (pexels.com/license),
   * cropped to 2:1 so no alcohol shows (alkoholloven § 9-2).
   * Falls back to `photos` when empty. Local files in /public/photos work here too.
   */
  heroPhotos: [
    { src: "https://images.pexels.com/photos/9961871/pexels-photo-9961871.jpeg?auto=compress&cs=tinysrgb&fit=crop&crop=top&w=2400&h=1200", alt: { nb: "Glade venner deler mat og ler sammen ved bordet", en: "Happy friends sharing food and laughing at the table" } },
    { src: "https://images.pexels.com/photos/9008830/pexels-photo-9008830.jpeg?auto=compress&cs=tinysrgb&fit=crop&crop=top&w=2400&h=1200", alt: { nb: "Venner synger karaoke foran mikrofonen", en: "Friends singing karaoke at the microphone" } },
    { src: "https://images.pexels.com/photos/9005494/pexels-photo-9005494.jpeg?auto=compress&cs=tinysrgb&fit=crop&crop=bottom&w=2400&h=1200", alt: { nb: "Venner danser og ler sammen i baren", en: "Friends dancing and laughing together in the bar" } },
  ] as Photo[],
  /** The photo beside "Bursdag, firmafest eller kampkveld" on the home page. Falls back to photos[1]. */
  eventsPhoto: {
    src: "https://images.pexels.com/photos/9543873/pexels-photo-9543873.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=1200",
    alt: { nb: "Venner feirer bursdag med kake og lys ved bordet", en: "Friends celebrating a birthday with cake and candles at the table" },
  } as Photo | null,
  /**
   * A short promo shown on the home page. The old film advertised pizza, cocktails, wine and draught beer,
   * which breaks the Norwegian ban on alcohol advertising (alkoholloven § 9-2), so it is switched off.
   * Add a new film without alcohol here, such as { src: "/video/new.mp4", poster: "/video/new.jpg" }.
   */
  promoVideo: null as { src: string; poster: string } | null,
  /**
   * Index 0 is Sunday. null means closed. "24:00" means midnight.
   * A closing time past 24:00 runs into the next morning: "27:00" is 03:00 the night after.
   */
  hours: [
    { open: "14:00", close: "25:00" }, // Sunday
    { open: "14:00", close: "25:00" }, // Monday
    { open: "14:00", close: "25:00" }, // Tuesday
    { open: "14:00", close: "25:00" }, // Wednesday
    { open: "14:00", close: "25:00" }, // Thursday
    { open: "14:00", close: "27:00" }, // Friday
    { open: "14:00", close: "27:00" }, // Saturday
  ] as DayHours[],
  timeZone: "Europe/Oslo",
  booking: {
    slotMinutes: 30,
    /** How long a table stays occupied. */
    seatingMinutes: 120,
    /** Seats available at the same time for online bookings. */
    capacity: 40,
    maxParty: 10,
    maxDaysAhead: 90,
    /** Earliest a same-day booking can be made. */
    minLeadMinutes: 60,
    /** The last sitting starts this long before closing. */
    lastSeatingBeforeClose: 90,
    /** Online bookings stop at this time, even when the doors stay open later. Keeps every booking on its own date. */
    lastSeatingTime: "23:00",
  },
  events: {
    minGuests: 10,
    maxGuests: 60,
    minDaysAhead: 2,
    maxDaysAhead: 365,
    /** Each table in the planner seats this many guests. */
    seatsPerTable: 12,
  },
  /**
   * What the bar may serve under its skjenkebevilling. The chat only mentions these when a guest
   * asks about drinks, in a neutral, factual way (no prices, brands, praise or offers), because
   * alkoholloven § 9-2 bans alcohol advertising. Set spirits to false if the licence has no group 3.
   */
  alcohol: {
    beerWineCider: true, // gruppe 1 og 2 (inntil 22 %), 18-årsgrense
    spirits: true, // gruppe 3 (over 22 %), 20-årsgrense
  },
};

/** "24:00" reads as midnight to guests, and "27:00" as 03:00. */
export function displayTime(time: string): string {
  const [h = 0, m = 0] = time.split(":").map(Number);
  if (h < 24) return time;
  return `${String(h - 24).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}
