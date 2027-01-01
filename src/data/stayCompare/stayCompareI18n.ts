import type { AppLanguage } from '../../utils/localeRouting';

export interface CompareFaqItem {
  question: string;
  answer: string;
}

export interface CompareGuideCard {
  kicker: string;
  title: string;
  body: string;
}

export interface StayCompareCopy {
  navLabel: string;
  seoTitle: string;
  seoDescription: string;
  heroKicker: string;
  heroH1: string;
  heroSubtitle: string;
  embedKicker: string;
  embedHeading: string;
  embedSubtitle: string;
  currentStayTag: string;
  emptyTitle: string;
  emptyHint: string;
  pickStayBtn: string;
  addThirdStay: string;
  addCriterion: string;
  criteriaHeading: string;
  criteriaResetDefault: string;
  doneLabel: string;
  swapStay: string;
  removeStay: string;
  removeRow: string;
  checkRates: string;
  viewStay: string;
  openFullCompare: string;
  copyShareLink: string;
  linkCopied: string;
  resetAll: string;
  perNight: string;
  bestPrice: string;
  topRated: string;
  reviewsLabel: (count: number) => string;
  startersHeading: string;
  startersSubtitle: string;
  pickerTitle: string;
  pickerSearchPlaceholder: string;
  pickerScopeCity: (city: string) => string;
  pickerScopeAll: string;
  pickerLoadingAll: string;
  pickerEmpty: string;
  pickerSelectedBadge: string;
  pickerStaysCount: (count: number) => string;
  pickerClose: string;
  values: {
    yes: string;
    no: string;
    askHost: string;
    notListed: string;
    included: string;
    available: string;
    notAvailable: string;
    paidAvailable: string;
    freeCancel: string;
    nonRefundable: string;
    checkPolicy: string;
    marriageCert: string;
    allWelcomeId: string;
    beach: string;
    medina: string;
    beachAndMedina: string;
    neitherLandmark: string;
    spaAndHammam: string;
    spaOnly: string;
    hammamOnly: string;
    checkInPrefix: string;
    checkOutPrefix: string;
  };
  groups: {
    comfort: string;
    logistics: string;
    roomDining: string;
  };
  criteria: Record<string, string>;
  guideHeading: string;
  guideSubtitle: string;
  guideCards: CompareGuideCard[];
  faqHeading: string;
  faqSubtitle: string;
  faqs: CompareFaqItem[];
  sampleTableCaption: string;
  sampleTableNote: string;
}

export const STAY_COMPARE_LAST_UPDATED = '2027-01-01';

