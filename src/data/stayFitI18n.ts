import type { AppLanguage } from '../utils/localeRouting';
import type {
  StayFitBubble,
  StayFitBubbleId,
  StayFitQuestion,
  StayFitVerdictTier,
} from '../types/stayFit';

export interface StayFitUiCopy {
  trigger: {
    eyebrow: string;
    title: string;
    subtitle: string;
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
    viewStayBtn: string;
    checkRatesBtn: string;
    compareHeaderMetric: string;
    compareHeaderCurrent: string;
    compareHeaderAlt: string;
    editAnswersBtn: string;
    startOverBtn: string;
    mustHaveTag: string;
  };
  verdicts: Record<
    StayFitVerdictTier,
    { label: string; headline: string; summary: string }
  >;
}

const UI_COPY: Record<AppLanguage, StayFitUiCopy> = {
  en: {
    trigger: {
      eyebrow: 'Personal Stay Fit Check',
      title: 'Is this stay right for you?',
      subtitle:
        'Pick what you care about most (budget, quiet sleep, location, family rules...) and get your personal match %, hidden trade-offs & better alternatives in 20 seconds.',
      ctaStart: 'Check If This Stay Fits Me',
      ctaQuick: 'Quick 10-Question Check',
      badgeMatch: (p) => `${p}% Match for You`,
      ctaViewBreakdown: 'View Full Breakdown',
      ctaEditAnswers: 'Adjust My Priorities',
      previewDealbreaker: 'Has a must-have warning',
      previewBetterFound: (n) => `${n} better match${n > 1 ? 'es' : ''} in this city`,
      camelBubbleDefault: 'Fits you? Tap a worry!',
      camelBubbleDone: (p) => `${p}% match! See why`,
    },
    modal: {
      headerTitle: 'Is this stay right for you?',
      closeLabel: 'Close',
      stepLabel: (s, t) => `Step ${s} of ${t}`,
    },
    step1: {
      title: 'What matters most or worries you about this stay?',
      subtitle: 'Tap one or more bubbles so we only ask what actually matters to your trip.',
      quickCheckTitle: 'Quick Full Check (Top 10 Essentials)',
      quickCheckSubtitle: '2 rapid screens covering budget, location, comfort, safety & policies.',
      quickCheckBadge: '20 sec',
      orPickTopics: 'Or choose specific priorities',
      selectedCount: (n) => (n === 0 ? 'Pick at least 1 topic' : `${n} topic${n > 1 ? 's' : ''} selected`),
      continueBtn: (qCount) => `Start Quiz (${qCount} quick questions)`,
      selectAtLeastOne: 'Select at least 1 bubble or run the Quick Full Check',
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
      matchSuffix: 'Personal Match',
      basedOn: (c, s) =>
        s > 0
          ? `Calculated from ${c} confirmed criteria (${s} skipped)`
          : `Calculated from ${c} confirmed criteria`,
      dealbreakerBanner: 'One or more of your Must-Have dealbreakers did not match this stay.',
      dimensionsTitle: 'Score by Priority',
      greenLightsTitle: 'Green Lights for You',
      watchOutsTitle: 'Trade-offs & Watch-outs',
      noneGreen: 'No strong matches yet — try adjusting or adding priorities.',
      noneWatchOut: 'No trade-offs flagged for your selected criteria!',
      unconfirmedTitle: 'Verify Directly With the Property',
      unconfirmedSubtitle:
        'We never guess unverified policies. Tap below to ask the property directly:',
      askWhatsapp: 'Ask Host on WhatsApp',
      copyQuestions: 'Copy Questions for Host',
      copiedQuestions: 'Questions Copied!',
      alternativesTitle: (city) => `Better-Matched Stays in ${city}`,
      alternativesSubtitleBetter:
        'Using your exact answers, these properties in the same city scored higher for you:',
      alternativesSubtitleRivals:
        'This stay is already near the top for your answers! Here are the closest rivals to compare:',
      betterDeltaBadge: (d) => (d > 0 ? `+${d}% better fit` : `${d}%`),
      viewStayBtn: 'View Stay',
      checkRatesBtn: 'Check Rates',
      compareHeaderMetric: 'Priority',
      compareHeaderCurrent: 'Current Stay',
      compareHeaderAlt: 'Alternative',
      editAnswersBtn: 'Edit Answers',
      startOverBtn: 'Start Over',
      mustHaveTag: 'Must-have',
    },
    verdicts: {
      excellent: {
        label: 'Strong Match',
        headline: 'This stay aligns closely with what you want',
        summary: 'Your key priorities are well covered with minimal trade-offs.',
      },
      good: {
        label: 'Good Fit',
        headline: 'Solid match with a few details to keep in mind',
        summary: 'Most of your needs are met — check the watch-outs and alternatives below.',
      },
      mixed: {
        label: 'Mixed Fit',
        headline: 'Partial match — you may find a better fit nearby',
        summary: 'Several important preferences do not align cleanly with this property.',
      },
      mismatch: {
        label: 'Not Ideal',
        headline: 'Key needs or dealbreakers are missing here',
        summary: 'Consider the higher-scoring alternatives in the same city below.',
      },
      insufficient: {
        label: 'Needs Confirmation',
        headline: 'Your main questions require direct host confirmation',
        summary: 'Use the 1-tap WhatsApp or copy button below to confirm these policies before booking.',
      },
    },
  },

  fr: {
    trigger: {
      eyebrow: 'Test de compatibilité personnalisé',
      title: 'Cet hébergement est-il fait pour vous ?',
      subtitle:
        'Choisissez vos priorités (budget, calme, emplacement, règles familiales…) et obtenez votre % de compatibilité, les points de vigilance et de meilleures alternatives en 20 secondes.',
      ctaStart: 'Vérifier si ce lieu me convient',
      ctaQuick: 'Test rapide (10 essentiels)',
      badgeMatch: (p) => `Compatible à ${p}% pour vous`,
      ctaViewBreakdown: 'Voir l’analyse complète',
      ctaEditAnswers: 'Modifier mes critères',
      previewDealbreaker: 'Un critère indispensable bloque',
      previewBetterFound: (n) => `${n} meilleure${n > 1 ? 's' : ''} option${n > 1 ? 's' : ''} dans cette ville`,
      camelBubbleDefault: 'Fait pour vous ? Choisissez !',
      camelBubbleDone: (p) => `${p}% compatible ! Voir`,
    },
    modal: {
      headerTitle: 'Cet hébergement est-il fait pour vous ?',
      closeLabel: 'Fermer',
      stepLabel: (s, t) => `Étape ${s} sur ${t}`,
    },
    step1: {
      title: 'Qu’est-ce qui compte le plus ou vous inquiète pour ce séjour ?',
      subtitle: 'Sélectionnez une ou plusieurs bulles pour n’avoir que les questions utiles.',
      quickCheckTitle: 'Test complet rapide (10 essentiels)',
      quickCheckSubtitle: '2 écrans rapides : budget, quartier, confort, sécurité & conditions.',
      quickCheckBadge: '20 sec',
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
      dealbreakerBanner: 'Un ou plusieurs critères indispensables ne correspondent pas à cet établissement.',
      dimensionsTitle: 'Score par priorité',
      greenLightsTitle: 'Points forts pour vous',
      watchOutsTitle: 'Points de vigilance',
      noneGreen: 'Aucun point fort net — essayez d’ajouter d’autres critères.',
      noneWatchOut: 'Aucun point négatif détecté pour vos critères !',
      unconfirmedTitle: 'À confirmer directement avec l’établissement',
      unconfirmedSubtitle:
        'Nous ne devinons jamais une politique non vérifiée. Contactez l’hôtel en un clic :',
      askWhatsapp: 'Demander sur WhatsApp',
      copyQuestions: 'Copier les questions',
      copiedQuestions: 'Questions copiées !',
      alternativesTitle: (city) => `Meilleures alternatives à ${city}`,
      alternativesSubtitleBetter:
        'Selon vos réponses exactes, ces hébergements de la même ville vous correspondent mieux :',
      alternativesSubtitleRivals:
        'Cet établissement est déjà parmi les meilleurs pour vous ! Voici les meilleurs rivaux à comparer :',
      betterDeltaBadge: (d) => (d > 0 ? `+${d}% meilleur` : `${d}%`),
      viewStayBtn: 'Voir l’hébergement',
      checkRatesBtn: 'Voir les tarifs',
      compareHeaderMetric: 'Critère',
      compareHeaderCurrent: 'Séjour actuel',
      compareHeaderAlt: 'Alternative',
      editAnswersBtn: 'Modifier mes réponses',
      startOverBtn: 'Recommencer',
      mustHaveTag: 'Indispensable',
    },
    verdicts: {
      excellent: {
        label: 'Très bon choix',
        headline: 'Cet hébergement correspond vraiment à vos attentes',
        summary: 'Vos priorités principales sont bien couvertes avec très peu de compromis.',
      },
      good: {
        label: 'Bon choix',
        headline: 'Bonne compatibilité avec quelques points à vérifier',
        summary: 'La majorité de vos besoins sont couverts — consultez les détails ci-dessous.',
      },
      mixed: {
        label: 'Mitigé',
        headline: 'Compatibilité partielle — d’autres lieux peuvent mieux convenir',
        summary: 'Plusieurs critères importants ne correspondent pas totalement.',
      },
      mismatch: {
        label: 'Peu adapté',
        headline: 'Des critères essentiels manquent ici',
        summary: 'Découvrez les alternatives mieux notées dans la même ville ci-dessous.',
      },
      insufficient: {
        label: 'À confirmer',
        headline: 'Vos questions principales exigent une confirmation directe',
        summary: 'Utilisez le bouton WhatsApp ou Copier ci-dessous pour vérifier avant de réserver.',
      },
    },
  },

  ar: {
    trigger: {
      eyebrow: 'فحص التوافق الشخصي مع الإقامة',
      title: 'هل هذا الفندق أو الرياض مناسب لك؟',
      subtitle:
        'اختر أولوياتك (الميزانية، الهدوء، الموقع، سياسات العائلات...) واحصل في 20 ثانية على نسبة التوافق، الملاحظات المهمة، وبدائل أفضل في نفس المدينة.',
      ctaStart: 'اكتشف هل يناسبني هذا المكان',
      ctaQuick: 'فحص سريع (أهم 10 أسئلة)',
      badgeMatch: (p) => `يناسبك بنسبة ${p}%`,
      ctaViewBreakdown: 'عرض التفاصيل الكاملة',
      ctaEditAnswers: 'تعديل أولوياتي',
      previewDealbreaker: 'يوجد شرط أساسي غير متوفر',
      previewBetterFound: (n) => `${n} خيار أفضل في هذه المدينة`,
      camelBubbleDefault: 'يناسبك؟ اختار اهتماماتك!',
      camelBubbleDone: (p) => `توافق ${p}%! شوف علاش`,
    },
    modal: {
      headerTitle: 'هل هذا المكان مناسب لك؟',
      closeLabel: 'إغلاق',
      stepLabel: (s, t) => `الخطوة ${s} من ${t}`,
    },
    step1: {
      title: 'ما الذي يهمك أو يقلقك أكثر في هذه الإقامة؟',
      subtitle: 'اختر فقاعة واحدة أو أكثر لنطرح عليك فقط الأسئلة المهمة لرحلتك.',
      quickCheckTitle: 'فحص شامل سريع (أهم 10 أساسيات)',
      quickCheckSubtitle: 'شاشتان سريعتان تغطيان الميزانية، الموقع، الغرف، الأمان والسياسات.',
      quickCheckBadge: '20 ثانية',
      orPickTopics: 'أو اختر اهتمامات محددة',
      selectedCount: (n) => (n === 0 ? 'اختر موضوعاً واحداً على الأقل' : `تم اختيار ${n}`),
      continueBtn: (qCount) => `ابدأ الأسئلة (${qCount} أسئلة سريعة)`,
      selectAtLeastOne: 'اختر فقاعة واحدة على الأقل أو اضغط الفحص السريع',
    },
    step2: {
      screenProgress: (c, t) => `الشاشة ${c} من ${t}`,
      answeredCounter: (a, t) => `تمت الإجابة على ${a} من ${t}`,
      mustHaveLabel: 'شرط أساسي',
      mustHaveActive: 'شرط إلزامي',
      skipLabel: 'تخطي / لا أعرف',
      skippedLabel: 'تم التخطي',
      multiSelectHint: 'يمكنك اختيار أكثر من إجابة',
      backToTopics: 'تغيير المواضيع',
      prevScreen: 'السابق',
      nextScreen: 'الأسئلة التالية',
      seeResults: 'اعرض نسبة التوافق %',
    },
    step3: {
      matchSuffix: 'نسبة التوافق',
      basedOn: (c, s) =>
        s > 0
          ? `محسوبة من ${c} معايير مؤكدة (تم تخطي ${s})`
          : `محسوبة من ${c} معايير مؤكدة`,
      dealbreakerBanner: 'أحد الشروط الأساسية التي اخترتها غير متوفر في هذه الإقامة.',
      dimensionsTitle: 'التقييم حسب الأولوية',
      greenLightsTitle: 'نقاط القوة المناسبة لك',
      watchOutsTitle: 'تنبيهات ونقاط للمراجعة',
      noneGreen: 'لا توجد نقاط مطابقة قوية بعد — جرّب إضافة أولويات أخرى.',
      noneWatchOut: 'لم نرصد أي عوائق ضمن اختياراتك!',
      unconfirmedTitle: 'تأكد مباشرة من الفندق قبل الحجز',
      unconfirmedSubtitle:
        'نحن لا نخمّن السياسات غير المؤكدة. اسأل الفندق مباشرة بضغطة زر:',
      askWhatsapp: 'اسأل الفندق عبر واتساب',
      copyQuestions: 'نسخ الأسئلة للإدارة',
      copiedQuestions: 'تم نسخ الأسئلة!',
      alternativesTitle: (city) => `خيارات أفضل لك في ${city}`,
      alternativesSubtitleBetter:
        'بناءً على إجاباتك، هذه الإقامات في نفس المدينة حققت نسبة توافق أعلى:',
      alternativesSubtitleRivals:
        'هذا المكان من بين الأفضل لإجاباتك! إليك أقرب البدائل للمقارنة:',
      betterDeltaBadge: (d) => (d > 0 ? `أفضل بـ +${d}%` : `${d}%`),
      viewStayBtn: 'عرض الإقامة',
      checkRatesBtn: 'تحقق من الأسعار',
      compareHeaderMetric: 'المعيار',
      compareHeaderCurrent: 'الإقامة الحالية',
      compareHeaderAlt: 'البديل',
      editAnswersBtn: 'تعديل الإجابات',
      startOverBtn: 'البدء من جديد',
      mustHaveTag: 'شرط أساسي',
    },
    verdicts: {
      excellent: {
        label: 'توافق ممتاز',
        headline: 'هذه الإقامة تناسب تفضيلاتك بشكل كبير',
        summary: 'معظم أولوياتك متوفرة بوضوح مع أقل قدر من التنازلات.',
      },
      good: {
        label: 'مناسب جداً',
        headline: 'خيار جيد مع بعض التفاصيل البسيطة للمراجعة',
        summary: 'يلبي أغلب احتياجاتك — راجع الملاحظات والبدائل بالأسفل.',
      },
      mixed: {
        label: 'توافق متوسط',
        headline: 'مناسب جزئياً — قد تجد خياراً أفضل في نفس المدينة',
        summary: 'هناك عدة نقاط مهمة لا تتطابق تماماً مع ما تبحث عنه.',
      },
      mismatch: {
        label: 'غير مثالي لك',
        headline: 'بعض الشروط الأساسية غير متوفرة هنا',
        summary: 'ننصحك بمشاهدة البدائل الأعلى توافقاً في الأسفل.',
      },
      insufficient: {
        label: 'يحتاج تأكيداً',
        headline: 'أسئلتك الأساسية تتطلب تأكيداً مباشراً من الفندق',
        summary: 'استخدم زر واتساب أو نسخ الأسئلة بالأسفل للتأكد قبل الحجز.',
      },
    },
  },

  es: {
    trigger: {
      eyebrow: 'Comprobación personalizada',
      title: '¿Este alojamiento es ideal para ti?',
      subtitle:
        'Elige lo que más te importa (presupuesto, silencio, ubicación, normas familiares...) y obtén tu % de afinidad, pros/contras y mejores opciones en 20 segundos.',
      ctaStart: 'Ver si este lugar es para mí',
      ctaQuick: 'Test rápido (10 esenciales)',
      badgeMatch: (p) => `${p}% Compatible contigo`,
      ctaViewBreakdown: 'Ver análisis completo',
      ctaEditAnswers: 'Ajustar prioridades',
      previewDealbreaker: 'Falta un requisito imprescindible',
      previewBetterFound: (n) => `${n} mejor${n > 1 ? 'es' : ''} opción${n > 1 ? 'es' : ''} en esta ciudad`,
      camelBubbleDefault: '¿Encaja contigo? ¡Elige!',
      camelBubbleDone: (p) => `¡${p}% ideal! Ver por qué`,
    },
    modal: {
      headerTitle: '¿Este alojamiento es ideal para ti?',
      closeLabel: 'Cerrar',
      stepLabel: (s, t) => `Paso ${s} de ${t}`,
    },
    step1: {
      title: '¿Qué te importa o preocupa más de esta estancia?',
      subtitle: 'Toca una o varias burbujas para responder solo lo relevante para tu viaje.',
      quickCheckTitle: 'Test rápido completo (10 esenciales)',
      quickCheckSubtitle: '2 pantallas ágiles sobre presupuesto, ubicación, confort, seguridad y pago.',
      quickCheckBadge: '20 seg',
      orPickTopics: 'O elige temas concretos',
      selectedCount: (n) => (n === 0 ? 'Elige al menos 1 tema' : `${n} tema${n > 1 ? 's' : ''} elegido${n > 1 ? 's' : ''}`),
      continueBtn: (qCount) => `Empezar (${qCount} preguntas rápidas)`,
      selectAtLeastOne: 'Elige al menos 1 burbuja o usa el Test rápido',
    },
    step2: {
      screenProgress: (c, t) => `Pantalla ${c} de ${t}`,
      answeredCounter: (a, t) => `${a} de ${t} respondidas`,
      mustHaveLabel: 'Imprescindible',
      mustHaveActive: 'Requisito clave',
      skipLabel: 'Saltar / No sé',
      skippedLabel: 'Saltada',
      multiSelectHint: 'Puedes elegir varias opciones',
      backToTopics: 'Cambiar temas',
      prevScreen: 'Anterior',
      nextScreen: 'Siguientes preguntas',
      seeResults: 'Ver mi % de afinidad',
    },
    step3: {
      matchSuffix: 'Afinidad contigo',
      basedOn: (c, s) =>
        s > 0
          ? `Calculado sobre ${c} criterios confirmados (${s} saltados)`
          : `Calculado sobre ${c} criterios confirmados`,
      dealbreakerBanner: 'Uno o más de tus requisitos imprescindibles no coinciden con este lugar.',
      dimensionsTitle: 'Puntuación por tema',
      greenLightsTitle: 'Puntos fuertes para ti',
      watchOutsTitle: 'Aspectos a tener en cuenta',
      noneGreen: 'Aún no hay coincidencias claras — prueba a añadir más criterios.',
      noneWatchOut: '¡Sin alertas para tus criterios seleccionados!',
      unconfirmedTitle: 'Confirmar directamente con el alojamiento',
      unconfirmedSubtitle:
        'Nunca inventamos políticas sin verificar. Pregunta directamente en un toque:',
      askWhatsapp: 'Preguntar por WhatsApp',
      copyQuestions: 'Copiar preguntas',
      copiedQuestions: '¡Preguntas copiadas!',
      alternativesTitle: (city) => `Mejores alternativas en ${city}`,
      alternativesSubtitleBetter:
        'Con tus mismas respuestas, estos alojamientos en la ciudad encajan mejor contigo:',
      alternativesSubtitleRivals:
        '¡Este lugar ya está entre los mejores para ti! Compara las alternativas más cercanas:',
      betterDeltaBadge: (d) => (d > 0 ? `+${d}% mejor` : `${d}%`),
      viewStayBtn: 'Ver lugar',
      checkRatesBtn: 'Ver precios',
      compareHeaderMetric: 'Prioridad',
      compareHeaderCurrent: 'Actual',
      compareHeaderAlt: 'Alternativa',
      editAnswersBtn: 'Editar respuestas',
      startOverBtn: 'Reiniciar',
      mustHaveTag: 'Imprescindible',
    },
    verdicts: {
      excellent: {
        label: 'Gran coincidencia',
        headline: 'Este alojamiento encaja muy bien contigo',
        summary: 'Tus prioridades clave están cubiertas con mínimos compromisos.',
      },
      good: {
        label: 'Buena opción',
        headline: 'Buen encaje con algunos detalles a revisar',
        summary: 'Cumple la mayoría de tus necesidades — revisa las notas abajo.',
      },
      mixed: {
        label: 'Encaje mixto',
        headline: 'Coincidencia parcial — quizá haya mejores opciones cerca',
        summary: 'Varios puntos importantes no se ajustan del todo a lo que buscas.',
      },
      mismatch: {
        label: 'Poco ideal',
        headline: 'Faltan requisitos clave para tu viaje',
        summary: 'Revisa las alternativas mejor puntuadas en la misma ciudad.',
      },
      insufficient: {
        label: 'Por confirmar',
        headline: 'Tus dudas principales requieren confirmación directa',
        summary: 'Usa WhatsApp o copia las preguntas antes de reservar.',
      },
    },
  },

  de: {
    trigger: {
      eyebrow: 'Persönlicher Unterkunfts-Check',
      title: 'Passt diese Unterkunft wirklich zu dir?',
      subtitle:
        'Wähle, was dir wichtig ist (Budget, ruhiger Schlaf, Lage, Familienregeln...) und erhalte in 20 Sekunden deinen Match-%, Hinweise & bessere Alternativen.',
      ctaStart: 'Prüfen, ob es zu mir passt',
      ctaQuick: 'Schnell-Check (10 Essentials)',
      badgeMatch: (p) => `${p}% Match für dich`,
      ctaViewBreakdown: 'Details ansehen',
      ctaEditAnswers: 'Prioritäten ändern',
      previewDealbreaker: 'Ein Muss-Kriterium fehlt',
      previewBetterFound: (n) => `${n} bessere Option${n > 1 ? 'en' : ''} in dieser Stadt`,
      camelBubbleDefault: 'Passt es? Wähl ein Thema!',
      camelBubbleDone: (p) => `${p}% Match! Mehr Infos`,
    },
    modal: {
      headerTitle: 'Passt diese Unterkunft zu dir?',
      closeLabel: 'Schließen',
      stepLabel: (s, t) => `Schritt ${s} von ${t}`,
    },
    step1: {
      title: 'Was ist dir bei diesem Aufenthalt am wichtigsten?',
      subtitle: 'Wähle eine oder mehrere Kategorien – wir fragen nur das ab, was wirklich zählt.',
      quickCheckTitle: 'Schneller Komplett-Check (10 Essentials)',
      quickCheckSubtitle: '2 kurze Seiten zu Budget, Lage, Komfort, Sicherheit & Richtlinien.',
      quickCheckBadge: '20 Sek.',
      orPickTopics: 'Oder wähle gezielte Themen',
      selectedCount: (n) => (n === 0 ? 'Mindestens 1 Thema wählen' : `${n} Themen gewählt`),
      continueBtn: (qCount) => `Quiz starten (${qCount} schnelle Fragen)`,
      selectAtLeastOne: 'Wähle mindestens 1 Thema oder den Schnell-Check',
    },
    step2: {
      screenProgress: (c, t) => `Seite ${c} von ${t}`,
      answeredCounter: (a, t) => `${a} von ${t} beantwortet`,
      mustHaveLabel: 'Muss sein',
      mustHaveActive: 'Ausschlusskriterium',
      skipLabel: 'Überspringen / Weiß nicht',
      skippedLabel: 'Übersprungen',
      multiSelectHint: 'Mehrfachauswahl möglich',
      backToTopics: 'Themen ändern',
      prevScreen: 'Zurück',
      nextScreen: 'Nächste Fragen',
      seeResults: 'Meinen Match-% ansehen',
    },
    step3: {
      matchSuffix: 'Persönlicher Match',
      basedOn: (c, s) =>
        s > 0
          ? `Basierend auf ${c} bestätigten Kriterien (${s} übersprungen)`
          : `Basierend auf ${c} bestätigten Kriterien`,
      dealbreakerBanner: 'Mindestens ein Muss-Kriterium passt nicht zu dieser Unterkunft.',
      dimensionsTitle: 'Wertung nach Bereich',
      greenLightsTitle: 'Das passt sehr gut',
      watchOutsTitle: 'Worauf du achten solltest',
      noneGreen: 'Noch keine klaren Treffer – passe deine Kriterien an.',
      noneWatchOut: 'Keine Bedenken für deine gewählten Kriterien!',
      unconfirmedTitle: 'Direkt bei der Unterkunft rückbestätigen',
      unconfirmedSubtitle:
        'Wir raten niemals bei unbestätigten Regeln. Frage direkt mit einem Klick nach:',
      askWhatsapp: 'Per WhatsApp fragen',
      copyQuestions: 'Fragen kopieren',
      copiedQuestions: 'Fragen kopiert!',
      alternativesTitle: (city) => `Bessere Alternativen in ${city}`,
      alternativesSubtitleBetter:
        'Mit genau deinen Antworten erreichen diese Unterkünfte in derselben Stadt höhere Werte:',
      alternativesSubtitleRivals:
        'Diese Unterkunft liegt schon ganz vorn! Hier sind die engsten Alternativen im Vergleich:',
      betterDeltaBadge: (d) => (d > 0 ? `+${d}% besser` : `${d}%`),
      viewStayBtn: 'Ansehen',
      checkRatesBtn: 'Preise prüfen',
      compareHeaderMetric: 'Kriterium',
      compareHeaderCurrent: 'Aktuell',
      compareHeaderAlt: 'Alternative',
      editAnswersBtn: 'Antworten ändern',
      startOverBtn: 'Neu starten',
      mustHaveTag: 'Muss sein',
    },
    verdicts: {
      excellent: {
        label: 'Top-Match',
        headline: 'Diese Unterkunft passt hervorragend zu dir',
        summary: 'Deine wichtigsten Prioritäten sind mit minimalen Kompromissen erfüllt.',
      },
      good: {
        label: 'Gute Wahl',
        headline: 'Solider Treffer mit ein paar Hinweisen',
        summary: 'Die meisten Wünsche passen – prüfe die Hinweise unten.',
      },
      mixed: {
        label: 'Gemischt',
        headline: 'Teilweise passend – in der Stadt gibt es wohl Besseres',
        summary: 'Einige wichtige Kriterien stimmen nicht optimal überein.',
      },
      mismatch: {
        label: 'Nicht ideal',
        headline: 'Wichtige Anforderungen fehlen hier',
        summary: 'Sieh dir die besser bewerteten Alternativen unten an.',
      },
      insufficient: {
        label: 'Rückfrage nötig',
        headline: 'Deine Hauptfragen müssen direkt bestätigt werden',
        summary: 'Nutze WhatsApp oder Kopieren, um vor der Buchung sicherzugehen.',
      },
    },
  },
};

