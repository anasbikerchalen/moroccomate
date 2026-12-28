import type { AppLanguage } from '../../utils/localeRouting';

export interface LocalizedAtmNote {
  bank: string;
  typicalFeeMad: string;
  note: string;
}

export interface LocalizedCashVsCardRow {
  placeType: string;
  note: string;
}

export interface LocalizedTippingScenario {
  label: string;
  note: string;
  phraseMeaning: string;
}

export interface LocalizedHaggleCategory {
  label: string;
  typicalFairMad: string;
  tip: string;
}

export interface LocalizedArganItem {
  title: string;
  detail: string;
}

export interface ToolsUiCopy {
  backToTools: string;
  exploreTools: string;
  home: string;
  tools: string;
  moveAround: string;
  guides: string;
  explore: string;
  faqHeading: string;
  relatedHeading: string;
  openTool: string;
  liveRateLabel: string;
  fallbackRateLabel: string;
  hubCrossLinksPrefix: string;
  hubMoveAroundLink: string;
  hubGuidesLink: string;

  // Dirham Converter & ATM
  amountLabel: string;
  moroccanDirhams: string;
  swapDirectionLabel: string;
  quickValues: string;
  selectCurrencyLabel: string;
  atmHeading: string;
  withdrawalSize: string;
  moroccanAtmFee: string;
  yourBankFxFee: string;
  commonCapSuffix: string;
  mostCommonSuffix: string;
  travelCardSuffix: string;
  totalFeePct: string;
  lostToFees: string;
  realCost: string;
  forCash: string;
  ifAcceptDcc: string;
  dccAlwaysMad: string;
  cashVsCardHeading: string;
  colWhere: string;
  colPayment: string;
  colTypicalCost: string;
  colNote: string;
  paymentCashOnly: string;
  paymentCashPreferred: string;
  paymentCardOk: string;
  atmNotes: LocalizedAtmNote[];
  cashVsCard: Record<number, LocalizedCashVsCardRow>;

  // Tipping Calculator
  chooseService: string;
  referenceCurrency: string;
  tippingScenarioAria: string;
  totalBillMad: string;
  numberOfDays: string;
  suggestedTip: string;
  sayThankYou: string;
  quickReferenceTable: string;
  colService: string;
  colTypicalTip: string;
  colEtiquette: string;
  ofBillSuffix: string;
  perDaySuffix: string;
  scenarios: Record<string, LocalizedTippingScenario>;

  // Haggle Calculator
  calculateCounterOffer: string;
  marketTypeAria: string;
  touristSouk: string;
  localMarket: string;
  cooperative: string;
  itemType: string;
  askingPriceLabel: string;
  postedFairPrice: string;
  politeOpeningOffer: string;
  fairFinalPrice: string;
  sayPrefix: string;
  fixedPriceNoHaggle: string;
  cooperativeMsg: string;
  touristSoukMsg: string;
  localSoukMsg: string;
  marketBenchmark: string;
  arganHeading: string;
  arganItems: LocalizedArganItem[];
  haggleCategories: Record<string, LocalizedHaggleCategory>;
}