export const STAY_COMPARE_I18N: Record<AppLanguage, StayCompareCopy> = {
  en: {
    navLabel: 'Compare Stays',
    seoTitle: 'Compare Morocco Hotels, Riads & Stays Side by Side',
    seoDescription:
      'Compare up to 3 Morocco hotels, riads, resorts, and guesthouses side by side. Check MAD prices, ratings, heated pools, airport shuttles, and ID rules.',
    heroKicker: 'Side-by-Side Stay Comparison',
    heroH1: 'Compare Morocco Stays Side by Side',
    heroSubtitle:
      'Shortlist up to 3 hotels, riads, resorts, or guesthouses in real MAD prices. Add only the facts that matter to your trip.',
    embedKicker: 'Compare Alternatives',
    embedHeading: 'Compare This Stay Side by Side',
    embedSubtitle:
      'Pick another stay in the same city or across Morocco, then add extra facts like heated pools or airport transfers.',
    currentStayTag: 'Current stay',
    emptyTitle: 'Pick a stay to compare',
    emptyHint: 'Same city first, or search all Morocco',
    pickStayBtn: 'Choose a stay',
    addThirdStay: 'Add 3rd stay',
    addCriterion: 'Add criterion',
    criteriaHeading: 'Extra comparison rows',
    criteriaResetDefault: 'Default rows',
    doneLabel: 'Done',
    swapStay: 'Swap',
    removeStay: 'Remove',
    removeRow: 'Remove row',
    checkRates: 'Check Rates',
    viewStay: 'View Stay',
    openFullCompare: 'Open Full Compare',
    copyShareLink: 'Copy share link',
    linkCopied: 'Copied',
    resetAll: 'Reset',
    perNight: 'per night',
    bestPrice: 'Lowest',
    topRated: 'Top rated',
    reviewsLabel: (count) => `${count.toLocaleString('en-US')} reviews`,
    startersHeading: 'Quick starter comparisons',
    startersSubtitle: 'Load two popular verified stays with one click.',
    pickerTitle: 'Choose a stay to compare',
    pickerSearchPlaceholder: 'Search by name, area, or stay type...',
    pickerScopeCity: (city) => `${city} only`,
    pickerScopeAll: 'All Morocco',
    pickerLoadingAll: 'Loading stays across Morocco...',
    pickerEmpty: 'No matching stays found. Try another name or switch to All Morocco.',
    pickerSelectedBadge: 'Selected',
    pickerStaysCount: (count) => `${count} stays`,
    pickerClose: 'Close picker',
    values: {
      yes: 'Yes',
      no: 'No',
      askHost: 'Ask host',
      notListed: 'Not listed',
      included: 'Included',
      available: 'Available',
      notAvailable: 'Not available',
      paidAvailable: 'Available (check fee)',
      freeCancel: 'Free cancellation',
      nonRefundable: 'Non-refundable',
      checkPolicy: 'Check policy',
      marriageCert: 'Marriage cert (Moroccans)',
      allWelcomeId: 'All welcome (ID req.)',
      beach: 'Near beach',
      medina: 'Near medina',
      beachAndMedina: 'Beach & medina',
      neitherLandmark: 'Outside beach/medina',
      spaAndHammam: 'Spa & Hammam',
      spaOnly: 'Spa',
      hammamOnly: 'Hammam',
      checkInPrefix: 'In',
      checkOutPrefix: 'Out',
    },
    groups: {
      comfort: 'Comfort & Pool',
      logistics: 'Logistics & Policies',
      roomDining: 'Room & Dining',
    },
    criteria: {
      price: 'Nightly Price',
      rating: 'Guest Rating',
      location: 'Area & City',
      type: 'Stay Type',
      breakfast: 'Breakfast',
      pool: 'Pool',
      heated_pool: 'Heated Pool',
      airport_transfer: 'Airport Transfer',
      couple_policy: 'Couple ID Policy',
      check_times: 'Check-in / Out',
      parking: 'Parking',
      free_cancellation: 'Cancellation',
      workspace: 'Workspace',
      reception_24h: '24h Reception',
      pet_friendly: 'Pet-Friendly',
      serves_alcohol: 'Serves Alcohol',
      kids_free: 'Kids Stay Free',
      spa_hammam: 'Spa / Hammam',
      near_landmark: 'Beach / Medina',
      dietary: 'Dietary Options',
      room_size: 'Room Size',
    },
    guideHeading: 'How to Compare Stays in Morocco',
    guideSubtitle: 'Before you book hotel vs hotel or riad vs resort, check these real differences.',
    guideCards: [
      {
        kicker: 'Classic Choice',
        title: 'Riad vs Hotel',
        body: 'Riads sit inside old medina alleys with quiet courtyards, rooftops, and personal breakfasts. Hotels sit in wider streets with lifts, full pools, parking, and 24-hour desks.',
      },
      {
        kicker: 'Location Check',
        title: 'Resort vs Boutique Stay',
        body: 'Beach resorts in Agadir or Taghazout trade medina charm for large heated pools and sea access. Boutique stays keep room counts low and put cafés within walking distance.',
      },
      {
        kicker: 'Local Rules',
        title: 'Ask About Unconfirmed Policies',
        body: 'Some Moroccan properties require a marriage certificate when one or both guests are Moroccan citizens. Winter pool heating and airport shuttle fees also vary by season.',
      },
    ],
    faqHeading: 'Stay Comparison FAQ',
    faqSubtitle: 'Common questions when comparing hotels, riads, and resorts across Morocco.',
    faqs: [
      {
        question: 'Can I compare a hotel in Marrakech with one in Agadir or Essaouira?',
        answer:
          'Yes. Click any empty slot, toggle "All Morocco" in the picker, and choose up to 3 stays from any Moroccan city side by side.',
      },
      {
        question: 'Why do some rows say "Ask host" or "Not listed"?',
        answer:
          'We never guess missing facts. If a property has not confirmed winter pool heating, airport transfers, alcohol service, or couple ID rules, we mark it clearly so you can verify before booking.',
      },
      {
        question: 'What is the main difference between a Moroccan riad and a hotel?',
        answer:
          'A riad is a traditional courtyard house inside the historic medina, usually smaller and quieter with a rooftop terrace. A hotel typically offers elevator access, larger swimming pools, on-site parking, and 24-hour reception.',
      },
      {
        question: 'How do nightly MAD prices work in the comparison?',
        answer:
          'Prices show estimated nightly rates in Moroccan Dirhams (MAD) with approximate EUR equivalents so you can compare value fast. Click Check Rates to view live dates, taxes, and room choices on Booking.com.',
      },
      {
        question: 'Can I share my shortlisted stay comparison with friends or family?',
        answer:
          'Yes. Click "Copy share link" on the Compare Stays page to send a direct link that opens your exact 2 or 3 selected properties and extra comparison rows.',
      },
    ],
    sampleTableCaption: 'Example verified stay comparison (Agadir & Marrakech)',
    sampleTableNote: 'Open any empty slot above to compare up to 3 stays across Morocco.',
  },

  fr: {
    navLabel: 'Comparer les hébergements',
    seoTitle: 'Comparer Hôtels, Riads et Séjours au Maroc',
    seoDescription:
      'Comparez jusqu’à 3 hôtels, riads et resorts au Maroc côte à côte : prix en MAD, avis, piscine chauffée, navette aéroport et règles locales.',
    heroKicker: 'Comparatif côte à côte',
    heroH1: 'Comparer les séjours au Maroc côte à côte',
    heroSubtitle:
      'Sélectionnez jusqu’à 3 hôtels, riads, resorts ou maisons d’hôtes avec prix estimés en MAD. Ajoutez uniquement les critères utiles.',
    embedKicker: 'Comparer les alternatives',
    embedHeading: 'Comparer cet hébergement côte à côte',
    embedSubtitle:
      'Choisissez un autre séjour dans la même ville ou partout au Maroc, puis ajoutez des critères comme la piscine chauffée ou la navette.',
    currentStayTag: 'Séjour actuel',
    emptyTitle: 'Choisir un séjour à comparer',
    emptyHint: 'Même ville d’abord, ou tout le Maroc',
    pickStayBtn: 'Choisir un séjour',
    addThirdStay: 'Ajouter un 3e séjour',
    addCriterion: 'Ajouter un critère',
    criteriaHeading: 'Critères supplémentaires',
    criteriaResetDefault: 'Par défaut',
    doneLabel: 'Terminé',
    swapStay: 'Changer',
    removeStay: 'Retirer',
    removeRow: 'Retirer la ligne',
    checkRates: 'Voir les tarifs',
    viewStay: 'Voir le séjour',
    openFullCompare: 'Ouvrir le comparateur',
    copyShareLink: 'Copier le lien',
    linkCopied: 'Copié',
    resetAll: 'Réinitialiser',
    perNight: 'par nuit',
    bestPrice: 'Le moins cher',
    topRated: 'Mieux noté',
    reviewsLabel: (count) => `${count.toLocaleString('fr-FR')} avis`,
    startersHeading: 'Comparaisons rapides',
    startersSubtitle: 'Chargez deux séjours vérifiés en un seul clic.',
    pickerTitle: 'Choisir un séjour à comparer',
    pickerSearchPlaceholder: 'Rechercher par nom, quartier ou type...',
    pickerScopeCity: (city) => `${city} uniquement`,
    pickerScopeAll: 'Tout le Maroc',
    pickerLoadingAll: 'Chargement des séjours au Maroc...',
    pickerEmpty: 'Aucun séjour trouvé. Essayez un autre nom ou « Tout le Maroc ».',
    pickerSelectedBadge: 'Sélectionné',
    pickerStaysCount: (count) => `${count} séjours`,
    pickerClose: 'Fermer',
    values: {
      yes: 'Oui',
      no: 'Non',
      askHost: 'À vérifier',
      notListed: 'Non précisé',
      included: 'Inclus',
      available: 'Disponible',
      notAvailable: 'Non disponible',
      paidAvailable: 'Disponible (tarif)',
      freeCancel: 'Annulation gratuite',
      nonRefundable: 'Non remboursable',
      checkPolicy: 'Voir conditions',
      marriageCert: 'Acte mariage (Marocains)',
      allWelcomeId: 'Tous bienvenus (ID)',
      beach: 'Près de la plage',
      medina: 'Près de la médina',
      beachAndMedina: 'Plage et médina',
      neitherLandmark: 'Hors plage/médina',
      spaAndHammam: 'Spa et hammam',
      spaOnly: 'Spa',
      hammamOnly: 'Hammam',
      checkInPrefix: 'Arr.',
      checkOutPrefix: 'Dép.',
    },
    groups: {
      comfort: 'Confort et piscine',
      logistics: 'Logistique et règles',
      roomDining: 'Chambre et repas',
    },
    criteria: {
      price: 'Prix / nuit',
      rating: 'Note clients',
      location: 'Quartier et ville',
      type: 'Type',
      breakfast: 'Petit-déjeuner',
      pool: 'Piscine',
      heated_pool: 'Piscine chauffée',
      airport_transfer: 'Navette aéroport',
      couple_policy: 'Règle couples',
      check_times: 'Arrivée / Départ',
      parking: 'Parking',
      free_cancellation: 'Annulation',
      workspace: 'Espace travail',
      reception_24h: 'Réception 24h',
      pet_friendly: 'Animaux acceptés',
      serves_alcohol: 'Alcool servi',
      kids_free: 'Enfants gratuits',
      spa_hammam: 'Spa / Hammam',
      near_landmark: 'Plage / Médina',
      dietary: 'Régimes',
      room_size: 'Taille chambre',
    },
    guideHeading: 'Comment comparer des hébergements au Maroc',
    guideSubtitle: 'Les points clés avant de choisir entre deux hôtels ou un riad.',
    guideCards: [
      {
        kicker: 'Choix classique',
        title: 'Riad ou Hôtel',
        body: 'Les riads sont au cœur de la médina avec patio calme, terrasse et petit-déjeuner maison. Les hôtels offrent ascenseur, grande piscine, parking et réception 24h/24.',
      },
      {
        kicker: 'Emplacement',
        title: 'Resort ou Boutique',
        body: 'Les resorts d’Agadir ou Taghazout privilégient l’accès plage et les piscines chauffées. Les hôtels boutique misent sur le calme et la proximité des cafés.',
      },
      {
        kicker: 'Règles locales',
        title: 'Vérifier les informations manquantes',
        body: 'Certains établissements demandent un acte de mariage pour les couples marocains. Le chauffage des piscines en hiver et la navette aéroport varient selon la saison.',
      },
    ],
    faqHeading: 'Questions fréquentes',
    faqSubtitle: 'Réponses rapides pour comparer hôtels, riads et resorts au Maroc.',
    faqs: [
      {
        question: 'Puis-je comparer un hôtel à Marrakech avec un séjour à Agadir ?',
        answer:
          'Oui. Cliquez sur un emplacement vide, choisissez « Tout le Maroc » puis sélectionnez jusqu’à 3 séjours de villes différentes.',
      },
      {
        question: 'Pourquoi certaines lignes affichent-elles « À vérifier » ?',
        answer:
          'Nous ne devinons jamais une information absente. Si la piscine chauffée, la navette ou la politique couple ne sont pas confirmées, nous vous conseillons de vérifier avant de réserver.',
      },
      {
        question: 'Quelle est la différence entre un riad et un hôtel au Maroc ?',
        answer:
          'Un riad est une maison traditionnelle avec patio dans la médina, plus intime et souvent sans ascenseur. Un hôtel propose plus de services modernes, parking et grande piscine.',
      },
      {
        question: 'Comment sont calculés les prix par nuit en MAD ?',
        answer:
          'Les tarifs affichés sont des estimations en dirhams (MAD) avec équivalent en euros. Cliquez sur Voir les tarifs pour les prix en direct sur Booking.com.',
      },
      {
        question: 'Puis-je partager ma comparaison ?',
        answer:
          'Oui. Cliquez sur « Copier le lien » pour envoyer directement votre sélection de 2 ou 3 séjours.',
      },
    ],
    sampleTableCaption: 'Exemple de comparaison vérifiée (Agadir & Marrakech)',
    sampleTableNote: 'Cliquez sur un emplacement vide pour comparer jusqu’à 3 hébergements.',
  },

  es: {
    navLabel: 'Comparar alojamientos',
    seoTitle: 'Comparar Hoteles, Riads y Estancias en Marruecos',
    seoDescription:
      'Compara hasta 3 hoteles, riads y resorts en Marruecos lado a lado: precios en MAD, valoraciones, piscina climatizada, traslado y normas.',
    heroKicker: 'Comparativa lado a lado',
    heroH1: 'Compara estancias en Marruecos lado a lado',
    heroSubtitle:
      'Elige hasta 3 hoteles, riads, resorts o casas rurales con precios reales en MAD. Añade solo los datos que necesitas.',
    embedKicker: 'Comparar alternativas',
    embedHeading: 'Compara esta estancia lado a lado',
    embedSubtitle:
      'Elige otro alojamiento en la misma ciudad o en todo Marruecos y añade datos como piscina climatizada o traslado al aeropuerto.',
    currentStayTag: 'Estancia actual',
    emptyTitle: 'Elige una estancia para comparar',
    emptyHint: 'Misma ciudad primero, o todo Marruecos',
    pickStayBtn: 'Elegir estancia',
    addThirdStay: 'Añadir 3.ª estancia',
    addCriterion: 'Añadir criterio',
    criteriaHeading: 'Filas extra',
    criteriaResetDefault: 'Básicas',
    doneLabel: 'Listo',
    swapStay: 'Cambiar',
    removeStay: 'Quitar',
    removeRow: 'Quitar fila',
    checkRates: 'Ver tarifas',
    viewStay: 'Ver estancia',
    openFullCompare: 'Abrir comparador',
    copyShareLink: 'Copiar enlace',
    linkCopied: 'Copiado',
    resetAll: 'Reiniciar',
    perNight: 'por noche',
    bestPrice: 'Más bajo',
    topRated: 'Mejor nota',
    reviewsLabel: (count) => `${count.toLocaleString('es-ES')} reseñas`,
    startersHeading: 'Comparaciones rápidas',
    startersSubtitle: 'Carga dos alojamientos verificados con un solo clic.',
    pickerTitle: 'Elegir una estancia',
    pickerSearchPlaceholder: 'Buscar por nombre, barrio o tipo...',
    pickerScopeCity: (city) => `Solo ${city}`,
    pickerScopeAll: 'Todo Marruecos',
    pickerLoadingAll: 'Cargando estancias en Marruecos...',
    pickerEmpty: 'No se encontraron estancias. Prueba otro nombre o cambia a Todo Marruecos.',
    pickerSelectedBadge: 'Elegida',
    pickerStaysCount: (count) => `${count} estancias`,
    pickerClose: 'Cerrar',
    values: {
      yes: 'Sí',
      no: 'No',
      askHost: 'Consultar',
      notListed: 'No indicado',
      included: 'Incluido',
      available: 'Disponible',
      notAvailable: 'No disponible',
      paidAvailable: 'Disponible (cargo)',
      freeCancel: 'Cancelación gratis',
      nonRefundable: 'No reembolsable',
      checkPolicy: 'Ver política',
      marriageCert: 'Certificado (marroquíes)',
      allWelcomeId: 'Todos bienvenidos (DNI)',
      beach: 'Cerca de la playa',
      medina: 'Cerca de la medina',
      beachAndMedina: 'Playa y medina',
      neitherLandmark: 'Fuera playa/medina',
      spaAndHammam: 'Spa y hammam',
      spaOnly: 'Spa',
      hammamOnly: 'Hammam',
      checkInPrefix: 'Ent.',
      checkOutPrefix: 'Sal.',
    },
    groups: {
      comfort: 'Confort y piscina',
      logistics: 'Logística y normas',
      roomDining: 'Habitación y comida',
    },
    criteria: {
      price: 'Precio / noche',
      rating: 'Valoración',
      location: 'Barrio y ciudad',
      type: 'Tipo',
      breakfast: 'Desayuno',
      pool: 'Piscina',
      heated_pool: 'Piscina climatizada',
      airport_transfer: 'Traslado aeropuerto',
      couple_policy: 'Norma parejas',
      check_times: 'Entrada / Salida',
      parking: 'Parking',
      free_cancellation: 'Cancelación',
      workspace: 'Zona de trabajo',
      reception_24h: 'Recepción 24h',
      pet_friendly: 'Mascotas',
      serves_alcohol: 'Sirve alcohol',
      kids_free: 'Niños gratis',
      spa_hammam: 'Spa / Hammam',
      near_landmark: 'Playa / Medina',
      dietary: 'Opciones dieta',
      room_size: 'Tamaño habitación',
    },
    guideHeading: 'Cómo comparar alojamientos en Marruecos',
    guideSubtitle: 'Aspectos reales para elegir entre hotel vs hotel o riad vs resort.',
    guideCards: [
      {
        kicker: 'Clásico',
        title: 'Riad vs Hotel',
        body: 'Los riads están dentro de la medina con patio tranquilo y azotea. Los hoteles tienen ascensor, piscina grande, parking y recepción 24 horas.',
      },
      {
        kicker: 'Ubicación',
        title: 'Resort vs Boutique',
        body: 'Los resorts en Agadir o Taghazout priorizan playa y piscinas climatizadas. Los boutique ofrecen pocas habitaciones y acceso fácil a pie.',
      },
      {
        kicker: 'Normas locales',
        title: 'Confirmar políticas pendientes',
        body: 'Algunos alojamientos piden certificado de matrimonio si uno o ambos huéspedes son marroquíes. Confirma también la calefacción de la piscina en invierno.',
      },
    ],
    faqHeading: 'Preguntas frecuentes',
    faqSubtitle: 'Dudas habituales al comparar hoteles y riads en Marruecos.',
    faqs: [
      {
        question: '¿Puedo comparar un hotel de Marrakech con otro de Agadir?',
        answer:
          'Sí. Pulsa un espacio vacío, elige «Todo Marruecos» y compara hasta 3 alojamientos de distintas ciudades.',
      },
      {
        question: '¿Por qué algunas filas dicen «Consultar»?',
        answer:
          'No inventamos datos. Si la piscina climatizada, el traslado o la política de parejas no están confirmados, lo indicamos claramente.',
      },
      {
        question: '¿Qué diferencia hay entre un riad y un hotel?',
        answer:
          'El riad es una casa tradicional con patio interior en la medina. El hotel suele ofrecer ascensor, parking y zonas de piscina más amplias.',
      },
      {
        question: '¿Los precios en MAD son definitivos?',
        answer:
          'Son estimaciones por noche en dirhams (MAD) con referencia en euros. Pulsa Ver tarifas para consultar precios en vivo en Booking.com.',
      },
      {
        question: '¿Puedo compartir mi comparativa?',
        answer:
          'Sí. Usa «Copiar enlace» para enviar tu selección exacta a quien viaje contigo.',
      },
    ],
    sampleTableCaption: 'Ejemplo verificado (Agadir y Marrakech)',
    sampleTableNote: 'Usa los espacios vacíos arriba para comparar hasta 3 estancias.',
  },

  de: {
    navLabel: 'Unterkünfte vergleichen',
    seoTitle: 'Hotels, Riads & Unterkünfte in Marokko vergleichen',
    seoDescription:
      'Vergleichen Sie bis zu 3 Hotels, Riads und Resorts in Marokko nebeneinander: MAD-Preise, Bewertungen, beheizter Pool, Transfer & Regeln.',
    heroKicker: 'Direkter Vergleich',
    heroH1: 'Unterkünfte in Marokko vergleichen',
    heroSubtitle:
      'Vergleichen Sie bis zu 3 Hotels, Riads, Resorts oder Gästehäuser mit echten MAD-Preisen. Fügen Sie nur wichtige Kriterien hinzu.',
    embedKicker: 'Alternativen vergleichen',
    embedHeading: 'Diese Unterkunft direkt vergleichen',
    embedSubtitle:
      'Wählen Sie eine zweite Unterkunft in derselben Stadt oder in ganz Marokko und ergänzen Sie Details wie Poolheizung oder Flughafentransfer.',
    currentStayTag: 'Aktuelle Unterkunft',
    emptyTitle: 'Unterkunft zum Vergleich wählen',
    emptyHint: 'Gleiche Stadt zuerst oder ganz Marokko',
    pickStayBtn: 'Unterkunft wählen',
    addThirdStay: '3. Unterkunft',
    addCriterion: 'Kriterium hinzufügen',
    criteriaHeading: 'Weitere Zeilen',
    criteriaResetDefault: 'Standard',
    doneLabel: 'Fertig',
    swapStay: 'Tauschen',
    removeStay: 'Entfernen',
    removeRow: 'Zeile entfernen',
    checkRates: 'Preise prüfen',
    viewStay: 'Ansehen',
    openFullCompare: 'Vollvergleich öffnen',
    copyShareLink: 'Link kopieren',
    linkCopied: 'Kopiert',
    resetAll: 'Zurücksetzen',
    perNight: 'pro Nacht',
    bestPrice: 'Günstigster',
    topRated: 'Top-Note',
    reviewsLabel: (count) => `${count.toLocaleString('de-DE')} Bewertungen`,
    startersHeading: 'Schnellvergleiche',
    startersSubtitle: 'Zwei geprüfte Unterkünfte mit einem Klick laden.',
    pickerTitle: 'Unterkunft auswählen',
    pickerSearchPlaceholder: 'Nach Name, Viertel oder Typ suchen...',
    pickerScopeCity: (city) => `Nur ${city}`,
    pickerScopeAll: 'Ganz Marokko',
    pickerLoadingAll: 'Unterkünfte in Marokko werden geladen...',
    pickerEmpty: 'Keine Treffer gefunden. Suchen Sie anders oder wählen Sie Ganz Marokko.',
    pickerSelectedBadge: 'Gewählt',
    pickerStaysCount: (count) => `${count} Unterkünfte`,
    pickerClose: 'Schließen',
    values: {
      yes: 'Ja',
      no: 'Nein',
      askHost: 'Anfragen',
      notListed: 'Nicht angegeben',
      included: 'Inklusive',
      available: 'Verfügbar',
      notAvailable: 'Nicht verfügbar',
      paidAvailable: 'Verfügbar (Gebühr)',
      freeCancel: 'Kostenlos stornierbar',
      nonRefundable: 'Nicht erstattbar',
      checkPolicy: 'Richtlinie prüfen',
      marriageCert: 'Heiratsurkunde (Marokkaner)',
      allWelcomeId: 'Alle willkommen (Ausweis)',
      beach: 'Strandnah',
      medina: 'Medinanah',
      beachAndMedina: 'Strand & Medina',
      neitherLandmark: 'Außerhalb Strand/Medina',
      spaAndHammam: 'Spa & Hammam',
      spaOnly: 'Spa',
      hammamOnly: 'Hammam',
      checkInPrefix: 'Anr.',
      checkOutPrefix: 'Abr.',
    },
    groups: {
      comfort: 'Komfort & Pool',
      logistics: 'Logistik & Regeln',
      roomDining: 'Zimmer & Essen',
    },
    criteria: {
      price: 'Preis / Nacht',
      rating: 'Bewertung',
      location: 'Viertel & Stadt',
      type: 'Typ',
      breakfast: 'Frühstück',
      pool: 'Pool',
      heated_pool: 'Beheizter Pool',
      airport_transfer: 'Flughafentransfer',
      couple_policy: 'Paar-Regel',
      check_times: 'Check-in / Out',
      parking: 'Parkplatz',
      free_cancellation: 'Stornierung',
      workspace: 'Arbeitsplatz',
      reception_24h: '24h-Rezeption',
      pet_friendly: 'Haustiere',
      serves_alcohol: 'Alkohol',
      kids_free: 'Kinder frei',
      spa_hammam: 'Spa / Hammam',
      near_landmark: 'Strand / Medina',
      dietary: 'Ernährung',
      room_size: 'Zimmergröße',
    },
    guideHeading: 'Unterkünfte in Marokko richtig vergleichen',
    guideSubtitle: 'Die wichtigsten Unterschiede vor der Buchung von Hotel oder Riad.',
    guideCards: [
      {
        kicker: 'Klassiker',
        title: 'Riad vs. Hotel',
        body: 'Riads liegen ruhig in der Altstadt mit Innenhof und Dachterrasse. Hotels bieten Aufzug, großen Pool, Parkplätze und 24-Stunden-Rezeption.',
      },
      {
        kicker: 'Lage',
        title: 'Resort vs. Boutique',
        body: 'Resorts in Agadir oder Taghazout bieten Strandzugang und beheizte Pools. Boutique-Hotels punkten mit wenigen Zimmern und kurzen Wegen.',
      },
      {
        kicker: 'Vor Ort',
        title: 'Offene Regeln kurz prüfen',
        body: 'Manche Häuser verlangen eine Heiratsurkunde, wenn ein Gast marokkanisch ist. Auch Poolheizung im Winter und Transferkosten variieren.',
      },
    ],
    faqHeading: 'Häufige Fragen',
    faqSubtitle: 'Antworten zum Vergleich von Hotels, Riads und Resorts in Marokko.',
    faqs: [
      {
        question: 'Kann ich ein Hotel in Marrakesch mit Agadir vergleichen?',
        answer:
          'Ja. Öffnen Sie ein freies Feld, schalten Sie auf „Ganz Marokko“ um und vergleichen Sie bis zu 3 Unterkünfte aus verschiedenen Städten.',
      },
      {
        question: 'Warum steht bei manchen Punkten „Anfragen“?',
        answer:
          'Wir raten keine fehlenden Angaben. Wenn Poolheizung, Transfer oder Paar-Regeln nicht bestätigt sind, markieren wir das transparent.',
      },
      {
        question: 'Was unterscheidet ein Riad von einem Hotel?',
        answer:
          'Ein Riad ist ein traditionelles Hofhaus in der Medina. Hotels sind moderner ausgestattet und bieten meist Aufzug, Parkplatz und größere Pools.',
      },
      {
        question: 'Sind die MAD-Preise verbindlich?',
        answer:
          'Sie zeigen geschätzte Nachtpreise in MAD mit EUR-Richtwert. Über „Preise prüfen“ sehen Sie Live-Tarife auf Booking.com.',
      },
      {
        question: 'Kann ich meinen Vergleich teilen?',
        answer:
          'Ja. Mit „Link kopieren“ teilen Sie genau Ihre 2 oder 3 gewählten Unterkünfte.',
      },
    ],
    sampleTableCaption: 'Beispielvergleich (Agadir & Marrakesch)',
    sampleTableNote: 'Wählen Sie oben freie Felder, um bis zu 3 Unterkünfte zu vergleichen.',
  },

  ar: {
    navLabel: 'قارن الإقامات',
    seoTitle: 'مقارنة الفنادق والرياضات والإقامات في المغرب',
    seoDescription:
      'قارن حتى 3 فنادق ورياضات ومنتجعات في المغرب جنباً إلى جنب: الأسعار بالدرهم، التقييمات، المسبح الدافئ، النقل من المطار، وقوانين الحجز.',
    heroKicker: 'مقارنة جنباً إلى جنب',
    heroH1: 'قارن الإقامات في المغرب جنباً إلى جنب',
    heroSubtitle:
      'اختر حتى 3 فنادق أو رياضات أو منتجعات بأسعار تقديرية بالدرهم المغربي. أضف فقط المعايير المهمة لرحلتك.',
    embedKicker: 'مقارنة البدائل',
    embedHeading: 'قارن هذا المكان جنباً إلى جنب',
    embedSubtitle:
      'اختر إقامة أخرى في نفس المدينة أو في كل المغرب، وأضف تفاصيل مثل المسبح المدفأ أو النقل من المطار.',
    currentStayTag: 'الإقامة الحالية',
    emptyTitle: 'اختر إقامة للمقارنة',
    emptyHint: 'نفس المدينة أولاً أو كل المغرب',
    pickStayBtn: 'اختر إقامة',
    addThirdStay: 'إضافة إقامة ثالثة',
    addCriterion: 'إضافة معيار',
    criteriaHeading: 'معايير إضافية',
    criteriaResetDefault: 'الافتراضية',
    doneLabel: 'تم',
    swapStay: 'تغيير',
    removeStay: 'إزالة',
    removeRow: 'إزالة الصف',
    checkRates: 'تحقق من السعر',
    viewStay: 'عرض الإقامة',
    openFullCompare: 'فتح صفحة المقارنة',
    copyShareLink: 'نسخ الرابط',
    linkCopied: 'تم النسخ',
    resetAll: 'إعادة ضبط',
    perNight: 'لليلة',
    bestPrice: 'الأقل سعراً',
    topRated: 'الأعلى تقييماً',
    reviewsLabel: (count) => `${count.toLocaleString('en-US')} تقييم`,
    startersHeading: 'مقارنات سريعة',
    startersSubtitle: 'حمّل إقامتين موثّقتين بنقرة واحدة.',
    pickerTitle: 'اختر إقامة للمقارنة',
    pickerSearchPlaceholder: 'ابحث بالاسم أو الحي أو النوع...',
    pickerScopeCity: (city) => `${city} فقط`,
    pickerScopeAll: 'كل المغرب',
    pickerLoadingAll: 'جارٍ تحميل إقامات المغرب...',
    pickerEmpty: 'لا توجد نتائج مطابقة. جرّب اسماً آخر أو اختر كل المغرب.',
    pickerSelectedBadge: 'مختار',
    pickerStaysCount: (count) => `${count} إقامة`,
    pickerClose: 'إغلاق',
    values: {
      yes: 'نعم',
      no: 'لا',
      askHost: 'اسأل المضيف',
      notListed: 'غير مذكور',
      included: 'مشمول',
      available: 'متوفر',
      notAvailable: 'غير متوفر',
      paidAvailable: 'متوفر (بتكلفة)',
      freeCancel: 'إلغاء مجاني',
      nonRefundable: 'غير قابل للاسترداد',
      checkPolicy: 'راجع السياسة',
      marriageCert: 'عقد زواج (للمغاربة)',
      allWelcomeId: 'الكل مرحب به (هوية)',
      beach: 'قريب من الشاطئ',
      medina: 'قريب من المدينة',
      beachAndMedina: 'الشاطئ والمدينة',
      neitherLandmark: 'خارج الشاطئ/المدينة',
      spaAndHammam: 'سبا وحمّام',
      spaOnly: 'سبا',
      hammamOnly: 'حمّام تقليدي',
      checkInPrefix: 'دخول',
      checkOutPrefix: 'خروج',
    },
    groups: {
      comfort: 'الراحة والمسبح',
      logistics: 'الخدمات والسياسات',
      roomDining: 'الغرفة والطعام',
    },
    criteria: {
      price: 'السعر لليلة',
      rating: 'تقييم الضيوف',
      location: 'الحي والمدينة',
      type: 'النوع',
      breakfast: 'الفطور',
      pool: 'المسبح',
      heated_pool: 'مسبح مدفأ',
      airport_transfer: 'نقل المطار',
      couple_policy: 'سياسة الأزواج',
      check_times: 'الدخول / الخروج',
      parking: 'موقف السيارات',
      free_cancellation: 'الإلغاء',
      workspace: 'مساحة عمل',
      reception_24h: 'استقبال 24 ساعة',
      pet_friendly: 'حيوانات أليفة',
      serves_alcohol: 'تقديم الكحول',
      kids_free: 'الأطفال مجاناً',
      spa_hammam: 'سبا / حمّام',
      near_landmark: 'الشاطئ / المدينة',
      dietary: 'خيارات الطعام',
      room_size: 'مساحة الغرفة',
    },
    guideHeading: 'كيف تقارن الإقامات في المغرب',
    guideSubtitle: 'أهم الفروقات العملية قبل حجز فندق أو رياض أو منتجع.',
    guideCards: [
      {
        kicker: 'خيار كلاسيكي',
        title: 'رياض أم فندق؟',
        body: 'الرياض يقع داخل المدينة القديمة بفناء هادئ وسطح مريح. الفندق يوفر مصعداً ومسبحاً أكبر وموقف سيارات واستقبالاً على مدار الساعة.',
      },
      {
        kicker: 'الموقع',
        title: 'منتجع أم فندق بوتيك؟',
        body: 'منتجعات أكادير وتاغزوت تركّز على الشاطئ والمسابح المدفأة، بينما تمنحك الإقامات الصغيرة هدوءاً وقرباً من المقاهي.',
      },
      {
        kicker: 'قواعد محلية',
        title: 'تحقق من التفاصيل غير المؤكدة',
        body: 'بعض الإقامات تطلب عقد الزواج إذا كان أحد الضيفين مغربياً. كما يختلف تسخين المسبح شتاءً وتكلفة نقل المطار حسب الموسم.',
      },
    ],
    faqHeading: 'أسئلة شائعة',
    faqSubtitle: 'إجابات سريعة عند مقارنة الفنادق والرياضات في المغرب.',
    faqs: [
      {
        question: 'هل يمكن مقارنة فندق في مراكش مع آخر في أكادير؟',
        answer:
          'نعم. اضغط على خانة فارغة ثم اختر «كل المغرب» لتقارن حتى 3 إقامات من مدن مختلفة.',
      },
      {
        question: 'لماذا تظهر عبارة «اسأل المضيف» في بعض الصفوف؟',
        answer:
          'لا نخمّن المعلومات غير المؤكدة. إذا لم يتم تأكيد تسخين المسبح أو النقل أو سياسة الأزواج نوضح ذلك لتتأكد قبل الحجز.',
      },
      {
        question: 'ما الفرق الأساسي بين الرياض والفندق؟',
        answer:
          'الرياض منزل تقليدي داخل المدينة العتيقة بفناء داخلي وعدد غرف محدود. الفندق يوفر خدمات أحدث مثل المصاعد والمواقف والمسابح الكبيرة.',
      },
      {
        question: 'هل الأسعار بالدرهم نهائية؟',
        answer:
          'هي تقديرات لليلة الواحدة بالدرهم المغربي مع ما يعادلها باليورو. اضغط على «تحقق من السعر» لعرض الأسعار الحية على Booking.com.',
      },
      {
        question: 'هل يمكن مشاركة رابط المقارنة؟',
        answer:
          'نعم. استخدم زر «نسخ الرابط» لإرسال نفس المقارنة لأصدقائك أو عائلتك.',
      },
    ],
    sampleTableCaption: 'مثال مقارنة موثّق (أكادير ومراكش)',
    sampleTableNote: 'استخدم الخانات الفارغة بالأعلى لمقارنة حتى 3 إقامات.',
  },
};
