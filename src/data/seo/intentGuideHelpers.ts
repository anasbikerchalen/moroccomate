import type { AppLanguage } from '../../utils/localeRouting';
import { getListingRating } from '../../listings/utils';
import type { FaqItem } from './seoEngine';

export interface IntentGuidePlaceSummary {
  name: string;
  neighborhood?: string;
  price?: number;
  rating?: number;
}

export function trimIntentSnippet(raw: unknown, maxLen = 170): string {
  const s = String(raw || '').replace(/\s+/g, ' ').trim();
  if (!s) return '';
  if (s.length <= maxLen) return s;
  const cut = s.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:!?-]+$/, '')}…`;
}

export function scoreListingForIntent(item: any, slug: string, matchTags: string[]): number {
  let score = 0;
  const name = String(item?.ui?.name || item?.name || '').toLowerCase();
  const desc = String(
    item?.ui?.description || item?.short_description || item?.description || ''
  ).toLowerCase();
  const amenities: string[] = Array.isArray(item?.amenities)
    ? item.amenities.map((a: any) => String(a).toLowerCase())
    : [];
  const tags: string[] = Array.isArray(item?.tags)
    ? item.tags.map((t: any) => String(t).toLowerCase())
    : [];
  const vibeTags: string[] = Array.isArray(item?.vibeTags)
    ? item.vibeTags.map((v: any) => String(v).toLowerCase())
    : [];
  const roomFeatures: string[] = Array.isArray(item?.roomFeatures)
    ? item.roomFeatures.map((r: any) => String(r).toLowerCase())
    : [];
  const foodStyles: string[] = Array.isArray(item?.quiz?.foodStyles || item?.foodStyles)
    ? (item.quiz?.foodStyles || item.foodStyles).map((f: any) => String(f).toLowerCase())
    : [];
  const productCats: string[] = Array.isArray(item?.productCategories)
    ? item.productCategories.map((p: any) => String(p).toLowerCase())
    : [];

  const slugWords = slug.split('-').filter((w) => w.length > 2);
  for (const w of slugWords) {
    if (name.includes(w)) score += 6;
  }
  for (const tag of matchTags) {
    const nt = tag.toLowerCase();
    if (tags.some((t) => t === nt || t.includes(nt))) score += 5;
    if (productCats.some((p) => p.includes(nt))) score += 5;
    if (amenities.some((a) => a.includes(nt))) score += 4;
    if (roomFeatures.some((r) => r.includes(nt))) score += 4;
    if (vibeTags.some((v) => v.includes(nt))) score += 3;
    if (foodStyles.some((f) => f.includes(nt))) score += 4;
    if (desc.includes(nt)) score += 2;
  }

  // Intent-specific differentiation so overlapping city amenities don't produce identical rankings
  if (slug === '5-star' && (item?.priceTier === 'luxury' || Number(item?.stars) >= 5)) score += 8;
  if (slug === 'heated-pools' && (amenities.some((a) => a.includes('heated')) || desc.includes('heated'))) score += 8;
  if (slug === 'surf-hotels' && (name.includes('surf') || desc.includes('surf'))) score += 7;
  if (slug === 'pool' && item?.hasPool && !name.includes('surf')) score += 5;
  if (slug === 'rooftop-terrace' && item?.hasRooftop) score += 6;
  if (slug === 'in-medina' && (item?.type === 'riad' || item?.nearMedina)) score += 6;
  if (slug === 'private-bathroom' && item?.hasEnsuite) score += 6;
  if (slug === 'air-conditioning' && item?.hasAC) score += 6;
  if (
    slug === 'dune-view' &&
    (desc.includes('dune') || String(item?.locationSummary || '').toLowerCase().includes('dune'))
  ) {
    score += 7;
  }
  if (
    slug === 'lagoon-view' &&
    (desc.includes('lagoon') || String(item?.neighborhood || '').toLowerCase().includes('lagoon'))
  ) {
    score += 7;
  }
  if (slug === 'on-the-beach' && item?.nearBeach) score += 6;

  // Shopping intent differentiation
  if (slug === 'fixed-price-shops' && item?.pricingModel === 'fixed') score += 8;
  if (slug === 'fixed-price-shops' && item?.hasNoPressure) score += 4;
  if (slug === 'live-workshops' && item?.workshopVisitable) score += 8;
  if (slug === 'live-workshops' && item?.type === 'cooperative') score += 4;
  if (slug === 'worldwide-shipping' && item?.shipping?.international) score += 8;
  if (slug === 'argan-cooperatives' && item?.type === 'cooperative') score += 6;
  if (slug === 'everyday-essentials' && (item?.type === 'pharmacy' || item?.type === 'supermarket')) score += 8;
  if (slug === 'berber-rugs' && (productCats.some((p) => p.includes('rug') || p.includes('carpet')) || desc.includes('rug') || desc.includes('carpet'))) score += 6;
  if (slug === 'leather-babouches' && (productCats.some((p) => p.includes('leather') || p.includes('babouche')) || desc.includes('leather'))) score += 6;
  if (slug === 'ceramics-pottery' && (productCats.some((p) => p.includes('ceramic') || p.includes('pottery')) || desc.includes('ceramic') || desc.includes('pottery'))) score += 6;
  if (slug === 'spices-apothecary' && (productCats.some((p) => p.includes('spice') || p.includes('herb')) || desc.includes('spice'))) score += 6;

  const r = getListingRating(item);
  if (r?.averageRating) score += Math.min(r.averageRating, 5) * 0.5;
  return score;
}

export function buildIntentIntroAndFaqs(params: {
  intentLabel: string;
  cityLabel: string;
  category: 'sleep' | 'food' | 'shopping' | 'things-to-do';
  lang: AppLanguage;
  places: IntentGuidePlaceSummary[];
}): { intro: string; faqs: FaqItem[] } {
  const { intentLabel, cityLabel, category, lang, places } = params;
  const count = places.length;
  const neighborhoods = Array.from(
    new Set(places.map((p) => String(p.neighborhood || '').trim()).filter(Boolean))
  ).slice(0, 4);
  const prices = places.map((p) => p.price || 0).filter((p) => p > 0);
  const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
  const maxPrice = prices.length > 0 ? Math.max(...prices) : 0;
  const topNames = [...places]
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 3)
    .map((p) => p.name);
  const areaText = neighborhoods.length > 0 ? neighborhoods.join(', ') : cityLabel;
  const unit =
    category === 'sleep'
      ? lang === 'fr'
        ? 'MAD / nuit'
        : lang === 'es'
          ? 'MAD / noche'
          : lang === 'de'
            ? 'MAD / Nacht'
            : lang === 'ar'
              ? 'درهم / ليلة'
              : 'MAD / night'
      : category === 'food'
        ? lang === 'fr'
          ? 'MAD / pers.'
          : lang === 'es'
            ? 'MAD / persona'
            : lang === 'de'
              ? 'MAD / Person'
              : lang === 'ar'
                ? 'درهم / شخص'
                : 'MAD / person'
        : lang === 'ar'
          ? 'درهم'
          : 'MAD';
  const priceSpan =
    minPrice > 0
      ? maxPrice > minPrice
        ? `${minPrice}–${maxPrice} ${unit}`
        : `${minPrice} ${unit}`
      : '';
  const topText = topNames.join(', ');

  if (lang === 'fr') {
    return {
      intro: `Nous avons sélectionné ${count} adresses vérifiées pour « ${intentLabel} » à ${cityLabel}, réparties entre ${areaText}.${priceSpan ? ` Les tarifs constatés vont d’environ ${priceSpan}.` : ''} Chaque fiche compare le quartier, les points forts vérifiés et le budget réel.`,
      faqs: [
        {
          question: `Où trouver les meilleures adresses « ${intentLabel} » à ${cityLabel} ?`,
          answer: `Les options les mieux notées se concentrent autour de ${areaText}. Parmi les adresses phares figurent ${topText}.`,
        },
        ...(priceSpan
          ? [
              {
                question: `Quel budget prévoir pour « ${intentLabel} » à ${cityLabel} ?`,
                answer: `Selon notre sélection vérifiée à ${cityLabel}, les prix varient généralement entre ${priceSpan}.`,
              },
            ]
          : []),
        {
          question: `Quelles sont les adresses les mieux évaluées pour « ${intentLabel} » à ${cityLabel} ?`,
          answer: `Les voyageurs plébiscitent notamment ${topText} pour leur emplacement, leurs équipements vérifiés et leur régularité.`,
        },
      ],
    };
  }
  if (lang === 'es') {
    return {
      intro: `Hemos reunido ${count} opciones verificadas para «${intentLabel}» en ${cityLabel}, repartidas por ${areaText}.${priceSpan ? ` Los precios orientativos oscilan entre ${priceSpan}.` : ''} Cada ficha detalla el barrio, ventajas reales y tarifas.`,
      faqs: [
        {
          question: `¿En qué zonas de ${cityLabel} conviene buscar «${intentLabel}»?`,
          answer: `Las mejores alternativas se concentran en ${areaText}, destacando lugares como ${topText}.`,
        },
        ...(priceSpan
          ? [
              {
                question: `¿Cuánto cuesta «${intentLabel}» en ${cityLabel}?`,
                answer: `En nuestra selección verificada de ${cityLabel}, los precios suelen situarse entre ${priceSpan}.`,
              },
            ]
          : []),
        {
          question: `¿Cuáles son los sitios mejor valorados de «${intentLabel}» en ${cityLabel}?`,
          answer: `Entre las opciones con mejores valoraciones destacan ${topText}.`,
        },
      ],
    };
  }
  if (lang === 'de') {
    return {
      intro: `Wir haben ${count} geprüfte Empfehlungen für „${intentLabel}“ in ${cityLabel} zusammengestellt — verteilt auf ${areaText}.${priceSpan ? ` Die Preise liegen aktuell bei etwa ${priceSpan}.` : ''} Jeder Eintrag zeigt Stadtteil, geprüfte Vorteile und Preisniveau.`,
      faqs: [
        {
          question: `Welche Viertel in ${cityLabel} eignen sich am besten für „${intentLabel}“?`,
          answer: `Die stärksten Adressen liegen rund um ${areaText}, darunter ${topText}.`,
        },
        ...(priceSpan
          ? [
              {
                question: `Was kostet „${intentLabel}“ in ${cityLabel}?`,
                answer: `In unserer kuratierten Auswahl für ${cityLabel} bewegen sich die Preise meist zwischen ${priceSpan}.`,
              },
            ]
          : []),
        {
          question: `Welche Empfehlungen für „${intentLabel}“ in ${cityLabel} sind am besten bewertet?`,
          answer: `Zu den am besten bewerteten Adressen zählen ${topText}.`,
        },
      ],
    };
  }
  if (lang === 'ar') {
    return {
      intro: `جمعنا لك ${count} خيارات موثوقة لفئة «${intentLabel}» في ${cityLabel} موزعة على ${areaText}.${priceSpan ? ` وتتراوح الأسعار التقديرية عادةً بين ${priceSpan}.` : ''} تقارن كل بطاقة الحي والمزايا الفعلية والأسعار.`,
      faqs: [
        {
          question: `ما أفضل الأحياء في ${cityLabel} للبحث عن «${intentLabel}»؟`,
          answer: `تتركز أفضل الخيارات في ${areaText}، ومن أبرزها: ${topText}.`,
        },
        ...(priceSpan
          ? [
              {
                question: `كم تبلغ تكلفة «${intentLabel}» في ${cityLabel}؟`,
                answer: `بحسب قائمتنا الموثوقة في ${cityLabel}، تتراوح الأسعار عادةً بين ${priceSpan}.`,
              },
            ]
          : []),
        {
          question: `ما أعلى الأماكن تقييماً ضمن «${intentLabel}» في ${cityLabel}؟`,
          answer: `من أبرز الأماكن الأعلى تقييماً: ${topText}.`,
        },
      ],
    };
  }
  return {
    intro: `We vetted ${count} standout picks for ${intentLabel} in ${cityLabel} across ${areaText}.${priceSpan ? ` Typical verified rates run around ${priceSpan}.` : ''} Compare neighborhoods, standout perks, and real MAD pricing below before booking or visiting.`,
    faqs: [
      {
        question: `Which neighborhoods in ${cityLabel} are best for ${intentLabel}?`,
        answer: `Top-rated options cluster in ${areaText}, led by places like ${topText}.`,
      },
      ...(priceSpan
        ? [
            {
              question: `How much does ${intentLabel.toLowerCase()} typically cost in ${cityLabel}?`,
              answer: `Across our vetted ${cityLabel} picks, rates typically range from ${priceSpan} depending on season and room or menu tier.`,
            },
          ]
        : []),
      {
        question: `What are the highest-rated ${intentLabel.toLowerCase()} picks in ${cityLabel}?`,
        answer: `Standout traveler favorites include ${topText}, selected for verified amenities and consistent guest feedback.`,
      },
    ],
  };
}

/**
 * Generates data-derived introductory copy and FAQs for main category browse hubs
 * (`/finder/:city/:category`), strictly using real listing counts, neighborhoods,
 * category-appropriate MAD price units, and top-rated picks.
 */
export function buildCategoryGuideContent(params: {
  cityLabel: string;
  segment: 'sleep' | 'food' | 'shopping' | 'things-to-do';
  lang: AppLanguage;
  places: IntentGuidePlaceSummary[];
}): { intro: string; faqs: FaqItem[] } {
  const { cityLabel, segment, lang, places } = params;
  const count = places.length;

  const areaCounts = new Map<string, number>();
  for (const p of places) {
    const area = String(p.neighborhood || '').trim();
    if (!area || area.toLowerCase() === cityLabel.toLowerCase()) continue;
    areaCounts.set(area, (areaCounts.get(area) || 0) + 1);
  }
  const topAreas = Array.from(areaCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([area]) => area);
  const areaText = topAreas.length > 0 ? topAreas.join(', ') : cityLabel;

  const topNames = [...places]
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 3)
    .map((p) => p.name);
  const topText = topNames.join(', ');

  const prices =
    segment === 'shopping'
      ? []
      : places.map((p) => p.price || 0).filter((p) => Number.isFinite(p) && p > 0);
  const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
  const maxPrice = prices.length > 0 ? Math.max(...prices) : 0;

  const unit =
    segment === 'sleep'
      ? lang === 'fr'
        ? 'MAD / nuit'
        : lang === 'es'
          ? 'MAD / noche'
          : lang === 'de'
            ? 'MAD / Nacht'
            : lang === 'ar'
              ? 'درهم / ليلة'
              : 'MAD / night'
      : segment === 'food'
        ? lang === 'fr'
          ? 'MAD / pers.'
          : lang === 'es'
            ? 'MAD / persona'
            : lang === 'de'
              ? 'MAD / Person'
              : lang === 'ar'
                ? 'درهم / شخص'
                : 'MAD / person'
        : lang === 'ar'
          ? 'درهم'
          : 'MAD';

  const priceSpan =
    minPrice > 0
      ? maxPrice > minPrice
        ? `${minPrice}–${maxPrice} ${unit}`
        : `${minPrice} ${unit}`
      : '';

  if (lang === 'fr') {
    const noun =
      segment === 'food'
        ? 'restaurants et cafés'
        : segment === 'sleep'
          ? 'riads et hôtels'
          : segment === 'things-to-do'
            ? 'activités et expériences'
            : 'boutiques, coopératives et souks';
    return {
      intro:
        `Ce guide rassemble ${count} ${noun} vérifiés à ${cityLabel}, répartis principalement entre ${areaText}.` +
        (priceSpan ? ` Les tarifs observés varient généralement autour de ${priceSpan}.` : '') +
        ` Comparez les quartiers, les points forts réels, les avis et les conseils pratiques avant de choisir.`,
      faqs: [
        {
          question: `Quels sont les meilleurs quartiers pour les ${noun} à ${cityLabel} ?`,
          answer: `Notre sélection vérifiée se concentre surtout autour de ${areaText}, avec des adresses appréciées comme ${topText}.`,
        },
        ...(priceSpan
          ? [
              {
                question: `Combien coûtent les ${noun} à ${cityLabel} ?`,
                answer: `D’après nos ${count} adresses vérifiées à ${cityLabel}, prévoyez en moyenne ${priceSpan} selon la saison et l’adresse.`,
              },
            ]
          : []),
        {
          question: `Quelles sont les adresses les mieux notées à ${cityLabel} ?`,
          answer: `Parmi les lieux les plus plébiscités figurent ${topText}.`,
        },
      ],
    };
  }
  if (lang === 'es') {
    const noun =
      segment === 'food'
        ? 'restaurantes y cafés'
        : segment === 'sleep'
          ? 'riads y hoteles'
          : segment === 'things-to-do'
            ? 'actividades y planes'
            : 'tiendas, cooperativas y zocos';
    return {
      intro:
        `Esta guía reúne ${count} ${noun} verificados en ${cityLabel}, repartidos principalmente en ${areaText}.` +
        (priceSpan ? ` Los precios habituales oscilan entre ${priceSpan}.` : '') +
        ` Compara barrios, ventajas reales, valoraciones y consejos locales antes de reservar o visitar.`,
      faqs: [
        {
          question: `¿Qué zonas de ${cityLabel} son mejores para ${noun}?`,
          answer: `Las opciones mejor valoradas se concentran en ${areaText}, con referentes como ${topText}.`,
        },
        ...(priceSpan
          ? [
              {
                question: `¿Cuánto cuestan los ${noun} en ${cityLabel}?`,
                answer: `Según nuestras ${count} fichas verificadas en ${cityLabel}, los precios suelen situarse entre ${priceSpan}.`,
              },
            ]
          : []),
        {
          question: `¿Cuáles son los lugares mejor valorados en ${cityLabel}?`,
          answer: `Entre los favoritos destacan ${topText}.`,
        },
      ],
    };
  }
  if (lang === 'de') {
    const noun =
      segment === 'food'
        ? 'Restaurants und Cafés'
        : segment === 'sleep'
          ? 'Riads und Hotels'
          : segment === 'things-to-do'
            ? 'Aktivitäten und Erlebnisse'
            : 'Läden, Kooperativen und Souks';
    return {
      intro:
        `Dieser Guide bündelt ${count} geprüfte ${noun} in ${cityLabel}, schwerpunktmäßig in ${areaText}.` +
        (priceSpan ? ` Die Richtpreise liegen meist bei ${priceSpan}.` : '') +
        ` Vergleiche Stadtteile, echte Stärken, Bewertungen und lokale Tipps vor deinem Besuch.`,
      faqs: [
        {
          question: `Welche Viertel in ${cityLabel} sind am besten für ${noun}?`,
          answer: `Die stärkste Auswahl liegt rund um ${areaText}, darunter beliebte Adressen wie ${topText}.`,
        },
        ...(priceSpan
          ? [
              {
                question: `Was kosten ${noun} in ${cityLabel}?`,
                answer: `Auf Basis unserer ${count} geprüften Einträge in ${cityLabel} liegen die Preise typischerweise bei ${priceSpan}.`,
              },
            ]
          : []),
        {
          question: `Welche Orte in ${cityLabel} sind am besten bewertet?`,
          answer: `Zu den Top-Empfehlungen zählen ${topText}.`,
        },
      ],
    };
  }
  if (lang === 'ar') {
    const noun =
      segment === 'food'
        ? 'المطاعم والمقاهي'
        : segment === 'sleep'
          ? 'الرياضات والفنادق'
          : segment === 'things-to-do'
            ? 'الأنشطة والتجارب'
            : 'المتاجر والتعاونيات والأسواق';
    return {
      intro:
        `يجمع هذا الدليل ${count} من ${noun} الموثوقة في ${cityLabel}، موزعة خصوصاً في ${areaText}.` +
        (priceSpan ? ` وتتراوح الأسعار الشائعة عادةً بين ${priceSpan}.` : '') +
        ` قارن الأحياء والمميزات الفعلية والتقييمات والنصائح المحلية قبل الزيارة أو الحجز.`,
      faqs: [
        {
          question: `ما أفضل الأحياء في ${cityLabel} لـ ${noun}؟`,
          answer: `تتركز أبرز الخيارات في ${areaText}، ومن بينها: ${topText}.`,
        },
        ...(priceSpan
          ? [
              {
                question: `كم تبلغ أسعار ${noun} في ${cityLabel}؟`,
                answer: `استناداً إلى ${count} أماكن موثوقة في ${cityLabel}، تتراوح الأسعار عادةً بين ${priceSpan}.`,
              },
            ]
          : []),
        {
          question: `ما أعلى الأماكن تقييماً في ${cityLabel}؟`,
          answer: `من أبرز الأماكن الأعلى تقييماً: ${topText}.`,
        },
      ],
    };
  }

  const noun =
    segment === 'food'
      ? 'restaurants and cafés'
      : segment === 'sleep'
        ? 'riads and hotels'
        : segment === 'things-to-do'
          ? 'things to do and local experiences'
          : 'artisan shops, cooperatives, and souks';
  return {
    intro:
      `Explore ${count} vetted ${noun} across ${cityLabel}, centered around ${areaText}.` +
      (priceSpan ? ` Verified MAD pricing typically spans ${priceSpan} depending on venue and season.` : '') +
      ` Compare neighborhoods, standout features, honest traveler notes, and real local tips below.`,
    faqs: [
      {
        question: `What are the best neighborhoods for ${noun} in ${cityLabel}?`,
        answer: `Our vetted ${cityLabel} picks cluster around ${areaText}, featuring standout places like ${topText}.`,
      },
      ...(priceSpan
        ? [
            {
              question: `How much do ${noun} typically cost in ${cityLabel}?`,
              answer: `Based on ${count} verified listings in ${cityLabel}, typical pricing ranges from ${priceSpan} depending on season and tier.`,
            },
          ]
        : []),
      {
        question: `Which ${noun} in ${cityLabel} are highest rated?`,
        answer: `Top-rated choices include ${topText}, selected for verified quality, neighborhood access, and consistent guest feedback.`,
      },
    ],
  };
}