const BUBBLE_TRANSLATIONS: Partial<
  Record<
    Exclude<AppLanguage, 'en'>,
    Record<StayFitBubbleId, { title: string; shortLabel: string; subtitle: string }>
  >
> = {
  fr: {
    budget: { title: 'Budget & Frais cachés', shortLabel: 'Budget', subtitle: 'Tarif par nuit, taxes de séjour, petit-déjeuner' },
    location: { title: 'Quartier & Déplacements', shortLabel: 'Emplacement', subtitle: 'Médina, plage, marche, parking & transferts' },
    rooms: { title: 'Chambres & Sommeil', shortLabel: 'Chambres', subtitle: 'Lits, clim/chauffage, calme, salle de bain, vue' },
    facilities: { title: 'Équipements & Bien-être', shortLabel: 'Équipements', subtitle: 'Piscine, hammam/spa, sport, ascenseur, Wi-Fi' },
    food: { title: 'Repas & Restauration', shortLabel: 'Restauration', subtitle: 'Petit-déjeuner, restaurant, halal & régimes' },
    trust: { title: 'Propreté, Sécurité & Avis', shortLabel: 'Confiance', subtitle: 'Hygiène, sécurité solo/famille, notes vérifiées' },
    booking: { title: 'Réservation, Paiement & Arrivée', shortLabel: 'Réservation', subtitle: 'Annulation gratuite, espèces/carte, arrivée tardive' },
    morocco_locals: { title: 'Voyageurs Marocains & Familles', shortLabel: 'Locaux & Familles', subtitle: 'Accueil familial, enfants gratuits, week-end' },
    accessibility: { title: 'Accessibilité, Travail & Animaux', shortLabel: 'Accès & Travail', subtitle: 'Fauteuil roulant, ascenseur, bureau Wi-Fi, animaux' },
    tourists_extras: { title: 'Langues & Excursions', shortLabel: 'Langues & Tours', subtitle: 'Langues du personnel, navette aéroport, visites' },
  },
  ar: {
    budget: { title: 'الميزانية والرسوم الخفية', shortLabel: 'الميزانية', subtitle: 'سعر الليلة، الضرائب، وقيمة الفطور' },
    location: { title: 'الموقع والتنقل', shortLabel: 'الموقع', subtitle: 'المدينة القديمة، الشاطئ، المشي، والموقف' },
    rooms: { title: 'الغرف وراحة النوم', shortLabel: 'الغرف', subtitle: 'التكييف، التدفئة، الهدوء، الحمام والإطلالة' },
    facilities: { title: 'المرافق والاستجمام', shortLabel: 'المرافق', subtitle: 'مسبح، حمام مغربي، سبا، مصعد وواي فاي' },
    food: { title: 'الطعام والمطاعم', shortLabel: 'الطعام', subtitle: 'الفطور، المطعم، الأكل الحلال والأنظمة الخاصة' },
    trust: { title: 'النظافة والأمان والتقييمات', shortLabel: 'الثقة والأمان', subtitle: 'معيار النظافة، أمان العائلات والمنفردين' },
    booking: { title: 'الحجز والدفع وتسجيل الدخول', shortLabel: 'الحجز والدفع', subtitle: 'إلغاء مجاني، الدفع نقداً أو بالبطاقة، وصول متأخر' },
    morocco_locals: { title: 'الزوار المغاربة والعائلات', shortLabel: 'العائلات والمغاربة', subtitle: 'ملاءمة العائلات، الأطفال مجاناً، سياسة الأزواج' },
    accessibility: { title: 'سهولة الوصول والعمل والحيوانات', shortLabel: 'الوصول والعمل', subtitle: 'كراسي متحركة، مصعد، مكتب عمل، حيوانات أليفة' },
    tourists_extras: { title: 'اللغات والجولات السياحية', shortLabel: 'اللغات والرحلات', subtitle: 'لغات الاستقبال، نقل المطار، والأنشطة' },
  },
  es: {
    budget: { title: 'Presupuesto y Tasas', shortLabel: 'Presupuesto', subtitle: 'Precio por noche, impuestos, desayuno' },
    location: { title: 'Ubicación y Transporte', shortLabel: 'Ubicación', subtitle: 'Medina, playa, a pie, aparcamiento y traslados' },
    rooms: { title: 'Habitaciones y Descanso', shortLabel: 'Habitaciones', subtitle: 'Camas, A/C, silencio, baño privado y vistas' },
    facilities: { title: 'Instalaciones y Spa', shortLabel: 'Instalaciones', subtitle: 'Piscina, hammam/spa, gimnasio, ascensor, Wi-Fi' },
    food: { title: 'Comida y Desayuno', shortLabel: 'Comida', subtitle: 'Desayuno, restaurante, halal y dietas' },
    trust: { title: 'Limpieza, Seguridad y Reseñas', shortLabel: 'Confianza', subtitle: 'Higiene, seguridad solo/familia, valoraciones' },
    booking: { title: 'Reserva, Pago y Check-in', shortLabel: 'Reserva', subtitle: 'Cancelación gratis, efectivo/tarjeta, llegada tarde' },
    morocco_locals: { title: 'Familias y Residentes en Marruecos', shortLabel: 'Locales y Familias', subtitle: 'Familias, niños gratis, escapadas y normas' },
    accessibility: { title: 'Accesibilidad, Trabajo y Mascotas', shortLabel: 'Acceso y Trabajo', subtitle: 'Silla de ruedas, ascensor, escritorio, mascotas' },
    tourists_extras: { title: 'Idiomas y Excursiones', shortLabel: 'Idiomas y Tours', subtitle: 'Idiomas del personal, traslado aeropuerto, tours' },
  },
  de: {
    budget: { title: 'Budget & Zusatzkosten', shortLabel: 'Budget', subtitle: 'Nachtpreis, Ortstaxe, Frühstückswert' },
    location: { title: 'Lage & Mobilität', shortLabel: 'Lage', subtitle: 'Medina, Strand, Fußwege, Parken & Transfer' },
    rooms: { title: 'Zimmer & Schlafkomfort', shortLabel: 'Zimmer', subtitle: 'Klima/Heizung, Ruhe, eigenes Bad, Ausblick' },
    facilities: { title: 'Ausstattung & Wellness', shortLabel: 'Ausstattung', subtitle: 'Pool, Hammam/Spa, Gym, Aufzug, WLAN' },
    food: { title: 'Essen & Verpflegung', shortLabel: 'Essen', subtitle: 'Frühstück, Restaurant, Halal & Diäten' },
    trust: { title: 'Sauberkeit, Sicherheit & Bewertungen', shortLabel: 'Vertrauen', subtitle: 'Hygiene, Sicherheit, verifizierte Gästebewertungen' },
    booking: { title: 'Buchung, Zahlung & Check-in', shortLabel: 'Buchung', subtitle: 'Kostenlose Stornierung, Bar/Karte, späte Anreise' },
    morocco_locals: { title: 'Marokkanische Gäste & Familien', shortLabel: 'Familien & Lokal', subtitle: 'Familienfreundlich, Kinder frei, Wochenend-Trips' },
    accessibility: { title: 'Barrierefrei, Arbeit & Haustiere', shortLabel: 'Zugang & Arbeit', subtitle: 'Rollstuhl, Aufzug, Arbeitsplatz, Haustiere' },
    tourists_extras: { title: 'Sprachen & Ausflüge', shortLabel: 'Sprachen & Touren', subtitle: 'Personalsprachen, Flughafentransfer, Touren' },
  },
};

