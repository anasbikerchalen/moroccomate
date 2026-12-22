import type { BlogArticle } from './types';
import {
  buildMarrakechGuideTranslation,
  MARRAKECH_BLOG_SLUGS,
  MARRAKECH_REFS,
} from './marrakechBlogHelpers';

const CHEAP_FEATURED = [
  'Chez Lamine Hadj Mustapha',
  'Snack Toubkal',
  'Chez Bejgueni',
  'Amal Center',
  'Naima Couscous',
  'Mazel Marrakech',
  'Snack El Bahriya',
  'Café des Épices',
];

export const ARTICLES_MARRAKECH_FOOD_PART_4: BlogArticle[] = [
  {
    slug: MARRAKECH_BLOG_SLUGS.cheap,
    issueNumber: '20',
    desk: 'food',
    cityId: 'marrakech',
    publishedAt: '2026-12-22',
    readTimeMinutes: 8,
    heroImageKey: 'marrakech-cheap-dining',
    linkedPlaces: [
      MARRAKECH_REFS.chezLamine,
      MARRAKECH_REFS.chezBejgueni,
      MARRAKECH_REFS.cafeDesEpices,
    ],
    featuredRestaurants: CHEAP_FEATURED,
    translations: {
      en: buildMarrakechGuideTranslation(
        'en',
        'marrakech-cheap-dining',
        ['traditional', 'rooftop', 'family', 'airport'],
        {
          title: 'Best Cheap Restaurants in Marrakech: Local Eats Under 120 MAD',
          deck: 'Honest grills, mechoui by weight, fresh fried seafood, neighborhood couscous, and social-enterprise lunches without tourist-trap markups.',
          seoTitle: 'Best Cheap Restaurants in Marrakech (8 Local Eats)',
          seoDescription: 'Eat well on a budget in Marrakech: 8 cheap restaurants under 120 MAD/person with local grills, street food, couscous, and scam-avoidance tips.',
          seoKeywords: [
            'best cheap restaurants marrakech',
            'budget food marrakech medina',
            'cheap eats gueliz kasbah',
            'chez bejgueni snack toubkal marrakech',
            'affordable local food marrakech',
          ],
          heroCaption: 'Charcoal grills, fresh khobz bread, and honest local portions that keep Marrakech dining well under budget.',
          intro:
            'You can eat extraordinarily well in Marrakech for 45 to 120 MAD per person—if you follow working locals and skip aggressive tout-run night stalls on the main square. These eight dependable budget picks span the Medina, Kasbah, Mellah, and Guéliz, from pit-roasted mechoui and charcoal grills to fresh seafood and neighborhood couscous.',
          criteriaBullets: [
            { lead: 'Honest posted pricing:', text: 'Targets real meals around 45–120 MAD/person (with mechoui ordered strictly by weight).' },
            { lead: 'High local turnover:', text: 'Prioritizes busy grills, seafood counters, and neighborhood couscous rooms where ingredients turn over fast.' },
            { lead: 'Zero surprise fees:', text: 'Helps you dodge inflated bread/olive/sauce add-ons common at unvetted Jemaa el-Fna night stalls.' },
          ],
          groupTitles: [
            'Legendary Local Grills, Seafood & Mechoui',
            'Neighborhood Couscous, Kasbah Tagines & Budget Terraces',
          ],
          groupSplitIndex: 4,
          figCaption: 'Carry 20, 50, and 100 MAD cash notes—most cheap local eats in Marrakech are cash-only.',
          ledgerTitle: 'Budget Eating Benchmarks (Marrakech)',
          ledgerRows: [
            { label: 'Fresh Orange Juice / Mint Tea', value: '5 – 20 MAD', detail: 'Classic street-corner juice stalls & local cafés' },
            { label: 'Alleyway Couscous or Street Sandwich', value: '35 – 85 MAD/person', detail: 'Naima Couscous, Snack Toubkal, Snack El Bahriya' },
            { label: 'Neighborhood Charcoal Grill Plate', value: '60 – 110 MAD/person', detail: 'Chez Bejgueni Guéliz & Kasbah street grills' },
            { label: 'Mechoui by Weight / Social Lunch', value: '70 – 160 MAD/person', detail: 'Amal Center lunch & Chez Lamine quarter/half kilo' },
          ],
          venues: [
            { id: 'chez-lamine', rank: '01', name: 'Chez Lamine Hadj Mustapha', angle: 'Pit-Roasted Mechoui & Tangia Ordered Strictly by Weight', subtitle: 'Mechoui Alley · Alcohol-free', area: 'Jemaa el-Fna', bestFor: 'Iconic meat feast on a budget', priceShort: '110 – 160', ref: MARRAKECH_REFS.chezLamine, review: [{ type: 'text', text: 'You do not need a palace bill to taste Marrakech’s most famous lamb. Just off Jemaa el-Fna, order a quarter- or half-kilo of slow-roasted mechoui straight from underground clay pits with crusty khobz, cumin, and salt.' }], cuisine: 'Traditional Mechoui & Tangia', mustTry: 'Quarter/half-kilo mechoui, tangia Marrakchia', price: '110 – 160 MAD/person', locationHours: 'Mechoui Alley, Jemaa el-Fna · 11:30 – 14:30', tip: 'Go before 13:00 for the juiciest morning batch.' },
            { id: 'chez-bejgueni', rank: '02', name: 'Chez Bejgueni', angle: 'No-Frills Guéliz Charcoal Grill Loved by Marrakchis', subtitle: 'Guéliz · Alcohol-free', area: 'Guéliz', bestFor: 'Huge late-night local grill plates', priceShort: '55 – 95', ref: MARRAKECH_REFS.chezBejgueni, review: [{ type: 'text', text: 'Hop a short taxi to Rue Ibn Aïcha in Guéliz and trade tourist prices for sizzling merguez, kefta, lamb cutlets, and fresh salads eaten shoulder-to-shoulder with neighborhood families.' }], cuisine: 'Moroccan Charcoal Grill', mustTry: 'Mixed grill platter, merguez, lamb chops & fries', price: '55 – 95 MAD/person', locationHours: 'Rue Ibn Aïcha, Guéliz · Lunch & Late Night', tip: 'Cash only and lively well past 22:00.' },
            { id: 'snack-toubkal', rank: '03', name: 'Snack Toubkal', angle: 'Fast, Transparent-Price Alternative Right on Jemaa el-Fna', subtitle: 'Jemaa el-Fna · Alcohol-free', area: 'Jemaa el-Fna', bestFor: 'Cheap tagines with square views', priceShort: '45 – 90', review: [{ type: 'text', text: 'On the corner of the main square, Snack Toubkal skips pushy hawkers in favor of simple printed prices, quick brochette sandwiches, classic harira soup, and upper-floor views of the square.' }], cuisine: 'Budget Moroccan Snack & Grill', mustTry: 'Brochette sandwich, beef tagine, fresh orange juice', price: '45 – 90 MAD/person', locationHours: 'Corner of Jemaa el-Fna · Daily', tip: 'Check the printed menu before sitting down and politely decline unrequested extras.' },
            { id: 'snack-el-bahriya', rank: '04', name: 'Snack El Bahriya', angle: 'Pick-Your-Own Fresh Seafood Fried to Order in Guéliz', subtitle: 'Guéliz · Alcohol-free', area: 'Guéliz', bestFor: 'Ultra-value seafood platters', priceShort: '50 – 85', review: [{ type: 'text', text: 'Craving fish inland without upscale pricing? At Snack El Bahriya in Guéliz, pick fresh sardines, calamari, or prawns straight off the ice display and watch them hit the grill or fryer minutes later.' }], cuisine: 'Budget Moroccan Seafood', mustTry: 'Mixed fried seafood platter, sardines, spicy tomato sauce', price: '50 – 85 MAD/person', locationHours: 'Guéliz · Lunch & Early Evening', tip: 'Arrive early around 12:30 for the widest catch selection.' },
            { id: 'amal-center', rank: '05', name: 'Amal Center', angle: 'Fair-Priced Garden Lunch Supporting Women Chefs', subtitle: 'Guéliz · Alcohol-free', area: 'Guéliz', bestFor: 'Homestyle lunch with heart', priceShort: '70 – 130', review: [{ type: 'text', text: 'Operating as a non-profit culinary school empowering women, Amal Center serves lovingly made Moroccan tagines and Friday seven-vegetable couscous in a peaceful garden at honest local-leaning prices.' }], cuisine: 'Homestyle Moroccan', mustTry: 'Friday couscous, daily tagine special, mint tea', price: '70 – 130 MAD/person', locationHours: 'Rue Allal Ben Ahmed, Guéliz · Lunch', tip: 'Reserve ahead if visiting on Friday.' },
            { id: 'naima-couscous', rank: '06', name: 'Naima Couscous', angle: 'Tiny Residential Backstreet Couscous Institution', subtitle: 'Medina · Alcohol-free', area: 'Medina', bestFor: 'Cheapest authentic couscous', priceShort: '45 – 80', review: [{ type: 'text', text: 'Tucked deep down a quiet residential lane with zero tourist glitz, Naima dishes out steaming mounds of homestyle couscous with chickpeas and sweet onions alongside local regulars.' }], cuisine: 'Local Alleyway Couscous', mustTry: 'Daily homestyle couscous', price: '45 – 80 MAD/person', locationHours: 'Medina residential alley · Midday', tip: 'Small bills only and friendly communal spirit.' },
            { id: 'mazel-marrakech', rank: '07', name: 'Mazel Marrakech', angle: 'Moroccan-Levantine Street Food Overlooking Ferblantiers', subtitle: 'Place des Ferblantiers · Alcohol-free', area: 'Mellah / Kasbah', bestFor: 'Affordable square-side tagines', priceShort: '60 – 95', review: [{ type: 'text', text: 'Right near El Badi and Bahia palaces, Mazel pairs budget-friendly tagines (60–80 MAD) with bright Levantine snacks on one of southern Marrakech’s pleasantest open squares.' }], cuisine: 'Moroccan & Levantine Street Food', mustTry: 'Vegetable or beef tagine, fresh mezze wrap', price: '60 – 95 MAD/person', locationHours: 'Place des Ferblantiers · Daytime & Evening', tip: 'Great value stop between Bahia Palace and Saadian Tombs.' },
            { id: 'cafe-des-epices', rank: '08', name: 'Café des Épices', angle: 'Iconic Budget Terrace Above the Spice Square', subtitle: 'Rahba Kedima · Alcohol-free', area: 'Rahba Kedima', bestFor: 'Affordable rooftop tea & sandwiches', priceShort: '65 – 120', ref: MARRAKECH_REFS.cafeDesEpices, review: [{ type: 'text', text: 'When you want rooftop views without spending 400 MAD on dinner, Café des Épices delivers cinnamon coffee, fresh salads, and Berber-spiced sandwiches above Rahba Kedima.' }], cuisine: 'Moroccan Café & Light Bites', mustTry: 'Spiced coffee, avocado-chicken sandwich, mint tea', price: '65 – 120 MAD/person', locationHours: '75 Rahba Lakdima, Medina · Daily 09:00 – 22:00', tip: 'Go mid-morning for breezy seats and lower crowds.' },
          ],
          faqs: [
            { question: 'How much does a cheap meal cost in Marrakech?', answer: 'Local snacks, couscous, and grill plates typically run 45 to 95 MAD per person—even less for street sandwiches and fresh orange juice (usually 5–10 MAD).' },
            { question: 'Should I eat at the Jemaa el-Fna night stalls?', answer: 'Choose carefully: unrequested bread, olives, and sauces can inflate bills at aggressive stalls. Stick to transparent spots like Snack Toubkal, Chez Lamine, or well-reviewed stall picks with prices confirmed upfront.' },
            { question: 'Do cheap restaurants in Marrakech accept credit cards?', answer: 'Most budget eateries, grills, and alleyway kitchens are cash-only. Bring small MAD notes (20, 50, and 100 dirhams).' },
          ],
        }
      ),
      fr: buildMarrakechGuideTranslation(
        'fr',
        'marrakech-cheap-dining',
        ['traditional', 'rooftop', 'family', 'airport'],
        {
          title: 'Meilleurs restaurants pas chers à Marrakech (moins de 120 MAD)',
          deck: 'Grillades locales au charbon, méchoui au poids, poissons frais à Guéliz, couscous de quartier et déjeuner solidaire.',
          seoTitle: 'Meilleurs restaurants pas chers à Marrakech (8 lieux)',
          seoDescription: 'Où manger pas cher à Marrakech : 8 adresses locales sous 120 MAD/pers. (Chez Bejgueni, Snack Toubkal, Amal Center, Naima Couscous).',
          seoKeywords: [
            'meilleurs restaurants pas chers marrakech',
            'manger pas cher marrakech medina',
            'restaurant local bon marche gueliz',
            'chez bejgueni snack toubkal marrakech',
            'street food marrakech prix',
          ],
          heroCaption: 'Grillades au charbon, pain khobz chaud et portions généreuses à petit prix à Marrakech.',
          intro:
            'On mange formidablement bien à Marrakech entre 45 et 120 MAD par personne en suivant les locaux plutôt que les rabatteurs de la place. Voici huit adresses économiques fiables entre Médina, Kasbah, Mellah et Guéliz, des grillades au charbon au couscous familial.',
          criteriaBullets: [
            { lead: 'Prix affichés honnêtes :', text: 'Vrais repas complets entre 45 et 120 MAD/pers. (méchoui au poids).' },
            { lead: 'Forte rotation locale :', text: 'Grillades, poissons et couscous fréquentés chaque jour par les Marrakchis.' },
            { lead: 'Zéro mauvaise surprise :', text: 'Aide à éviter les suppléments non commandés des stands agressifs de la place.' },
          ],
          groupTitles: [
            'Grillades locales, poissons frais & méchoui',
            'Couscous de ruelle, Kasbah & terrasses accessibles',
          ],
          groupSplitIndex: 4,
          figCaption: 'Prévoyez des coupures de 20, 50 et 100 MAD : la majorité des tables locales n’acceptent que les espèces.',
          ledgerTitle: 'Budget street food & repas locaux à Marrakech',
          ledgerRows: [
            { label: 'Jus d’orange frais / thé', value: '5 – 20 MAD', detail: 'Kiosques de rue et cafés locaux' },
            { label: 'Couscous de ruelle / sandwich', value: '35 – 85 MAD/pers.', detail: 'Naima Couscous, Snack Toubkal, El Bahriya' },
            { label: 'Assiette grillades locales', value: '60 – 110 MAD/pers.', detail: 'Chez Bejgueni Guéliz' },
            { label: 'Méchoui au poids / solidaire', value: '70 – 160 MAD/pers.', detail: 'Amal Center & Chez Lamine' },
          ],
          venues: [
            { id: 'chez-lamine', rank: '01', name: 'Chez Lamine Hadj Mustapha', angle: 'Méchoui et tangia au poids depuis 1965', subtitle: 'Allée du Méchoui · Sans alcool', area: 'Jemaa el-Fna', bestFor: 'Festin local accessible', priceShort: '110 – 160', ref: MARRAKECH_REFS.chezLamine, review: [{ type: 'text', text: 'Commandez un quart ou demi-kilo d’agneau fondant avec pain khobz et cumin sans payer le tarif palace.' }], cuisine: 'Méchoui & tangia', mustTry: 'Méchoui au poids, tangia', price: '110 – 160 MAD/pers.', locationHours: 'Allée du Méchoui · 11h30 – 14h30', tip: 'Venez avant 13h.' },
            { id: 'chez-bejgueni', rank: '02', name: 'Chez Bejgueni', angle: 'Grillades au charbon adorées à Guéliz', subtitle: 'Guéliz · Sans alcool', area: 'Guéliz', bestFor: 'Grosses assiettes tard le soir', priceShort: '55 – 95', ref: MARRAKECH_REFS.chezBejgueni, review: [{ type: 'text', text: 'Merguez, kefta et côtelettes d’agneau grillées à prix local au milieu des familles de Guéliz.' }], cuisine: 'Grillades marocaines', mustTry: 'Assiette mixte grillée, merguez', price: '55 – 95 MAD/pers.', locationHours: 'Rue Ibn Aïcha, Guéliz · Midi & tard', tip: 'Espèces uniquement.' },
            { id: 'snack-toubkal', rank: '03', name: 'Snack Toubkal', angle: 'Prix clairs et service rapide à Jemaa el-Fna', subtitle: 'Jemaa el-Fna · Sans alcool', area: 'Jemaa el-Fna', bestFor: 'Tajine économique avec vue', priceShort: '45 – 90', review: [{ type: 'text', text: 'Alternative simple aux stands de nuit avec brochettes, harira et vue depuis l’étage.' }], cuisine: 'Snack marocain', mustTry: 'Sandwich brochette, tajine bœuf, jus', price: '45 – 90 MAD/pers.', locationHours: 'Angle Jemaa el-Fna · Tous les jours', tip: 'Vérifiez la carte avant de commander.' },
            { id: 'snack-el-bahriya', rank: '04', name: 'Snack El Bahriya', angle: 'Poissons frais choisis sur étal à Guéliz', subtitle: 'Guéliz · Sans alcool', area: 'Guéliz', bestFor: 'Friture de mer imbattable', priceShort: '50 – 85', review: [{ type: 'text', text: 'Choisissez sardines, calamars ou crevettes sur glace et dégustez-les grillés ou frits minute.' }], cuisine: 'Poissons & fritures locaux', mustTry: 'Assortiment friture, sardines', price: '50 – 85 MAD/pers.', locationHours: 'Guéliz · Midi & fin de journée', tip: 'Arrivez vers 12h30 pour le meilleur choix.' },
            { id: 'amal-center', rank: '05', name: 'Amal Center', angle: 'Déjeuner familial et solidaire à prix juste', subtitle: 'Guéliz · Sans alcool', area: 'Guéliz', bestFor: 'Couscous du vendredi engagé', priceShort: '70 – 130', review: [{ type: 'text', text: 'Centre de formation féminin servant tajines maison et couscous du vendredi dans un joli jardin.' }], cuisine: 'Marocaine familiale', mustTry: 'Couscous du vendredi, tajine du jour', price: '70 – 130 MAD/pers.', locationHours: 'Rue Allal Ben Ahmed, Guéliz · Midi', tip: 'Réservez pour le vendredi.' },
            { id: 'naima-couscous', rank: '06', name: 'Naima Couscous', angle: 'Couscous de ruelle authentique et modeste', subtitle: 'Médina · Sans alcool', area: 'Médina', bestFor: 'Couscous ultra-local', priceShort: '45 – 80', review: [{ type: 'text', text: 'Petite cantine résidentielle appréciée des habitués pour son couscous maison.' }], cuisine: 'Couscous local', mustTry: 'Couscous du jour', price: '45 – 80 MAD/pers.', locationHours: 'Ruelle médina · Midi', tip: 'Petite monnaie indispensable.' },
            { id: 'mazel-marrakech', rank: '07', name: 'Mazel Marrakech', angle: 'Cuisine marocaine et levantine place des Ferblantiers', subtitle: 'Place des Ferblantiers · Sans alcool', area: 'Mellah / Kasbah', bestFor: 'Tajine bon marché près des palais', priceShort: '60 – 95', review: [{ type: 'text', text: 'Tajines entre 60 et 80 MAD et wraps levantins face à une agréable place du sud de la médina.' }], cuisine: 'Marocaine & levantine', mustTry: 'Tajine légumes ou bœuf, wrap mezze', price: '60 – 95 MAD/pers.', locationHours: 'Place des Ferblantiers · Journée & soir', tip: 'Parfait entre Bahia et El Badi.' },
            { id: 'cafe-des-epices', rank: '08', name: 'Café des Épices', angle: 'Vue rooftop sans se ruiner', subtitle: 'Rahba Kedima · Sans alcool', area: 'Rahba Kedima', bestFor: 'Pause thé & sandwichs pas chers', priceShort: '65 – 120', ref: MARRAKECH_REFS.cafeDesEpices, review: [{ type: 'text', text: 'Café épicé, salades et sandwichs accessibles avec vue directe sur la place des Épices.' }], cuisine: 'Café marocain', mustTry: 'Café épicé, sandwich poulet-avocat', price: '65 – 120 MAD/pers.', locationHours: '75 Rahba Lakdima · 09h00 – 22h00', tip: 'Privilégiez la matinée.' },
          ],
          faqs: [
            { question: 'Combien coûte un repas pas cher à Marrakech ?', answer: 'Comptez entre 45 et 95 MAD par personne dans les snacks, grillades et petites cantines locales.' },
            { question: 'Faut-il manger aux stands de nuit de Jemaa el-Fna ?', answer: 'Prudence : certains stands ajoutent pain, olives et sauces non demandées. Préférez des adresses à prix affichés comme Snack Toubkal ou Chez Lamine.' },
            { question: 'Les restaurants économiques acceptent-ils la carte ?', answer: 'Presque jamais : prévoyez des espèces en petites coupures (20, 50 et 100 MAD).' },
          ],
        }
      ),
      es: buildMarrakechGuideTranslation(
        'es',
        'marrakech-cheap-dining',
        ['traditional', 'rooftop', 'family', 'airport'],
        {
          title: 'Mejores restaurantes baratos en Marrakech (menos de 120 MAD)',
          deck: 'Parrillas locales al carbón, mechoui al peso, pescado fresco en Guéliz, cuscús de barrio y comedores sociales.',
          seoTitle: 'Mejores restaurantes baratos en Marrakech (8 sitios)',
          seoDescription: 'Comer barato y bien en Marrakech: 8 restaurantes locales bajo 120 MAD/persona (Chez Bejgueni, Snack Toubkal, Amal Center y más).',
          seoKeywords: [
            'mejores restaurantes baratos marrakech',
            'comer barato marrakech medina',
            'comida local economica gueliz',
            'chez bejgueni snack toubkal marrakech',
            'street food marrakech precios',
          ],
          heroCaption: 'Parrillas al carbón, pan khobz caliente y raciones locales honestas en Marrakech.',
          intro:
            'En Marrakech puedes comer de maravilla por 45 a 120 MAD por persona siguiendo a los locales en lugar de los captadores de la plaza. Estas ocho direcciones económicas abarcan la medina, la Kasbah, el Mellah y Guéliz, con parrillas, pescado fresco y cuscús vecinal.',
          criteriaBullets: [
            { lead: 'Precios claros:', text: 'Comidas reales entre 45 y 120 MAD/persona (mechoui al peso).' },
            { lead: 'Alta rotación local:', text: 'Parrillas y freidurías llenas de residentes.' },
            { lead: 'Sin recargos ocultos:', text: 'Evita extras no pedidos típicos de puestos agresivos.' },
          ],
          groupTitles: [
            'Parrillas locales, pescado fresco y mechoui',
            'Cuscús vecinal, Kasbah y terrazas asequibles',
          ],
          groupSplitIndex: 4,
          figCaption: 'Lleva billetes de 20, 50 y 100 MAD: casi todos los sitios baratos solo aceptan efectivo.',
          ledgerTitle: 'Precios para comer barato en Marrakech',
          ledgerRows: [
            { label: 'Zumo de naranja / té', value: '5 – 20 MAD', detail: 'Puestos callejeros y cafés locales' },
            { label: 'Cuscús / bocadillo local', value: '35 – 85 MAD/pers.', detail: 'Naima Couscous, Snack Toubkal, El Bahriya' },
            { label: 'Plato de parrilla local', value: '60 – 110 MAD/pers.', detail: 'Chez Bejgueni Guéliz' },
            { label: 'Mechoui / comida social', value: '70 – 160 MAD/pers.', detail: 'Amal Center y Chez Lamine' },
          ],
          venues: [
            { id: 'chez-lamine', rank: '01', name: 'Chez Lamine Hadj Mustapha', angle: 'Mechoui y tangia al peso desde 1965', subtitle: 'Mechoui Alley · Sin alcohol', area: 'Jemaa el-Fna', bestFor: 'Festín económico de cordero', priceShort: '110 – 160', ref: MARRAKECH_REFS.chezLamine, review: [{ type: 'text', text: 'Pide un cuarto o medio kilo de cordero asado con pan khobz y comino sin precios de lujo.' }], cuisine: 'Mechoui y tangia', mustTry: 'Mechoui al peso, tangia', price: '110 – 160 MAD/pers.', locationHours: 'Mechoui Alley · 11:30 – 14:30', tip: 'Ve antes de las 13:00.' },
            { id: 'chez-bejgueni', rank: '02', name: 'Chez Bejgueni', angle: 'Parrilla de carbón favorita de los locales', subtitle: 'Guéliz · Sin alcohol', area: 'Guéliz', bestFor: 'Raciones grandes hasta tarde', priceShort: '55 – 95', ref: MARRAKECH_REFS.chezBejgueni, review: [{ type: 'text', text: 'Merguez, kefta y chuletas en pleno Guéliz rodeado de familias locales.' }], cuisine: 'Parrilla marroquí', mustTry: 'Parrillada mixta, merguez', price: '55 – 95 MAD/pers.', locationHours: 'Rue Ibn Aïcha, Guéliz · Comida y noche', tip: 'Solo efectivo.' },
            { id: 'snack-toubkal', rank: '03', name: 'Snack Toubkal', angle: 'Precios transparentes junto a Jemaa el-Fna', subtitle: 'Jemaa el-Fna · Sin alcohol', area: 'Jemaa el-Fna', bestFor: 'Tajine barato con vista', priceShort: '45 – 90', review: [{ type: 'text', text: 'Brochetas, sopa harira y vistas desde arriba evitando captadores insistentes.' }], cuisine: 'Snack marroquí', mustTry: 'Bocadillo de brocheta, tajine, zumo', price: '45 – 90 MAD/pers.', locationHours: 'Esquina Jemaa el-Fna · Diario', tip: 'Revisa el menú impreso antes de pedir.' },
            { id: 'snack-el-bahriya', rank: '04', name: 'Snack El Bahriya', angle: 'Pescado fresco elegido al momento en Guéliz', subtitle: 'Guéliz · Sin alcohol', area: 'Guéliz', bestFor: 'Fritura marina muy económica', priceShort: '50 – 85', review: [{ type: 'text', text: 'Elige sardinas, calamares o gambas sobre hielo y disfrútalos recién fritos.' }], cuisine: 'Pescado y fritura', mustTry: 'Fritura variada, sardinas', price: '50 – 85 MAD/pers.', locationHours: 'Guéliz · Mediodía y tarde', tip: 'Llega sobre las 12:30.' },
            { id: 'amal-center', rank: '05', name: 'Amal Center', angle: 'Almuerzo solidario a precio justo', subtitle: 'Guéliz · Sin alcohol', area: 'Guéliz', bestFor: 'Cuscús casero del viernes', priceShort: '70 – 130', review: [{ type: 'text', text: 'Escuela de cocina para mujeres con tajines y cuscús en un jardín tranquilo.' }], cuisine: 'Marroquí casera', mustTry: 'Cuscús del viernes, tajine diario', price: '70 – 130 MAD/pers.', locationHours: 'Rue Allal Ben Ahmed, Guéliz · Mediodía', tip: 'Reserva para el viernes.' },
            { id: 'naima-couscous', rank: '06', name: 'Naima Couscous', angle: 'Cuscús humilde en callejón residencial', subtitle: 'Medina · Sin alcohol', area: 'Medina', bestFor: 'Cuscús local más barato', priceShort: '45 – 80', review: [{ type: 'text', text: 'Mesas sencillas donde vecinos disfrutan de cuscús casero.' }], cuisine: 'Cuscús local', mustTry: 'Cuscús diario', price: '45 – 80 MAD/pers.', locationHours: 'Callejón medina · Mediodía', tip: 'Solo billetes pequeños.' },
            { id: 'mazel-marrakech', rank: '07', name: 'Mazel Marrakech', angle: 'Comida callejera marroquí y levantina', subtitle: 'Place des Ferblantiers · Sin alcohol', area: 'Mellah / Kasbah', bestFor: 'Tajine barato cerca de palacios', priceShort: '60 – 95', review: [{ type: 'text', text: 'Tajines entre 60 y 80 MAD frente a una agradable plaza del sur.' }], cuisine: 'Marroquí y levantina', mustTry: 'Tajine vegetal o ternera, wrap mezze', price: '60 – 95 MAD/pers.', locationHours: 'Place des Ferblantiers · Diario', tip: 'Cómodo entre Bahía y El Badi.' },
            { id: 'cafe-des-epices', rank: '08', name: 'Café des Épices', angle: 'Terraza económica sobre la plaza de las Especias', subtitle: 'Rahba Kedima · Sin alcohol', area: 'Rahba Kedima', bestFor: 'Té y sándwiches con vistas', priceShort: '65 – 120', ref: MARRAKECH_REFS.cafeDesEpices, review: [{ type: 'text', text: 'Vistas elevadas sin gastar una cena entera en café con especias y sándwiches.' }], cuisine: 'Café marroquí', mustTry: 'Café con especias, sándwich de pollo', price: '65 – 120 MAD/pers.', locationHours: '75 Rahba Lakdima · 09:00 – 22:00', tip: 'Mejor por la mañana.' },
          ],
          faqs: [
            { question: '¿Cuánto cuesta una comida barata en Marrakech?', answer: 'Entre 45 y 95 MAD por persona en parrillas, snacks y casas de cuscús locales.' },
            { question: '¿Conviene cenar en los puestos nocturnos de Jemaa el-Fna?', answer: 'Con cautela: algunos puestos cobran pan, aceitunas o salsas no pedidas. Mejor optar por sitios con precios impresos como Snack Toubkal o Chez Lamine.' },
            { question: '¿Aceptan tarjeta los restaurantes baratos?', answer: 'Casi nunca; lleva efectivo en billetes pequeños de 20, 50 y 100 MAD.' },
          ],
        }
      ),
      de: buildMarrakechGuideTranslation(
        'de',
        'marrakech-cheap-dining',
        ['traditional', 'rooftop', 'family', 'airport'],
        {
          title: 'Beste günstige Restaurants in Marrakesch (unter 120 MAD)',
          deck: 'Ehrliche Holzkohlegrills, Mechoui nach Gewicht, frischer Fisch in Guéliz, Viertel-Couscous und faires Sozialprojekt.',
          seoTitle: 'Beste günstige Restaurants Marrakesch (8 Tipps)',
          seoDescription: 'Günstig und gut essen in Marrakesch: 8 lokale Tipps unter 120 MAD/Person (Chez Bejgueni, Snack Toubkal, Amal Center, Naima Couscous).',
          seoKeywords: [
            'beste guenstige restaurants marrakesch',
            'billig essen marrakesch medina',
            'lokale kueche gueliz kasbah',
            'chez bejgueni snack toubkal marrakesch',
            'street food marrakesch preise',
          ],
          heroCaption: 'Holzkohlegrill, warmes Khobz-Brot und ehrliche Portionen zum kleinen Preis in Marrakesch.',
          intro:
            'In Marrakesch isst man für 45 bis 120 MAD pro Person hervorragend – wenn man Einheimischen folgt statt aufdringlichen Schleppern. Diese acht ehrlichen Budget-Adressen verteilen sich über Medina, Kasbah, Mellah und Guéliz.',
          criteriaBullets: [
            { lead: 'Transparente Preise:', text: 'Echte Mahlzeiten zwischen 45 und 120 MAD/Person (Mechoui nach Gewicht).' },
            { lead: 'Hohe lokale Frequenz:', text: 'Grills und Fischlokale voller Einheimischer.' },
            { lead: 'Keine Kostenfallen:', text: 'Vermeidet ungewollte Brot-, Oliven- und Saucen-Zuschläge.' },
          ],
          groupTitles: [
            'Lokale Grills, Fisch & Mechoui-Gasse',
            'Gassen-Couscous, Kasbah & günstige Terrassen',
          ],
          groupSplitIndex: 4,
          figCaption: 'Halte 20-, 50- und 100-MAD-Scheine bereit – günstige Lokale akzeptieren meist nur Bargeld.',
          ledgerTitle: 'Budget-Richtwerte für Marrakesch',
          ledgerRows: [
            { label: 'Frischer Orangensaft / Tee', value: '5 – 20 MAD', detail: 'Straßenstände & lokale Cafés' },
            { label: 'Couscous / Sandwich', value: '35 – 85 MAD/Pers.', detail: 'Naima Couscous, Snack Toubkal, El Bahriya' },
            { label: 'Grillteller im Viertel', value: '60 – 110 MAD/Pers.', detail: 'Chez Bejgueni Guéliz' },
            { label: 'Mechoui / Sozial-Lunch', value: '70 – 160 MAD/Pers.', detail: 'Amal Center & Chez Lamine' },
          ],
          venues: [
            { id: 'chez-lamine', rank: '01', name: 'Chez Lamine Hadj Mustapha', angle: 'Mechoui & Tangia nach Gewicht seit 1965', subtitle: 'Mechoui Alley · Alkoholfrei', area: 'Jemaa el-Fna', bestFor: 'Berühmtes Lamm günstig', priceShort: '110 – 160', ref: MARRAKECH_REFS.chezLamine, review: [{ type: 'text', text: 'Viertel- oder halbes Kilo Erdofen-Lamm mit Khobz und Kreuzkümmel ohne Palastpreis.' }], cuisine: 'Mechoui & Tangia', mustTry: 'Mechoui nach Gewicht, Tangia', price: '110 – 160 MAD/Pers.', locationHours: 'Mechoui Alley · 11:30 – 14:30', tip: 'Vor 13 Uhr erscheinen.' },
            { id: 'chez-bejgueni', rank: '02', name: 'Chez Bejgueni', angle: 'Beliebter Holzkohlegrill in Guéliz', subtitle: 'Guéliz · Alkoholfrei', area: 'Guéliz', bestFor: 'Große Grillteller spät abends', priceShort: '55 – 95', ref: MARRAKECH_REFS.chezBejgueni, review: [{ type: 'text', text: 'Merguez, Kefta und Lammkoteletts zu ehrlichen lokalen Preisen.' }], cuisine: 'Marokkanischer Grill', mustTry: 'Gemischte Grillplatte, Merguez', price: '55 – 95 MAD/Pers.', locationHours: 'Rue Ibn Aïcha, Guéliz · Mittag & spät', tip: 'Nur Barzahlung.' },
            { id: 'snack-toubkal', rank: '03', name: 'Snack Toubkal', angle: 'Klare Preise direkt an Jemaa el-Fna', subtitle: 'Jemaa el-Fna · Alkoholfrei', area: 'Jemaa el-Fna', bestFor: 'Günstige Tajine mit Blick', priceShort: '45 – 90', review: [{ type: 'text', text: 'Spieß-Sandwiches, Harira und Blick von oben ohne lästige Schlepper.' }], cuisine: 'Marokkanischer Snack', mustTry: 'Spieß-Sandwich, Tajine, Saft', price: '45 – 90 MAD/Pers.', locationHours: 'Ecke Jemaa el-Fna · Täglich', tip: 'Gedruckte Karte vorab prüfen.' },
            { id: 'snack-el-bahriya', rank: '04', name: 'Snack El Bahriya', angle: 'Frischer Fisch direkt von der Eistheke', subtitle: 'Guéliz · Alkoholfrei', area: 'Guéliz', bestFor: 'Günstige Fischplatte', priceShort: '50 – 85', review: [{ type: 'text', text: 'Sardinen, Calamari oder Garnelen auswählen und sofort grillen oder frittieren lassen.' }], cuisine: 'Günstiger Fisch & Meeresfrüchte', mustTry: 'Frittierte Fischplatte, Sardinen', price: '50 – 85 MAD/Pers.', locationHours: 'Guéliz · Mittag & Nachmittag', tip: 'Um 12:30 ist die Auswahl am größten.' },
            { id: 'amal-center', rank: '05', name: 'Amal Center', angle: 'Faires Garten-Lunch für einen guten Zweck', subtitle: 'Guéliz · Alkoholfrei', area: 'Guéliz', bestFor: 'Haus-Couscous am Freitag', priceShort: '70 – 130', review: [{ type: 'text', text: 'Kochschule für Frauen mit liebevoller Hausmannskost im ruhigen Garten.' }], cuisine: 'Marokkanische Hausmannskost', mustTry: 'Freitags-Couscous, Tagestajine', price: '70 – 130 MAD/Pers.', locationHours: 'Rue Allal Ben Ahmed, Guéliz · Mittags', tip: 'Für Freitag vorab reservieren.' },
            { id: 'naima-couscous', rank: '06', name: 'Naima Couscous', angle: 'Schlichtes Gassenlokal für Einheimische', subtitle: 'Medina · Alkoholfrei', area: 'Medina', bestFor: 'Günstigster echter Couscous', priceShort: '45 – 80', review: [{ type: 'text', text: 'Dampfender Haus-Couscous an einfachen Tischen tief in der Wohn-Medina.' }], cuisine: 'Lokales Couscous', mustTry: 'Tages-Couscous', price: '45 – 80 MAD/Pers.', locationHours: 'Wohngasse Medina · Mittags', tip: 'Kleine Scheine mitbringen.' },
            { id: 'mazel-marrakech', rank: '07', name: 'Mazel Marrakech', angle: 'Marokkanisch-levantinisch am Ferblantiers-Platz', subtitle: 'Place des Ferblantiers · Alkoholfrei', area: 'Mellah / Kasbah', bestFor: 'Günstige Tajines nahe Palästen', priceShort: '60 – 95', review: [{ type: 'text', text: 'Tajines zwischen 60 und 80 MAD sowie frische Wraps in entspannter Lage.' }], cuisine: 'Marokkanisch & levantinisch', mustTry: 'Gemüse- oder Rind-Tajine, Mezze-Wrap', price: '60 – 95 MAD/Pers.', locationHours: 'Place des Ferblantiers · Täglich', tip: 'Praktisch zwischen Bahia & El Badi.' },
            { id: 'cafe-des-epices', rank: '08', name: 'Café des Épices', angle: 'Rooftop-Ausblick ohne hohes Dinner-Budget', subtitle: 'Rahba Kedima · Alkoholfrei', area: 'Rahba Kedima', bestFor: 'Tee & Sandwiches mit Aussicht', priceShort: '65 – 120', ref: MARRAKECH_REFS.cafeDesEpices, review: [{ type: 'text', text: 'Gewürzkaffee, Salate und Sandwiches direkt über dem Gewürzplatz.' }], cuisine: 'Marokkanisches Café', mustTry: 'Gewürzkaffee, Hähnchen-Avocado-Sandwich', price: '65 – 120 MAD/Pers.', locationHours: '75 Rahba Lakdima · 09:00 – 22:00', tip: 'Morgens am ruhigsten.' },
          ],
          faqs: [
            { question: 'Was kostet ein günstiges Essen in Marrakesch?', answer: 'Meist 45 bis 95 MAD pro Person in lokalen Grills, Snacks und Couscous-Lokalen.' },
            { question: 'Lohnen sich die Nachtstände auf Jemaa el-Fna?', answer: 'Nur mit Vorsicht – ungewollte Beilagen können den Preis hochtreiben. Besser auf klare Karten wie Snack Toubkal oder Chez Lamine setzen.' },
            { question: 'Wird Kartenzahlung akzeptiert?', answer: 'In günstigen Lokalen fast nie – halte kleine Dirham-Scheine bereit.' },
          ],
        }
      ),
      ar: buildMarrakechGuideTranslation(
        'ar',
        'marrakech-cheap-dining',
        ['traditional', 'rooftop', 'family', 'airport'],
        {
          title: 'أفضل المطاعم الرخيصة في مراكش (أقل من 120 درهم)',
          deck: 'مشاوي الفحم المحلية، المشوي بالوزن، الأسماك الطازجة في جليز، الكسكس الشعبي والمطابخ الاجتماعية بأسعار عادلة.',
          seoTitle: 'أفضل المطاعم الرخيصة في مراكش (8 أماكن محلية)',
          seoDescription: 'أين تأكل بسعر رخيص وممتاز في مراكش: 8 مطاعم محلية تحت 120 درهم/شخص مثل شي البجقني وسناك توبقال ومركز أمل.',
          seoKeywords: [
            'أفضل المطاعم الرخيصة في مراكش',
            'أكل رخيص مراكش المدينة',
            'مطاعم شعبية جليز القصبة',
            'شي البجقني سناك توبقال مراكش',
            'أكل الشارع مراكش أسعار',
          ],
          heroCaption: 'مشاوي على الفحم وخبز دافئ وحصص محلية سخية تحافظ على ميزانيتك في مراكش.',
          intro:
            'يمكنك تناول وجبات رائعة في مراكش بين 45 و120 درهماً للشخص عند متابعة الأماكن التي يرتادها السكان المحليون. يجمع هذا الدليل ثمانية مطاعم شعبية واقتصادية بين المدينة العتيقة والقصبة والملاح وجليز.',
          criteriaBullets: [
            { lead: 'أسعار واضحة وعادلة:', text: 'وجبات حقيقية بين 45 و120 درهم/شخص.' },
            { lead: 'إقبال محلي قوي:', text: 'مشاوي ومطاعم سمك ومطابخ كسكس مزدحمة بالسكان.' },
            { lead: 'تجنب الإضافات المفاجئة:', text: 'تفادي الأسعار المبالغ فيها في بعض الأكشاك الليلية.' },
          ],
          groupTitles: [
            'المشاوي الشعبية والأسماك الطازجة والمشوي',
            'كسكس الأزقة وطواجن القصبة والتراسات الاقتصادية',
          ],
          groupSplitIndex: 4,
          figCaption: 'احمل فئات 20 و50 و100 درهم نقداً لأن أغلب المطاعم الشعبية لا تقبل البطاقات.',
          ledgerTitle: 'متوسط أسعار الأكل الاقتصادي في مراكش',
          ledgerRows: [
            { label: 'عصير برتقال طازج / شاي', value: '5 – 20 درهم', detail: 'أكشاك الشارع والمقاهي المحلية' },
            { label: 'كسكس شعبي / شطيرة', value: '35 – 85 درهم/شخص', detail: 'نعيمة كسكس، سناك توبقال، البحرية' },
            { label: 'طبق مشاوي محلي', value: '60 – 110 درهم/شخص', detail: 'شي البجقني جليز' },
            { label: 'مشوي بالوزن / غداء اجتماعي', value: '70 – 160 درهم/شخص', detail: 'مركز أمل وشي لمين' },
          ],
          venues: [
            { id: 'chez-lamine', rank: '01', name: 'Chez Lamine Hadj Mustapha', angle: 'مشوي وطنجية بالوزن منذ 1965', subtitle: 'زقاق المشوي · بدون كحول', area: 'جامع الفنا', bestFor: 'أشهر لحم مشوي بسعر مناسب', priceShort: '110 – 160', ref: MARRAKECH_REFS.chezLamine, review: [{ type: 'text', text: 'اطلب ربع أو نصف كيلو من المشوي الطري مع الخبز والكمون دون دفع أسعار القصور.' }], cuisine: 'مشوي وطنجية', mustTry: 'مشوي بالوزن، طنجية', price: '110 – 160 درهم/شخص', locationHours: 'زقاق المشوي · 11:30 – 14:30', tip: 'احضر قبل الواحدة ظهراً.' },
            { id: 'chez-bejgueni', rank: '02', name: 'Chez Bejgueni', angle: 'مشاوي الفحم المفضلة لدى سكان جليز', subtitle: 'جليز · بدون كحول', area: 'جليز', bestFor: 'أطباق مشاوي كبيرة ليلاً', priceShort: '55 – 95', ref: MARRAKECH_REFS.chezBejgueni, review: [{ type: 'text', text: 'مرقاز وكفتة وأضلاع خروف مشوية بأسعار شعبية وسط عائلات الحي.' }], cuisine: 'مشاوي مغربية', mustTry: 'طبق مشاوي مشكل، مرقاز', price: '55 – 95 درهم/شخص', locationHours: 'زنقة ابن عائشة، جليز · غداء وليل', tip: 'الدفع نقداً فقط.' },
            { id: 'snack-toubkal', rank: '03', name: 'Snack Toubkal', angle: 'أسعار واضحة وإطلالة مباشرة على الساحة', subtitle: 'جامع الفنا · بدون كحول', area: 'جامع الفنا', bestFor: 'طاجن اقتصادي مع إطلالة', priceShort: '45 – 90', review: [{ type: 'text', text: 'شطائر مشوية وحريرة وإطلالة من الأعلى دون مضايقات النداء.' }], cuisine: 'سناك مغربي', mustTry: 'شطيرة بروشيت، طاجن لحم، عصير', price: '45 – 90 درهم/شخص', locationHours: 'زاوية جامع الفنا · يومياً', tip: 'تحقق من القائمة قبل الطلب.' },
            { id: 'snack-el-bahriya', rank: '04', name: 'Snack El Bahriya', angle: 'أسماك طازجة تُقلى أو تُشوى أمامك في جليز', subtitle: 'جليز · بدون كحول', area: 'جليز', bestFor: 'طبق سمك اقتصادي جداً', priceShort: '50 – 85', review: [{ type: 'text', text: 'اختر السردين أو الكالامار أو الروبيان مباشرة من الثلج لتناوله طازجاً بعد دقائق.' }], cuisine: 'أسماك شعبية', mustTry: 'طبق مقلي مشكل، سردين', price: '50 – 85 درهم/شخص', locationHours: 'جليز · غداء ومساء مبكر', tip: 'الوصول عند 12:30 يمنحك أفضل خيارات.' },
            { id: 'amal-center', rank: '05', name: 'Amal Center', angle: 'غداء منزلي اجتماعي بأسعار عادلة', subtitle: 'جليز · بدون كحول', area: 'جليز', bestFor: 'كسكس الجمعة بأثر اجتماعي', priceShort: '70 – 130', review: [{ type: 'text', text: 'مركز تدريب نسائي يقدم طواجن منزلية وكسكس الجمعة في حديقة جميلة.' }], cuisine: 'مغربي منزلي', mustTry: 'كسكس الجمعة، طاجن اليوم', price: '70 – 130 درهم/شخص', locationHours: 'زنقة علال بن أحمد، جليز · غداء', tip: 'احجز مسبقاً ليوم الجمعة.' },
            { id: 'naima-couscous', rank: '06', name: 'Naima Couscous', angle: 'مطعم كسكس متواضع داخل الأزقة السكنية', subtitle: 'المدينة · بدون كحول', area: 'المدينة العتيقة', bestFor: 'أرخص كسكس محلي أصيل', priceShort: '45 – 80', review: [{ type: 'text', text: 'طاولات بسيطة يشارك فيها أهل الحي الكسكس المنزلي الساخن.' }], cuisine: 'كسكس محلي', mustTry: 'كسكس اليوم', price: '45 – 80 درهم/شخص', locationHours: 'أزقة المدينة السكنية · غداء', tip: 'أحضر فئات نقدية صغيرة.' },
            { id: 'mazel-marrakech', rank: '07', name: 'Mazel Marrakech', angle: 'طواجن ومأكولات شامية بسعر مريح', subtitle: 'ساحة الصفارين · بدون كحول', area: 'الملاح / القصبة', bestFor: 'طاجن اقتصادي قرب القصور', priceShort: '60 – 95', review: [{ type: 'text', text: 'طواجن بين 60 و80 درهماً ولفائف شامية في ساحة جنوبية لطيفة.' }], cuisine: 'مغربي وشامي', mustTry: 'طاجن خضار أو لحم، لفافة مقبلات', price: '60 – 95 درهم/شخص', locationHours: 'ساحة الفيربلانتيي · نهاراً ومساءً', tip: 'استراحة ممتازة بين قصر الباهية والبديع.' },
            { id: 'cafe-des-epices', rank: '08', name: 'Café des Épices', angle: 'إطلالة سطحية دون تكلفة عشاء مرتفعة', subtitle: 'رحبة قديمة · بدون كحول', area: 'رحبة قديمة', bestFor: 'شاي وشطائر بسعر معقول', priceShort: '65 – 120', ref: MARRAKECH_REFS.cafeDesEpices, review: [{ type: 'text', text: 'قهوة متبلة وسلطات وشطائر خفيفة فوق ساحة التوابل.' }], cuisine: 'مقهى مغربي', mustTry: 'قهوة متبلة، شطيرة الدجاج والأفوكادو', price: '65 – 120 درهم/شخص', locationHours: '75 رحبة قديمة · 09:00 – 22:00', tip: 'أهدأ وألطف في الصباح.' },
          ],
          faqs: [
            { question: 'كم تكلف الوجبة الرخيصة في مراكش؟', answer: 'تتراوح غالباً بين 45 و95 درهماً للشخص في المشاوي والسناكات ومطابخ الكسكس المحلية.' },
            { question: 'هل يُنصح بأكشاك جامع الفنا ليلاً؟', answer: 'بحذر شديد؛ قد تضيف بعض الأكشاك خبزاً وزيتوناً وصلصات لم تطلبها. الأفضل اختيار أماكن واضحة الأسعار مثل سناك توبقال أو شي لمين.' },
            { question: 'هل تقبل المطاعم الرخيصة البطاقات البنكية؟', answer: 'نادراً جداً، لذا احمل دائماً نقوداً بفئات صغيرة (20 و50 و100 درهم).' },
          ],
        }
      ),
    },
  },
];
