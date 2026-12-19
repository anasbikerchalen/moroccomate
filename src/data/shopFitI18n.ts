import type { AppLanguage } from '../utils/localeRouting';
import type {
  ShopFitBubble,
  ShopFitBubbleId,
  ShopFitQuestion,
  ShopFitVerdictTier,
} from '../types/shopFit';

export interface ShopFitUiCopy {
  trigger: {
    eyebrow: string;
    title: string;
    titleEssentials: string;
    subtitle: string;
    subtitleEssentials: string;
    ctaStart: string;
    ctaQuick: string;
    badgeMatch: (percent: number) => string;
    ctaViewBreakdown: string;
    ctaEditAnswers: string;
    previewDealbreaker: string;
    previewBetterFound: (count: number) => string;
    camelBubbleDefault: string;
    camelBubbleDone: (percent: number) => string;
  };
  modal: {
    headerTitle: string;
    closeLabel: string;
    stepLabel: (step: number, total: number) => string;
  };
  step1: {
    title: string;
    subtitle: string;
    quickCheckTitle: string;
    quickCheckSubtitle: string;
    quickCheckBadge: string;
    orPickTopics: string;
    selectedCount: (count: number) => string;
    continueBtn: (questionCount: number) => string;
    selectAtLeastOne: string;
  };
  step2: {
    screenProgress: (current: number, total: number) => string;
    answeredCounter: (answered: number, total: number) => string;
    mustHaveLabel: string;
    mustHaveActive: string;
    skipLabel: string;
    skippedLabel: string;
    multiSelectHint: string;
    backToTopics: string;
    prevScreen: string;
    nextScreen: string;
    seeResults: string;
  };
  step3: {
    matchSuffix: string;
    basedOn: (confirmed: number, skipped: number) => string;
    dealbreakerBanner: string;
    dimensionsTitle: string;
    greenLightsTitle: string;
    watchOutsTitle: string;
    noneGreen: string;
    noneWatchOut: string;
    unconfirmedTitle: string;
    unconfirmedSubtitle: string;
    askWhatsapp: string;
    copyQuestions: string;
    copiedQuestions: string;
    alternativesTitle: (city: string) => string;
    alternativesSubtitleBetter: string;
    alternativesSubtitleRivals: string;
    betterDeltaBadge: (delta: number) => string;
    viewShopBtn: string;
    compareHeaderMetric: string;
    compareHeaderCurrent: string;
    editAnswersBtn: string;
    startOverBtn: string;
    mustHaveTag: string;
  };
  verdicts: Record<
    ShopFitVerdictTier,
    { label: string; headline: string; summary: string }
  >;
}

