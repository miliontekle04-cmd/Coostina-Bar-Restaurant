/**
 * The drinks on the price board in the bar (photo from the owner, December 2026).
 * Drinks with alcohol may be listed on the website only under alkoholforskriften § 14-3 no. 13:
 * plain facts and prices, as part of a complete list of everything sold, never highlighted over other drinks.
 * So: keep the list complete, and add no pictures, praise, offers or brand names in titles and descriptions.
 * The other alcohol-free drinks come from the menu in the database.
 */
export type DrinkGroup = { nb: string; en: string; items: { name: string; priceNok: number }[] };

const items = (...rows: [name: string, priceNok: number][]) => rows.map(([name, priceNok]) => ({ name, priceNok }));

export const alcoholFreeBeer: DrinkGroup = { nb: "Alkoholfritt øl", en: "Alcohol-free beer", items: items(["Blanc", 55], ["Carlsberg", 55], ["Corona", 55]) };

export const alcoholicDrinks: DrinkGroup[] = [
  {
    nb: "Øl og cider",
    en: "Beer and cider",
    items: items(["Blanc", 115], ["Bulmers", 111], ["Carlsberg", 79], ["Classic", 69], ["Frydenlund", 99], ["Ginger Joe", 99], ["Guinness", 116], ["Hansa", 89], ["Heineken", 89], ["Leffe", 99], ["Peroni", 89], ["Ringnes", 79]),
  },
  { nb: "Vin, glass", en: "Wine, glass", items: items(["Rødvin / Red", 79], ["Hvitvin / White", 79]) },
  { nb: "Cocktails", en: "Cocktails", items: items(["Margarita", 179], ["Mojito", 159], ["Passion Fruit", 169], ["Raspberry", 189]) },
  {
    nb: "Brennevin med cola eller annen brus",
    en: "Spirits with cola or another mixer",
    items: items(["Barceló", 99], ["Black Label", 99], ["Captain Morgan", 99], ["Chivas", 99], ["Gordon's", 99], ["Hendrick's", 99], ["Jameson", 99], ["Malibu", 99], ["Plantation", 99], ["Vodka", 99]),
  },
  {
    nb: "Shots",
    en: "Shots",
    items: items(["Black Label", 89], ["Chivas", 89], ["Fireball", 99], ["Gammel Dansk", 89], ["Gold Label", 125], ["Hennessy", 89], ["Hot n'Sweet", 99], ["Jack Daniel's", 89], ["Jägermeister", 69], ["Jameson", 99], ["Tequila", 99], ["Vodka", 69], ["XO", 125]),
  },
];