export const TOOLS_UI_I18N: Record<AppLanguage, ToolsUiCopy> = {
  en: {
    backToTools: 'All Tools',
    exploreTools: 'Explore Tools',
    home: 'Home',
    tools: 'Tools',
    moveAround: 'Move Around',
    guides: 'Guides',
    explore: 'Explore',
    faqHeading: 'Frequently Asked Questions',
    relatedHeading: 'Related Tools & Guides',
    openTool: 'Open tool',
    liveRateLabel: 'Live mid-market rate',
    fallbackRateLabel: 'Estimated reference rate (offline)',
    hubCrossLinksPrefix: 'Also looking for:',
    hubMoveAroundLink: 'Move Around (taxis, trains & buses)',
    hubGuidesLink: 'Practical Guides (plugs, water, dress code & weather)',

    amountLabel: 'Amount',
    moroccanDirhams: 'Moroccan Dirhams',
    swapDirectionLabel: 'Swap conversion direction',
    quickValues: 'Quick:',
    selectCurrencyLabel: 'Select currency',
    atmHeading: 'ATM Fee & DCC Calculator',
    withdrawalSize: 'Withdrawal Size (MAD)',
    moroccanAtmFee: 'Moroccan ATM Fee',
    yourBankFxFee: 'Your Bank FX Fee',
    commonCapSuffix: 'common cap',
    mostCommonSuffix: 'most common',
    travelCardSuffix: 'travel card',
    totalFeePct: 'Total Fee %',
    lostToFees: 'lost to fees',
    realCost: 'Real Cost',
    forCash: 'for cash',
    ifAcceptDcc: 'Typical ~7% DCC markup',
    dccAlwaysMad: 'Always choose “Continue in MAD”',
    cashVsCardHeading: 'Cash vs Card in Morocco',
    colWhere: 'Where',
    colPayment: 'Payment',
    colTypicalCost: 'Typical Cost',
    colNote: 'Note',
    paymentCashOnly: 'Cash only',
    paymentCashPreferred: 'Cash preferred',
    paymentCardOk: 'Card accepted',
    atmNotes: [
      {
        bank: 'Attijariwafa / BMCE Bank of Africa / Banque Populaire',
        typicalFeeMad: '30–35 MAD',
        note: 'Standard flat fee per foreign card withdrawal (typically capped at 2,000 MAD per transaction).',
      },
      {
        bank: 'Al Barid Bank (Post Office)',
        typicalFeeMad: '0–25 MAD',
        note: 'Often lower local surcharge on select foreign debit cards, though limits may be lower.',
      },
      {
        bank: 'Decline DCC (“Charge in Home Currency”)',
        typicalFeeMad: 'Saves 5–10%',
        note: 'Always choose “Continue in MAD” / “Without Conversion” so your own bank applies the real rate.',
      },
    ],
    cashVsCard: {
      0: { placeType: 'Petit Taxis & Grand Taxis', note: 'Keep small coins (5, 10, 20 MAD). Drivers rarely have change for 200 MAD bills.' },
      1: { placeType: 'Medina Souks & Small Stalls', note: 'Most vendors take cash only. Some larger showrooms take cards with a 3–5% fee.' },
      2: { placeType: 'Mint Tea & Street Snacks', note: 'Keep coins handy for juice carts, msemen, sfenj, and neighborhood cafés.' },
      3: { placeType: 'Mid-Range Restaurants & Riads', note: 'Many accept Visa/Mastercard for larger bills, but always ask before ordering.' },
      4: { placeType: 'Upscale Dining, Malls & Supermarkets', note: 'Marjane, Carrefour, hotels, and Ville Nouvelle restaurants take cards reliably.' },
      5: { placeType: 'ONCF Trains & CTM Buses', note: 'Online booking and main station desks accept cards; carry cash for rural stops.' },
    },

    chooseService: 'Choose Service',
    referenceCurrency: 'Reference currency',
    tippingScenarioAria: 'Tipping scenario',
    totalBillMad: 'Total Bill (MAD)',
    numberOfDays: 'Days / Nights',
    suggestedTip: 'Suggested Tip',
    sayThankYou: 'Say Thank You (Darija)',
    quickReferenceTable: 'Quick Reference Table',
    colService: 'Service',
    colTypicalTip: 'Typical Tip',
    colEtiquette: 'Etiquette',
    ofBillSuffix: 'of bill',
    perDaySuffix: '/ day',
    scenarios: {
      cafe: { label: 'Café / Mint Tea', note: 'Leave small coins on the table or round up to the nearest 5 MAD.', phraseMeaning: 'Thank you kindly (bless you)' },
      restaurant: { label: 'Casual Restaurant', note: 'Leave cash directly on the table even if you pay the food bill by card.', phraseMeaning: 'Thank you very much' },
      'fine-dining': { label: 'Upscale Restaurant', note: 'Check if service is already included on the receipt before adding 10–15%.', phraseMeaning: 'The food was delicious' },
      riad: { label: 'Riad Staff (Per Night)', note: 'Hand 30–50 MAD per night into the shared tip box at checkout, or tip housekeeping directly.', phraseMeaning: 'Thank you / may God bless you' },
      guide: { label: 'Licensed Tour Guide (Per Day)', note: 'For a private full-day city guide; half that (80–120 MAD) for a half-day walk.', phraseMeaning: 'Thank you for the tour' },
      driver: { label: 'Private Driver (Per Day)', note: 'For full-day excursions like Paradise Valley, Atlas Mountains, or Sahara routes.', phraseMeaning: 'Safe journey / thank you' },
      hammam: { label: 'Hammam Kessa / Attendant', note: 'Local neighborhood hammam scrub: 20–30 MAD. Boutique spa hammam: 40–60 MAD.', phraseMeaning: 'Enjoy your wellness (after bath)' },
      porter: { label: 'Medina Luggage Cart / Porter', note: 'Agree on the price before the cart starts moving through narrow medina alleys.', phraseMeaning: 'How much is the fare?' },
      taxi: { label: 'Petit Taxi', note: 'Not expected when using the meter, though rounding up 2–5 MAD is polite.', phraseMeaning: 'Keep the change' },
    },

    calculateCounterOffer: 'Fair Counter-Offer',
    marketTypeAria: 'Market type',
    touristSouk: 'Tourist Souk',
    localMarket: 'Local Market',
    cooperative: 'Cooperative',
    itemType: 'Item Type',
    askingPriceLabel: 'Asking Price (MAD)',
    postedFairPrice: 'Posted Fixed Price',
    politeOpeningOffer: 'Polite Opening Offer',
    fairFinalPrice: 'Fair Final Price',
    sayPrefix: 'Say:',
    fixedPriceNoHaggle: 'Fixed price — no haggling needed.',
    cooperativeMsg: 'Certified cooperatives post honest fixed prices. Pay the listed amount directly.',
    touristSoukMsg: 'Keep it friendly and only offer a price you are happy to pay if accepted.',
    localSoukMsg: 'Neighborhood markets like parts of Souk El Had usually carry lower markups.',
    marketBenchmark: 'Benchmark:',
    arganHeading: 'Real Argan Oil Price & Purity Check',
    arganItems: [
      { title: 'Real Agadir Price Anchor', detail: 'Pure cosmetic argan oil costs ~90–160 MAD per 100 ml. Roasted culinary oil costs ~130–220 MAD per 250 ml.' },
      { title: 'Absorption Test', detail: 'Rub a drop on the back of your hand. Real oil absorbs within 1–2 minutes leaving a soft matte feel—never greasy.' },
      { title: 'Smell Test', detail: 'Cosmetic oil has a mild, faintly nutty scent. Culinary oil smells warmly of toasted hazelnuts.' },
      { title: 'Container & Label', detail: 'Look for dark amber/UV glass bottles or sealed tins labeled 100% Argania Spinosa Kernel Oil.' },
    ],
    haggleCategories: {
      leather: { label: 'Leather Babouches / Bags', typicalFairMad: '90–160 MAD (babouches) · 250–650 MAD (bag)', tip: 'Smell the leather and inspect inner strap stitching.' },
      ceramics: { label: 'Ceramic Bowl / Tagine', typicalFairMad: '40–100 MAD (small bowl) · 90–220 MAD (painted plate)', tip: 'Tap gently to listen for a clean ring. Ask if glaze is food-safe.' },
      scarf: { label: 'Woven Scarf / Shawl', typicalFairMad: '60–150 MAD (cotton/viscose) · 180–350 MAD (cactus silk)', tip: 'Many “cactus silk” scarves in tourist alleys are rayon blends.' },
      lantern: { label: 'Brass Lantern / Lamp', typicalFairMad: '120–350 MAD (small) · 400–900 MAD (medium)', tip: 'Real brass feels heavy and does not bend easily with finger pressure.' },
      rug: { label: 'Berber Rug / Kilim', typicalFairMad: '600–2,500+ MAD depending on size & knot density', tip: 'Turn the rug over to check knot consistency and take a walk before deciding.' },
      argan: { label: 'Argan Oil (100 ml)', typicalFairMad: '90–160 MAD / 100 ml cosmetic · 130–220 MAD / 250 ml culinary', tip: 'Avoid bargain 30 MAD bottles on beaches. Buy from certified women’s cooperatives.' },
      spices: { label: 'Spices / Ras el Hanout (100 g)', typicalFairMad: '20–45 MAD / 100 g', tip: 'Real saffron is dark red threads and stains water golden slowly.' },
    },
  },
  fr: {
    backToTools: 'Tous les outils',
    exploreTools: 'Voir les outils',
    home: 'Accueil',
    tools: 'Outils',
    moveAround: 'Move Around',
    guides: 'Guides',
    explore: 'Explorer',
    faqHeading: 'Questions Fréquentes',
    relatedHeading: 'Outils & Guides Associés',
    openTool: 'Ouvrir l’outil',
    liveRateLabel: 'Taux interbancaire en direct',
    fallbackRateLabel: 'Taux de référence estimé (hors ligne)',
    hubCrossLinksPrefix: 'Voir aussi :',
    hubMoveAroundLink: 'Move Around (taxis, trains & bus)',
    hubGuidesLink: 'Guides pratiques (prises, eau, tenue & météo)',

    amountLabel: 'Montant',
    moroccanDirhams: 'Dirhams marocains',
    swapDirectionLabel: 'Inverser le sens de conversion',
    quickValues: 'Rapide :',
    selectCurrencyLabel: 'Choisir la devise',
    atmHeading: 'Calculateur de frais DAB & DCC',
    withdrawalSize: 'Montant du retrait (MAD)',
    moroccanAtmFee: 'Frais DAB local',
    yourBankFxFee: 'Frais de votre banque',
    commonCapSuffix: 'plafond courant',
    mostCommonSuffix: 'le plus courant',
    travelCardSuffix: 'carte voyage',
    totalFeePct: 'Frais totaux %',
    lostToFees: 'de frais',
    realCost: 'Coût réel',
    forCash: 'en espèces',
    ifAcceptDcc: 'Marge DCC typique (~7 %)',
    dccAlwaysMad: 'Choisissez toujours « Continuer en MAD »',
    cashVsCardHeading: 'Espèces vs carte au Maroc',
    colWhere: 'Lieu',
    colPayment: 'Paiement',
    colTypicalCost: 'Budget habituel',
    colNote: 'Remarque',
    paymentCashOnly: 'Espèces uniquement',
    paymentCashPreferred: 'Espèces conseillées',
    paymentCardOk: 'Carte acceptée',
    atmNotes: [
      { bank: 'Attijariwafa / BMCE Bank of Africa / Banque Populaire', typicalFeeMad: '30–35 MAD', note: 'Frais fixes standards par retrait étranger (souvent plafonné à 2 000 MAD).' },
      { bank: 'Al Barid Bank (Poste)', typicalFeeMad: '0–25 MAD', note: 'Surcharge locale parfois plus faible selon la carte étrangère.' },
      { bank: 'Refusez la conversion DCC', typicalFeeMad: 'Économise 5–10 %', note: 'Choisissez toujours « Continuer en MAD » / « Sans conversion ».' },
    ],
    cashVsCard: {
      0: { placeType: 'Petits & Grands Taxis', note: 'Gardez des pièces (5, 10, 20 MAD). Rarement de monnaie sur 200 MAD.' },
      1: { placeType: 'Souks & petites échoppes', note: 'Espèces presque partout. Certaines grandes boutiques ajoutent 3–5 % par carte.' },
      2: { placeType: 'Thé à la menthe & street food', note: 'Gardez des pièces pour les jus, msemen, sfenj et cafés de quartier.' },
      3: { placeType: 'Restaurants moyens & Riads', note: 'Visa/Mastercard souvent acceptées dès un montant suffisant — demandez avant.' },
      4: { placeType: 'Restaurants chics, malls & supermarchés', note: 'Marjane, Carrefour, hôtels et Ville Nouvelle acceptent la carte.' },
      5: { placeType: 'Trains ONCF & bus CTM', note: 'Carte acceptée en ligne et aux gares principales ; espèces pour les arrêts ruraux.' },
    },

    chooseService: 'Choisir le service',
    referenceCurrency: 'Devise de référence',
    tippingScenarioAria: 'Type de service',
    totalBillMad: 'Addition totale (MAD)',
    numberOfDays: 'Nombre de jours / nuits',
    suggestedTip: 'Pourboire conseillé',
    sayThankYou: 'Dire merci (darija)',
    quickReferenceTable: 'Tableau récapitulatif',
    colService: 'Service',
    colTypicalTip: 'Pourboire courant',
    colEtiquette: 'Usage',
    ofBillSuffix: 'de l’addition',
    perDaySuffix: '/ jour',
    scenarios: {
      cafe: { label: 'Café / Thé à la menthe', note: 'Laissez quelques pièces sur la table ou arrondissez à 5 MAD.', phraseMeaning: 'Merci beaucoup (que Dieu vous bénisse)' },
      restaurant: { label: 'Restaurant décontracté', note: 'Laissez le pourboire en espèces même si vous payez par carte.', phraseMeaning: 'Merci beaucoup' },
      'fine-dining': { label: 'Restaurant gastronomique', note: 'Vérifiez si le service est inclus avant d’ajouter 10–15 %.', phraseMeaning: 'Le repas était délicieux' },
      riad: { label: 'Personnel du riad (par nuit)', note: '30–50 MAD par nuit dans la boîte commune au départ.', phraseMeaning: 'Merci / qu’Allah vous garde' },
      guide: { label: 'Guide officiel (par jour)', note: 'Pour une journée complète privée ; la moitié (80–120 MAD) pour une demi-journée.', phraseMeaning: 'Merci pour la visite' },
      driver: { label: 'Chauffeur privé (par jour)', note: 'Pour les excursions d’une journée (Atlas, Vallée du Paradis, désert).', phraseMeaning: 'Bonne route / merci' },
      hammam: { label: 'Hammam / Kessala', note: 'Hammam local : 20–30 MAD. Spa boutique : 40–60 MAD.', phraseMeaning: 'Bon bain / bien-être' },
      porter: { label: 'Porteur / charrette médina', note: 'Fixez toujours le prix avant le départ dans la médina.', phraseMeaning: 'Combien coûte le trajet ?' },
      taxi: { label: 'Petit taxi', note: 'Non obligatoire au compteur ; arrondir de 2–5 MAD est poli.', phraseMeaning: 'Gardez la monnaie' },
    },

    calculateCounterOffer: 'Contre-offre juste',
    marketTypeAria: 'Type de marché',
    touristSouk: 'Souk touristique',
    localMarket: 'Marché local',
    cooperative: 'Coopérative',
    itemType: 'Type d’article',
    askingPriceLabel: 'Prix demandé (MAD)',
    postedFairPrice: 'Prix fixe affiché',
    politeOpeningOffer: 'Première offre polie',
    fairFinalPrice: 'Fourchette finale juste',
    sayPrefix: 'Dites :',
    fixedPriceNoHaggle: 'Prix fixe — pas besoin de marchander.',
    cooperativeMsg: 'Les coopératives certifiées affichent un prix juste et fixe.',
    touristSoukMsg: 'Gardez le sourire et proposez uniquement un prix que vous acceptez de payer.',
    localSoukMsg: 'Les marchés locaux comme une partie de Souk El Had ont des marges plus basses.',
    marketBenchmark: 'Repère :',
    arganHeading: 'Vérifier le prix et la pureté de l’huile d’argan',
    arganItems: [
      { title: 'Vrai repère prix à Agadir', detail: 'Argan cosmétique pur : ~90–160 MAD / 100 ml. Alimentaire torréfié : ~130–220 MAD / 250 ml.' },
      { title: 'Test d’absorption', detail: 'Une goutte sur la main pénètre en 1–2 minutes avec un fini doux et mat, jamais gras.' },
      { title: 'Test d’odeur', detail: 'Cosmétique : légère odeur de noisette. Alimentaire : parfum chaud de noisettes grillées.' },
      { title: 'Flacon & étiquette', detail: 'Privilégiez un flacon ambré ou métal scellé avec la mention 100 % Argania Spinosa Kernel Oil.' },
    ],
    haggleCategories: {
      leather: { label: 'Babouches / Sac en cuir', typicalFairMad: '90–160 MAD (babouches) · 250–650 MAD (sac)', tip: 'Sentez le cuir et vérifiez les coutures intérieures.' },
      ceramics: { label: 'Bol / Tajine en céramique', typicalFairMad: '40–100 MAD (petit bol) · 90–220 MAD (plat peint)', tip: 'Tapotez doucement : un son clair indique l’absence de fissure.' },
      scarf: { label: 'Écharpe / Châle tissé', typicalFairMad: '60–150 MAD (coton/viscose) · 180–350 MAD (soie de cactus)', tip: 'Beaucoup d’écharpes « soie de cactus » sont des mélanges synthétiques.' },
      lantern: { label: 'Lanterne en laiton', typicalFairMad: '120–350 MAD (petite) · 400–900 MAD (moyenne)', tip: 'Le vrai laiton est lourd et ne se tord pas sous la pression des doigts.' },
      rug: { label: 'Tapis berbère / Kilim', typicalFairMad: '600–2 500+ MAD selon la taille et le tissage', tip: 'Retournez le tapis pour vérifier la régularité des nœuds.' },
      argan: { label: 'Huile d’argan (100 ml)', typicalFairMad: '90–160 MAD / 100 ml cosmétique · 130–220 MAD / 250 ml alimentaire', tip: 'Évitez les flacons à 30 MAD sur la plage ; choisissez une coopérative.' },
      spices: { label: 'Épices / Ras el Hanout (100 g)', typicalFairMad: '20–45 MAD / 100 g', tip: 'Le vrai safran est composé de filaments rouge foncé.' },
    },
  },
  es: {
    backToTools: 'Todas las herramientas',
    exploreTools: 'Ver herramientas',
    home: 'Inicio',
    tools: 'Herramientas',
    moveAround: 'Move Around',
    guides: 'Guías',
    explore: 'Explorar',
    faqHeading: 'Preguntas Frecuentes',
    relatedHeading: 'Herramientas y Guías Relacionadas',
    openTool: 'Abrir herramienta',
    liveRateLabel: 'Tipo de cambio en directo',
    fallbackRateLabel: 'Tipo de referencia estimado (sin conexión)',
    hubCrossLinksPrefix: 'También puedes ver:',
    hubMoveAroundLink: 'Move Around (taxis, trenes y buses)',
    hubGuidesLink: 'Guías prácticas (enchufes, agua, ropa y clima)',

    amountLabel: 'Cantidad',
    moroccanDirhams: 'Dírhams marroquíes',
    swapDirectionLabel: 'Invertir dirección de cambio',
    quickValues: 'Rápido:',
    selectCurrencyLabel: 'Seleccionar moneda',
    atmHeading: 'Calculadora de comisiones ATM y DCC',
    withdrawalSize: 'Importe de retirada (MAD)',
    moroccanAtmFee: 'Comisión cajero local',
    yourBankFxFee: 'Comisión de tu banco',
    commonCapSuffix: 'límite habitual',
    mostCommonSuffix: 'más común',
    travelCardSuffix: 'tarjeta viaje',
    totalFeePct: 'Comisión total %',
    lostToFees: 'en comisiones',
    realCost: 'Coste real',
    forCash: 'en efectivo',
    ifAcceptDcc: 'Recargo DCC típico (~7%)',
    dccAlwaysMad: 'Elige siempre «Continuar en MAD»',
    cashVsCardHeading: 'Efectivo frente a tarjeta en Marruecos',
    colWhere: 'Dónde',
    colPayment: 'Pago',
    colTypicalCost: 'Coste habitual',
    colNote: 'Nota',
    paymentCashOnly: 'Solo efectivo',
    paymentCashPreferred: 'Mejor efectivo',
    paymentCardOk: 'Aceptan tarjeta',
    atmNotes: [
      { bank: 'Attijariwafa / BMCE Bank of Africa / Banque Populaire', typicalFeeMad: '30–35 MAD', note: 'Comisión fija estándar por retirada extranjera (límite habitual 2.000 MAD).' },
      { bank: 'Al Barid Bank (Correos)', typicalFeeMad: '0–25 MAD', note: 'Suele tener una comisión local más baja en ciertas tarjetas.' },
      { bank: 'Rechaza la conversión DCC', typicalFeeMad: 'Ahorra 5–10%', note: 'Elige siempre «Continuar en MAD» / «Sin conversión».' },
    ],
    cashVsCard: {
      0: { placeType: 'Petit Taxis y Grand Taxis', note: 'Lleva monedas (5, 10, 20 MAD). Casi nunca tienen cambio de 200 MAD.' },
      1: { placeType: 'Zocos y puestos pequeños', note: 'Solo efectivo en la mayoría. Algunas tiendas grandes suman 3–5% por tarjeta.' },
      2: { placeType: 'Té de menta y comida callejera', note: 'Monedas útiles para zumos, msemen, sfenj y cafés locales.' },
      3: { placeType: 'Restaurantes medios y Riads', note: 'Muchos aceptan Visa/Mastercard; pregunta siempre antes de pedir.' },
      4: { placeType: 'Restaurantes altos, centros comerciales y súpers', note: 'Marjane, Carrefour, hoteles y Ville Nouvelle aceptan tarjeta.' },
      5: { placeType: 'Trenes ONCF y buses CTM', note: 'Tarjeta válida online y en estaciones grandes; efectivo en paradas rurales.' },
    },

    chooseService: 'Elige servicio',
    referenceCurrency: 'Moneda de referencia',
    tippingScenarioAria: 'Tipo de servicio',
    totalBillMad: 'Cuenta total (MAD)',
    numberOfDays: 'Días / Noches',
    suggestedTip: 'Propina sugerida',
    sayThankYou: 'Dar las gracias (darija)',
    quickReferenceTable: 'Tabla rápida',
    colService: 'Servicio',
    colTypicalTip: 'Propina habitual',
    colEtiquette: 'Etiqueta',
    ofBillSuffix: 'de la cuenta',
    perDaySuffix: '/ día',
    scenarios: {
      cafe: { label: 'Café / Té de menta', note: 'Deja monedas pequeñas o redondea a 5 MAD.', phraseMeaning: 'Muchas gracias (Dios te bendiga)' },
      restaurant: { label: 'Restaurante informal', note: 'Deja efectivo en la mesa incluso si pagas con tarjeta.', phraseMeaning: 'Muchas gracias' },
      'fine-dining': { label: 'Restaurante elegante', note: 'Revisa si el servicio ya va incluido antes de añadir 10–15%.', phraseMeaning: 'La comida estaba deliciosa' },
      riad: { label: 'Personal del riad (por noche)', note: '30–50 MAD por noche en la caja común al salir.', phraseMeaning: 'Gracias / Dios te guarde' },
      guide: { label: 'Guía oficial (por día)', note: 'Para jornada completa privada; la mitad (80–120 MAD) por media jornada.', phraseMeaning: 'Gracias por el recorrido' },
      driver: { label: 'Conductor privado (por día)', note: 'Para excursiones de día completo (Atlas, Paradise Valley, desierto).', phraseMeaning: 'Buen viaje / gracias' },
      hammam: { label: 'Hammam / Asistente', note: 'Hammam local: 20–30 MAD. Spa boutique: 40–60 MAD.', phraseMeaning: 'Que lo disfrutes (tras el baño)' },
      porter: { label: 'Maletero / carro en medina', note: 'Acuerda el precio antes de empezar a caminar.', phraseMeaning: '¿Cuánto es el porte?' },
      taxi: { label: 'Petit taxi', note: 'No es obligatorio con taxímetro; redondear 2–5 MAD es amable.', phraseMeaning: 'Quédate el cambio' },
    },

    calculateCounterOffer: 'Contraoferta justa',
    marketTypeAria: 'Tipo de mercado',
    touristSouk: 'Zoco turístico',
    localMarket: 'Mercado local',
    cooperative: 'Cooperativa',
    itemType: 'Tipo de artículo',
    askingPriceLabel: 'Precio pedido (MAD)',
    postedFairPrice: 'Precio fijo marcado',
    politeOpeningOffer: 'Primera oferta amable',
    fairFinalPrice: 'Rango final justo',
    sayPrefix: 'Di:',
    fixedPriceNoHaggle: 'Precio fijo — no hace falta regatear.',
    cooperativeMsg: 'Las cooperativas certificadas ya ofrecen precios fijos honestos.',
    touristSoukMsg: 'Mantén buen ambiente y ofrece solo lo que quieras pagar si aceptan.',
    localSoukMsg: 'En mercados locales como partes de Souk El Had los márgenes suelen ser menores.',
    marketBenchmark: 'Referencia:',
    arganHeading: 'Comprobar precio y pureza del aceite de argán',
    arganItems: [
      { title: 'Precio real en Agadir', detail: 'Argán cosmético puro: ~90–160 MAD / 100 ml. Culinario tostado: ~130–220 MAD / 250 ml.' },
      { title: 'Prueba de absorción', detail: 'Se absorbe en 1–2 minutos dejando la piel suave y mate, nunca grasienta.' },
      { title: 'Prueba de olor', detail: 'Cosmético: aroma suave. Culinario: olor cálido a avellana tostada.' },
      { title: 'Envase y etiqueta', detail: 'Busca vidrio ámbar/UV o lata sellada con 100% Argania Spinosa Kernel Oil.' },
    ],
    haggleCategories: {
      leather: { label: 'Babuchas / Bolso de cuero', typicalFairMad: '90–160 MAD (babuchas) · 250–650 MAD (bolso)', tip: 'Huele el cuero y revisa las costuras interiores.' },
      ceramics: { label: 'Cuenco / Tajine de cerámica', typicalFairMad: '40–100 MAD (pequeño) · 90–220 MAD (plato pintado)', tip: 'Golpea suave para oír un sonido limpio sin grietas.' },
      scarf: { label: 'Pañuelo / Chal tejido', typicalFairMad: '60–150 MAD (algodón/viscosa) · 180–350 MAD (seda de cactus)', tip: 'Muchos pañuelos de «seda de cactus» son mezclas sintéticas.' },
      lantern: { label: 'Lámpara de latón', typicalFairMad: '120–350 MAD (pequeña) · 400–900 MAD (mediana)', tip: 'El latón real pesa y no se dobla fácilmente con los dedos.' },
      rug: { label: 'Alfombra bereber / Kilim', typicalFairMad: '600–2.500+ MAD según tamaño y nudos', tip: 'Mira el reverso para comprobar los nudos.' },
      argan: { label: 'Aceite de argán (100 ml)', typicalFairMad: '90–160 MAD / 100 ml cosmético · 130–220 MAD / 250 ml culinario', tip: 'Evita botellas de 30 MAD en la playa; compra en cooperativas.' },
      spices: { label: 'Especias / Ras el Hanout (100 g)', typicalFairMad: '20–45 MAD / 100 g', tip: 'El azafrán real son hebras rojo oscuro.' },
    },
  },
  de: {
    backToTools: 'Alle Tools',
    exploreTools: 'Tools ansehen',
    home: 'Startseite',
    tools: 'Tools',
    moveAround: 'Move Around',
    guides: 'Ratgeber',
    explore: 'Entdecken',
    faqHeading: 'Häufige Fragen',
    relatedHeading: 'Passende Tools & Guides',
    openTool: 'Tool öffnen',
    liveRateLabel: 'Aktueller Mittelkurs',
    fallbackRateLabel: 'Geschätzter Referenzkurs (offline)',
    hubCrossLinksPrefix: 'Auch nützlich:',
    hubMoveAroundLink: 'Move Around (Taxis, Züge & Busse)',
    hubGuidesLink: 'Ratgeber (Steckdosen, Wasser, Kleidung & Wetter)',

    amountLabel: 'Betrag',
    moroccanDirhams: 'Marokkanische Dirham',
    swapDirectionLabel: 'Umrechnung tauschen',
    quickValues: 'Schnell:',
    selectCurrencyLabel: 'Währung wählen',
    atmHeading: 'ATM-Gebühren & DCC-Rechner',
    withdrawalSize: 'Abhebung (MAD)',
    moroccanAtmFee: 'Lokale ATM-Gebühr',
    yourBankFxFee: 'Gebühr deiner Bank',
    commonCapSuffix: 'übliches Limit',
    mostCommonSuffix: 'am häufigsten',
    travelCardSuffix: 'Reisekarte',
    totalFeePct: 'Gebühren gesamt %',
    lostToFees: 'an Gebühren',
    realCost: 'Echte Kosten',
    forCash: 'für Bargeld',
    ifAcceptDcc: 'Typischer DCC-Aufschlag (~7%)',
    dccAlwaysMad: 'Immer „In MAD fortfahren“ wählen',
    cashVsCardHeading: 'Bargeld vs. Karte in Marokko',
    colWhere: 'Ort',
    colPayment: 'Zahlung',
    colTypicalCost: 'Typischer Betrag',
    colNote: 'Hinweis',
    paymentCashOnly: 'Nur bar',
    paymentCashPreferred: 'Lieber bar',
    paymentCardOk: 'Karte möglich',
    atmNotes: [
      { bank: 'Attijariwafa / BMCE Bank of Africa / Banque Populaire', typicalFeeMad: '30–35 MAD', note: 'Übliche Pauschale pro Auslandsabhebung (oft max. 2.000 MAD).' },
      { bank: 'Al Barid Bank (Postbank)', typicalFeeMad: '0–25 MAD', note: 'Bei manchen Karten geringere lokale Gebühr.' },
      { bank: 'DCC immer ablehnen', typicalFeeMad: 'Spart 5–10%', note: 'Immer „In MAD fortfahren“ / „Ohne Umrechnung“ wählen.' },
    ],
    cashVsCard: {
      0: { placeType: 'Petit Taxis & Grand Taxis', note: 'Kleine Scheine und Münzen (5, 10, 20 MAD) bereithalten.' },
      1: { placeType: 'Medina-Souks & Stände', note: 'Meist nur Bargeld; größere Läden berechnen teils 3–5% Kartenaufschlag.' },
      2: { placeType: 'Minztee & Streetfood', note: 'Münzen für Saftstände, Msemen, Sfenj und lokale Cafés.' },
      3: { placeType: 'Mittelklasse-Restaurants & Riads', note: 'Viele nehmen Visa/Mastercard; vorher kurz fragen.' },
      4: { placeType: 'Gehobene Küche, Malls & Supermärkte', note: 'Marjane, Carrefour, Hotels und Ville Nouvelle nehmen Karten.' },
      5: { placeType: 'ONCF-Züge & CTM-Busse', note: 'Online und an Hauptbahnhöfen mit Karte; ländliche Halte bar.' },
    },

    chooseService: 'Service wählen',
    referenceCurrency: 'Vergleichswährung',
    tippingScenarioAria: 'Trinkgeld-Anlass',
    totalBillMad: 'Rechnung gesamt (MAD)',
    numberOfDays: 'Tage / Nächte',
    suggestedTip: 'Empfohlenes Trinkgeld',
    sayThankYou: 'Danke sagen (Darija)',
    quickReferenceTable: 'Kurzübersicht',
    colService: 'Service',
    colTypicalTip: 'Übliches Trinkgeld',
    colEtiquette: 'Hinweis',
    ofBillSuffix: 'der Rechnung',
    perDaySuffix: '/ Tag',
    scenarios: {
      cafe: { label: 'Café / Minztee', note: 'Kleine Münzen auf dem Tisch lassen oder auf 5 MAD aufrunden.', phraseMeaning: 'Vielen Dank (Gott segne dich)' },
      restaurant: { label: 'Einfaches Restaurant', note: 'Trinkgeld bar auf den Tisch legen, auch bei Kartenzahlung.', phraseMeaning: 'Vielen Dank' },
      'fine-dining': { label: 'Gehobenes Restaurant', note: 'Prüfen, ob Service schon enthalten ist, sonst 10–15%.', phraseMeaning: 'Das Essen war sehr lecker' },
      riad: { label: 'Riad-Team (pro Nacht)', note: '30–50 MAD pro Nacht beim Check-out in die Trinkgeldkasse.', phraseMeaning: 'Danke / möge Gott dich segnen' },
      guide: { label: 'Lizenzierter Guide (pro Tag)', note: 'Für einen ganzen privaten Tag; halbtags etwa 80–120 MAD.', phraseMeaning: 'Danke für die Führung' },
      driver: { label: 'Privater Fahrer (pro Tag)', note: 'Für Tagesausflüge (Atlas, Paradise Valley, Wüste).', phraseMeaning: 'Gute Fahrt / danke' },
      hammam: { label: 'Hammam / Kessala', note: 'Lokales Hammam: 20–30 MAD. Boutique-Spa: 40–60 MAD.', phraseMeaning: 'Gute Erholung (nach dem Bad)' },
      porter: { label: 'Kofferträger / Medina-Karren', note: 'Preis vor dem Losgehen klar vereinbaren.', phraseMeaning: 'Wie viel kostet es?' },
      taxi: { label: 'Petit Taxi', note: 'Bei Taxameter kein Muss; 2–5 MAD aufrunden ist freundlich.', phraseMeaning: 'Stimmt so / behalten Sie den Rest' },
    },

    calculateCounterOffer: 'Faires Gegenangebot',
    marketTypeAria: 'Markttyp',
    touristSouk: 'Touristen-Souk',
    localMarket: 'Lokaler Markt',
    cooperative: 'Kooperative',
    itemType: 'Artikelart',
    askingPriceLabel: 'Geforderter Preis (MAD)',
    postedFairPrice: 'Fester Listenpreis',
    politeOpeningOffer: 'Freundliches Startangebot',
    fairFinalPrice: 'Fairer Zielpreis',
    sayPrefix: 'Sage:',
    fixedPriceNoHaggle: 'Festpreis — kein Handeln nötig.',
    cooperativeMsg: 'Zertifizierte Kooperativen arbeiten mit fairen Festpreisen.',
    touristSoukMsg: 'Freundlich bleiben und nur Beträge nennen, die du wirklich zahlen willst.',
    localSoukMsg: 'Auf lokalen Märkten wie Teilen von Souk El Had sind Aufschläge meist kleiner.',
    marketBenchmark: 'Richtwert:',
    arganHeading: 'Echtes Arganöl: Preis & Reinheit prüfen',
    arganItems: [
      { title: 'Echter Agadir-Preis', detail: 'Reines Kosmetiköl: ~90–160 MAD / 100 ml. Geröstetes Speiseöl: ~130–220 MAD / 250 ml.' },
      { title: 'Hauttest', detail: 'Ein Tropfen zieht in 1–2 Minuten matt ein und fettet nicht.' },
      { title: 'Geruchstest', detail: 'Kosmetiköl riecht mild. Speiseöl duftet warm nach gerösteter Haselnuss.' },
      { title: 'Flasche & Etikett', detail: 'Dunkles UV-Glas oder versiegelte Dose mit 100% Argania Spinosa Kernel Oil.' },
    ],
    haggleCategories: {
      leather: { label: 'Leder-Babouches / Taschen', typicalFairMad: '90–160 MAD (Babouches) · 250–650 MAD (Tasche)', tip: 'Am Leder riechen und Innennähte prüfen.' },
      ceramics: { label: 'Keramikschale / Tajine', typicalFairMad: '40–100 MAD (klein) · 90–220 MAD (bemalter Teller)', tip: 'Leicht antippen — ein klarer Klang zeigt keine Risse.' },
      scarf: { label: 'Gewebter Schal / Tuch', typicalFairMad: '60–150 MAD (Baumwolle/Viskose) · 180–350 MAD (Kaktusseide)', tip: 'Viele „Kaktusseide“-Tücher sind Mischgewebe.' },
      lantern: { label: 'Messinglaterne / Lampe', typicalFairMad: '120–350 MAD (klein) · 400–900 MAD (mittel)', tip: 'Echtes Messing ist schwer und verbiegt sich kaum.' },
      rug: { label: 'Berberteppich / Kelim', typicalFairMad: '600–2.500+ MAD je nach Größe & Dichte', tip: 'Rückseite umdrehen und Knotenbild prüfen.' },
      argan: { label: 'Arganöl (100 ml)', typicalFairMad: '90–160 MAD / 100 ml Kosmetik · 130–220 MAD / 250 ml Küche', tip: '30-MAD-Flaschen am Strand meiden; in Kooperativen kaufen.' },
      spices: { label: 'Gewürze / Ras el Hanout (100 g)', typicalFairMad: '20–45 MAD / 100 g', tip: 'Echter Safran besteht aus dunkelroten Fäden.' },
    },
  },
  ar: {
    backToTools: 'جميع الأدوات',
    exploreTools: 'عرض الأدوات',
    home: 'الرئيسية',
    tools: 'الأدوات',
    moveAround: 'Move Around',
    guides: 'الأدلة',
    explore: 'استكشف',
    faqHeading: 'أسئلة شائعة',
    relatedHeading: 'أدوات وأدلة ذات صلة',
    openTool: 'افتح الأداة',
    liveRateLabel: 'سعر صرف مباشر',
    fallbackRateLabel: 'سعر مرجعي تقديري (بدون اتصال)',
    hubCrossLinksPrefix: 'تبحث أيضاً عن:',
    hubMoveAroundLink: 'Move Around (الطاكسي، القطارات والحافلات)',
    hubGuidesLink: 'الأدلة العملية (القوابس، الماء، الملابس والطقس)',

    amountLabel: 'المبلغ',
    moroccanDirhams: 'الدرهم المغربي',
    swapDirectionLabel: 'تبديل اتجاه التحويل',
    quickValues: 'سريع:',
    selectCurrencyLabel: 'اختر العملة',
    atmHeading: 'حاسبة رسوم الصراف الآلي و DCC',
    withdrawalSize: 'مبلغ السحب (MAD)',
    moroccanAtmFee: 'رسوم الصراف المحلي',
    yourBankFxFee: 'رسوم بنكك',
    commonCapSuffix: 'الحد الشائع',
    mostCommonSuffix: 'الأكثر شيوعاً',
    travelCardSuffix: 'بطاقة سفر',
    totalFeePct: 'إجمالي الرسوم %',
    lostToFees: 'رسوم',
    realCost: 'التكلفة الفعلية',
    forCash: 'مقابل النقد',
    ifAcceptDcc: 'هامش DCC التقريبي (~7%)',
    dccAlwaysMad: 'اختر دائماً «الاستمرار بالدرهم MAD»',
    cashVsCardHeading: 'النقد مقابل البطاقة في المغرب',
    colWhere: 'المكان',
    colPayment: 'الدفع',
    colTypicalCost: 'التكلفة المعتادة',
    colNote: 'ملاحظة',
    paymentCashOnly: 'نقداً فقط',
    paymentCashPreferred: 'يفضّل النقد',
    paymentCardOk: 'البطاقة مقبولة',
    atmNotes: [
      { bank: 'التجاري وفا بنك / بنك إفريقيا / البنك الشعبي', typicalFeeMad: '30–35 درهم', note: 'رسوم ثابتة معتادة لكل سحب ببطاقة أجنبية (غالباً بسقف 2000 درهم).' },
      { bank: 'البريد بنك', typicalFeeMad: '0–25 درهم', note: 'قد تكون الرسوم المحلية أقل لبعض البطاقات الأجنبية.' },
      { bank: 'ارفض التحويل الفوري DCC', typicalFeeMad: 'وفر 5–10%', note: 'اختر دائماً الدفع بالدرهم المغربي دون تحويل العملة.' },
    ],
    cashVsCard: {
      0: { placeType: 'الطاكسي الصغير والكبير', note: 'احتفظ بقطع نقدية (5 و10 و20 درهماً)؛ نادراً ما يتوفر صرف 200 درهم.' },
      1: { placeType: 'الأسواق التقليدية والدكاكين الصغيرة', note: 'معظم الباعة يقبلون النقد فقط؛ بعض المتاجر الكبرى تضيف 3–5% للبطاقة.' },
      2: { placeType: 'الشاي بالنعناع والأكلات السريعة', note: 'العملات المعدنية مفيدة للعصائر والمسمن والسفنج والمقاهي الشعبية.' },
      3: { placeType: 'المطاعم المتوسطة والرياضات', note: 'كثير منها يقبل البطاقة للفواتير الكبيرة؛ اسأل قبل الطلب.' },
      4: { placeType: 'المطاعم الراقية والمولات والأسواق الكبرى', note: 'مرجان وكارفور والفنادق ومطاعم الأحياء الحديثة تقبل البطاقة.' },
      5: { placeType: 'قطارات ONCF وحافلات CTM', note: 'البطاقة مقبولة عبر الإنترنت والمحطات الكبرى؛ احمل نقداً للقرى.' },
    },

    chooseService: 'اختر الخدمة',
    referenceCurrency: 'العملة المرجعية',
    tippingScenarioAria: 'نوع الخدمة',
    totalBillMad: 'قيمة الفاتورة (MAD)',
    numberOfDays: 'عدد الأيام / الليالي',
    suggestedTip: 'البقشيش المقترح',
    sayThankYou: 'قل شكراً (بالدارجة)',
    quickReferenceTable: 'جدول مرجعي سريع',
    colService: 'الخدمة',
    colTypicalTip: 'البقشيش المعتاد',
    colEtiquette: 'ملاحظة',
    ofBillSuffix: 'من الفاتورة',
    perDaySuffix: '/ يوم',
    scenarios: {
      cafe: { label: 'مقهى / شاي بالنعناع', note: 'اترك قطعاً نقدية صغيرة أو قرّب المبلغ إلى 5 دراهم.', phraseMeaning: 'شكراً جزيلاً (بارك الله فيك)' },
      restaurant: { label: 'مطعم عادي', note: 'اترك البقشيش نقداً حتى لو دفعت الفاتورة بالبطاقة.', phraseMeaning: 'شكراً جزيلاً' },
      'fine-dining': { label: 'مطعم راقٍ', note: 'تأكد من أن الخدمة غير مضافة للفاتورة قبل إضافة 10–15%.', phraseMeaning: 'الأكل لذيذ جداً' },
      riad: { label: 'طاقم الرياض (لليلة)', note: '30–50 درهماً لكل ليلة في صندوق البقشيش المشترك عند المغادرة.', phraseMeaning: 'الله يخليك / شكراً' },
      guide: { label: 'مرشد سياحي مرخص (لليوم)', note: 'ليوم كامل خاص؛ ونصف المبلغ (80–120 درهماً) لنصف يوم.', phraseMeaning: 'شكراً على الجولة' },
      driver: { label: 'سائق خاص (لليوم)', note: 'للرحلات اليومية مثل وادي الجنة أو جبال الأطلس أو الصحراء.', phraseMeaning: 'طريق السلامة / شكراً' },
      hammam: { label: 'الحمام التقليدي / الكسال', note: 'الحمام الشعبي: 20–30 درهماً. السبا الفندقي: 40–60 درهماً.', phraseMeaning: 'بصحتك وراحتك (بعد الحمام)' },
      porter: { label: 'حمّال الأمتعة في المدينة القديمة', note: 'اتفق على السعر قبل تحرك العربة في الأزقة الضيقة.', phraseMeaning: 'كم ثمن النقل؟' },
      taxi: { label: 'طاكسي صغير', note: 'غير إلزامي مع العداد، وتقريب 2–5 دراهم لفتة لطيفة.', phraseMeaning: 'خلي الصرف (احتفظ بالباقي)' },
    },

    calculateCounterOffer: 'عرض مقابل عادل',
    marketTypeAria: 'نوع السوق',
    touristSouk: 'سوق سياحي',
    localMarket: 'سوق محلي',
    cooperative: 'تعاونية',
    itemType: 'نوع المنتج',
    askingPriceLabel: 'السعر المطلوب (MAD)',
    postedFairPrice: 'السعر الثابت المعلن',
    politeOpeningOffer: 'عرض افتتاحي لطيف',
    fairFinalPrice: 'السعر النهائي العادل',
    sayPrefix: 'قل:',
    fixedPriceNoHaggle: 'سعر ثابت — لا حاجة للمساومة.',
    cooperativeMsg: 'التعاونيات المعتمدة تعرض أسعاراً ثابتة وعادلة مباشرة.',
    touristSoukMsg: 'حافظ على الابتسامة واعرض فقط سعراً ترضى بدفعه إن قُبل.',
    localSoukMsg: 'الأسواق المحلية مثل أجزاء من سوق الأحد تكون فيها الهوامش أقل عادةً.',
    marketBenchmark: 'المعيار:',
    arganHeading: 'فحص سعر ونقاء زيت الأركان الحقيقي',
    arganItems: [
      { title: 'السعر الحقيقي في أكادير', detail: 'زيت التجميل النقي: ~90–160 درهم / 100 مل. زيت الطبخ المحمّص: ~130–220 درهم / 250 مل.' },
      { title: 'اختبار الامتصاص', detail: 'تمتصه البشرة خلال دقيقة إلى دقيقتين دون ملمس دهني.' },
      { title: 'اختبار الرائحة', detail: 'زيت التجميل رائحته خفيفة؛ زيت الطبخ رائحته دافئة تشبه البندق المحمّص.' },
      { title: 'العبوة والملصق', detail: 'ابحث عن زجاج داكن أو علبة محكمة تحمل عبارة 100% Argania Spinosa Kernel Oil.' },
    ],
    haggleCategories: {
      leather: { label: 'بلغة / حقيبة جلدية', typicalFairMad: '90–160 درهم (بلغة) · 250–650 درهم (حقيبة)', tip: 'شمّ الجلد وتفقد الخياطة الداخلية.' },
      ceramics: { label: 'صحن / طاجين خزفي', typicalFairMad: '40–100 درهم (صغير) · 90–220 درهم (صحن مزخرف)', tip: 'انقر بلطف لسماع صوت صافٍ يدل على عدم وجود تشقق.' },
      scarf: { label: 'وشاح / شال منسوج', typicalFairMad: '60–150 درهم (قطن/فيسكوز) · 180–350 درهم (حرير الصبار)', tip: 'كثير من أوشحة حرير الصبار في الأزقة السياحية تكون مخلوطة.' },
      lantern: { label: 'فانوس نحاسي', typicalFairMad: '120–350 درهم (صغير) · 400–900 درهم (متوسط)', tip: 'النحاس الحقيقي ثقيل ولا ينثني بسهولة بالضغط.' },
      rug: { label: 'زربية أمازيغية / كليم', typicalFairMad: '600–2500+ درهم حسب الحجم والكثافة', tip: 'اقلب الزربية لفحص انتظام العقد.' },
      argan: { label: 'زيت الأركان (100 مل)', typicalFairMad: '90–160 درهم / 100 مل تجميل · 130–220 درهم / 250 مل طبخ', tip: 'تجنب العبوات الرخيصة بـ 30 درهماً على الشاطئ.' },
      spices: { label: 'توابل / رأس الحانوت (100 غ)', typicalFairMad: '20–45 درهم / 100 غ', tip: 'الزعفران الحقيقي شعيرات حمراء داكنة.' },
    },
  },
};