const UI_COPY: Record<AppLanguage, ShopFitUiCopy> = {
  en: {
    trigger: {
      eyebrow: 'Personal Shop Fit Check',
      title: 'Is this shop right for you?',
      titleEssentials: 'Does this stop fit your practical needs?',
      subtitle:
        'Pick what matters most (fixed prices, cards, luggage space, workshops, shipping...) and get your personal match %, watch-outs & better local alternatives.',
      subtitleEssentials:
        'Check card acceptance, hours, accessibility, and nearby alternatives in 15 seconds.',
      ctaStart: 'Check If This Shop Fits Me',
      ctaQuick: 'Quick 8-Question Check',
      badgeMatch: (p) => `${p}% Match for You`,
      ctaViewBreakdown: 'View Full Breakdown',
      ctaEditAnswers: 'Adjust Priorities',
      previewDealbreaker: 'Has a must-have warning',
      previewBetterFound: (n) => `${n} better match${n > 1 ? 'es' : ''} in this city`,
      camelBubbleDefault: 'Fits you? Tap a concern!',
      camelBubbleDone: (p) => `${p}% match! See why`,
    },
    modal: {
      headerTitle: 'Is this shop right for you?',
      closeLabel: 'Close',
      stepLabel: (s, t) => `Step ${s} of ${t}`,
    },
    step1: {
      title: 'What matters most when shopping here?',
      subtitle: 'Pick one or more priorities so we only score what actually fits your trip.',
      quickCheckTitle: 'Quick Full Check (Top 8 Essentials)',
      quickCheckSubtitle: '2 rapid screens covering pricing style, budget, luggage/shipping, payments & workshops.',
      quickCheckBadge: '15 sec',
      orPickTopics: 'Or choose specific priorities',
      selectedCount: (n) => (n === 0 ? 'Pick at least 1 topic' : `${n} topic${n > 1 ? 's' : ''} selected`),
      continueBtn: (qCount) => `Start Check (${qCount} quick questions)`,
      selectAtLeastOne: 'Select at least 1 topic or run the Quick Check',
    },
    step2: {
      screenProgress: (c, t) => `Screen ${c} of ${t}`,
      answeredCounter: (a, t) => `${a} of ${t} answered`,
      mustHaveLabel: 'Must-have',
      mustHaveActive: 'Dealbreaker active',
      skipLabel: "Skip / Don't know",
      skippedLabel: 'Skipped',
      multiSelectHint: 'Select all that apply',
      backToTopics: 'Change topics',
      prevScreen: 'Previous',
      nextScreen: 'Next questions',
      seeResults: 'See My Match %',
    },
    step3: {
      matchSuffix: 'Shop Fit',
      basedOn: (c, s) =>
        s > 0
          ? `Calculated from ${c} confirmed criteria (${s} skipped)`
          : `Calculated from ${c} confirmed criteria`,
      dealbreakerBanner: 'One or more of your Must-Have dealbreakers did not align with this shop.',
      dimensionsTitle: 'Score by Priority',
      greenLightsTitle: 'Why This Fits You',
      watchOutsTitle: 'Trade-offs & Watch-outs',
      noneGreen: 'No strong matches yet — try adding more priorities.',
      noneWatchOut: 'No trade-offs flagged for your selected criteria!',
      unconfirmedTitle: 'Verify Directly With the Shop',
      unconfirmedSubtitle:
        'We never guess unverified details (such as live shipping fees or CMI cards). Ask in 1 tap:',
      askWhatsapp: 'Ask Shop on WhatsApp',
      copyQuestions: 'Copy Questions for Shop',
      copiedQuestions: 'Questions Copied!',
      alternativesTitle: (city) => `Better-Matched Shops in ${city}`,
      alternativesSubtitleBetter:
        'Using your exact answers, these same-category spots in the city scored higher for you:',
      alternativesSubtitleRivals:
        'This shop is already near the top for your criteria! Here are close local alternatives to compare:',
      betterDeltaBadge: (d) => (d > 0 ? `+${d}% better fit` : `${d}%`),
      viewShopBtn: 'View Shop',
      compareHeaderMetric: 'Priority',
      compareHeaderCurrent: 'This Shop',
      editAnswersBtn: 'Edit Answers',
      startOverBtn: 'Start Over',
      mustHaveTag: 'Must-have',
    },
    verdicts: {
      excellent: {
        label: 'Strong Match',
        headline: 'This shop aligns closely with how you like to shop',
        summary: 'Pricing style, authenticity, and practical logistics match your trip.',
      },
      good: {
        label: 'Good Fit',
        headline: 'Solid match with a couple of practical details to note',
        summary: 'Most of your criteria line up — scan the watch-outs and local rivals below.',
      },
      mixed: {
        label: 'Mixed Fit',
        headline: 'Partial match — another shop nearby may suit you better',
        summary: 'Several key priorities (such as pricing style, cards, or packing) do not line up cleanly.',
      },
      mismatch: {
        label: 'Not Ideal',
        headline: 'Key needs or dealbreakers do not match here',
        summary: 'Check the better-matched alternatives in the same city below.',
      },
      insufficient: {
        label: 'Needs Confirmation',
        headline: 'Your key questions need quick confirmation from the shop',
        summary: 'Use the 1-tap WhatsApp or copy button below before heading over.',
      },
    },
  },

  fr: {
    trigger: {
      eyebrow: 'Test de compatibilité boutique',
      title: 'Cette adresse est-elle faite pour vous ?',
      titleEssentials: 'Ce point pratique répond-il à vos besoins ?',
      subtitle:
        'Choisissez vos critères (prix fixes, carte bancaire, bagage cabine, atelier, livraison…) et obtenez votre % de compatibilité et de meilleures alternatives locales.',
      subtitleEssentials:
        'Vérifiez cartes acceptées, horaires, accessibilité et alternatives proches en 15 secondes.',
      ctaStart: 'Vérifier si cette boutique me convient',
      ctaQuick: 'Test rapide (8 essentiels)',
      badgeMatch: (p) => `Compatible à ${p}% pour vous`,
      ctaViewBreakdown: 'Voir l’analyse complète',
      ctaEditAnswers: 'Modifier mes critères',
      previewDealbreaker: 'Un critère indispensable bloque',
      previewBetterFound: (n) => `${n} meilleure${n > 1 ? 's' : ''} adresse${n > 1 ? 's' : ''} dans cette ville`,
      camelBubbleDefault: 'Fait pour vous ? Choisissez !',
      camelBubbleDone: (p) => `${p}% compatible ! Voir`,
    },
    modal: {
      headerTitle: 'Cette adresse est-elle faite pour vous ?',
      closeLabel: 'Fermer',
      stepLabel: (s, t) => `Étape ${s} sur ${t}`,
    },
    step1: {
      title: 'Qu’est-ce qui compte le plus pour votre achat ici ?',
      subtitle: 'Sélectionnez une ou plusieurs bulles pour n’avoir que les questions utiles.',
      quickCheckTitle: 'Test complet rapide (8 essentiels)',
      quickCheckSubtitle: '2 écrans rapides : prix, budget, bagage/expédition, paiement & ateliers.',
      quickCheckBadge: '15 sec',
      orPickTopics: 'Ou choisissez des thèmes précis',
      selectedCount: (n) => (n === 0 ? 'Choisissez au moins 1 thème' : `${n} thème${n > 1 ? 's' : ''} sélectionné${n > 1 ? 's' : ''}`),
      continueBtn: (qCount) => `Démarrer (${qCount} questions rapides)`,
      selectAtLeastOne: 'Sélectionnez au moins 1 bulle ou lancez le test rapide',
    },
    step2: {
      screenProgress: (c, t) => `Écran ${c} sur ${t}`,
      answeredCounter: (a, t) => `${a} sur ${t} répondues`,
      mustHaveLabel: 'Indispensable',
      mustHaveActive: 'Critère bloquant',
      skipLabel: 'Passer / Je ne sais pas',
      skippedLabel: 'Passée',
      multiSelectHint: 'Plusieurs choix possibles',
      backToTopics: 'Changer les thèmes',
      prevScreen: 'Précédent',
      nextScreen: 'Questions suivantes',
      seeResults: 'Voir mon % de compatibilité',
    },
    step3: {
      matchSuffix: 'Compatibilité',
      basedOn: (c, s) =>
        s > 0
          ? `Calculé sur ${c} critères confirmés (${s} ignorés)`
          : `Calculé sur ${c} critères confirmés`,
      dealbreakerBanner: 'Un ou plusieurs critères indispensables ne correspondent pas à cette boutique.',
      dimensionsTitle: 'Score par priorité',
      greenLightsTitle: 'Points forts pour vous',
      watchOutsTitle: 'Points de vigilance',
      noneGreen: 'Aucun point fort net — ajoutez d’autres critères.',
      noneWatchOut: 'Aucun point négatif détecté pour vos critères !',
      unconfirmedTitle: 'À confirmer avec la boutique',
      unconfirmedSubtitle:
        'Nous ne devinons jamais les infos non vérifiées (livraison, carte CMI…). Demandez en 1 clic :',
      askWhatsapp: 'Demander sur WhatsApp',
      copyQuestions: 'Copier les questions',
      copiedQuestions: 'Questions copiées !',
      alternativesTitle: (city) => `Meilleures boutiques similaires à ${city}`,
      alternativesSubtitleBetter:
        'Selon vos réponses exactes, ces adresses de la même ville correspondent mieux :',
      alternativesSubtitleRivals:
        'Cette adresse figure déjà parmi les mieux adaptées à vos critères ! Comparez avec ces options :',
      betterDeltaBadge: (d) => (d > 0 ? `+${d}% mieux adapté` : `${d}%`),
      viewShopBtn: 'Voir l’adresse',
      compareHeaderMetric: 'Critère',
      compareHeaderCurrent: 'Cette adresse',
      editAnswersBtn: 'Modifier mes réponses',
      startOverBtn: 'Recommencer',
      mustHaveTag: 'Indispensable',
    },
    verdicts: {
      excellent: {
        label: 'Très bon choix',
        headline: 'Cette adresse correspond très bien à votre façon d’acheter',
        summary: 'Tarification, authenticité et logistique sont en phase avec votre voyage.',
      },
      good: {
        label: 'Bon choix',
        headline: 'Bonne compatibilité avec quelques détails pratiques à noter',
        summary: 'La majorité de vos critères sont couverts — consultez les points ci-dessous.',
      },
      mixed: {
        label: 'Compatibilité moyenne',
        headline: 'Correspondance partielle — une autre adresse peut mieux convenir',
        summary: 'Plusieurs critères clés (prix, carte ou transport) ne collent pas parfaitement.',
      },
      mismatch: {
        label: 'Peu adapté',
        headline: 'Des critères essentiels manquent ici',
        summary: 'Découvrez les meilleures alternatives dans la même ville ci-dessous.',
      },
      insufficient: {
        label: 'À confirmer',
        headline: 'Vos questions principales nécessitent une confirmation directe',
        summary: 'Utilisez le bouton WhatsApp ou Copier ci-dessous avant de vous déplacer.',
      },
    },
  },

  es: {
    trigger: {
      eyebrow: 'Test de compatibilidad de compra',
      title: '¿Esta tienda encaja contigo?',
      titleEssentials: '¿Este punto práctico cubre tus necesidades?',
      subtitle:
        'Elige tus prioridades (precios fijos, tarjeta, equipaje de mano, talleres, envío…) y obtén tu % de afinidad, advertencias y mejores opciones locales.',
      subtitleEssentials:
        'Comprueba pago con tarjeta, horarios, accesibilidad y alternativas cercanas en 15 segundos.',
      ctaStart: 'Comprobar si esta tienda encaja conmigo',
      ctaQuick: 'Test rápido (8 esenciales)',
      badgeMatch: (p) => `${p}% afín a ti`,
      ctaViewBreakdown: 'Ver análisis completo',
      ctaEditAnswers: 'Ajustar prioridades',
      previewDealbreaker: 'Falta un requisito obligatorio',
      previewBetterFound: (n) => `${n} mejor${n > 1 ? 'es' : ''} opción${n > 1 ? 'es' : ''} en esta ciudad`,
      camelBubbleDefault: '¿Encaja contigo? ¡Elige!',
      camelBubbleDone: (p) => `¡${p}% afín! Ver por qué`,
    },
    modal: {
      headerTitle: '¿Esta tienda encaja contigo?',
      closeLabel: 'Cerrar',
      stepLabel: (s, t) => `Paso ${s} de ${t}`,
    },
    step1: {
      title: '¿Qué valoras más al comprar aquí?',
      subtitle: 'Toca una o más burbujas para evaluar solo lo que te importa en este viaje.',
      quickCheckTitle: 'Test rápido completo (8 esenciales)',
      quickCheckSubtitle: '2 pantallas breves sobre precios, presupuesto, equipaje/envío, pago y talleres.',
      quickCheckBadge: '15 seg',
      orPickTopics: 'O elige temas concretos',
      selectedCount: (n) => (n === 0 ? 'Elige al menos 1 tema' : `${n} tema${n > 1 ? 's' : ''} elegido${n > 1 ? 's' : ''}`),
      continueBtn: (qCount) => `Iniciar (${qCount} preguntas rápidas)`,
      selectAtLeastOne: 'Elige al menos 1 tema o inicia el Test Rápido',
    },
    step2: {
      screenProgress: (c, t) => `Pantalla ${c} de ${t}`,
      answeredCounter: (a, t) => `${a} de ${t} respondidas`,
      mustHaveLabel: 'Imprescindible',
      mustHaveActive: 'Requisito clave activo',
      skipLabel: 'Saltar / No sé',
      skippedLabel: 'Omitida',
      multiSelectHint: 'Elige todas las que apliquen',
      backToTopics: 'Cambiar temas',
      prevScreen: 'Anterior',
      nextScreen: 'Siguientes preguntas',
      seeResults: 'Ver mi % de afinidad',
    },
    step3: {
      matchSuffix: 'Compatibilidad',
      basedOn: (c, s) =>
        s > 0
          ? `Calculado sobre ${c} criterios confirmados (${s} omitidos)`
          : `Calculado sobre ${c} criterios confirmados`,
      dealbreakerBanner: 'Uno o más de tus requisitos imprescindibles no coinciden con esta tienda.',
      dimensionsTitle: 'Puntuación por prioridad',
      greenLightsTitle: 'Puntos a favor para ti',
      watchOutsTitle: 'Detalles y advertencias',
      noneGreen: 'Aún no hay coincidencias claras — prueba a añadir más criterios.',
      noneWatchOut: '¡Sin advertencias para los criterios elegidos!',
      unconfirmedTitle: 'Confirmar directamente con la tienda',
      unconfirmedSubtitle:
        'Nunca inventamos datos no verificados (como tarifas de envío o tarjetas locales). Pregunta en 1 toque:',
      askWhatsapp: 'Preguntar por WhatsApp',
      copyQuestions: 'Copiar preguntas',
      copiedQuestions: '¡Preguntas copiadas!',
      alternativesTitle: (city) => `Tiendas más afines en ${city}`,
      alternativesSubtitleBetter:
        'Con tus respuestas exactas, estos lugares de la misma ciudad obtuvieron mejor nota:',
      alternativesSubtitleRivals:
        '¡Esta tienda ya está entre tus mejores opciones! Compara con alternativas cercanas:',
      betterDeltaBadge: (d) => (d > 0 ? `+${d}% más afín` : `${d}%`),
      viewShopBtn: 'Ver tienda',
      compareHeaderMetric: 'Prioridad',
      compareHeaderCurrent: 'Esta tienda',
      editAnswersBtn: 'Editar respuestas',
      startOverBtn: 'Empezar de nuevo',
      mustHaveTag: 'Imprescindible',
    },
    verdicts: {
      excellent: {
        label: 'Gran coincidencia',
        headline: 'Esta tienda encaja muy bien con tu forma de comprar',
        summary: 'Estilo de precios, autenticidad y logística se adaptan a tu viaje.',
      },
      good: {
        label: 'Buena opción',
        headline: 'Buena afinidad con un par de detalles a tener en cuenta',
        summary: 'Cubre casi todo lo que buscas — revisa los avisos y alternativas abajo.',
      },
      mixed: {
        label: 'Afinidad media',
        headline: 'Coincidencia parcial — otra tienda cercana podría encajar mejor',
        summary: 'Varios criterios importantes (precios, tarjetas o embalaje) no encajan del todo.',
      },
      mismatch: {
        label: 'Poco recomendable',
        headline: 'Faltan requisitos clave para tu perfil',
        summary: 'Revisa las alternativas mejor valoradas en la misma ciudad abajo.',
      },
      insufficient: {
        label: 'Por confirmar',
        headline: 'Tus preguntas principales requieren confirmación directa',
        summary: 'Usa el botón de WhatsApp o Copiar abajo antes de ir.',
      },
    },
  },

  de: {
    trigger: {
      eyebrow: 'Persönlicher Shop-Check',
      title: 'Passt dieses Geschäft zu dir?',
      titleEssentials: 'Passt dieser Alltags-Stopp zu deinem Bedarf?',
      subtitle:
        'Wähle deine Prioritäten (Festpreise, Kartenzahlung, Handgepäck, Werkstätten, Versand…) und erhalte deinen Match-Wert & bessere lokale Alternativen.',
      subtitleEssentials:
        'Prüfe Kartenzahlung, Öffnungszeiten, Barrierefreiheit und Alternativen in 15 Sekunden.',
      ctaStart: 'Prüfen, ob der Shop passt',
      ctaQuick: 'Schnellcheck (8 Essentials)',
      badgeMatch: (p) => `${p}% Match für dich`,
      ctaViewBreakdown: 'Details ansehen',
      ctaEditAnswers: 'Prioritäten ändern',
      previewDealbreaker: 'Ein Muss-Kriterium fehlt',
      previewBetterFound: (n) => `${n} bessere Treffer in dieser Stadt`,
      camelBubbleDefault: 'Passt es? Thema wählen!',
      camelBubbleDone: (p) => `${p}% Match! Details`,
    },
    modal: {
      headerTitle: 'Passt dieses Geschäft zu dir?',
      closeLabel: 'Schließen',
      stepLabel: (s, t) => `Schritt ${s} von ${t}`,
    },
    step1: {
      title: 'Was ist dir beim Einkaufen hier am wichtigsten?',
      subtitle: 'Wähle eine oder mehrere Prioritäten, damit wir gezielt für deine Reise prüfen.',
      quickCheckTitle: 'Schnellcheck (Top 8 Essentials)',
      quickCheckSubtitle: '2 kurze Ansichten zu Preisen, Budget, Gepäck/Versand, Zahlung & Werkstätten.',
      quickCheckBadge: '15 Sek.',
      orPickTopics: 'Oder gezielte Prioritäten wählen',
      selectedCount: (n) => (n === 0 ? 'Mindestens 1 Thema wählen' : `${n} Thema${n > 1 ? 'en' : ''} gewählt`),
      continueBtn: (qCount) => `Starten (${qCount} kurze Fragen)`,
      selectAtLeastOne: 'Wähle mindestens 1 Thema oder starte den Schnellcheck',
    },
    step2: {
      screenProgress: (c, t) => `Seite ${c} von ${t}`,
      answeredCounter: (a, t) => `${a} von ${t} beantwortet`,
      mustHaveLabel: 'Muss-Kriterium',
      mustHaveActive: 'Ausschlusskriterium aktiv',
      skipLabel: 'Überspringen',
      skippedLabel: 'Übersprungen',
      multiSelectHint: 'Mehrfachauswahl möglich',
      backToTopics: 'Themen ändern',
      prevScreen: 'Zurück',
      nextScreen: 'Nächste Fragen',
      seeResults: 'Meinen Match % sehen',
    },
    step3: {
      matchSuffix: 'Shop-Match',
      basedOn: (c, s) =>
        s > 0
          ? `Berechnet aus ${c} bestätigten Kriterien (${s} übersprungen)`
          : `Berechnet aus ${c} bestätigten Kriterien`,
      dealbreakerBanner: 'Mindestens ein Muss-Kriterium passt nicht zu diesem Geschäft.',
      dimensionsTitle: 'Wertung nach Bereich',
      greenLightsTitle: 'Das spricht für diesen Shop',
      watchOutsTitle: 'Hinweise & Kompromisse',
      noneGreen: 'Noch keine klaren Treffer — wähle weitere Kriterien.',
      noneWatchOut: 'Keine Warnungen für deine gewählten Kriterien!',
      unconfirmedTitle: 'Direkt beim Geschäft rückfragen',
      unconfirmedSubtitle:
        'Unbestätigte Infos (z. B. Versandkosten oder CMI-Karten) raten wir nie. Mit 1 Klick fragen:',
      askWhatsapp: 'Per WhatsApp fragen',
      copyQuestions: 'Fragen kopieren',
      copiedQuestions: 'Kopiert!',
      alternativesTitle: (city) => `Besser passende Shops in ${city}`,
      alternativesSubtitleBetter:
        'Mit genau deinen Antworten erzielten diese Läden in der Stadt höhere Werte:',
      alternativesSubtitleRivals:
        'Dieses Geschäft liegt für dich bereits ganz vorn! Ähnliche Top-Alternativen zum Vergleich:',
      betterDeltaBadge: (d) => (d > 0 ? `+${d}% besser` : `${d}%`),
      viewShopBtn: 'Zum Shop',
      compareHeaderMetric: 'Kriterium',
      compareHeaderCurrent: 'Dieser Shop',
      editAnswersBtn: 'Antworten ändern',
      startOverBtn: 'Neu starten',
      mustHaveTag: 'Muss-Kriterium',
    },
    verdicts: {
      excellent: {
        label: 'Volltreffer',
        headline: 'Dieser Shop passt hervorragend zu deinen Wünschen',
        summary: 'Preismodell, Echtheit und Reise-Logistik stimmen optimal überein.',
      },
      good: {
        label: 'Gute Wahl',
        headline: 'Solider Treffer mit wenigen Punkten zum Beachten',
        summary: 'Die meisten Kriterien passen — sieh dir Hinweise und Alternativen unten an.',
      },
      mixed: {
        label: 'Gemischt',
        headline: 'Teilweise passend — ein anderer Shop könnte besser passen',
        summary: 'Einige wichtige Kriterien wie Preise, Kartenzahlung oder Versand weichen ab.',
      },
      mismatch: {
        label: 'Weniger geeignet',
        headline: 'Wichtige Muss-Kriterien fehlen hier',
        summary: 'Prüfe die besser bewerteten Alternativen in derselben Stadt unten.',
      },
      insufficient: {
        label: 'Bestätigung nötig',
        headline: 'Deine Hauptfragen erfordern eine kurze Rückfrage beim Shop',
        summary: 'Nutze unten den WhatsApp- oder Kopier-Button vor deinem Besuch.',
      },
    },
  },

  ar: {
    trigger: {
      eyebrow: 'فحص التوافق الشخصي للمتجر',
      title: 'هل يناسبك هذا المتجر؟',
      titleEssentials: 'هل يلبي هذا المتجر احتياجاتك اليومية؟',
      subtitle:
        'اختر ما يهمك (أسعار ثابتة، الدفع بالبطاقة، حقيبة السفر، ورشات حرفية، الشحن الدولي…) واحصل فوراً على نسبة التوافق وأفضل البدائل في المدينة.',
      subtitleEssentials:
        'تحقق من قبول البطاقات، ساعات العمل، وسهولة الدخول والبدائل القريبة في 15 ثانية.',
      ctaStart: 'تحقق هل يناسبني هذا المتجر',
      ctaQuick: 'فحص سريع (8 أساسيات)',
      badgeMatch: (p) => `توافق بنسبة ${p}% لك`,
      ctaViewBreakdown: 'عرض التحليل الكامل',
      ctaEditAnswers: 'تعديل أولوياتي',
      previewDealbreaker: 'يوجد شرط أساسي غير متوفر',
      previewBetterFound: (n) => `${n} خيار${n > 1 ? 'ات' : ''} أفضل في هذه المدينة`,
      camelBubbleDefault: 'يناسبك؟ اختر أولويتك!',
      camelBubbleDone: (p) => `توافق ${p}%! شاهد التفاصيل`,
    },
    modal: {
      headerTitle: 'هل يناسبك هذا المتجر؟',
      closeLabel: 'إغلاق',
      stepLabel: (s, t) => `الخطوة ${s} من ${t}`,
    },
    step1: {
      title: 'ما الذي يهمك أكثر عند التسوّق هنا؟',
      subtitle: 'اختر فقاعة أو أكثر لنطرح عليك الأسئلة المهمة لرحلتك فقط.',
      quickCheckTitle: 'فحص سريع شامل (أهم 8 نقاط)',
      quickCheckSubtitle: 'شاشتان سريعتان تغطيان الأسعار، الميزانية، الشحن والحقائب، الدفع والورشات.',
      quickCheckBadge: '15 ثانية',
      orPickTopics: 'أو اختر محاور محددة',
      selectedCount: (n) => (n === 0 ? 'اختر محوراً واحداً على الأقل' : `تم اختيار ${n} ${n === 1 ? 'محور' : 'محاور'}`),
      continueBtn: (qCount) => `ابدأ الفحص (${qCount} أسئلة قصيرة)`,
      selectAtLeastOne: 'اختر محوراً واحداً على الأقل أو شغّل الفحص السريع',
    },
    step2: {
      screenProgress: (c, t) => `الشاشة ${c} من ${t}`,
      answeredCounter: (a, t) => `تمت الإجابة على ${a} من ${t}`,
      mustHaveLabel: 'ضروري جداً',
      mustHaveActive: 'شرط أساسي مفعّل',
      skipLabel: 'تخطي / لا أعلم',
      skippedLabel: 'تم التخطي',
      multiSelectHint: 'يمكنك اختيار أكثر من خيار',
      backToTopics: 'تغيير المحاور',
      prevScreen: 'السابق',
      nextScreen: 'الأسئلة التالية',
      seeResults: 'عرض نسبة التوافق %',
    },
    step3: {
      matchSuffix: 'نسبة التوافق',
      basedOn: (c, s) =>
        s > 0
          ? `محسوب بناءً على ${c} معايير مؤكدة (تم تخطي ${s})`
          : `محسوب بناءً على ${c} معايير مؤكدة`,
      dealbreakerBanner: 'أحد شروطك الأساسية لم يتطابق مع هذا المتجر.',
      dimensionsTitle: 'التقييم حسب الأولوية',
      greenLightsTitle: 'نقاط القوة المناسبة لك',
      watchOutsTitle: 'تنبيهات وملاحظات',
      noneGreen: 'لا توجد نقاط تطابق بارزة بعد — جرّب إضافة أولويات أخرى.',
      noneWatchOut: 'لا توجد أي تحفظات وفق معاييرك المختارة!',
      unconfirmedTitle: 'تحقّق مباشرة مع المتجر',
      unconfirmedSubtitle:
        'لا نخمّن التفاصيل غير المؤكدة (مثل تكلفة الشحن أو بطاقة CMI). اسأل بلمسة واحدة:',
      askWhatsapp: 'اسأل المتجر عبر واتساب',
      copyQuestions: 'نسخ الأسئلة للمتجر',
      copiedQuestions: 'تم نسخ الأسئلة!',
      alternativesTitle: (city) => `متاجر أكثر توافقاً في ${city}`,
      alternativesSubtitleBetter:
        'بناءً على نفس إجاباتك، حققت هذه المتاجر في المدينة توافقاً أعلى:',
      alternativesSubtitleRivals:
        'هذا المتجر من أفضل الخيارات لإجاباتك! قارنه مع أقرب البدائل:',
      betterDeltaBadge: (d) => (d > 0 ? `+${d}% توافق أفضل` : `${d}%`),
      viewShopBtn: 'عرض المتجر',
      compareHeaderMetric: 'المعيار',
      compareHeaderCurrent: 'هذا المتجر',
      editAnswersBtn: 'تعديل الإجابات',
      startOverBtn: 'البدء من جديد',
      mustHaveTag: 'ضروري جداً',
    },
    verdicts: {
      excellent: {
        label: 'توافق ممتاز',
        headline: 'هذا المتجر يتماشى تماماً مع أسلوب تسوقك',
        summary: 'نظام الأسعار والأصالة وتفاصيل السفر متوافقة مع تفضيلاتك.',
      },
      good: {
        label: 'خيار جيد',
        headline: 'توافق قوي مع بعض التفاصيل الجديرة بالملاحظة',
        summary: 'معظم احتياجاتك متوفرة — راجع الملاحظات والبدائل بالأسفل.',
      },
      mixed: {
        label: 'توافق متوسط',
        headline: 'توافق جزئي — قد تجد متجراً أنسب في نفس المدينة',
        summary: 'بعض المعايير المهمة (كالأثمنة الثابتة أو الشحن أو البطاقات) لا تتطابق بالكامل.',
      },
      mismatch: {
        label: 'غير مثالي',
        headline: 'شروط أساسية غير متوفرة هنا',
        summary: 'تصفح البدائل الأعلى توافقاً في نفس المدينة أدناه.',
      },
      insufficient: {
        label: 'يحتاج تأكيداً',
        headline: 'أسئلتك الأساسية تحتاج تأكيداً سريعاً من المتجر',
        summary: 'استخدم زر واتساب أو النسخ بالأسفل قبل التوجه للمتجر.',
      },
    },
  },
};

