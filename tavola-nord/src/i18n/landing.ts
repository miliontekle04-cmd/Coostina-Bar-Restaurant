import type { Locale } from "./routes";

/**
 * Pages for people searching for something to do rather than for Coostina by name.
 * Only facts the restaurant has confirmed belong here: no drinks (alkoholloven § 9-2), no fixed
 * weekly nights, and no teams or leagues until Coostina says which ones it shows.
 */
export type LandingKey = "karaoke" | "sport" | "drinks";

type LandingText = {
  title: string;
  description: string;
  heading: string;
  lead: string;
  sections: { h: string; p: string }[];
};

export const landing: Record<LandingKey, Record<Locale, LandingText>> = {
  karaoke: {
    nb: {
      title: "Karaoke og open mic på Grünerløkka, Oslo",
      description: "Syng karaoke, ta scenen på open mic eller hør live musikk hos Coostina i Trondheimsveien 4A på Grünerløkka. Se kommende kvelder og bestill bord.",
      heading: "Karaoke og open mic på Grünerløkka",
      lead: "Syng ut, spill en låt eller prøv materialet ditt på scenen hos Coostina i Trondheimsveien 4A i Oslo.",
      sections: [
        { h: "Karaoke for hele gjengen", p: "Slagere og allsang til langt på natt. Vi holder åpent til kl. 01 søndag til torsdag og til kl. 03 fredag og lørdag." },
        { h: "Open mic: scenen er din", p: "Synger du, spiller du eller driver du med stand-up? På open mic er scenen din. Følg oss på Facebook, eller ring oss for å høre når neste kveld er." },
        { h: "Live musikk", p: "Lokale artister spiller hos oss på musikkvelder. Kvelder som er lagt ut på nettsiden, finner du her." },
        { h: "Mat mens du venter på tur", p: "Kjøkkenet lager karibisk street food for deling, som jerk chicken, saltfish cakes og island wings. Er dere fra 10 til 60 personer, kan vi legge opp til karaoke eller live musikk på selskapet deres." },
      ],
    },
    en: {
      title: "Karaoke and Open Mic in Grünerløkka, Oslo",
      description: "Sing karaoke, take the stage at open mic or hear live music at Coostina, Trondheimsveien 4A in Grünerløkka, Oslo. See upcoming nights and book a table.",
      heading: "Karaoke and open mic in Grünerløkka",
      lead: "Sing your heart out, play a song or try your material on stage at Coostina, Trondheimsveien 4A in Oslo.",
      sections: [
        { h: "Karaoke for the whole crew", p: "Classics and sing-alongs late into the night. We are open until 01:00 Sunday to Thursday and until 03:00 on Friday and Saturday." },
        { h: "Open mic: the stage is yours", p: "Do you sing, play or do stand-up? At open mic the stage is yours. Follow us on Facebook, or call us to hear when the next one is." },
        { h: "Live music", p: "Local artists play on our music nights. Nights published on the website are listed here." },
        { h: "Food while you wait your turn", p: "The kitchen makes Caribbean street food to share, such as jerk chicken, saltfish cakes and island wings. For groups of 10 to 60, we can add karaoke or live music to your event." },
      ],
    },
  },
  drinks: {
    nb: {
      title: "Alkoholfrie drikker på Grünerløkka, Oslo",
      description: "Karibiske alkoholfrie drikker på Grünerløkka i Oslo: hjemmelaget sorrel, ginger beer, tropisk smoothie og kokosvann. Se priser hos Coostina.",
      heading: "Alkoholfrie drikker på Grünerløkka",
      lead: "Hjemmelaget sorrel, sterk ginger beer og ferske smoothies med smak av Karibia. Du finner oss i Trondheimsveien 4A i Oslo.",
      sections: [
        { h: "Hva er sorrel?", p: "Sorrel er en karibisk drikk laget av hibiskusblomster. Vi lager vår egen med ingefær, kanel og nellik, og serverer den iskald." },
        { h: "Hva er alkoholfri ginger beer?", p: "Navnet lurer mange: ginger beer er en ingefærbrus med mer styrke enn vanlig ginger ale. Vår er helt alkoholfri." },
        { h: "Fersk smoothie med tropisk frukt", p: "Tropical Smoothie er laget med mango, ananas og pasjonsfrukt. Vi lager den fersk når du bestiller." },
        { h: "Drikke og karibisk mat", p: "Prøv sorrel eller ginger beer til jerk chicken, saltfish cakes eller island wings. Vi har åpent alle dager fra kl. 14." },
      ],
    },
    en: {
      title: "Alcohol-Free Drinks in Grünerløkka, Oslo",
      description: "Caribbean alcohol-free drinks in Grünerløkka, Oslo: house-made sorrel, ginger beer, tropical smoothies and coconut water. See prices at Coostina.",
      heading: "Alcohol-free drinks in Grünerløkka, Oslo",
      lead: "House-made sorrel, fiery ginger beer and fresh smoothies with a taste of the Caribbean, at Trondheimsveien 4A.",
      sections: [
        { h: "What is sorrel?", p: "Sorrel is a Caribbean drink made from hibiscus flowers. We make our own with ginger, cinnamon and clove, and serve it ice cold." },
        { h: "What is alcohol-free ginger beer?", p: "The name fools many people: ginger beer is a ginger soda with more bite than ordinary ginger ale. Ours is completely alcohol-free." },
        { h: "Fresh tropical fruit smoothies", p: "The Tropical Smoothie is mango, pineapple and passion fruit. We make it fresh when you order." },
        { h: "Drinks with Caribbean food", p: "Try sorrel or ginger beer with jerk chicken, saltfish cakes or island wings. We are open every day from 14:00." },
      ],
    },
  },
  sport: {
    nb: {
      title: "Fotball på storskjerm på Grünerløkka, Oslo",
      description: "Se fotball og storkamper på storskjerm hos Coostina i Trondheimsveien 4A på Grünerløkka i Oslo. Åpent alle dager fra kl. 14. Bestill bord til kampen.",
      heading: "Fotball på storskjerm på Grünerløkka",
      lead: "Samle gjengen og se kampen hos Coostina i Trondheimsveien 4A i Oslo. Vi har åpent alle dager fra kl. 14.",
      sections: [
        { h: "Vises kampen din?", p: "Vi viser fotball og storkamper på skjerm. Ring oss før du kommer, så sjekker vi om kampen du vil se, vises hos oss." },
        { h: "Bestill bord til kampen", p: "Vi anbefaler å bestille bord på store kampkvelder. Du bestiller på nett for opptil 10 personer." },
        { h: "Mat til kampen", p: "Del island wings, jerk chicken og macaroni pie rundt bordet. Alle priser og allergener står i menyen." },
        { h: "Kampkveld for større grupper", p: "Vi tar imot grupper fra 10 til 60 gjester. Send en forespørsel på selskapssiden, så svarer vi innen to virkedager." },
      ],
    },
    en: {
      title: "Watch Football in Grünerløkka, Oslo",
      description: "Watch football and big matches on the big screen at Coostina, Trondheimsveien 4A in Grünerløkka, Oslo. Open every day from 14:00. Book a table for the match.",
      heading: "Watch football in Grünerløkka, Oslo",
      lead: "Bring your crew and watch the match on the big screen at Coostina, Trondheimsveien 4A. We are open every day from 14:00.",
      sections: [
        { h: "Is your match showing?", p: "We show football and big matches on screen. Call us before you come and we'll check whether yours is showing." },
        { h: "Book a table for the match", p: "We recommend booking on big match nights. You can book online for up to 10 people." },
        { h: "Food for the match", p: "Share island wings, jerk chicken and macaroni pie around the table. All prices and allergens are on the menu." },
        { h: "Match night for larger groups", p: "We host groups of 10 to 60. Send an enquiry on the events page and we'll reply within two working days." },
      ],
    },
  },
};