type QuestionTranslationEntry = {
  question: string;
  helperText?: string;
  options: Record<string, { label: string; sub?: string }>;
};

const QUESTION_TRANSLATIONS: Partial<
  Record<Exclude<AppLanguage, 'en'>, Record<string, QuestionTranslationEntry>>
> = {
  fr: {
    budget_tier: {
      question: 'Quel budget par nuit vous convient le mieux ?',
      helperText: 'Comparé à la gamme de l’établissement et aux tarifs moyens (MAD & EUR).',
      options: {
        lean: { label: 'Économique', sub: '~200–650 MAD (20–65 € / nuit)' },
        balanced: { label: 'Intermédiaire', sub: '~650–1 600 MAD (65–160 € / nuit)' },
        premium: { label: 'Luxe / Haut de gamme', sub: '1 600+ MAD (160+ € / nuit)' },
        flexible: { label: 'Flexible si le rapport qualité-prix est top' },
      },
    },
    budget_all_in: {
      question: 'Comment gérez-vous les taxes de séjour ou frais à l’arrivée ?',
      options: {
        strict_all_in: { label: 'Taxes incluses de préférence', sub: 'Éviter les suppléments sur place' },
        warn_extra_fees: { label: 'OK si indiqué clairement à l’avance' },
        no_preference: { label: 'Pas d’importance' },
      },
    },
    budget_value: {
      question: 'Quels avantages économiques comptent le plus ?',
      options: {
        breakfast_included: { label: 'Petit-déjeuner inclus' },
        kids_free: { label: 'Séjour gratuit pour les enfants' },
        best_review_value: { label: 'Très bonne note qualité-prix' },
      },
    },
    loc_setting: {
      question: 'Quel cadre correspond le mieux à votre séjour ?',
      options: {
        medina_heart: { label: 'Dans / près de la Médina', sub: 'Ruelles historiques, souks et riads' },
        beachfront: { label: 'Proche plage / Marina', sub: 'Bord de mer et promenade' },
        modern_center: { label: 'Centre-ville moderne', sub: 'Grandes avenues, accès facile voiture/taxi' },
        quiet_nature: { label: 'Campagne / Nature calme', sub: 'Jardins, montagnes ou désert' },
      },
    },
    loc_walkable: {
      question: 'Souhaitez-vous rejoindre les visites et cafés à pied ?',
      options: {
        very_walkable: { label: 'Oui, tout à pied est essentiel' },
        taxi_ok: { label: 'De courts trajets en taxi conviennent' },
        car_driver: { label: 'Nous avons une voiture ou un chauffeur' },
      },
    },
    loc_parking: {
      question: 'Avez-vous besoin d’un parking pour une voiture ?',
      options: {
        free_onsite: { label: 'Parking gratuit sur place' },
        any_parking: { label: 'Parking public ou payant à proximité OK' },
        no_car: { label: 'Pas de voiture' },
      },
    },
    loc_transport: {
      question: 'Avez-vous besoin d’un accès facile à l’aéroport ou aux gares ?',
      options: {
        airport_transfer: { label: 'Navette aéroport ou accès rapide' },
        near_station: { label: 'Proche gare ferroviaire ou routière' },
        not_needed: { label: 'Pas prioritaire' },
      },
    },
    room_party: {
      question: 'Pour qui réservez-vous cette chambre ?',
      options: {
        solo: { label: 'Voyageur solo' },
        couple: { label: 'Couple' },
        family_kids: { label: 'Famille avec enfants' },
        friends_group: { label: 'Amis / Petit groupe' },
        large_group: { label: 'Grand groupe (5+)' },
      },
    },
    room_climate: {
      question: 'Quels équipements de chambre sont indispensables ?',
      options: {
        ac_required: { label: 'Climatisation' },
        heating_required: { label: 'Chauffage' },
        private_bath: { label: 'Salle de bain privée' },
      },
    },
    room_noise: {
      question: 'Êtes-vous sensible au bruit de la rue ou de la médina ?',
      options: {
        very_quiet: { label: 'Sommeil léger — calme ou insonorisé requis' },
        moderate_ok: { label: 'Ambiance urbaine normale acceptable' },
        lively_fine: { label: 'J’aime les quartiers animés' },
      },
    },
    room_features: {
      question: 'Des préférences de vue ou d’agencement ?',
      options: {
        sea_mountain_view: { label: 'Vue mer, montagne ou désert' },
        balcony_terrace: { label: 'Balcon ou terrasse privée' },
        courtyard_patio: { label: 'Patio traditionnel' },
        spacious_suite: { label: 'Suite ou grande chambre familiale' },
      },
    },
    fac_water_relax: {
      question: 'Quels équipements détente recherchez-vous ?',
      options: {
        pool_any: { label: 'Piscine' },
        heated_indoor_pool: { label: 'Piscine chauffée ou intérieure' },
        hammam_spa: { label: 'Hammam marocain ou spa' },
        rooftop_garden: { label: 'Rooftop ou jardin' },
      },
    },
    fac_practical: {
      question: 'Quels services pratiques attendez-vous ?',
      options: {
        gym: { label: 'Salle de sport' },
        elevator: { label: 'Ascenseur' },
        laundry: { label: 'Blanchisserie' },
        room_service: { label: 'Service en chambre' },
      },
    },
    fac_wifi: {
      question: 'Quelle importance a le Wi-Fi en chambre ?',
      options: {
        work_video_calls: { label: 'Indispensable (télétravail / appels vidéo)' },
        casual_browsing: { label: 'Important pour cartes & navigation' },
        disconnect: { label: 'Pas besoin, je déconnecte' },
      },
    },
    food_breakfast: {
      question: 'Le petit-déjeuner sur place est-il important ?',
      options: {
        included_morning: { label: 'Oui, disponible ou inclus' },
        available_onsite: { label: 'Apprécié mais pas obligatoire' },
        eat_outside: { label: 'Je préfère manger dehors' },
      },
    },
    food_dining: {
      question: 'Quelle formule restauration vous convient ?',
      options: {
        onsite_restaurant: { label: 'Restaurant sur place' },
        halal_local_focus: { label: 'Cuisine halal & marocaine' },
        bar_alcohol_ok: { label: 'Bar / boissons sur place' },
        dry_family_focus: { label: 'Ambiance familiale calme sans bar/boîte' },
      },
    },
    food_dietary: {
      question: 'Avez-vous des régimes alimentaires particuliers ?',
      options: {
        vegetarian_vegan: { label: 'Végétarien ou Végan' },
        gluten_free: { label: 'Sans gluten / allergies' },
        kids_meals: { label: 'Plats adaptés aux enfants' },
        none: { label: 'Aucun régime particulier' },
      },
    },
    trust_cleanliness: {
      question: 'Quel niveau d’exigence sur la propreté ?',
      options: {
        spotless_9plus: { label: 'Irréprochable (9,0+ / 10)' },
        solid_8plus: { label: 'Très propre et bien entretenu (8,0+)' },
        budget_basic: { label: 'Simple et fonctionnel me suffit' },
      },
    },
    trust_safety: {
      question: 'Quel niveau de sécurité recherchez-vous ?',
      options: {
        solo_female_safe: { label: 'Très élevé — voyage solo / femme seule' },
        family_safe_high: { label: 'Élevé — quartier calme et sûr en famille' },
        standard_safe: { label: 'Prudence habituelle suffisante' },
      },
    },
    trust_rating: {
      question: 'Quelle note minimale d’avis voyageurs exigez-vous ?',
      options: {
        top_rated_45: { label: 'Uniquement 4,5★+ très bien notés' },
        solid_40: { label: '4,0★+ fiables' },
        hidden_gem_ok: { label: 'Ouvert aux pépites discrètes' },
      },
    },
    book_cancel: {
      question: 'Avez-vous besoin de l’annulation gratuite ?',
      options: {
        free_cancel: { label: 'Oui — annulation gratuite obligatoire' },
        flexible_dates: { label: 'Conditions flexibles souhaitées' },
        non_refundable_ok: { label: 'Dates fixes, tarif non remboursable OK' },
      },
    },
    book_payment: {
      question: 'Comment souhaitez-vous régler ?',
      options: {
        card_international: { label: 'Carte bancaire internationale (Visa/Mastercard)' },
        cash_mad: { label: 'Espèces en Dirhams (MAD)' },
        cmi_moroccan_card: { label: 'Carte marocaine CMI' },
        pay_at_hotel: { label: 'Payer sur place à l’hôtel' },
      },
    },
    book_checkin: {
      question: 'Des besoins spécifiques pour l’arrivée ou les bagages ?',
      options: {
        late_night_24h: { label: 'Arrivée tardive / réception 24h/24' },
        early_luggage: { label: 'Consigne à bagages avant/après' },
        standard_hours: { label: 'Horaires standards OK' },
      },
    },
    local_couple_family: {
      question: 'Quelle situation correspond à votre séjour au Maroc ?',
      options: {
        moroccan_family: { label: 'Famille marocaine' },
        moroccan_married_couple: { label: 'Couple marié marocain' },
        unmarried_couple_check: { label: 'Couple marocain non marié (vérifier politique)' },
        friends_weekend: { label: 'Week-end entre amis au Maroc' },
      },
    },
    local_kids: {
      question: 'Voyagez-vous avec des enfants ?',
      options: {
        kids_stay_free: { label: 'Enfants gratuits / politique famille souhaitée' },
        family_rooms_pool: { label: 'Chambres familiales & piscine' },
        no_kids: { label: 'Adultes uniquement / sans enfants' },
      },
    },
    local_holidays: {
      question: 'Séjour prévu pour un week-end, Aïd, Ramadan ou été ?',
      options: {
        weekend_getaway: { label: 'Escapade courte 1–2 nuits' },
        ramadan_eid_offers: { label: 'Offres Ramadan / Aïd / résidents' },
        quiet_family_spaces: { label: 'Cadre familial calme et respectueux' },
      },
    },
    acc_mobility: {
      question: 'Avez-vous besoin d’un accès sans marches ou fauteuil roulant ?',
      options: {
        wheelchair_step_free: { label: 'Accès fauteuil roulant / rez-de-chaussée' },
        elevator_needed: { label: 'Ascenseur indispensable' },
        stairs_ok: { label: 'Les escaliers ne posent aucun problème' },
      },
    },
    acc_workspace: {
      question: 'Allez-vous travailler à distance ?',
      options: {
        quiet_desk_wifi: { label: 'Oui — bureau calme & Wi-Fi fiable' },
        casual_laptop: { label: 'Consultation ponctuelle d’e-mails' },
        not_working: { label: 'Vacances uniquement' },
      },
    },
    acc_pets: {
      question: 'Voyagez-vous avec un animal de compagnie ?',
      options: {
        pet_friendly_required: { label: 'Oui — animaux acceptés exigé' },
        no_pets: { label: 'Pas d’animal' },
      },
    },
    tour_language: {
      question: 'Quelles langues parlées par le personnel préférez-vous ?',
      options: {
        english: { label: 'Anglais' },
        french: { label: 'Français' },
        spanish: { label: 'Espagnol' },
        german: { label: 'Allemand' },
        arabic: { label: 'Arabe / Darija' },
      },
    },
    tour_transfers: {
      question: 'Souhaitez-vous que l’hôtel organise un transfert aéroport ?',
      options: {
        airport_pickup_needed: { label: 'Oui — navette aéroport ou transfert ville' },
        self_transport: { label: 'Non — je gère mon transport' },
      },
    },
    tour_excursions: {
      question: 'Voulez-vous organiser des excursions ou visites via l’hôtel ?',
      options: {
        excursions_desert_surf: { label: 'Oui — désert, surf ou visites guidées' },
        walkable_sights: { label: 'Juste un accès facile aux sites clés' },
        self_planned: { label: 'J’organise mes activités seul(e)' },
      },
    },
  },

  ar: {
    budget_tier: {
      question: 'ما الميزانية المناسبة لك في الليلة الواحدة؟',
      helperText: 'نقارنها بفئة الإقامة ومتوسط الأسعار بالدرهم واليورو.',
      options: {
        lean: { label: 'اقتصادية', sub: '~200–650 درهم (20–65 € / ليلة)' },
        balanced: { label: 'متوسطة ومريحة', sub: '~650–1,600 درهم (65–160 € / ليلة)' },
        premium: { label: 'فاخرة', sub: '1,600+ درهم (160+ € / ليلة)' },
        flexible: { label: 'مرن إذا كانت الجودة ممتازة' },
      },
    },
    budget_all_in: {
      question: 'كيف تفضل احتساب الضرائب والرسوم السياحية عند الوصول؟',
      options: {
        strict_all_in: { label: 'أفضل شمول جميع الضرائب', sub: 'تجنب رسوم إضافية عند الوصول' },
        warn_extra_fees: { label: 'لا بأس إذا كانت واضحة مسبقاً' },
        no_preference: { label: 'لا يهمني' },
      },
    },
    budget_value: {
      question: 'ما المزايا التي توفر لك أفضل قيمة مقابل السعر؟',
      options: {
        breakfast_included: { label: 'فطور مشمول في السعر' },
        kids_free: { label: 'إقامة الأطفال مجاناً' },
        best_review_value: { label: 'تقييم مرتفع للقيمة مقابل المال' },
      },
    },
    loc_setting: {
      question: 'أي موقع يناسب رحلتك أكثر؟',
      options: {
        medina_heart: { label: 'داخل أو قرب المدينة القديمة', sub: 'أزقة تاريخية وأسواق تقليدية ورياضات' },
        beachfront: { label: 'قرب الشاطئ أو المارينا', sub: 'إطلالة وممشى بحري' },
        modern_center: { label: 'وسط المدينة العصري', sub: 'شوارع واسعة وسهولة التاكسي والسيارة' },
        quiet_nature: { label: 'طبيعة هادئة أو خارج المدينة', sub: 'حدائق أو جبال أو واحات' },
      },
    },
    loc_walkable: {
      question: 'هل تفضل الوصول للمعالم والمطاعم مشياً على الأقدام؟',
      options: {
        very_walkable: { label: 'نعم، المشي ضروري جداً' },
        taxi_ok: { label: 'مشاوير التاكسي القصيرة مقبولة' },
        car_driver: { label: 'معي سيارة أو سائق خاص' },
      },
    },
    loc_parking: {
      question: 'هل تحتاج موقف سيارات (باركينغ)؟',
      options: {
        free_onsite: { label: 'موقف مجاني داخل الإقامة' },
        any_parking: { label: 'موقف قريب أو مدفوع لا بأس به' },
        no_car: { label: 'لا توجد سيارة' },
      },
    },
    loc_transport: {
      question: 'هل تحتاج سهولة الوصول للمطار أو محطة القطار/الحافلات؟',
      options: {
        airport_transfer: { label: 'نقل من المطار أو قربه' },
        near_station: { label: 'قرب محطة القطار أو الكار' },
        not_needed: { label: 'ليس أولوية' },
      },
    },
    room_party: {
      question: 'لمن تحجز هذه الإقامة؟',
      options: {
        solo: { label: 'مسافر منفرد' },
        couple: { label: 'زوجان / ثنائي' },
        family_kids: { label: 'عائلة مع أطفال' },
        friends_group: { label: 'أصدقاء / مجموعة صغيرة' },
        large_group: { label: 'مجموعة كبيرة (+5)' },
      },
    },
    room_climate: {
      question: 'ما تجهيزات الغرفة الأساسية بالنسبة لك؟',
      options: {
        ac_required: { label: 'تكييف هواء (A/C)' },
        heating_required: { label: 'تدفئة' },
        private_bath: { label: 'حمام خاص داخل الغرفة' },
      },
    },
    room_noise: {
      question: 'ما مدى حساسيتك لضوضاء الشارع أو المدينة القديمة؟',
      options: {
        very_quiet: { label: 'نومي خفيف — أحتاج هدوءاً أو عزل صوت' },
        moderate_ok: { label: 'ضجيج المدينة العادي مقبول' },
        lively_fine: { label: 'أحب الأجواء الحيوية ولا يزعجني الصوت' },
      },
    },
    room_features: {
      question: 'هل تفضل إطلالة أو ميزة محددة في الغرفة؟',
      options: {
        sea_mountain_view: { label: 'إطلالة بحر أو جبل أو صحراء' },
        balcony_terrace: { label: 'شرفة أو تراس خاص' },
        courtyard_patio: { label: 'فناء تقليدي (وسط الدار)' },
        spacious_suite: { label: 'جناح أو غرفة عائلية واسعة' },
      },
    },
    fac_water_relax: {
      question: 'ما مرافق الاستجمام التي تبحث عنها؟',
      options: {
        pool_any: { label: 'مسبح' },
        heated_indoor_pool: { label: 'مسبح مدفأ أو داخلي' },
        hammam_spa: { label: 'حمام مغربي تقليدي أو سبا' },
        rooftop_garden: { label: 'سطح بانورامي أو حديقة' },
      },
    },
    fac_practical: {
      question: 'ما الخدمات العملية التي تحتاجها في الفندق؟',
      options: {
        gym: { label: 'صالة رياضية (Gym)' },
        elevator: { label: 'مصعد كهربائي' },
        laundry: { label: 'خدمة غسيل الملابس' },
        room_service: { label: 'خدمة الغرف' },
      },
    },
    fac_wifi: {
      question: 'ما أهمية سرعة الواي فاي في الغرفة؟',
      options: {
        work_video_calls: { label: 'أساسي جداً — عمل واجتماعات فيديو' },
        casual_browsing: { label: 'مهم للخرائط والتصفح' },
        disconnect: { label: 'لا يهمني — أريد الاسترخاء' },
      },
    },
    food_breakfast: {
      question: 'هل الفطور داخل الفندق مهم لك؟',
      options: {
        included_morning: { label: 'نعم، يجب أن يكون متوفراً أو مشمولاً' },
        available_onsite: { label: 'ميزة إضافية جميلة' },
        eat_outside: { label: 'أفضل الفطور في المقاهي القريبة' },
      },
    },
    food_dining: {
      question: 'ما نظام الأكل والمشروبات المناسب لك؟',
      options: {
        onsite_restaurant: { label: 'مطعم داخل الفندق' },
        halal_local_focus: { label: 'طعام حلال ومأكولات مغربية' },
        bar_alcohol_ok: { label: 'توفر بار / مشروبات' },
        dry_family_focus: { label: 'جو عائلي هادئ بدون بار أو سهر ليلي' },
      },
    },
    food_dietary: {
      question: 'هل لديك متطلبات غذائية خاصة؟',
      options: {
        vegetarian_vegan: { label: 'نباتي أو نباتي صرف' },
        gluten_free: { label: 'خالي من الغلوتين / حساسية' },
        kids_meals: { label: 'وجبات مناسبة للأطفال' },
        none: { label: 'لا توجد قيود غذائية' },
      },
    },
    trust_cleanliness: {
      question: 'ما مستوى النظافة الذي تتوقعه؟',
      options: {
        spotless_9plus: { label: 'نظافة فائقة (9.0+ / 10)' },
        solid_8plus: { label: 'نظيف ومرتب جيداً (8.0+)' },
        budget_basic: { label: 'بسيط وعملي يكفي' },
      },
    },
    trust_safety: {
      question: 'ما مستوى الأمان المطلوب في الحي والإقامة؟',
      options: {
        solo_female_safe: { label: 'عالي جداً — سفر منفرد / للسيدات' },
        family_safe_high: { label: 'عالي — حي آمن وهادئ للعائلة' },
        standard_safe: { label: 'أمان سياحي اعتيادي يكفي' },
      },
    },
    trust_rating: {
      question: 'ما الحد الأدنى لتقييمات النزلاء الذي تقبله؟',
      options: {
        top_rated_45: { label: 'تقييم 4.5★+ ممتاز فقط' },
        solid_40: { label: 'تقييم 4.0★+ موثوق' },
        hidden_gem_ok: { label: 'منفتح على أماكن جديدة ومخفية' },
      },
    },
    book_cancel: {
      question: 'هل تحتاج خيار الإلغاء المجاني؟',
      options: {
        free_cancel: { label: 'نعم — الإلغاء المجاني ضروري' },
        flexible_dates: { label: 'أفضل المرونة إن توفرت' },
        non_refundable_ok: { label: 'تواريخ ثابتة، غير مسترد مقبول' },
      },
    },
    book_payment: {
      question: 'كيف تفضل الدفع؟',
      options: {
        card_international: { label: 'بطاقة بنكية دولية (Visa/Mastercard)' },
        cash_mad: { label: 'نقداً بالدرهم المغربي' },
        cmi_moroccan_card: { label: 'بطاقة بنكية مغربية (CMI)' },
        pay_at_hotel: { label: 'الدفع عند الوصول في الفندق' },
      },
    },
    book_checkin: {
      question: 'هل لديك احتياجات خاصة عند الوصول أو المغادرة؟',
      options: {
        late_night_24h: { label: 'وصول متأخر ليلاً / استقبال 24 ساعة' },
        early_luggage: { label: 'حفظ الأمتعة قبل الدخول أو بعد المغادرة' },
        standard_hours: { label: 'المواعيد العادية مناسبة' },
      },
    },
    local_couple_family: {
      question: 'ما وضع الحجز الخاص بك في المغرب؟',
      options: {
        moroccan_family: { label: 'عائلة مغربية' },
        moroccan_married_couple: { label: 'زوجان مغربيان (الوثائق النظامية)' },
        unmarried_couple_check: { label: 'ثنائي مغربي غير متزوج (التحقق من السياسة)' },
        friends_weekend: { label: 'عطلة نهاية أسبوع مع الأصدقاء' },
      },
    },
    local_kids: {
      question: 'هل تسافر مع أطفال؟',
      options: {
        kids_stay_free: { label: 'إقامة مجانية للأطفال / سياسة عائلية' },
        family_rooms_pool: { label: 'غرف عائلية ومسبح' },
        no_kids: { label: 'للبالغين فقط / بدون أطفال' },
      },
    },
    local_holidays: {
      question: 'هل التخطيط لعطلة نهاية الأسبوع أو رمضان أو العيد أو الصيف؟',
      options: {
        weekend_getaway: { label: 'رحلة قصيرة ليلة أو ليلتين' },
        ramadan_eid_offers: { label: 'عروض رمضان / العيد / المقيمين' },
        quiet_family_spaces: { label: 'أجواء عائلية محترمة وهادئة' },
      },
    },
    acc_mobility: {
      question: 'هل تحتاج وصولاً بدون درج أو مناسباً للكراسي المتحركة؟',
      options: {
        wheelchair_step_free: { label: 'مناسب للكراسي المتحركة / طابق أرضي' },
        elevator_needed: { label: 'مصعد ضروري لتجنب الدرج' },
        stairs_ok: { label: 'الدرج لا يسبب أي مشكلة' },
      },
    },
    acc_workspace: {
      question: 'هل ستعمل عن بُعد أثناء إقامتك؟',
      options: {
        quiet_desk_wifi: { label: 'نعم — مكتب هادئ وإنترنت قوي' },
        casual_laptop: { label: 'متابعة سريعة للبريد فقط' },
        not_working: { label: 'عطلة كاملة بدون عمل' },
      },
    },
    acc_pets: {
      question: 'هل تصطحب حيواناً أليفاً؟',
      options: {
        pet_friendly_required: { label: 'نعم — يجب السماح بالحيوانات الأليفة' },
        no_pets: { label: 'بدون حيوانات أليفة' },
      },
    },
    tour_language: {
      question: 'ما اللغات التي تفضل أن يتحدثها طاقم الاستقبال؟',
      options: {
        english: { label: 'الإنجليزية' },
        french: { label: 'الفرنسية' },
        spanish: { label: 'الإسبانية' },
        german: { label: 'الألمانية' },
        arabic: { label: 'العربية / الدارجة' },
      },
    },
    tour_transfers: {
      question: 'هل تريد أن يرتب لك الفندق النقل من المطار؟',
      options: {
        airport_pickup_needed: { label: 'نعم — توصيل من المطار أو بين المدن' },
        self_transport: { label: 'لا — سأتكفل بالمواصلات بنفسي' },
      },
    },
    tour_excursions: {
      question: 'هل ترغب في تنظيم جولات أو أنشطة (صحراء، سيرف، جولات) عبر الفندق؟',
      options: {
        excursions_desert_surf: { label: 'نعم — رحلات وجولات منظمة' },
        walkable_sights: { label: 'يكفي القرب من المعالم الرئيسية' },
        self_planned: { label: 'أخطط لأنشطتي بنفسي' },
      },
    },
  },

  es: {
    budget_tier: {
      question: '¿Qué presupuesto por noche te resulta cómodo?',
      helperText: 'Se compara con la categoría y tarifas habituales (MAD y EUR).',
      options: {
        lean: { label: 'Económico', sub: '~200–650 MAD (20–65 € / noche)' },
        balanced: { label: 'Gama media', sub: '~650–1.600 MAD (65–160 € / noche)' },
        premium: { label: 'Lujo', sub: '1.600+ MAD (160+ € / noche)' },
        flexible: { label: 'Flexible si la relación calidad-precio es alta' },
      },
    },
    budget_all_in: {
      question: '¿Cómo prefieres manejar tasas turísticas o cargos extra al llegar?',
      options: {
        strict_all_in: { label: 'Prefiero impuestos incluidos', sub: 'Evitar sorpresas en el check-in' },
        warn_extra_fees: { label: 'Bien si se informa con claridad' },
        no_preference: { label: 'No me preocupa' },
      },
    },
    budget_value: {
      question: '¿Qué ventajas de ahorro valoras más?',
      options: {
        breakfast_included: { label: 'Desayuno incluido' },
        kids_free: { label: 'Niños gratis' },
        best_review_value: { label: 'Alta puntuación calidad-precio' },
      },
    },
    loc_setting: {
      question: '¿Qué entorno prefieres para alojarte?',
      options: {
        medina_heart: { label: 'Dentro / junto a la Medina', sub: 'Callejuelas históricas, zocos y riads' },
        beachfront: { label: 'Cerca de la playa / Marina', sub: 'Brisa marina y paseo marítimo' },
        modern_center: { label: 'Centro moderno', sub: 'Avenidas amplias, cafés y fácil acceso' },
        quiet_nature: { label: 'Naturaleza / retiro tranquilo', sub: 'Jardines, palmeras, montañas o desierto' },
      },
    },
    loc_walkable: {
      question: '¿Quieres ir caminando a atracciones y restaurantes?',
      options: {
        very_walkable: { label: 'Sí, poder ir a pie es esencial' },
        taxi_ok: { label: 'Trayectos cortos en taxi están bien' },
        car_driver: { label: 'Tenemos coche o conductor privado' },
      },
    },
    loc_parking: {
      question: '¿Necesitas aparcamiento para tu coche?',
      options: {
        free_onsite: { label: 'Parking gratuito en el alojamiento' },
        any_parking: { label: 'Parking público o cercano está bien' },
        no_car: { label: 'Sin coche — no necesario' },
      },
    },
    loc_transport: {
      question: '¿Necesitas fácil acceso al aeropuerto o estación de tren/bus?',
      options: {
        airport_transfer: { label: 'Traslado al aeropuerto o acceso rápido' },
        near_station: { label: 'Cerca de estación de tren o autobús' },
        not_needed: { label: 'No es prioritario' },
      },
    },
    room_party: {
      question: '¿Para quién reservas?',
      options: {
        solo: { label: 'Viajero solo' },
        couple: { label: 'Pareja' },
        family_kids: { label: 'Familia con niños' },
        friends_group: { label: 'Amigos' },
        large_group: { label: 'Grupo grande (5+)' },
      },
    },
    room_climate: {
      question: '¿Qué básicos de habitación necesitas sí o sí?',
      options: {
        ac_required: { label: 'Aire acondicionado' },
        heating_required: { label: 'Calefacción' },
        private_bath: { label: 'Baño privado' },
      },
    },
    room_noise: {
      question: '¿Qué nivel de silencio necesitas para dormir?',
      options: {
        very_quiet: { label: 'Sueño ligero — habitación silenciosa / insonorizada' },
        moderate_ok: { label: 'Ambiente urbano normal aceptable' },
        lively_fine: { label: 'No me molesta el bullicio' },
      },
    },
    room_features: {
      question: '¿Alguna vista o detalle de habitación preferido?',
      options: {
        sea_mountain_view: { label: 'Vista al mar, montaña o desierto' },
        balcony_terrace: { label: 'Balcón o terraza privada' },
        courtyard_patio: { label: 'Patio tradicional' },
        spacious_suite: { label: 'Suite o habitación familiar amplia' },
      },
    },
    fac_water_relax: {
      question: '¿Qué instalaciones de ocio te interesan?',
      options: {
        pool_any: { label: 'Piscina' },
        heated_indoor_pool: { label: 'Piscina climatizada o interior' },
        hammam_spa: { label: 'Hammam marroquí o spa' },
        rooftop_garden: { label: 'Azotea o jardín' },
      },
    },
    fac_practical: {
      question: '¿Qué comodidades prácticas esperas del hotel?',
      options: {
        gym: { label: 'Gimnasio' },
        elevator: { label: 'Ascensor' },
        laundry: { label: 'Lavandería' },
        room_service: { label: 'Servicio de habitaciones' },
      },
    },
    fac_wifi: {
      question: '¿Qué importancia tiene un Wi-Fi rápido en la habitación?',
      options: {
        work_video_calls: { label: 'Esencial — trabajo / videollamadas' },
        casual_browsing: { label: 'Importante para mapas y consultas' },
        disconnect: { label: 'Prefiero desconectar' },
      },
    },
    food_breakfast: {
      question: '¿Es importante tener desayuno en el hotel?',
      options: {
        included_morning: { label: 'Sí, incluido o disponible' },
        available_onsite: { label: 'Agradable tenerlo' },
        eat_outside: { label: 'Prefiero desayunar fuera' },
      },
    },
    food_dining: {
      question: '¿Qué opciones de comida y bebida prefieres?',
      options: {
        onsite_restaurant: { label: 'Restaurante en el alojamiento' },
        halal_local_focus: { label: 'Cocina halal y marroquí auténtica' },
        bar_alcohol_ok: { label: 'Bar / bebidas disponibles' },
        dry_family_focus: { label: 'Ambiente familiar tranquilo sin bar/discoteca' },
      },
    },
    food_dietary: {
      question: '¿Tienes requisitos dietéticos especiales?',
      options: {
        vegetarian_vegan: { label: 'Vegetariano o Vegano' },
        gluten_free: { label: 'Sin gluten / alergias' },
        kids_meals: { label: 'Comida infantil' },
        none: { label: 'Sin restricciones dietéticas' },
      },
    },
    trust_cleanliness: {
      question: '¿Cuál es tu exigencia de limpieza?',
      options: {
        spotless_9plus: { label: 'Impecable (9,0+ / 10)' },
        solid_8plus: { label: 'Limpio y cuidado (8,0+)' },
        budget_basic: { label: 'Sencillo y funcional' },
      },
    },
    trust_safety: {
      question: '¿Qué nivel de seguridad priorizas?',
      options: {
        solo_female_safe: { label: 'Muy alto — mujer / viaje en solitario' },
        family_safe_high: { label: 'Alto — barrio tranquilo para familia' },
        standard_safe: { label: 'Precaución estándar' },
      },
    },
    trust_rating: {
      question: '¿Qué nota mínima de viajeros exiges?',
      options: {
        top_rated_45: { label: 'Solo alojamientos con 4,5★+' },
        solid_40: { label: '4,0★+ bien valorados' },
        hidden_gem_ok: { label: 'Abierto a joyas ocultas' },
      },
    },
    book_cancel: {
      question: '¿Necesitas cancelación gratuita?',
      options: {
        free_cancel: { label: 'Sí — cancelación gratuita obligatoria' },
        flexible_dates: { label: 'Prefiero condiciones flexibles' },
        non_refundable_ok: { label: 'Fechas fijas, no reembolsable OK' },
      },
    },
    book_payment: {
      question: '¿Cómo prefieres pagar?',
      options: {
        card_international: { label: 'Tarjeta internacional (Visa/Mastercard)' },
        cash_mad: { label: 'Efectivo en dirhams (MAD)' },
        cmi_moroccan_card: { label: 'Tarjeta marroquí CMI' },
        pay_at_hotel: { label: 'Pagar en el alojamiento' },
      },
    },
    book_checkin: {
      question: '¿Necesitas horarios flexibles o guardaequipaje?',
      options: {
        late_night_24h: { label: 'Llegada tarde / recepción 24h' },
        early_luggage: { label: 'Consigna de equipaje' },
        standard_hours: { label: 'Horario estándar está bien' },
      },
    },
    local_couple_family: {
      question: '¿Qué situación describe tu reserva en Marruecos?',
      options: {
        moroccan_family: { label: 'Familia marroquí' },
        moroccan_married_couple: { label: 'Matrimonio marroquí' },
        unmarried_couple_check: { label: 'Pareja marroquí no casada (consultar norma)' },
        friends_weekend: { label: 'Grupo de amigos de fin de semana' },
      },
    },
    local_kids: {
      question: '¿Viajas con niños?',
      options: {
        kids_stay_free: { label: 'Niños gratis o política familiar' },
        family_rooms_pool: { label: 'Habitaciones familiares y piscina' },
        no_kids: { label: 'Solo adultos / sin niños' },
      },
    },
    local_holidays: {
      question: '¿Planificas para fin de semana, Eid, Ramadán o verano?',
      options: {
        weekend_getaway: { label: 'Escapada corta de 1–2 noches' },
        ramadan_eid_offers: { label: 'Ofertas de Ramadán / Eid / residentes' },
        quiet_family_spaces: { label: 'Ambiente familiar tranquilo' },
      },
    },
    acc_mobility: {
      question: '¿Necesitas acceso sin escalones o silla de ruedas?',
      options: {
        wheelchair_step_free: { label: 'Acceso silla de ruedas / planta baja' },
        elevator_needed: { label: 'Ascensor imprescindible' },
        stairs_ok: { label: 'Las escaleras no son problema' },
      },
    },
    acc_workspace: {
      question: '¿Vas a teletrabajar durante tu estancia?',
      options: {
        quiet_desk_wifi: { label: 'Sí — escritorio tranquilo y buen Wi-Fi' },
        casual_laptop: { label: 'Solo revisar correos' },
        not_working: { label: 'Vacaciones totales' },
      },
    },
    acc_pets: {
      question: '¿Viajas con mascota?',
      options: {
        pet_friendly_required: { label: 'Sí — debe admitir mascotas' },
        no_pets: { label: 'Sin mascotas' },
      },
    },
    tour_language: {
      question: '¿Qué idiomas prefieres que hable el personal?',
      options: {
        english: { label: 'Inglés' },
        french: { label: 'Francés' },
        spanish: { label: 'Español' },
        german: { label: 'Alemán' },
        arabic: { label: 'Árabe / Darija' },
      },
    },
    tour_transfers: {
      question: '¿Quieres que el alojamiento organice traslado al aeropuerto?',
      options: {
        airport_pickup_needed: { label: 'Sí — recogida en aeropuerto o traslados' },
        self_transport: { label: 'No — me organizo por mi cuenta' },
      },
    },
    tour_excursions: {
      question: '¿Quieres que el hotel organice excursiones o tours?',
      options: {
        excursions_desert_surf: { label: 'Sí — desierto, surf o visitas guiadas' },
        walkable_sights: { label: 'Solo fácil acceso a los puntos clave' },
        self_planned: { label: 'Planifico mis actividades aparte' },
      },
    },
  },

  de: {
    budget_tier: {
      question: 'Welches Budget pro Nacht passt für dich?',
      helperText: 'Vergleich mit Komfortklasse und typischen Raten (MAD & EUR).',
      options: {
        lean: { label: 'Budget / Günstig', sub: '~200–650 MAD (20–65 € / Nacht)' },
        balanced: { label: 'Mittelklasse', sub: '~650–1.600 MAD (65–160 € / Nacht)' },
        premium: { label: 'Luxus', sub: '1.600+ MAD (160+ € / Nacht)' },
        flexible: { label: 'Flexibel bei gutem Preis-Leistungs-Verhältnis' },
      },
    },
    budget_all_in: {
      question: 'Wie stehst du zu Ortstaxen oder Zusatzgebühren vor Ort?',
      options: {
        strict_all_in: { label: 'Steuern möglichst inklusive', sub: 'Keine Überraschungen beim Check-in' },
        warn_extra_fees: { label: 'Okay, wenn vorab klar angegeben' },
        no_preference: { label: 'Nicht wichtig' },
      },
    },
    budget_value: {
      question: 'Welche Sparvorteile sind dir besonders wichtig?',
      options: {
        breakfast_included: { label: 'Frühstück inklusive' },
        kids_free: { label: 'Kinder übernachten kostenlos' },
        best_review_value: { label: 'Top Preis-Leistungs-Bewertung' },
      },
    },
    loc_setting: {
      question: 'Welche Umgebung passt am besten?',
      options: {
        medina_heart: { label: 'In / nahe der Medina', sub: 'Historische Gassen, Souks & Riads' },
        beachfront: { label: 'Strand- / Marina-Nähe', sub: 'Meerblick & Promenade' },
        modern_center: { label: 'Modernes Stadtzentrum', sub: 'Breite Straßen, gute Taxi-/Autoanbindung' },
        quiet_nature: { label: 'Ruhige Natur / Land', sub: 'Gärten, Berge oder Wüstenruhe' },
      },
    },
    loc_walkable: {
      question: 'Möchtest du Sehenswürdigkeiten & Cafés zu Fuß erreichen?',
      options: {
        very_walkable: { label: 'Ja, gute Fußläufigkeit ist wichtig' },
        taxi_ok: { label: 'Kurze Taxifahrten sind völlig okay' },
        car_driver: { label: 'Wir haben einen Mietwagen oder Fahrer' },
      },
    },
    loc_parking: {
      question: 'Brauchst du einen Parkplatz?',
      options: {
        free_onsite: { label: 'Kostenloser Parkplatz direkt vor Ort' },
        any_parking: { label: 'Öffentlicher / bezahlter Parkplatz in der Nähe OK' },
        no_car: { label: 'Kein Auto — nicht nötig' },
      },
    },
    loc_transport: {
      question: 'Brauchst du eine einfache Flughafen- oder Bahnhofsanbindung?',
      options: {
        airport_transfer: { label: 'Flughafenshuttle oder schnelle Anbindung' },
        near_station: { label: 'Nahe Bahnhof oder Busbahnhof' },
        not_needed: { label: 'Keine Priorität' },
      },
    },
    room_party: {
      question: 'Für wen buchst du?',
      options: {
        solo: { label: 'Alleinreisend' },
        couple: { label: 'Paar' },
        family_kids: { label: 'Familie mit Kindern' },
        friends_group: { label: 'Freunde' },
        large_group: { label: 'Große Gruppe (5+)' },
      },
    },
    room_climate: {
      question: 'Welche Zimmer-Basics müssen vorhanden sein?',
      options: {
        ac_required: { label: 'Klimaanlage' },
        heating_required: { label: 'Heizung' },
        private_bath: { label: 'Eigenes Bad' },
      },
    },
    room_noise: {
      question: 'Wie geräuschempfindlich bist du beim Schlafen?',
      options: {
        very_quiet: { label: 'Leichter Schlaf — ruhig / schallisoliert nötig' },
        moderate_ok: { label: 'Normale Stadtgeräusche sind okay' },
        lively_fine: { label: 'Lebhafte Umgebung stört mich nicht' },
      },
    },
    room_features: {
      question: 'Bestimmte Ausblicke oder Zimmer-Extras gewünscht?',
      options: {
        sea_mountain_view: { label: 'Meer-, Berg- oder Wüstenblick' },
        balcony_terrace: { label: 'Privater Balkon oder Terrasse' },
        courtyard_patio: { label: 'Traditioneller Innenhof / Patio' },
        spacious_suite: { label: 'Geräumige Suite / Familienzimmer' },
      },
    },
    fac_water_relax: {
      question: 'Welche Freizeit-Extras möchtest du?',
      options: {
        pool_any: { label: 'Swimmingpool' },
        heated_indoor_pool: { label: 'Beheizter oder Innenpool' },
        hammam_spa: { label: 'Marokkanisches Hammam oder Spa' },
        rooftop_garden: { label: 'Dachterrasse oder Garten' },
      },
    },
    fac_practical: {
      question: 'Welche praktischen Hotelservices erwartest du?',
      options: {
        gym: { label: 'Fitnessraum' },
        elevator: { label: 'Aufzug' },
        laundry: { label: 'Wäscheservice' },
        room_service: { label: 'Zimmerservice' },
      },
    },
    fac_wifi: {
      question: 'Wie wichtig ist schnelles, stabiles WLAN im Zimmer?',
      options: {
        work_video_calls: { label: 'Unverzichtbar — Remote Work / Video-Calls' },
        casual_browsing: { label: 'Wichtig für Karten & Nachrichten' },
        disconnect: { label: 'Ich möchte abschalten' },
      },
    },
    food_breakfast: {
      question: 'Wie wichtig ist Frühstück im Hotel?',
      options: {
        included_morning: { label: 'Muss verfügbar / inklusive sein' },
        available_onsite: { label: 'Schön vor Ort zu haben' },
        eat_outside: { label: 'Ich esse lieber in Cafés draußen' },
      },
    },
    food_dining: {
      question: 'Welches Gastronomie-Setup passt zu dir?',
      options: {
        onsite_restaurant: { label: 'Eigenes Restaurant vor Ort' },
        halal_local_focus: { label: 'Halal & authentische marokkanische Küche' },
        bar_alcohol_ok: { label: 'Bar / Getränke im Haus' },
        dry_family_focus: { label: 'Ruhige Familienatmosphäre ohne Bar/Club' },
      },
    },
    food_dietary: {
      question: 'Hast du besondere Ernährungsbedürfnisse?',
      options: {
        vegetarian_vegan: { label: 'Vegetarisch oder Vegan' },
        gluten_free: { label: 'Glutenfrei / Allergien' },
        kids_meals: { label: 'Kindergerichte' },
        none: { label: 'Keine Einschränkungen' },
      },
    },
    trust_cleanliness: {
      question: 'Wie hoch ist dein Anspruch an Sauberkeit?',
      options: {
        spotless_9plus: { label: 'Makellos (9,0+ / 10)' },
        solid_8plus: { label: 'Sehr sauber & gepflegt (8,0+)' },
        budget_basic: { label: 'Einfach und funktional reicht' },
      },
    },
    trust_safety: {
      question: 'Welches Sicherheitsniveau brauchst du?',
      options: {
        solo_female_safe: { label: 'Sehr hoch — Alleinreisende / Solo-Frau' },
        family_safe_high: { label: 'Hoch — ruhige, sichere Lage für Familien' },
        standard_safe: { label: 'Normale Vorsicht reicht' },
      },
    },
    trust_rating: {
      question: 'Wie streng bist du bei Gästebewertungen?',
      options: {
        top_rated_45: { label: 'Nur 4,5★+ Top-Bewertungen' },
        solid_40: { label: '4,0★+ gut bewertet' },
        hidden_gem_ok: { label: 'Offen für Geheimtipps' },
      },
    },
    book_cancel: {
      question: 'Brauchst du kostenlose Stornierung?',
      options: {
        free_cancel: { label: 'Ja — kostenlose Stornierung ist ein Muss' },
        flexible_dates: { label: 'Flexible Bedingungen bevorzugt' },
        non_refundable_ok: { label: 'Feste Daten, nicht erstattbar OK' },
      },
    },
    book_payment: {
      question: 'Wie möchtest du bezahlen?',
      options: {
        card_international: { label: 'Internationale Karte (Visa/Mastercard)' },
        cash_mad: { label: 'Bar in Marokkanischen Dirham (MAD)' },
        cmi_moroccan_card: { label: 'Marokkanische CMI-Bankkarte' },
        pay_at_hotel: { label: 'Vor Ort in der Unterkunft zahlen' },
      },
    },
    book_checkin: {
      question: 'Besondere Wünsche für Anreise oder Gepäck?',
      options: {
        late_night_24h: { label: 'Späte Anreise / 24h-Rezeption' },
        early_luggage: { label: 'Gepäckaufbewahrung vor/nach Check-out' },
        standard_hours: { label: 'Normale Zeiten passen' },
      },
    },
    local_couple_family: {
      question: 'Welche Reisesituation in Marokko trifft auf dich zu?',
      options: {
        moroccan_family: { label: 'Marokkanische Familie' },
        moroccan_married_couple: { label: 'Marokkanisches Ehepaar' },
        unmarried_couple_check: { label: 'Unverheiratetes marokkanisches Paar (Regeln prüfen)' },
        friends_weekend: { label: 'Wochenendtrip mit Freunden' },
      },
    },
    local_kids: {
      question: 'Reist du mit Kindern?',
      options: {
        kids_stay_free: { label: 'Kinder kostenlos / familienfreundliche Regeln' },
        family_rooms_pool: { label: 'Familienzimmer & Pool' },
        no_kids: { label: 'Nur Erwachsene / ohne Kinder' },
      },
    },
    local_holidays: {
      question: 'Geplant für Wochenende, Eid, Ramadan oder Sommer?',
      options: {
        weekend_getaway: { label: 'Kurztrip für 1–2 Nächte' },
        ramadan_eid_offers: { label: 'Ramadan- / Eid- / Residentenangebote' },
        quiet_family_spaces: { label: 'Ruhige, familienfreundliche Umgebung' },
      },
    },
    acc_mobility: {
      question: 'Brauchst du stufenfreien Zugang oder Rollstuhleignung?',
      options: {
        wheelchair_step_free: { label: 'Rollstuhlgerecht / Erdgeschoss' },
        elevator_needed: { label: 'Aufzug erforderlich' },
        stairs_ok: { label: 'Treppen sind kein Problem' },
      },
    },
    acc_workspace: {
      question: 'Wirst du während des Aufenthalts remote arbeiten?',
      options: {
        quiet_desk_wifi: { label: 'Ja — ruhiger Arbeitsplatz & starkes WLAN' },
        casual_laptop: { label: 'Nur kurz E-Mails checken' },
        not_working: { label: 'Reiner Urlaub' },
      },
    },
    acc_pets: {
      question: 'Reist du mit einem Haustier?',
      options: {
        pet_friendly_required: { label: 'Ja — Haustiere müssen erlaubt sein' },
        no_pets: { label: 'Keine Haustiere' },
      },
    },
    tour_language: {
      question: 'Welche Sprachen sollte das Personal sprechen?',
      options: {
        english: { label: 'Englisch' },
        french: { label: 'Französisch' },
        spanish: { label: 'Spanisch' },
        german: { label: 'Deutsch' },
        arabic: { label: 'Arabisch / Darija' },
      },
    },
    tour_transfers: {
      question: 'Soll die Unterkunft einen Flughafentransfer organisieren?',
      options: {
        airport_pickup_needed: { label: 'Ja — Abholung vom Flughafen oder Transfer' },
        self_transport: { label: 'Nein — ich reise selbstständig an' },
      },
    },
    tour_excursions: {
      question: 'Möchtest du Ausflüge, Surfen oder Touren über das Hotel buchen?',
      options: {
        excursions_desert_surf: { label: 'Ja — Wüste, Surfen oder geführte Touren' },
        walkable_sights: { label: 'Nur gute Nähe zu Sehenswürdigkeiten' },
        self_planned: { label: 'Ich plane meine Aktivitäten selbst' },
      },
    },
  },
};

export function getStayFitUiCopy(lang: AppLanguage): StayFitUiCopy {
  return UI_COPY[lang] || UI_COPY.en;
}

export function getVerdictCopy(
  tier: StayFitVerdictTier,
  lang: AppLanguage
): { label: string; headline: string; summary: string } {
  const copy = getStayFitUiCopy(lang);
  return copy.verdicts[tier] || UI_COPY.en.verdicts[tier];
}

export function localizeStayFitBubble(
  bubble: StayFitBubble,
  lang: AppLanguage
): StayFitBubble {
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

export function localizeStayFitQuestion(
  q: StayFitQuestion,
  lang: AppLanguage
): StayFitQuestion {
  if (lang === 'en') return q;
  const tr = QUESTION_TRANSLATIONS[lang]?.[q.id];
  if (!tr) return q;
  return {
    ...q,
    question: tr.question || q.question,
    helperText: tr.helperText ?? q.helperText,
    options: q.options.map((opt) => {
      const optTr = tr.options?.[opt.id];
      if (!optTr) return opt;
      return {
        ...opt,
        label: optTr.label || opt.label,
        sub: optTr.sub ?? opt.sub,
      };
    }),
  };
}