const BUBBLE_TRANSLATIONS: Record<
  Exclude<AppLanguage, 'en'>,
  Record<ShopFitBubbleId, { title: string; shortLabel: string; subtitle: string }>
> = {
  fr: {
    pricing: { title: 'Prix & Zéro Pression', shortLabel: 'Prix', subtitle: 'Étiquettes fixes vs marchandage et gamme de prix' },
    craft: { title: 'Artisanat & Authenticité', shortLabel: 'Authenticité', subtitle: 'Labels certifiés, coopératives et savoir-faire réel' },
    luggage: { title: 'Bagage & Expédition', shortLabel: 'Emballage', subtitle: 'Format cabine vs livraison assurée DHL/FedEx' },
    workshop: { title: 'Ateliers en Direct', shortLabel: 'Ateliers', subtitle: 'Voir les artisans tisser, sculpter ou distiller' },
    payment: { title: 'Cartes, Espèces & Reçus', shortLabel: 'Paiement', subtitle: 'Visa/Mastercard, Apple Pay, CMI et tickets clairs' },
    location: { title: 'Quartier & Horaires', shortLabel: 'Quartier', subtitle: 'Médina ou avenue moderne, vendredi et soirée' },
    essentials: { title: 'Essentiels du Quotidien', shortLabel: 'Essentiels', subtitle: 'Pharmacies, supermarchés et courses pratiques' },
    access: { title: 'Accès & Langues', shortLabel: 'Accès', subtitle: 'Accès plain-pied et langues parlées' },
  },
  es: {
    pricing: { title: 'Precios y Cero Presión', shortLabel: 'Precios', subtitle: 'Precio fijo frente a regateo y rango de gasto' },
    craft: { title: 'Artesanía y Autenticidad', shortLabel: 'Autenticidad', subtitle: 'Sellos verificados, cooperativas y origen real' },
    luggage: { title: 'Equipaje y Envíos', shortLabel: 'Envío', subtitle: 'Apto para cabina o envío mundial DHL/FedEx' },
    workshop: { title: 'Talleres en Vivo', shortLabel: 'Talleres', subtitle: 'Ver a los artesanos trabajar en el taller' },
    payment: { title: 'Tarjetas, Efectivo y Recibos', shortLabel: 'Pagos', subtitle: 'Visa/Mastercard, Apple Pay, tarjeta CMI y recibos' },
    location: { title: 'Zona y Horarios', shortLabel: 'Ubicación', subtitle: 'Medina o zona moderna, viernes y horario nocturno' },
    essentials: { title: 'Básicos Diarios', shortLabel: 'Básicos', subtitle: 'Farmacias, supermercados y compras prácticas' },
    access: { title: 'Acceso e Idiomas', shortLabel: 'Acceso', subtitle: 'Entrada sin escalones e idiomas del equipo' },
  },
  de: {
    pricing: { title: 'Preise & Kein Druck', shortLabel: 'Preise', subtitle: 'Festpreise vs. Handeln & Preisniveau' },
    craft: { title: 'Handwerk & Echtheit', shortLabel: 'Echtheit', subtitle: 'Zertifizierte Siegel, Kooperativen & Herkunft' },
    luggage: { title: 'Handgepäck & Versand', shortLabel: 'Versand', subtitle: 'Flugtaugliche Größe oder DHL/FedEx nach Hause' },
    workshop: { title: 'Offene Werkstätten', shortLabel: 'Werkstätten', subtitle: 'Kunsthandwerkern live bei der Arbeit zusehen' },
    payment: { title: 'Karte, Bar & Belege', shortLabel: 'Zahlung', subtitle: 'Visa/Mastercard, Apple Pay, CMI & Quittungen' },
    location: { title: 'Viertel & Zeiten', shortLabel: 'Lage', subtitle: 'Medina oder Neustadt, Freitag & Abendstunden' },
    essentials: { title: 'Alltagsbedarf', shortLabel: 'Alltag', subtitle: 'Apotheken, Supermärkte & praktische Besorgungen' },
    access: { title: 'Zugang & Sprache', shortLabel: 'Zugang', subtitle: 'Stufenloser Zugang & gesprochene Sprachen' },
  },
  ar: {
    pricing: { title: 'الأسعار وراحة التسوّق', shortLabel: 'الأسعار', subtitle: 'أسعار ثابتة أو مساومة بدون إلحاح' },
    craft: { title: 'الأصالة والشهادات', shortLabel: 'الأصالة', subtitle: 'شهادات الجودة والتعاونيات والصناعة التقليدية' },
    luggage: { title: 'الحقيبة والشحن الدولي', shortLabel: 'الشحن', subtitle: 'مناسب لحقيبة الطائرة أو شحن مؤمّن DHL/FedEx' },
    workshop: { title: 'ورشات الحرفيين المباشرة', shortLabel: 'الورشات', subtitle: 'شاهد الصناع التقليديين أثناء العمل' },
    payment: { title: 'البطاقات والنقد والفواتير', shortLabel: 'الدفع', subtitle: 'Visa/Mastercard وCMI والدفع النقدي' },
    location: { title: 'الحي وساعات العمل', shortLabel: 'الموقع', subtitle: 'المدينة العتيقة أو الأحياء الحديثة وأوقات الجمعة' },
    essentials: { title: 'احتياجات يومية', shortLabel: 'الأساسيات', subtitle: 'صيدليات وأسواق ممتازة ومستلزمات السفر' },
    access: { title: 'سهولة الدخول واللغات', shortLabel: 'الولوج', subtitle: 'ولوج خالٍ من الدرج واللغات المتحدثة' },
  },
};

