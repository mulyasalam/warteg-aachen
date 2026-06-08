export type MenuItem = {
  id: string;
  name: { id: string; de: string; en: string };
  description: { id: string; de: string; en: string };
  price: number;
  image: string;
  available: boolean;
  featured: boolean;
  category: "rice" | "noodle" | "side" | "drink";
};

export const seedMenu: MenuItem[] = [
  {
    id: "m-iga",
    name: {
      id: "Nasi Iga Bakar",
      de: "Gegrillte Rindsrippe mit Reis",
      en: "Grilled Beef Rib Rice",
    },
    description: {
      id: "Iga sapi bakar bumbu kecap, nasi panas, lalap, dan sambal terasi.",
      de: "Über Holzkohle gegrillte Rindsrippen mit Sojaglasur, Reis und scharfem Sambal.",
      en: "Charcoal-grilled beef ribs glazed in sweet soy, served with rice and sambal.",
    },
    price: 14.5,
    image:
      "https://images.unsplash.com/photo-1626804475297-41608ea09aeb?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: true,
    category: "rice",
  },
  {
    id: "m-nasgor",
    name: {
      id: "Nasi Goreng Tek-Tek",
      de: "Nasi Goreng Tek-Tek",
      en: "Tek-Tek Fried Rice",
    },
    description: {
      id: "Nasi goreng street-style dengan telur, ayam suwir, kerupuk, dan acar.",
      de: "Straßenstil-Bratreis mit Ei, Hähnchen, Krupuk und Acar.",
      en: "Street-style fried rice with egg, shredded chicken, krupuk, and pickles.",
    },
    price: 11.0,
    image:
      "https://images.unsplash.com/photo-1609501676725-7186f017a4b7?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: true,
    category: "rice",
  },
  {
    id: "m-bami",
    name: {
      id: "Bami Goreng Tek-Tek",
      de: "Bami Goreng Tek-Tek",
      en: "Tek-Tek Stir-fried Noodles",
    },
    description: {
      id: "Mie kuning tumis bumbu khas tek-tek, sayur, dan bakso.",
      de: "Wok-Nudeln in würziger Tek-Tek-Sauce mit Gemüse und Hackbällchen.",
      en: "Wok noodles in signature tek-tek seasoning with greens and meatballs.",
    },
    price: 10.5,
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: true,
    category: "noodle",
  },
  {
    id: "m-bebek",
    name: { id: "Bebek Goreng", de: "Frittierte Ente", en: "Crispy Duck" },
    description: {
      id: "Bebek goreng kremes dengan sambal ijo dan lalapan.",
      de: "Knusprig frittierte Ente mit grünem Sambal und frischem Gemüse.",
      en: "Crisp-fried duck served with green sambal and raw vegetables.",
    },
    price: 16.0,
    image:
      "https://images.unsplash.com/photo-1625938144755-652e08e359b3?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: true,
    category: "rice",
  },
  {
    id: "m-tahu",
    name: { id: "Tahu Isi", de: "Gefüllter Tofu", en: "Stuffed Tofu" },
    description: {
      id: "Tahu goreng isi sayur tumis, disajikan dengan cabai rawit.",
      de: "Frittierter Tofu mit Gemüsefüllung, dazu frische Chilis.",
      en: "Fried tofu stuffed with sautéed vegetables, served with bird's eye chili.",
    },
    price: 4.5,
    image:
      "https://images.unsplash.com/photo-1547496502-affa22d38842?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: true,
    category: "side",
  },
  {
    id: "m-rendang",
    name: { id: "Nasi Rendang", de: "Rendang mit Reis", en: "Rendang Rice" },
    description: {
      id: "Rendang sapi Padang yang dimasak lambat, nasi pulen, kerupuk.",
      de: "Langsam geschmortes Padang-Rendang, fluffiger Reis, Krupuk.",
      en: "Slow-braised Padang beef rendang, fluffy rice, krupuk.",
    },
    price: 13.5,
    image:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: false,
    category: "rice",
  },
  {
    id: "m-gado",
    name: { id: "Gado-Gado", de: "Gado-Gado Salat", en: "Gado-Gado Salad" },
    description: {
      id: "Sayur rebus, telur, tahu, tempe, siram saus kacang.",
      de: "Blanchiertes Gemüse, Ei, Tofu, Tempeh in cremiger Erdnusssauce.",
      en: "Blanched vegetables, egg, tofu, tempeh under creamy peanut sauce.",
    },
    price: 9.0,
    image:
      "https://images.unsplash.com/photo-1604908554049-29d7c70f2db9?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: false,
    category: "side",
  },
  {
    id: "m-es-teh",
    name: { id: "Es Teh Manis", de: "Süßer Eistee", en: "Sweet Iced Tea" },
    description: {
      id: "Teh hitam dingin dengan gula aren khas warteg.",
      de: "Eiskalter Schwarztee mit Palmzucker.",
      en: "Iced black tea sweetened with palm sugar.",
    },
    price: 2.5,
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: false,
    category: "drink",
  },
  {
    id: "m-jeruk",
    name: { id: "Es Jeruk Peras", de: "Frische Orangenlimo", en: "Fresh Orange Press" },
    description: {
      id: "Jeruk peras dingin segar tanpa pemanis tambahan.",
      de: "Frisch gepresste Orangen, eiskalt serviert.",
      en: "Hand-squeezed oranges, served ice cold.",
    },
    price: 3.5,
    image:
      "https://images.unsplash.com/photo-1621263764928-df1444c3e07d?auto=format&fit=crop&w=1000&q=70",
    available: false,
    featured: false,
    category: "drink",
  },
  {
    id: "m-sate",
    name: { id: "Sate Ayam", de: "Hähnchen-Satay", en: "Chicken Satay" },
    description: {
      id: "5 tusuk ayam bumbu, saus kacang, lontong, acar.",
      de: "5 Spieße Hähnchen mit Erdnusssauce, Lontong und Acar.",
      en: "5 skewers of marinated chicken with peanut sauce, lontong, pickles.",
    },
    price: 8.5,
    image:
      "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: false,
    category: "side",
  },
  {
    id: "m-soto",
    name: { id: "Soto Ayam", de: "Soto Ayam Suppe", en: "Soto Ayam Soup" },
    description: {
      id: "Sup ayam kuning kunyit, soun, kentang, telur rebus, koya.",
      de: "Goldgelbe Hühnersuppe mit Glasnudeln, Kartoffel, Ei und Koya.",
      en: "Golden turmeric chicken broth with glass noodles, potato, egg, koya.",
    },
    price: 9.5,
    image:
      "https://images.unsplash.com/photo-1626202378098-575c95cb9c4f?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: true,
    category: "rice",
  },
  {
    id: "m-ayam-goreng",
    name: { id: "Ayam Goreng Kalasan", de: "Knuspriges Kalasan Hähnchen", en: "Kalasan Fried Chicken" },
    description: {
      id: "Ayam ungkep gurih, digoreng renyah, sambal terasi, lalapan.",
      de: "In Gewürzen geschmortes Hähnchen, knusprig frittiert, mit Sambal.",
      en: "Spice-braised chicken fried crispy, served with terasi sambal and greens.",
    },
    price: 11.5,
    image:
      "https://images.unsplash.com/photo-1626082927389-d6c7afaa3fc6?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: false,
    category: "rice",
  },
  {
    id: "m-mie-ayam",
    name: { id: "Mie Ayam Bakso", de: "Hühner-Nudeln mit Bakso", en: "Chicken Noodle with Bakso" },
    description: {
      id: "Mie kuning, ayam kecap, sawi, dua bakso sapi, kuah kaldu.",
      de: "Eiernudeln mit Soja-Hähnchen, Senfgrün, zwei Rindfleischbällchen.",
      en: "Egg noodles, soy chicken, mustard greens, two beef meatballs, broth.",
    },
    price: 9.0,
    image:
      "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: false,
    category: "noodle",
  },
  {
    id: "m-bakso",
    name: { id: "Bakso Urat", de: "Rindfleischbällchen-Suppe", en: "Beef Tendon Meatball Soup" },
    description: {
      id: "Bakso sapi urat, bihun, sawi, taburan bawang goreng.",
      de: "Rindfleischbällchen mit Sehne, Reisnudeln, Senfgrün, Röstzwiebeln.",
      en: "Beef tendon meatballs, vermicelli, mustard greens, fried shallots.",
    },
    price: 8.5,
    image:
      "https://images.unsplash.com/photo-1547928576-b822bc410bdf?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: false,
    category: "noodle",
  },
  {
    id: "m-ikan-bakar",
    name: { id: "Ikan Bakar Jimbaran", de: "Gegrillter Fisch Jimbaran", en: "Jimbaran Grilled Fish" },
    description: {
      id: "Ikan kerapu bakar bumbu Bali, sambal matah, nasi.",
      de: "Über Holzkohle gegrillter Zackenbarsch nach Bali-Art, Sambal Matah.",
      en: "Charcoal-grilled grouper, Balinese spice rub, sambal matah, rice.",
    },
    price: 15.5,
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: false,
    category: "rice",
  },
  {
    id: "m-tempe",
    name: { id: "Tempe Mendoan", de: "Tempe Mendoan", en: "Mendoan Tempeh" },
    description: {
      id: "Tempe tipis goreng tepung setengah matang, sambal kecap.",
      de: "Dünner Tempeh im Teig kurz frittiert, mit Soja-Chili-Dip.",
      en: "Thin tempeh in batter, lightly fried, soy-chili dipping sauce.",
    },
    price: 3.5,
    image:
      "https://images.unsplash.com/photo-1625938144755-652e08e359b3?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: false,
    category: "side",
  },
  {
    id: "m-sayur-asem",
    name: { id: "Sayur Asem", de: "Sayur Asem Gemüse", en: "Tamarind Vegetable Soup" },
    description: {
      id: "Sup sayur asam-asam segar dengan kacang panjang dan jagung.",
      de: "Erfrischende Tamarindensuppe mit langen Bohnen und Mais.",
      en: "Refreshing tamarind broth with long beans, corn, melinjo.",
    },
    price: 6.0,
    image:
      "https://images.unsplash.com/photo-1604908554049-29d7c70f2db9?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: false,
    category: "side",
  },
  {
    id: "m-cap-cay",
    name: { id: "Cap Cay Kuah", de: "Cap Cay Gemüsepfanne", en: "Cap Cay Stir-fry" },
    description: {
      id: "Aneka sayur tumis, ayam, udang, bakso ikan, kuah kental.",
      de: "Gemüsemischung mit Hähnchen, Garnelen, Fischbällchen in Sauce.",
      en: "Mixed vegetables with chicken, shrimp, fishball in light gravy.",
    },
    price: 9.5,
    image:
      "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: false,
    category: "side",
  },
  {
    id: "m-nasi-uduk",
    name: { id: "Nasi Uduk Komplit", de: "Nasi Uduk Komplett", en: "Coconut Rice Platter" },
    description: {
      id: "Nasi gurih santan, ayam goreng, tempe orek, telur, sambal.",
      de: "Kokosreis mit Brathähnchen, Tempeh, Ei und Sambal.",
      en: "Coconut-scented rice with fried chicken, sweet tempeh, egg, sambal.",
    },
    price: 10.5,
    image:
      "https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: false,
    category: "rice",
  },
  {
    id: "m-cendol",
    name: { id: "Es Cendol", de: "Es Cendol Kokos-Drink", en: "Es Cendol Coconut Dessert" },
    description: {
      id: "Cendol pandan, santan, gula merah cair, es serut.",
      de: "Pandan-Reisnudeln, Kokosmilch, Palmzuckersirup, Crushed Ice.",
      en: "Pandan rice jellies, coconut milk, palm sugar syrup, shaved ice.",
    },
    price: 4.5,
    image:
      "https://images.unsplash.com/photo-1638176067000-9e0db04a8e76?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: false,
    category: "drink",
  },
  {
    id: "m-kopi",
    name: { id: "Kopi Tubruk", de: "Kopi Tubruk Kaffee", en: "Kopi Tubruk Coffee" },
    description: {
      id: "Kopi hitam tradisional, diseduh dengan gula batu.",
      de: "Traditionell aufgegossener schwarzer Kaffee mit Kandiszucker.",
      en: "Traditional black coffee, hand-brewed with rock sugar.",
    },
    price: 3.0,
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: false,
    category: "drink",
  },
  {
    id: "m-bintang",
    name: { id: "Bir Bintang", de: "Bir Bintang Bier", en: "Bintang Beer" },
    description: {
      id: "Bir pilsner khas Indonesia, dingin sempurna 0,33 L.",
      de: "Indonesisches Pilsner, eiskalt serviert, 0,33 L.",
      en: "Indonesian pilsner, ice-cold, 0.33 L bottle.",
    },
    price: 4.0,
    image:
      "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: false,
    category: "drink",
  },
  {
    id: "m-pisang",
    name: { id: "Pisang Goreng Madu", de: "Frittierte Banane mit Honig", en: "Honey-glazed Banana Fritters" },
    description: {
      id: "Pisang raja goreng renyah, drizzle madu, taburan kelapa.",
      de: "Knusprig frittierte Banane, Honig-Drizzle, Kokosflocken.",
      en: "Crisp-fried plantain, honey drizzle, toasted coconut flakes.",
    },
    price: 4.0,
    image:
      "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?auto=format&fit=crop&w=1000&q=70",
    available: true,
    featured: false,
    category: "side",
  },
];

export const MENU_VERSION = 2;