const QUESTION_TRANSLATIONS: Record<
  Exclude<AppLanguage, 'en'>,
  Record<
    string,
    {
      question: string;
      helperText?: string;
      options: Record<string, { label: string; sub?: string }>;
    }
  >
> = {
  fr: {
    shop_price_style: {
      question: 'Comment préférez-vous que les prix soient gérés ?',
      helperText: 'Compare prix fixes affichés, politique sans pression ou souk traditionnel.',
      options: {
        strict_fixed: { label: 'Prix strictement fixes et zéro pression', sub: 'Étiquettes claires sans négociation' },
        cooperative_fair: { label: 'Prix officiels de coopérative / guilde', sub: 'Revenu direct aux artisans et transparence' },
        friendly_bargain: { label: 'Ouvert au marchandage convivial', sub: 'Apprécier l’échange traditionnel du souk' },
      },
    },
    shop_budget_tier: {
      question: 'Quelle gamme de prix vous convient aujourd’hui ?',
      options: {
        budget: { label: 'Accessible & Petits cadeaux', sub: 'Souvenirs, épices et essentiels' },
        'mid-range': { label: 'Milieu de gamme soigné', sub: 'Belle fabrication artisanale au prix juste' },
        premium: { label: 'Créateur & Pièces d’exception', sub: 'Tapis fins, argent, cuir et ateliers' },
        flexible: { label: 'Flexible selon la qualité' },
      },
    },
    shop_focus_goal: {
      question: 'Que souhaitez-vous trouver en priorité ?',
      options: {
        rugs_textiles: { label: 'Tapis berbères, kilims et textiles' },
        ceramics_decor: { label: 'Céramique, zellige et luminaires en laiton' },
        leather_fashion: { label: 'Cuir, babouches et caftans' },
        argan_spices: { label: 'Huile d’argan, cosmétiques, safran et épices' },
        jewelry_wood: { label: 'Bijoux en argent, bois de thuya et cadeaux' },
        any_craft: { label: 'Juste flâner et découvrir l’artisanat' },
      },
    },
    shop_authenticity: {
      question: 'Quelle importance accordez-vous aux labels d’authenticité ?',
      options: {
        verified_seals: { label: 'Labels vérifiés / ONSA / coopératives requis', sub: 'Essentiel pour argan, safran et tapis' },
        trusted_local: { label: 'Bonne réputation locale suffisante' },
        casual: { label: 'Peu strict — simples souvenirs' },
      },
    },
    shop_packing_shipping: {
      question: 'Comment comptez-vous rapporter vos achats ?',
      options: {
        carry_on_only: { label: 'Bagage cabine / petit sac uniquement', sub: 'Articles légers ou emballage compact' },
        worldwide_shipping: { label: 'Expédition internationale assurée (DHL/FedEx)', sub: 'Tapis, grandes céramiques ou lanternes' },
        local_delivery: { label: 'Livraison à l’hôtel / en ville au Maroc' },
      },
    },
    shop_fragility_check: {
      question: 'Préoccupé par les liquides (100 ml) ou objets fragiles ?',
      options: {
        tsa_liquids: { label: 'Flacons ≤100 ml pour cabine (argan/eau de rose)' },
        protective_wrap: { label: 'Emballage renforcé pour céramique/verre' },
        none: { label: 'Valise en soute — aucun souci de format' },
      },
    },
    shop_workshop_visit: {
      question: 'Souhaitez-vous voir les artisans travailler sur place ?',
      options: {
        must_workshop: { label: 'Oui — atelier ouvert et démonstration en direct' },
        nice_to_have: { label: 'Un plus appréciable avec histoire du fabricant' },
        quick_shop: { label: 'Juste acheter efficacement' },
      },
    },
    shop_payment_method: {
      question: 'Comment prévoyez-vous de payer ?',
      options: {
        card_tap: { label: 'Visa / Mastercard ou Apple/Google Pay', sub: 'Sans chercher un distributeur' },
        cash_mad: { label: 'Espèces en Dirhams (MAD)' },
        cmi_bank: { label: 'Carte bancaire marocaine CMI' },
      },
    },
    shop_receipts: {
      question: 'Besoin d’un reçu détaillé sans frais de carte ajoutés ?',
      options: {
        clean_receipt: { label: 'Oui — boutique établie avec reçu clair' },
        casual_ok: { label: 'Mode souk en espèces sans problème' },
      },
    },
    shop_district: {
      question: 'Quel type de quartier vous convient le mieux ?',
      options: {
        medina_souk: { label: 'Médina historique & Souks', sub: 'Ruelles piétonnes et métiers d’art' },
        modern_district: { label: 'Quartier moderne / Avenue / Marina', sub: 'Dépose taxi facile et trottoirs larges' },
        flexible_area: { label: 'Peu importe si l’adresse en vaut la peine' },
      },
    },
    shop_timing: {
      question: 'À quel moment pensez-vous y aller ?',
      options: {
        friday_visit: { label: 'Vendredi midi / après-midi', sub: 'Vérifier les fermetures de prière du vendredi' },
        evening_visit: { label: 'En soirée (après 19h00)' },
        standard_day: { label: 'Horaires classiques en journée' },
      },
    },
    shop_essentials_need: {
      question: 'Cherchez-vous des produits du quotidien plutôt que de l’artisanat ?',
      options: {
        essentials_required: { label: 'Oui — Supermarché, eau, snacks ou pharmacie' },
        crafts_only: { label: 'Non — Uniquement artisanat, boutiques & souks' },
        either_fine: { label: 'Ouvert aux deux selon le besoin' },
      },
    },
    shop_accessibility: {
      question: 'Avez-vous besoin d’un accès sans marches (fauteuil/poussette) ?',
      options: {
        step_free_required: { label: 'Oui — Rez-de-chaussée / accès plain-pied' },
        steps_ok: { label: 'Quelques marches ou étages ne posent pas souci' },
      },
    },
    shop_language: {
      question: 'Quelles langues parlées par le personnel vous aident le plus ?',
      options: {
        english: { label: 'Anglais' },
        french: { label: 'Français' },
        spanish: { label: 'Espagnol' },
        arabic: { label: 'Arabe / Darija' },
      },
    },
  },
  es: {
    shop_price_style: {
      question: '¿Cómo prefieres que funcionen los precios aquí?',
      helperText: 'Compara etiquetas de precio fijo, tiendas sin presión o regateo en el zoco.',
      options: {
        strict_fixed: { label: 'Precio estrictamente fijo y cero presión', sub: 'Etiquetas claras sin regatear' },
        cooperative_fair: { label: 'Precios oficiales de cooperativa', sub: 'Pago justo al artesano y transparencia' },
        friendly_bargain: { label: 'Abierto al regateo amistoso', sub: 'Disfrutar de la tradición del zoco' },
      },
    },
    shop_budget_tier: {
      question: '¿Qué nivel de gasto encaja con tu viaje?',
      options: {
        budget: { label: 'Económico y regalos', sub: 'Detalles, especias y básicos' },
        'mid-range': { label: 'Gama media de calidad', sub: 'Artesanía cuidada a precio justo' },
        premium: { label: 'Pieza de autor / Colección', sub: 'Alfombras finas, plata, cuero y talleres' },
        flexible: { label: 'Flexible según la calidad' },
      },
    },
    shop_focus_goal: {
      question: '¿Qué te gustaría encontrar principalmente?',
      options: {
        rugs_textiles: { label: 'Alfombras bereberes, kilims y textiles' },
        ceramics_decor: { label: 'Cerámica, zellige y lámparas de latón' },
        leather_fashion: { label: 'Bolsos de cuero, babuchas y caftanes' },
        argan_spices: { label: 'Aceite de argán, cosmética, azafrán y especias' },
        jewelry_wood: { label: 'Joyería de plata, madera de tuya y regalos' },
        any_craft: { label: 'Solo explorar artesanía auténtica' },
      },
    },
    shop_authenticity: {
      question: '¿Qué importancia tienen los sellos de autenticidad y origen?',
      options: {
        verified_seals: { label: 'Sellos verificados / ONSA / cooperativas', sub: 'Clave para argán, azafrán y alfombras' },
        trusted_local: { label: 'Basta con buena reputación local' },
        casual: { label: 'Sin exigencias — recuerdos sencillos' },
      },
    },
    shop_packing_shipping: {
      question: '¿Cómo llevarás tus compras a casa?',
      options: {
        carry_on_only: { label: 'Solo equipaje de mano', sub: 'Artículos ligeros o embalaje compacto' },
        worldwide_shipping: { label: 'Envío internacional asegurado (DHL/FedEx)', sub: 'Para alfombras, cerámica grande o lámparas' },
        local_delivery: { label: 'Entrega al hotel / en la ciudad' },
      },
    },
    shop_fragility_check: {
      question: '¿Te preocupan líquidos (100 ml) o cerámica frágil?',
      options: {
        tsa_liquids: { label: 'Frascos ≤100 ml para cabina (argán/agua de rosas)' },
        protective_wrap: { label: 'Embalaje protector extra para cerámica' },
        none: { label: 'Facturo maleta — sin preocupación' },
      },
    },
    shop_workshop_visit: {
      question: '¿Quieres ver a los artesanos trabajar en directo?',
      options: {
        must_workshop: { label: 'Sí — taller abierto y demostración en vivo' },
        nice_to_have: { label: 'Buen extra si cuentan el origen de la pieza' },
        quick_shop: { label: 'Solo comprar de forma rápida' },
      },
    },
    shop_payment_method: {
      question: '¿Cómo piensas pagar?',
      options: {
        card_tap: { label: 'Visa / Mastercard o Apple/Google Pay', sub: 'Sin tener que buscar cajeros' },
        cash_mad: { label: 'Efectivo en Dirhams (MAD)' },
        cmi_bank: { label: 'Tarjeta marroquí CMI' },
      },
    },
    shop_receipts: {
      question: '¿Necesitas recibo detallado sin recargo por tarjeta?',
      options: {
        clean_receipt: { label: 'Sí — tienda establecida con recibo claro' },
        casual_ok: { label: 'Pago informal en efectivo sin problema' },
      },
    },
    shop_district: {
      question: '¿Qué entorno prefieres recorrer?',
      options: {
        medina_souk: { label: 'Medina histórica y zocos', sub: 'Calles peatonales y oficios tradicionales' },
        modern_district: { label: 'Zona moderna / Avenida / Marina', sub: 'Fácil acceso en taxi y aceras amplias' },
        flexible_area: { label: 'Cualquier zona si merece la pena' },
      },
    },
    shop_timing: {
      question: '¿Cuándo planeas ir?',
      options: {
        friday_visit: { label: 'Viernes mediodía / tarde', sub: 'Revisar pausas de oración del viernes' },
        evening_visit: { label: 'Por la tarde-noche (después de 19:00)' },
        standard_day: { label: 'Horario diurno habitual' },
      },
    },
    shop_essentials_need: {
      question: '¿Buscas productos prácticos diarios en lugar de recuerdos?',
      options: {
        essentials_required: { label: 'Sí — Supermercado, agua o farmacia' },
        crafts_only: { label: 'No — Solo artesanía, boutiques y zocos' },
        either_fine: { label: 'Abierto a ambos según el momento' },
      },
    },
    shop_accessibility: {
      question: '¿Necesitas acceso sin escalones (silla de ruedas / carrito)?',
      options: {
        step_free_required: { label: 'Sí — Planta baja / acceso sin escalones' },
        steps_ok: { label: 'Escaleras o varias plantas no son problema' },
      },
    },
    shop_language: {
      question: '¿Qué idiomas prefieres con el personal?',
      options: {
        english: { label: 'Inglés' },
        french: { label: 'Francés' },
        spanish: { label: 'Español' },
        arabic: { label: 'Árabe / Dariya' },
      },
    },
  },
  de: {
    shop_price_style: {
      question: 'Wie sollen die Preise hier funktionieren?',
      helperText: 'Prüft transparente Festpreise, entspanntes Stöbern ohne Druck oder Souk-Handeln.',
      options: {
        strict_fixed: { label: 'Strenge Festpreise & kein Verkaufsdruck', sub: 'Klare Preisschilder ohne Handeln' },
        cooperative_fair: { label: 'Offizielle Kooperativen-Festpreise', sub: 'Direktverdienst für Kunsthandwerker' },
        friendly_bargain: { label: 'Offen für freundliches Souk-Verhandeln', sub: 'Traditionelle Markt-Atmosphäre' },
      },
    },
    shop_budget_tier: {
      question: 'Welche Preisklasse passt zu deiner Reise?',
      options: {
        budget: { label: 'Günstig & Mitbringsel', sub: 'Souvenirs, Gewürze & Alltag' },
        'mid-range': { label: 'Solide Mittelklasse', sub: 'Gute Handarbeit zum fairen Preis' },
        premium: { label: 'Designer & Erbstücke', sub: 'Feine Teppiche, Silber, Leder & Ateliers' },
        flexible: { label: 'Flexibel je nach Qualität' },
      },
    },
    shop_focus_goal: {
      question: 'Was möchtest du hauptsächlich mitnehmen?',
      options: {
        rugs_textiles: { label: 'Berberteppiche, Kelims & Textilien' },
        ceramics_decor: { label: 'Keramik, Zellige & Messinglampen' },
        leather_fashion: { label: 'Ledertaschen, Babouches & Kaftane' },
        argan_spices: { label: 'Arganöl, Kosmetik, Safran & Gewürze' },
        jewelry_wood: { label: 'Silberschmuck, Thujaholz & Andenken' },
        any_craft: { label: 'Einfach echtes Handwerk entdecken' },
      },
    },
    shop_authenticity: {
      question: 'Wie wichtig sind dir geprüfte Echtheitssiegel?',
      options: {
        verified_seals: { label: 'Geprüfte Siegel / ONSA / Kooperativen wichtig', sub: 'Wichtig bei Arganöl, Safran & Teppichen' },
        trusted_local: { label: 'Guter lokaler Ruf reicht aus' },
        casual: { label: 'Locker — nur kleine Mitbringsel' },
      },
    },
    shop_packing_shipping: {
      question: 'Wie kommen deine Einkäufe nach Hause?',
      options: {
        carry_on_only: { label: 'Nur Handgepäck / kleiner Rucksack', sub: 'Leichte Artikel oder kompaktes Paket' },
        worldwide_shipping: { label: 'Versicherter weltweiter Versand (DHL/FedEx)', sub: 'Für Teppiche, große Keramik oder Lampen' },
        local_delivery: { label: 'Lieferung ins Hotel in Marokko' },
      },
    },
    shop_fragility_check: {
      question: 'Sorgen wegen Flüssigkeiten (100 ml) oder zerbrechlicher Keramik?',
      options: {
        tsa_liquids: { label: '100-ml-Flaschen für Handgepäck (Argan/Rosenwasser)' },
        protective_wrap: { label: 'Extra Schutzverpackung für Keramik/Glas' },
        none: { label: 'Aufgabegepäck vorhanden — kein Problem' },
      },
    },
    shop_workshop_visit: {
      question: 'Möchtest du Handwerkern live bei der Arbeit zusehen?',
      options: {
        must_workshop: { label: 'Ja — offene Werkstatt & Live-Vorführung' },
        nice_to_have: { label: 'Schöner Bonus samt Herkunftsgeschichte' },
        quick_shop: { label: 'Einfach zielgerichtet einkaufen' },
      },
    },
    shop_payment_method: {
      question: 'Wie möchtest du bezahlen?',
      options: {
        card_tap: { label: 'Visa / Mastercard oder Apple/Google Pay', sub: 'Ohne Bargeldsuche' },
        cash_mad: { label: 'Bar in Marokkanischen Dirham (MAD)' },
        cmi_bank: { label: 'Marokkanische CMI-Bankkarte' },
      },
    },
    shop_receipts: {
      question: 'Brauchst du einen ordentlichen Beleg ohne Kartenzuschlag?',
      options: {
        clean_receipt: { label: 'Ja — etabliertes Geschäft mit Quittung' },
        casual_ok: { label: 'Einfacher Marktkauf in bar reicht' },
      },
    },
    shop_district: {
      question: 'Welches Umfeld liegt dir am meisten?',
      options: {
        medina_souk: { label: 'Historische Medina & Souks', sub: 'Fußgänger-Gassen & Traditionshandwerk' },
        modern_district: { label: 'Neustadt / Boulevard / Marina', sub: 'Einfache Taxi-Anfahrt & breite Gehwege' },
        flexible_area: { label: 'Überall, wenn der Laden sich lohnt' },
      },
    },
    shop_timing: {
      question: 'Wann möchtest du hingehen?',
      options: {
        friday_visit: { label: 'Freitagmittag / Nachmittag', sub: 'Freitagsgebetspausen prüfen' },
        evening_visit: { label: 'Abends (nach 19:00 Uhr)' },
        standard_day: { label: 'Normale Tageszeiten' },
      },
    },
    shop_essentials_need: {
      question: 'Suchst du Alltagsbedarf statt Souvenirs?',
      options: {
        essentials_required: { label: 'Ja — Supermarkt, Wasser oder Apotheke' },
        crafts_only: { label: 'Nein — Nur Handwerks-Boutiquen & Souks' },
        either_fine: { label: 'Beides willkommen' },
      },
    },
    shop_accessibility: {
      question: 'Brauchst du stufenfreien Zugang (Rollstuhl / Kinderwagen)?',
      options: {
        step_free_required: { label: 'Ja — Erdgeschoss / barrierefreier Eingang' },
        steps_ok: { label: 'Stufen oder Etagen sind in Ordnung' },
      },
    },
    shop_language: {
      question: 'Welche Sprachen erleichtern dir die Beratung?',
      options: {
        english: { label: 'Englisch' },
        french: { label: 'Französisch' },
        spanish: { label: 'Spanisch' },
        arabic: { label: 'Arabisch / Darija' },
      },
    },
  },
  ar: {
    shop_price_style: {
      question: 'كيف تفضل أن تكون الأسعار في هذا المتجر؟',
      helperText: 'يقارن بين المتاجر ذات الأسعار الثابتة والتعاونيات والأسواق التقليدية.',
      options: {
        strict_fixed: { label: 'أسعار ثابتة 100% دون أي إلحاح', sub: 'ملصقات أسعار واضحة دون مساومة' },
        cooperative_fair: { label: 'تسعيرة تعاونية أو نقابية رسمية', sub: 'دعم مباشر للحرفي وشفافية تامة' },
        friendly_bargain: { label: 'منفتح على المساومة الودّية', sub: 'الاستمتاع بأجواء السوق التقليدي' },
      },
    },
    shop_budget_tier: {
      question: 'ما الفئة السعرية المناسبة لميزانيتك الآن؟',
      options: {
        budget: { label: 'اقتصادي وهدايا خفيفة', sub: 'تذكارات، توابل واحتياجات بسيطة' },
        'mid-range': { label: 'متوسط بجودة عالية', sub: 'حرفية متقنة بسعر عادل' },
        premium: { label: 'قطع فاخرة وتصاميم خاصة', sub: 'زرابي نادرة، فضة، جلد ومعارض مصممين' },
        flexible: { label: 'مرن حسب الجودة' },
      },
    },
    shop_focus_goal: {
      question: 'ما الذي ترغب في شرائه بالدرجة الأولى؟',
      options: {
        rugs_textiles: { label: 'زرابي أمازيغية وكليم ومنسوجات' },
        ceramics_decor: { label: 'خزف وفخار وزليج وفوانيس نحاسية' },
        leather_fashion: { label: 'حقائب جلدية وبلغة وقفاطين' },
        argan_spices: { label: 'زيت أركان ومستحضرات تجميل وزعفران وتوابل' },
        jewelry_wood: { label: 'مجوهرات فضية وخشب العرعار وهدايا' },
        any_craft: { label: 'مجرد تصفح الصناعة التقليدية الأصيلة' },
      },
    },
    shop_authenticity: {
      question: 'ما مدى أهمية شهادات الأصالة ومصدر الصنع بالنسبة لك؟',
      options: {
        verified_seals: { label: 'أفضل شهادات رسمية / ONSA / تعاونيات معتمدة', sub: 'مهم لزيت الأركان والزعفران والزرابي' },
        trusted_local: { label: 'السمعة المحلية الجيدة كافية' },
        casual: { label: 'تسوّق عفوي لتذكارات بسيطة' },
      },
    },
    shop_packing_shipping: {
      question: 'كيف ستحمل مشترياتك عند السفر؟',
      options: {
        carry_on_only: { label: 'حقيبة يد / مقصورة الطائرة فقط', sub: 'منتجات خفيفة أو تغليف مدمج' },
        worldwide_shipping: { label: 'أحتاج شحناً دولياً مؤمّناً (DHL/FedEx)', sub: 'للزرابي الكبيرة والخزف والفوانيس' },
        local_delivery: { label: 'توصيل إلى الفندق داخل المغرب' },
      },
    },
    shop_fragility_check: {
      question: 'هل تقلق بشأن السوائل (100 مل) أو القطع القابلة للكسر؟',
      options: {
        tsa_liquids: { label: 'قوارير 100 مل مناسبة لحقيبة المقصورة' },
        protective_wrap: { label: 'تغليف محمي إضافي للخزف والزجاج' },
        none: { label: 'لدي حقيبة شحن كبيرة — لا مشكلة' },
      },
    },
    shop_workshop_visit: {
      question: 'هل ترغب في مشاهدة الحرفيين يعملون مباشرة؟',
      options: {
        must_workshop: { label: 'نعم — ورشة مفتوحة وعرض حي أمامي' },
        nice_to_have: { label: 'ميزة لطيفة مع معرفة قصة الصانع' },
        quick_shop: { label: 'أريد الشراء بسرعة وكفاءة فقط' },
      },
    },
    shop_payment_method: {
      question: 'كيف تخطط للدفع؟',
      options: {
        card_tap: { label: 'بطاقة Visa/Mastercard أو Apple/Google Pay', sub: 'دون الحاجة للبحث عن صراف آلي' },
        cash_mad: { label: 'نقداً بالدرهم المغربي (MAD)' },
        cmi_bank: { label: 'بطاقة بنكية مغربية CMI' },
      },
    },
    shop_receipts: {
      question: 'هل تحتاج وصلاً رسمياً دون رسوم إضافية على البطاقة؟',
      options: {
        clean_receipt: { label: 'نعم — متجر منظم يوفر فاتورة واضحة' },
        casual_ok: { label: 'الدفع النقدي المباشر في السوق مناسب' },
      },
    },
    shop_district: {
      question: 'أي منطقة تفضّل للتسوّق؟',
      options: {
        medina_souk: { label: 'المدينة العتيقة والأسواق التقليدية', sub: 'أزقة تاريخية وممرات حرفية' },
        modern_district: { label: 'الحي الحديث / الشارع الرئيسي / المارينا', sub: 'وصول سهل بالتاكسي وأرصفة واسعة' },
        flexible_area: { label: 'أي مكان يستحق الزيارة' },
      },
    },
    shop_timing: {
      question: 'متى تخطط للزيارة غالباً؟',
      options: {
        friday_visit: { label: 'ظهر أو عصر يوم الجمعة', sub: 'مراعاة توقف صلاة الجمعة' },
        evening_visit: { label: 'مساءً (بعد الساعة 19:00)' },
        standard_day: { label: 'ساعات النهار المعتادة' },
      },
    },
    shop_essentials_need: {
      question: 'هل تبحث عن مستلزمات يومية عملية بدلاً من التذكارات؟',
      options: {
        essentials_required: { label: 'نعم — سوبرماركت، مياه، وجبات أو صيدلية' },
        crafts_only: { label: 'لا — متاجر الحرف والأسواق التقليدية فقط' },
        either_fine: { label: 'كلاهما مقبول حسب الحاجة' },
      },
    },
    shop_accessibility: {
      question: 'هل تحتاج مدخلاً خالياً من الدرج (كرسي متحرك / عربة أطفال)؟',
      options: {
        step_free_required: { label: 'نعم — طابق أرضي ومدخل ميسر' },
        steps_ok: { label: 'السلالم أو الطوابق لا تشكل مشكلة' },
      },
    },
    shop_language: {
      question: 'ما اللغات التي تسهل عليك التفاهم مع البائعين؟',
      options: {
        english: { label: 'الإنجليزية' },
        french: { label: 'الفرنسية' },
        spanish: { label: 'الإسبانية' },
        arabic: { label: 'العربية / الدارجة المغربية' },
      },
    },
  },
};

export function getShopFitUiCopy(lang: AppLanguage): ShopFitUiCopy {
  return UI_COPY[lang] || UI_COPY.en;
}

export function getShopFitVerdictCopy(
  tier: ShopFitVerdictTier,
  lang: AppLanguage
): { label: string; headline: string; summary: string } {
  const copy = getShopFitUiCopy(lang);
  return copy.verdicts[tier] || copy.verdicts.good;
}

export function localizeShopFitBubble(
  bubble: ShopFitBubble,
  lang: AppLanguage
): ShopFitBubble {
  if (lang === 'en') return bubble;
  const tr = BUBBLE_TRANSLATIONS[lang]?.[bubble.id];
  if (!tr) return bubble;
  return {
    ...bubble,
    title: tr.title,
    shortLabel: tr.shortLabel,
    subtitle: tr.subtitle,
  };
}

export function localizeShopFitQuestion(
  question: ShopFitQuestion,
  lang: AppLanguage
): ShopFitQuestion {
  if (lang === 'en') return question;
  const tr = QUESTION_TRANSLATIONS[lang]?.[question.id];
  if (!tr) return question;
  return {
    ...question,
    question: tr.question,
    helperText: tr.helperText ?? question.helperText,
    options: question.options.map((opt) => ({
      ...opt,
      label: tr.options[opt.id]?.label ?? opt.label,
      sub: tr.options[opt.id]?.sub ?? opt.sub,
    })),
  };
}
