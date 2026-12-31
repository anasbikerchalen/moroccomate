import { getEatPriceMetrics } from '../../utils/eatPrice';
import { getStayPriceMad } from '../../engine/stayAdapter';
import { formatDuration } from '../../things-to-do/backend';
import { getShopDomain } from '../../engine/shopTagRules';
import type { AppLanguage } from '../../utils/localeRouting';

export interface FaqEntry {
  question: string;
  answer: string;
}

interface BuildPlaceFaqsParams {
  listing: any;
  category: 'food' | 'sleep' | 'shopping' | 'things-to-do';
  cityLabel: string;
  lang?: AppLanguage;
  ownerAnswer?: string;
}

function cleanName(listing: any): string {
  const raw = String(
    listing?.ui?.name || listing?.name || listing?.title || 'this place'
  );
  return raw.replace(/\s*\(unverified\)\s*$/i, '').trim() || raw;
}

function normalizeCustomFaqs(listing: any): FaqEntry[] {
  const rawList =
    listing?.faqs ||
    listing?.ui?.faqs ||
    listing?.faq ||
    listing?.ui?.faq ||
    [];
  if (!Array.isArray(rawList)) return [];

  const result: FaqEntry[] = [];
  for (const entry of rawList) {
    if (!entry || typeof entry !== 'object') continue;
    const question = String(entry.question || entry.q || '').trim();
    const answer = String(entry.answer || entry.a || '').trim();
    if (question && answer) {
      result.push({ question, answer });
    }
  }
  return result;
}

function mergeUniqueFaqs(custom: FaqEntry[], generated: FaqEntry[], maxItems = 8): FaqEntry[] {
  const seen = new Set<string>();
  const out: FaqEntry[] = [];
  for (const item of [...custom, ...generated]) {
    const key = item.question.toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g, ' ').trim();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(item);
    if (out.length >= maxItems) break;
  }
  return out;
}

function formatPaymentList(methods: unknown): string {
  if (!Array.isArray(methods) || methods.length === 0) return '';
  return methods
    .map((m) => String(m).replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()))
    .join(', ');
}

/**
 * Generates grounded, data-backed FAQ items for any Moroccan Mate place page
 * (food, sleep, shopping, things-to-do). Always prioritizes per-listing custom
 * curated FAQs and fills remaining slots strictly from verified listing fields.
 */
export function buildPlaceFaqs({
  listing,
  category,
  cityLabel,
  lang = 'en',
  ownerAnswer,
}: BuildPlaceFaqsParams): FaqEntry[] {
  if (!listing) return [];

  const name = cleanName(listing);
  const customFaqs = normalizeCustomFaqs(listing);
  const generated: FaqEntry[] = [];

  const neighborhood = listing?.ui?.neighborhood || listing?.neighborhood || listing?.location?.neighborhood;
  const address =
    listing?.ui?.exactAddressAndCoordinates?.address ||
    listing?.ui?.address ||
    listing?.exactAddressAndCoordinates?.address ||
    listing?.address ||
    listing?.location?.address;
  const locPhrase = neighborhood && neighborhood.toLowerCase() !== cityLabel.toLowerCase()
    ? `${neighborhood}, ${cityLabel}`
    : cityLabel;

  if (category === 'food') {
    const metrics = getEatPriceMetrics(listing);
    const openTime = listing?.ui?.openTime || listing?.openTime;
    const closeTime = listing?.ui?.closeTime || listing?.closeTime;
    const seasonalNote = listing?.ui?.seasonalHoursNote || listing?.seasonalHoursNote;
    const bestTime = listing?.ui?.bestTimeToVisit || listing?.bestTimeToVisit;
    const avgWait = listing?.ui?.averageWaitMinutes ?? listing?.averageWaitMinutes;
    const menu = listing?.ui?.menu || listing?.menu;
    const isHalal = listing?.filter?.isHalal ?? listing?.isHalal;
    const halalStatus = listing?.filter?.halalStatus ?? listing?.halalStatus;
    const alcoholPolicy = listing?.filter?.alcoholPolicy ?? listing?.alcoholPolicy;
    const servesAlcohol = listing?.filter?.servesAlcohol ?? listing?.servesAlcohol;
    const isVeg = listing?.filter?.isVegetarianFriendly ?? listing?.isVegetarianFriendly;
    const reservationMethod: string[] = listing?.ui?.reservationMethod || listing?.reservationMethod || [];
    const reservationContact = listing?.ui?.reservationContact || listing?.reservationContact;
    const hasParking = listing?.filter?.hasParking ?? listing?.hasParking;
    const hasDelivery = listing?.filter?.hasDelivery ?? listing?.hasDelivery;
    const payments = formatPaymentList(listing?.filter?.paymentMethods || listing?.paymentMethods);
    const cuisines: string[] = listing?.quiz?.foodStyles || listing?.foodStyles || [];
    const dishes: string[] = listing?.ui?.bestDishes || listing?.bestDishes || [];

    // 1. Pricing
    if (metrics.perPersonRangeText || metrics.menuRangeText) {
      if (lang === 'fr') {
        generated.push({
          question: `Quels sont les prix moyens chez ${name} à ${cityLabel} ?`,
          answer: `${metrics.perPersonRangeText ? `Le budget moyen est d'environ ${metrics.perPersonRangeText} par personne.` : ''}${metrics.menuRangeText ? ` Les plats de la carte vérifiée vont de ${metrics.menuRangeText}.` : ''}${menu?.serviceChargeIncluded ? ' Le service est inclus dans les prix affichés.' : ''}`.trim(),
        });
      } else if (lang === 'es') {
        generated.push({
          question: `¿Cuánto cuesta comer en ${name} en ${cityLabel}?`,
          answer: `${metrics.perPersonRangeText ? `El gasto medio ronda los ${metrics.perPersonRangeText} por persona.` : ''}${metrics.menuRangeText ? ` Los platos de la carta verificada oscilan entre ${metrics.menuRangeText}.` : ''}`.trim(),
        });
      } else if (lang === 'de') {
        generated.push({
          question: `Wie hoch sind die Preise im ${name} in ${cityLabel}?`,
          answer: `${metrics.perPersonRangeText ? `Rechnen Sie typischerweise mit ${metrics.perPersonRangeText} pro Person.` : ''}${metrics.menuRangeText ? ` Die Gerichte auf der geprüften Speisekarte liegen zwischen ${metrics.menuRangeText}.` : ''}`.trim(),
        });
      } else if (lang === 'ar') {
        generated.push({
          question: `ما هي متوسط الأسعار في ${name} في ${cityLabel}؟`,
          answer: `${metrics.perPersonRangeText ? `يتراوح متوسط التكلفة للشخص الواحد بين ${metrics.perPersonRangeText}.` : ''}${metrics.menuRangeText ? ` تتراوح أسعار الأطباق في القائمة الموثقة بين ${metrics.menuRangeText}.` : ''}`.trim(),
        });
      } else {
        const rangeBit = metrics.perPersonRangeText
          ? `Diners typically spend around ${metrics.perPersonRangeText} per person (average ${metrics.avgPersonText}). `
          : '';
        const menuBit = metrics.menuRangeText
          ? `Verified menu items range from ${metrics.menuRangeText}${menu?.serviceChargeIncluded ? ', with service charges included in listed MAD prices' : ''}.`
          : '';
        generated.push({
          question: `What are the average meal prices at ${name} in ${cityLabel}?`,
          answer: `${rangeBit}${menuBit}`.trim(),
        });
      }
    }

    // 2. Opening hours & best time
    if (openTime && closeTime) {
      if (lang === 'fr') {
        generated.push({
          question: `Quels sont les horaires d'ouverture de ${name} ?`,
          answer: `${name} est ouvert de ${openTime} à ${closeTime}.${seasonalNote ? ` ${seasonalNote}.` : ''}${bestTime ? ` Meilleur moment conseillé : ${bestTime}.` : ''}`,
        });
      } else if (lang === 'es') {
        generated.push({
          question: `¿Cuál es el horario de apertura de ${name}?`,
          answer: `${name} abre de ${openTime} a ${closeTime}.${seasonalNote ? ` ${seasonalNote}.` : ''}${bestTime ? ` Mejor hora recomendada: ${bestTime}.` : ''}`,
        });
      } else if (lang === 'de') {
        generated.push({
          question: `Wann hat ${name} geöffnet?`,
          answer: `${name} ist von ${openTime} bis ${closeTime} Uhr geöffnet.${seasonalNote ? ` ${seasonalNote}.` : ''}${bestTime ? ` Beste Besuchszeit: ${bestTime}.` : ''}`,
        });
      } else if (lang === 'ar') {
        generated.push({
          question: `ما هي ساعات عمل ${name}؟`,
          answer: `يفتح ${name} من الساعة ${openTime} حتى ${closeTime}.${seasonalNote ? ` ${seasonalNote}.` : ''}`,
        });
      } else {
        generated.push({
          question: `What are the opening hours of ${name}?`,
          answer: `${name} is open from ${openTime} to ${closeTime}.${seasonalNote ? ` ${seasonalNote}.` : ''}${bestTime ? ` Best time to visit: ${bestTime}.` : ''}`,
        });
      }
    }

    // 3. Halal & beverage policy
    if (typeof isHalal === 'boolean' || alcoholPolicy) {
      const isDry = alcoholPolicy === 'dry' || servesAlcohol === false;
      if (lang === 'fr') {
        generated.push({
          question: `${name} propose-t-il une cuisine halal ou de l'alcool ?`,
          answer: `${isHalal ? `Oui, les viandes et préparations sont ${halalStatus === 'halal-certified' ? 'certifiées 100 % halal' : 'halal'}. ` : ''}${isDry ? "L'établissement est strictement sans alcool (boissons et mocktails sans alcool uniquement)." : 'Des boissons alcoolisées sont disponibles à la carte.'}${isVeg ? ' Des options végétariennes sont également proposées.' : ''}`.trim(),
        });
      } else if (lang === 'es') {
        generated.push({
          question: `¿La comida es halal y sirven alcohol en ${name}?`,
          answer: `${isHalal ? `Sí, los platos son ${halalStatus === 'halal-certified' ? '100% halal certificados' : 'halal'}. ` : ''}${isDry ? 'El restaurante es estrictamente libre de alcohol.' : 'También ofrece carta de bebidas con alcohol.'}${isVeg ? ' Cuenta además con opciones vegetarianas.' : ''}`.trim(),
        });
      } else if (lang === 'de') {
        generated.push({
          question: `Ist das Essen im ${name} halal und wird Alkohol serviert?`,
          answer: `${isHalal ? `Ja, alle Fleischgerichte sind ${halalStatus === 'halal-certified' ? 'zertifiziert 100 % halal' : 'halal'}. ` : ''}${isDry ? 'Es handelt sich um ein strikt alkoholfreies Restaurant.' : 'Alkoholische Getränke sind verfügbar.'}${isVeg ? ' Vegetarische Gerichte stehen ebenfalls auf der Karte.' : ''}`.trim(),
        });
      } else if (lang === 'ar') {
        generated.push({
          question: `هل الطعام حلال في ${name} وهل يقدم الكحول؟`,
          answer: `${isHalal ? `نعم، جميع اللحوم والأطباق ${halalStatus === 'halal-certified' ? 'حلال معتمد 100%' : 'حلال'}. ` : ''}${isDry ? 'المطعم خالٍ تماماً من المشروبات الكحولية ويقدم عصائر وموكتيلات طازجة.' : 'تتوفر مشروبات متنوعة في القائمة.'}`.trim(),
        });
      } else {
        generated.push({
          question: `Is ${name} halal-friendly and does it serve alcohol?`,
          answer: `${isHalal ? `Yes — meat dishes are ${halalStatus === 'halal-certified' ? '100% halal-certified' : 'halal'}. ` : ''}${isDry ? `${name} is a strictly alcohol-free (dry) venue offering non-alcoholic drinks, fresh juices, and mocktails.` : `${name} holds a license and serves alcoholic beverages alongside dining.`}${isVeg ? ' Vegetarian-friendly dishes are also available.' : ''}`.trim(),
        });
      }
    }

    // 4. Reservations & Popular Dishes
    if (reservationMethod.length > 0 || dishes.length > 0) {
      const resBits: string[] = [];
      if (reservationMethod.includes('walk-in') && reservationMethod.length === 1) {
        if (lang === 'fr') resBits.push(`${name} fonctionne principalement sans réservation`);
        else if (lang === 'es') resBits.push(`${name} funciona principalmente sin reserva previa`);
        else if (lang === 'de') resBits.push(`${name} empfängt Gäste überwiegend ohne Vorreservierung`);
        else if (lang === 'ar') resBits.push(`يعمل ${name} أساساً بنظام الحضور المباشر دون حجز مسبق`);
        else resBits.push(`${name} operates primarily on a walk-in basis`);
      } else if (reservationMethod.length > 0) {
        const methodsReadable = reservationMethod
          .map((m) =>
            m === 'whatsapp'
              ? 'WhatsApp'
              : m === 'website'
                ? lang === 'fr'
                  ? 'réservation en ligne'
                  : lang === 'es'
                    ? 'reserva online'
                    : lang === 'de'
                      ? 'Online-Reservierung'
                      : lang === 'ar'
                        ? 'الحجز عبر الإنترنت'
                        : 'online booking'
                : m
          )
          .join(', ');
        if (lang === 'fr') resBits.push(`Les réservations se font via ${methodsReadable}${reservationContact ? ` (${reservationContact})` : ''}`);
        else if (lang === 'es') resBits.push(`Se puede reservar mediante ${methodsReadable}${reservationContact ? ` (${reservationContact})` : ''}`);
        else if (lang === 'de') resBits.push(`Reservierungen sind per ${methodsReadable}${reservationContact ? ` (${reservationContact})` : ''} möglich`);
        else if (lang === 'ar') resBits.push(`يمكن الحجز عبر ${methodsReadable}${reservationContact ? ` (${reservationContact})` : ''}`);
        else resBits.push(`Reservations can be arranged via ${methodsReadable}${reservationContact ? ` (${reservationContact})` : ''}`);
      }
      if (typeof avgWait === 'number' && avgWait > 0) {
        if (lang === 'fr') resBits.push(`le temps d'attente habituel est d'environ ${avgWait} minutes`);
        else if (lang === 'es') resBits.push(`el tiempo de espera habitual es de unos ${avgWait} minutos`);
        else if (lang === 'de') resBits.push(`die übliche Wartezeit beträgt etwa ${avgWait} Minuten`);
        else if (lang === 'ar') resBits.push(`متوسط وقت الانتظار المعتاد نحو ${avgWait} دقيقة`);
        else resBits.push(`typical table/kitchen wait time is around ${avgWait} minutes`);
      }
      if (resBits.length > 0) {
        if (lang === 'fr') {
          generated.push({
            question: `Faut-il réserver une table chez ${name} ?`,
            answer: `${resBits.join(' ; ')}.${bestTime ? ` Il est conseillé d'arriver vers ${bestTime} ou de réserver pour les soirées chargées.` : ''}`,
          });
        } else if (lang === 'es') {
          generated.push({
            question: `¿Es necesario reservar en ${name}?`,
            answer: `${resBits.join('; ')}.${bestTime ? ` Se recomienda llegar sobre ${bestTime} o reservar en fin de semana.` : ''}`,
          });
        } else if (lang === 'de') {
          generated.push({
            question: `Braucht man im ${name} eine Reservierung?`,
            answer: `${resBits.join('; ')}.${bestTime ? ` Empfohlen wird ein Besuch gegen ${bestTime} oder eine Reservierung am Wochenende.` : ''}`,
          });
        } else if (lang === 'ar') {
          generated.push({
            question: `هل أحتاج إلى حجز مسبق في ${name}؟`,
            answer: `${resBits.join('؛ ')}.${bestTime ? ` يُنصح بالوصول نحو ${bestTime} أو الحجز مسبقاً في عطلة نهاية الأسبوع.` : ''}`,
          });
        } else {
          generated.push({
            question: `Do I need a reservation at ${name}?`,
            answer: `${resBits.join('; ')}.${bestTime ? ` Arriving around ${bestTime} or booking ahead for busy weekend evenings is recommended.` : ''}`,
          });
        }
      }
    }

    // 5. Cuisine & signature dishes
    if (cuisines.length > 0 || dishes.length > 0) {
      const cuisineList = cuisines.length > 0 ? cuisines.join(', ') : (lang === 'fr' ? 'marocaine' : lang === 'es' ? 'marroquí' : lang === 'de' ? 'marokkanischer' : lang === 'ar' ? 'المغربي' : 'Moroccan');
      if (lang === 'fr') {
        generated.push({
          question: `Quelle cuisine propose ${name} ?`,
          answer: `${name} propose une cuisine ${cuisineList} à ${locPhrase}.${dishes.length > 0 ? ` Parmi les plats signatures : ${dishes.slice(0, 4).join(', ')}.` : ''}`,
        });
      } else if (lang === 'es') {
        generated.push({
          question: `¿Qué tipo de comida sirve ${name}?`,
          answer: `${name} ofrece cocina ${cuisineList} en ${locPhrase}.${dishes.length > 0 ? ` Entre sus platos destacados figuran ${dishes.slice(0, 4).join(', ')}.` : ''}`,
        });
      } else if (lang === 'de') {
        generated.push({
          question: `Welche Küche bietet ${name}?`,
          answer: `${name} serviert ${cuisineList} Küche in ${locPhrase}.${dishes.length > 0 ? ` Zu den beliebtesten Gerichten zählen ${dishes.slice(0, 4).join(', ')}.` : ''}`,
        });
      } else if (lang === 'ar') {
        generated.push({
          question: `ما نوع المطبخ والأطباق في ${name}؟`,
          answer: `يشتهر ${name} بتقديم مطبخ ${cuisineList} في ${locPhrase}.${dishes.length > 0 ? ` ومن أبرز الأطباق المميزة: ${dishes.slice(0, 4).join('، ')}.` : ''}`,
        });
      } else {
        generated.push({
          question: `What type of food is ${name} known for?`,
          answer: `${name} specializes in ${cuisineList} cuisine in ${locPhrase}.${dishes.length > 0 ? ` Standout signature items include ${dishes.slice(0, 4).join(', ')}.` : ''}`,
        });
      }
    }

    // 6. Location, parking & payment
    if (address || payments || typeof hasParking === 'boolean') {
      const details: string[] = [];
      if (address) {
        details.push(
          lang === 'fr'
            ? `Situé au ${address}`
            : lang === 'es'
              ? `Ubicado en ${address}`
              : lang === 'de'
                ? `Adresse: ${address}`
                : lang === 'ar'
                  ? `العنوان: ${address}`
                  : `Located at ${address}`
        );
      }
      if (typeof hasParking === 'boolean') {
        if (lang === 'fr') details.push(hasParking ? 'un parking est disponible à proximité' : 'stationnement limité dans la rue, accès facile à pied ou en taxi');
        else if (lang === 'es') details.push(hasParking ? 'hay aparcamiento cercano disponible' : 'el aparcamiento en la calle es limitado, conviene llegar a pie o en taxi');
        else if (lang === 'de') details.push(hasParking ? 'Parkplätze sind in der Nähe vorhanden' : 'Straßenparkplätze sind begrenzt, zu Fuß oder per Taxi am einfachsten');
        else if (lang === 'ar') details.push(hasParking ? 'يتوفر موقف سيارات قريب' : 'المواقف محدودة في الشارع ويفضل الوصول مشياً أو بسيارة أجرة');
        else details.push(hasParking ? 'parking is available nearby' : 'street parking is limited so walking or a short taxi ride is easiest');
      }
      if (payments) {
        details.push(
          lang === 'fr'
            ? `moyens de paiement acceptés : ${payments}`
            : lang === 'es'
              ? `métodos de pago aceptados: ${payments}`
              : lang === 'de'
                ? `akzeptierte Zahlungsmittel: ${payments}`
                : lang === 'ar'
                  ? `طرق الدفع المقبولة: ${payments}`
                  : `accepted payment methods include ${payments}`
        );
      }
      if (hasDelivery) {
        details.push(
          lang === 'fr'
            ? 'livraison locale également disponible'
            : lang === 'es'
              ? 'también ofrece entrega local'
              : lang === 'de'
                ? 'lokaler Lieferservice verfügbar'
                : lang === 'ar'
                  ? 'تتوفر خدمة التوصيل المحلي'
                  : 'local delivery is also available'
        );
      }
      if (details.length > 0) {
        generated.push({
          question:
            lang === 'fr'
              ? `Où se trouve ${name} et quels paiements sont acceptés ?`
              : lang === 'es'
                ? `¿Dónde está ${name} y qué métodos de pago acepta?`
                : lang === 'de'
                  ? `Wo liegt ${name} und welche Zahlungsmittel werden akzeptiert?`
                  : lang === 'ar'
                    ? `أين يقع ${name} وما هي طرق الدفع المقبولة؟`
                    : `Where is ${name} located and what payment methods are accepted?`,
          answer: `${details.join('. ')}.`,
        });
      }
    }
  } else if (category === 'sleep') {
    const price = getStayPriceMad(listing);
    const amenities: string[] = Array.isArray(listing?.amenities) ? listing.amenities : [];
    const checkIn = listing?.logistics?.checkIn || listing?.policies?.check_in;
    const checkOut = listing?.logistics?.checkOut || listing?.policies?.check_out;
    const freeCancel = listing?.freeCancellation;

    // Real traveler-intent FAQ #1: Property overview (replaces robotic "Who is the owner of...?")
    if (ownerAnswer) {
      generated.push({
        question:
          lang === 'fr'
            ? `Quel type d’établissement est ${name} ?`
            : lang === 'es'
              ? `¿Qué tipo de alojamiento es ${name}?`
              : lang === 'de'
                ? `Was für eine Unterkunft ist ${name}?`
                : lang === 'ar'
                  ? `ما طبيعة الإقامة في ${name}؟`
                  : `What kind of property is ${name}?`,
        answer: ownerAnswer,
      });
    }

    // Real traveler-intent FAQ: Hidden fees / city tax when present
    if (listing?.hiddenFeesNotice && String(listing.hiddenFeesNotice).trim()) {
      const feesNote = String(listing.hiddenFeesNotice).trim();
      generated.push({
        question:
          lang === 'fr'
            ? `Y a-t-il des frais cachés ou une taxe de séjour à ${name} ?`
            : lang === 'es'
              ? `¿Hay cargos adicionales o tasa turística en ${name}?`
              : lang === 'de'
                ? `Gibt es Zusatzgebühren oder Kurtaxe im ${name}?`
                : lang === 'ar'
                  ? `هل توجد رسوم إضافية أو ضريبة إقامة في ${name}؟`
                  : `Are there extra fees or city tax at ${name}?`,
        answer: feesNote,
      });
    }

    // Real traveler-intent FAQ: Heated pool in winter when pool info exists
    const amenityHaystack = amenities.join(' ').toLowerCase();
    const storyText = String(listing?.customStory || '').toLowerCase();
    const consText = Array.isArray(listing?.cons) ? listing.cons.join(' ').toLowerCase() : '';
    const hasHeatedMention =
      listing?.hasHeatedPool === true ||
      amenityHaystack.includes('heated pool') ||
      /heated pool|piscine chauff/i.test(`${amenityHaystack} ${storyText}`);
    const hasUnheatedMention = /unheated|not heated|cold pool|non chauff/i.test(`${storyText} ${consText}`);
    if (listing?.hasPool && (hasHeatedMention || hasUnheatedMention)) {
      generated.push({
        question:
          lang === 'fr'
            ? `La piscine de ${name} est-elle chauffée en hiver ?`
            : lang === 'es'
              ? `¿La piscina de ${name} está climatizada en invierno?`
              : lang === 'de'
                ? `Ist der Pool im ${name} im Winter beheizt?`
                : lang === 'ar'
                  ? `هل المسبح في ${name} مدفأ في فصل الشتاء؟`
                  : `Is the pool heated in winter at ${name}?`,
        answer: hasUnheatedMention
          ? lang === 'fr'
            ? `Selon les notes vérifiées, la piscine extérieure de ${name} n’est pas chauffée en hiver (déc.–févr.).`
            : lang === 'es'
              ? `Según nuestras notas verificadas, la piscina exterior de ${name} no está climatizada en invierno (dic.–feb.).`
              : lang === 'de'
                ? `Laut unseren geprüften Hinweisen ist der Außenpool im ${name} im Winter (Dez.–Feb.) nicht beheizt.`
                : lang === 'ar'
                  ? `وفقاً لملاحظاتنا الموثقة، فإن المسبح الخارجي في ${name} غير مدفأ خلال الشتاء (ديسمبر–فبراير).`
                  : `According to our notes, the outdoor pool at ${name} is not heated in winter (Dec–Feb).`
          : lang === 'fr'
            ? `Oui, ${name} dispose d’une piscine chauffée — vérifiez les dates exactes de chauffage auprès de l’établissement avant votre séjour.`
            : lang === 'es'
              ? `Sí, ${name} cuenta con piscina climatizada; conviene confirmar las fechas exactas de climatización con el alojamiento.`
              : lang === 'de'
                ? `Ja, ${name} bietet einen beheizten Pool — bitte bestätigen Sie die genauen Heizzeiten direkt bei der Unterkunft.`
                : lang === 'ar'
                  ? `نعم، يوفر ${name} مسبحاً مدفأ — يُنصح بتأكيد مواعيد التدفئة مع الإقامة قبل السفر.`
                  : `Yes, ${name} lists a heated pool — confirm the exact winter heating schedule directly with the property before booking.`,
      });
    }

    // Real traveler-intent FAQ: Noise / vibe fit when data exists
    const crowd = String(listing?.crowdLevel || '').toLowerCase();
    const hasNoiseNote = /nightclub|noisy|loud music|noise until|club noise|street noise/i.test(`${storyText} ${consText}`);
    if (hasNoiseNote || crowd === 'quiet') {
      generated.push({
        question:
          lang === 'fr'
            ? `${name} est-il calme la nuit ou bruyant ?`
            : lang === 'es'
              ? `¿Es tranquilo ${name} por la noche o hay ruido?`
              : lang === 'de'
                ? `Ist es im ${name} nachts ruhig oder eher laut?`
                : lang === 'ar'
                  ? `هل ${name} هادئ ليلاً أم صاخب؟`
                  : `Is ${name} quiet at night or noisy?`,
        answer: hasNoiseNote
          ? lang === 'fr'
            ? `Des avis signalent du bruit en soirée près de ${name}. Si vous avez le sommeil léger, demandez une chambre calme éloignée de la rue ou de la zone festive.`
            : lang === 'es'
              ? `Algunas reseñas señalan ruido nocturno cerca de ${name}. Si tienes el sueño ligero, pide una habitación alejada de la calle o de zonas de ocio.`
              : lang === 'de'
                ? `Einige Hinweise erwähnen Abend- oder Nachtgeräusche rund um ${name}. Bei leichtem Schlaf empfiehlt sich ein Zimmer zur ruhigeren Seite.`
                : lang === 'ar'
                  ? `تشير بعض الملاحظات إلى وجود ضوضاء مسائية بالقرب من ${name}؛ يُنصح بطلب غرفة هادئة بعيدة عن الشارع إن كنت تفضل الهدوء التام.`
                  : `Traveler notes flag evening or nightlife noise around ${name}. Light sleepers should request a room facing away from the street or entertainment areas.`
          : lang === 'fr'
            ? `${name} est classé comme un lieu plutôt calme, adapté aux voyageurs cherchant du repos.`
            : lang === 'es'
              ? `${name} está valorado como un alojamiento tranquilo, ideal para descansar.`
              : lang === 'de'
                ? `${name} ist als ruhige Unterkunft eingestuft und eignet sich gut für erholsame Nächte.`
                : lang === 'ar'
                  ? `يُصنف ${name} كإقامة هادئة مناسبة للراحة والاسترخاء.`
                  : `${name} is categorized as a quiet stay, well suited for guests looking for restful nights.`,
      });
    }

    if (price > 0) {
      generated.push({
        question:
          lang === 'fr'
            ? `Quel est le tarif moyen par nuit à ${name} ?`
            : lang === 'es'
              ? `¿Cuál es la tarifa media por noche en ${name} en ${cityLabel}?`
              : lang === 'de'
                ? `Wie hoch ist der Übernachtungspreis im ${name} in ${cityLabel}?`
                : lang === 'ar'
                  ? `ما هو متوسط سعر الليلة في ${name} في ${cityLabel}؟`
                  : `How much does a stay at ${name} in ${cityLabel} cost per night?`,
        answer:
          lang === 'fr'
            ? `Les tarifs commencent généralement autour de ${price} MAD par nuit selon la saison et la catégorie de chambre.${listing?.hasBreakfast ? ' Le petit-déjeuner est inclus dans la plupart des séjours.' : ''}`
            : lang === 'es'
              ? `Las tarifas suelen partir de unos ${price} MAD por noche según la temporada y el tipo de habitación.${listing?.hasBreakfast ? ' El desayuno está incluido en la mayoría de las estancias.' : ''}`
              : lang === 'de'
                ? `Die Preise beginnen je nach Saison und Zimmerkategorie meist bei etwa ${price} MAD pro Nacht.${listing?.hasBreakfast ? ' Das Frühstück ist bei den meisten Buchungen inklusive.' : ''}`
                : lang === 'ar'
                  ? `تبدأ الأسعار عادةً من حوالي ${price} درهم مغربي لليلة حسب الموسم وفئة الغرفة.${listing?.hasBreakfast ? ' يشمل معظم الإقامات وجبة الإفطار.' : ''}`
                  : `Nightly rates typically start around ${price} MAD per night depending on season, room category, and occupancy.${listing?.hasBreakfast ? ' Breakfast is included with most stays.' : ''}`,
      });
    }

    if (checkIn || checkOut || typeof freeCancel === 'boolean') {
      generated.push({
        question:
          lang === 'fr'
            ? `Quels sont les horaires d'arrivée et conditions d'annulation à ${name} ?`
            : lang === 'es'
              ? `¿Cuáles son los horarios de entrada y políticas en ${name}?`
              : lang === 'de'
                ? `Wie sind die Check-in-Zeiten und Richtlinien im ${name}?`
                : lang === 'ar'
                  ? `ما هي مواعيد تسجيل الدخول وسياسات الإلغاء في ${name}؟`
                  : `What are the check-in times and policies at ${name}?`,
        answer:
          lang === 'fr'
            ? `${checkIn ? `L'enregistrement s'effectue généralement à partir de ${checkIn}` : "Les horaires d'arrivée standards s'appliquent"}${checkOut ? ` et le départ jusqu'à ${checkOut}` : ''}.${typeof freeCancel === 'boolean' ? (freeCancel ? " L'annulation gratuite est proposée sur certains tarifs." : " Vérifiez les conditions d'annulation lors de la réservation.") : ''}`
            : lang === 'es'
              ? `${checkIn ? `El check-in suele ser a partir de las ${checkIn}` : 'Se aplican los horarios habituales de entrada'}${checkOut ? ` y la salida hasta las ${checkOut}` : ''}.${typeof freeCancel === 'boolean' ? (freeCancel ? ' Hay tarifas con cancelación gratuita.' : ' Consulta las condiciones de cancelación al reservar.') : ''}`
              : lang === 'de'
                ? `${checkIn ? `Der Check-in ist in der Regel ab ${checkIn}` : 'Es gelten die regulären Check-in-Zeiten'}${checkOut ? ` und der Check-out bis ${checkOut}` : ''}.${typeof freeCancel === 'boolean' ? (freeCancel ? ' Für ausgewählte Tarife ist eine kostenlose Stornierung verfügbar.' : ' Bitte prüfen Sie die Stornierungsbedingungen bei der Buchung.') : ''}`
                : lang === 'ar'
                  ? `${checkIn ? `يبدأ تسجيل الوصول عادةً من ${checkIn}` : 'تُطبق مواعيد الوصول المعتادة'}${checkOut ? ` وتسجيل المغادرة حتى ${checkOut}` : ''}.${typeof freeCancel === 'boolean' ? (freeCancel ? ' تتوفر خيارات إلغاء مجاني على بعض الأسعار.' : ' يرجى مراجعة شروط الإلغاء عند الحجز.') : ''}`
                  : `${checkIn ? `Check-in is typically from ${checkIn}` : 'Standard Moroccan riad/hotel check-in times apply'}${checkOut ? ` and check-out is until ${checkOut}` : ''}.${typeof freeCancel === 'boolean' ? (freeCancel ? ' Flexible free-cancellation windows are available on select rates.' : ' Check rate conditions at booking for cancellation deadlines.') : ''}`,
      });
    }

    if (amenities.length > 0) {
      generated.push({
        question:
          lang === 'fr'
            ? `Quels équipements sont disponibles à ${name} ?`
            : lang === 'es'
              ? `¿Qué servicios e instalaciones ofrece ${name}?`
              : lang === 'de'
                ? `Welche Ausstattung bietet das ${name}?`
                : lang === 'ar'
                  ? `ما هي المرافق والخدمات المتوفرة في ${name}؟`
                  : `What amenities are available at ${name}?`,
        answer:
          lang === 'fr'
            ? `Les principaux équipements incluent : ${amenities.slice(0, 8).join(', ')}${amenities.length > 8 ? ', et plus encore' : ''}.`
            : lang === 'es'
              ? `Entre sus principales servicios destacan: ${amenities.slice(0, 8).join(', ')}${amenities.length > 8 ? ', y más' : ''}.`
              : lang === 'de'
                ? `Zu den wichtigsten Ausstattungsmerkmalen gehören ${amenities.slice(0, 8).join(', ')}${amenities.length > 8 ? ' und mehr' : ''}.`
                : lang === 'ar'
                  ? `تشمل المرافق الأساسية: ${amenities.slice(0, 8).join('، ')}${amenities.length > 8 ? ' والمزيد' : ''}.`
                  : `Key facilities include ${amenities.slice(0, 8).join(', ')}${amenities.length > 8 ? ', and more' : ''}.`,
      });
    }

    if (address || neighborhood) {
      generated.push({
        question:
          lang === 'fr'
            ? `Où se situe ${name} à ${cityLabel} ?`
            : lang === 'es'
              ? `¿Dónde está ubicado ${name} en ${cityLabel}?`
              : lang === 'de'
                ? `Wo liegt ${name} in ${cityLabel}?`
                : lang === 'ar'
                  ? `أين يقع ${name} في ${cityLabel}؟`
                  : `Where is ${name} located in ${cityLabel}?`,
        answer:
          lang === 'fr'
            ? `${name} est situé ${locPhrase}${address ? ` (${address})` : ''}${listing?.nearMedina ? ', à proximité des souks et ruelles de la médina' : listing?.nearBeach ? ', proche du front de mer atlantique' : ''}.`
            : lang === 'es'
              ? `${name} está ubicado en ${locPhrase}${address ? ` (${address})` : ''}${listing?.nearMedina ? ', con fácil acceso a pie a los zocos y la medina' : listing?.nearBeach ? ', junto al litoral atlántico' : ''}.`
              : lang === 'de'
                ? `${name} befindet sich in ${locPhrase}${address ? ` (${address})` : ''}${listing?.nearMedina ? ', mit kurzem Fußweg zu den Souks und der Medina' : listing?.nearBeach ? ', nahe der Atlantikküste' : ''}.`
                : lang === 'ar'
                  ? `يقع ${name} في ${locPhrase}${address ? ` (${address})` : ''}${listing?.nearMedina ? '، على مسافة قريبة من الأسواق والمدينة العتيقة' : listing?.nearBeach ? '، بالقرب من الواجهة البحرية الأطلسية' : ''}.`
                  : `${name} is situated in ${locPhrase}${address ? ` (${address})` : ''}${listing?.nearMedina ? ', giving convenient walking access to traditional souks and medina alleys' : listing?.nearBeach ? ', near the Atlantic waterfront' : ''}.`,
      });
    }
  } else if (category === 'shopping') {
    const isEssentials = getShopDomain(listing) === 'essentials';
    const pricingModel = listing?.pricingModel;
    const priceLevel = listing?.priceLevel;
    const workshop = Boolean(listing?.workshopVisitable);
    const shipping = listing?.shipping;
    const payments = formatPaymentList(listing?.paymentMethods || listing?.payment?.methods);
    const categories: string[] = Array.isArray(listing?.productCategories)
      ? listing.productCategories.filter(Boolean).map(String)
      : Array.isArray(listing?.productTypes)
        ? listing.productTypes.filter(Boolean).map(String)
        : Array.isArray(listing?.product_categories)
          ? listing.product_categories.map((c: any) => c.title || c.name || c).filter(Boolean).map(String)
          : [];
    const seals: string[] = Array.isArray(listing?.authenticitySeals)
      ? listing.authenticitySeals.map((s: any) => String(s).replace(/[_-]+/g, ' ')).filter(Boolean)
      : [];
    const formatHoursValue = (value: any): string => {
      if (!value) return '';
      if (typeof value === 'string') return value.trim();
      if (Array.isArray(value)) {
        return value
          .map((entry) => {
            if (!entry) return '';
            if (typeof entry === 'string') return entry.trim();
            if (typeof entry === 'object') {
              const day = entry.day ? String(entry.day).trim() : '';
              const hrs = entry.hours ? String(entry.hours).trim() : '';
              if (day && hrs) return `${day}: ${hrs}`;
              return hrs || day || '';
            }
            return '';
          })
          .filter(Boolean)
          .join(', ');
      }
      if (typeof value === 'object') {
        const day = value.day ? String(value.day).trim() : '';
        const hrs = value.hours ? String(value.hours).trim() : '';
        if (day && hrs) return `${day}: ${hrs}`;
        return hrs || day || '';
      }
      return '';
    };
    const openTime = formatHoursValue(listing?.openingHours);
    const fridayHours = formatHoursValue(listing?.fridayHours);
    const ramadanHours = formatHoursValue(listing?.ramadanHours);
    const bestTime = listing?.bestTimeToVisit;
    const landmark = listing?.landmark;
    const distanceText = listing?.distanceText;
    const navSteps: string[] = Array.isArray(listing?.navSteps) ? listing.navSteps.filter(Boolean).map(String) : [];
    const sampleItems = Array.isArray(listing?.whatTheySell)
      ? listing.whatTheySell
          .filter((x: any) => x?.item && (x?.typicalPriceRange || x?.minMad))
          .slice(0, 3)
          .map((x: any) =>
            x.typicalPriceRange
              ? `${x.item} (${x.typicalPriceRange})`
              : `${x.item} (${x.minMad}${x.maxMad ? `–${x.maxMad}` : ''} MAD)`
          )
      : [];

    // 1. Pricing & Haggling / Essentials Pricing
    if (isEssentials) {
      if (lang === 'fr') {
        generated.push({
          question: `Les prix sont-ils fixes chez ${name} à ${cityLabel} ?`,
          answer: `Oui, ${name} pratique des prix fixes et clairement étiquetés${priceLevel ? ` (gamme ${priceLevel})` : ''}, sans marchandage.`,
        });
      } else if (lang === 'es') {
        generated.push({
          question: `¿Los precios son fijos en ${name} en ${cityLabel}?`,
          answer: `Sí, ${name} trabaja con precios fijos y etiquetados${priceLevel ? ` (nivel ${priceLevel})` : ''}, sin regateo.`,
        });
      } else if (lang === 'de') {
        generated.push({
          question: `Gibt es im ${name} in ${cityLabel} Festpreise?`,
          answer: `Ja, bei ${name} gelten klare Festpreise ohne Verhandeln${priceLevel ? ` (Preisklasse: ${priceLevel})` : ''}.`,
        });
      } else if (lang === 'ar') {
        generated.push({
          question: `هل الأسعار ثابتة في ${name} في ${cityLabel}؟`,
          answer: `نعم، يعتمد ${name} أسعارًا ثابتة ومعلنة بوضوح دون مساومة.`,
        });
      } else {
        generated.push({
          question: `Are prices fixed at ${name} in ${cityLabel}?`,
          answer: `Yes — ${name} operates with transparent, clearly marked fixed retail prices${priceLevel ? ` (${priceLevel} tier)` : ''} with zero haggling.`,
        });
      }
    } else {
      const sampleTextEn = sampleItems.length > 0 ? ` Typical items include ${sampleItems.join(', ')}.` : '';
      const sampleTextFr = sampleItems.length > 0 ? ` Exemples constatés : ${sampleItems.join(', ')}.` : '';
      const sampleTextEs = sampleItems.length > 0 ? ` Ejemplos orientativos: ${sampleItems.join(', ')}.` : '';
      const sampleTextDe = sampleItems.length > 0 ? ` Typische Richtwerte: ${sampleItems.join(', ')}.` : '';
      const sampleTextAr = sampleItems.length > 0 ? ` من الأمثلة المتداولة: ${sampleItems.join('، ')}.` : '';

      if (lang === 'fr') {
        generated.push({
          question: `Les prix sont-ils fixes ou négociables chez ${name} à ${cityLabel} ?`,
          answer: `${pricingModel === 'fixed' ? `${name} applique des prix fixes transparents` : pricingModel === 'mixed' ? `${name} affiche des prix fixes sur les petits articles et accepte la négociation sur les pièces maîtresses` : `Une négociation conviviale fait partie de l'expérience chez ${name}`}.${priceLevel ? ` Gamme : ${priceLevel}.` : ''}${sampleTextFr}`,
        });
      } else if (lang === 'es') {
        generated.push({
          question: `¿Los precios son fijos o negociables en ${name} en ${cityLabel}?`,
          answer: `${pricingModel === 'fixed' ? `${name} mantiene precios fijos transparentes` : pricingModel === 'mixed' ? `${name} tiene precios fijos en piezas pequeñas y margen de negociación en piezas mayores` : `La negociación amable es habitual en ${name}`}.${priceLevel ? ` Nivel: ${priceLevel}.` : ''}${sampleTextEs}`,
        });
      } else if (lang === 'de') {
        generated.push({
          question: `Sind die Preise im ${name} in ${cityLabel} fest oder verhandelbar?`,
          answer: `${pricingModel === 'fixed' ? `${name} arbeitet mit transparenten Festpreisen` : pricingModel === 'mixed' ? `${name} hat Festpreise für kleinere Waren und Verhandlungsspielraum bei Sammlerstücken` : `Freundliches Verhandeln ist bei ${name} üblich`}.${priceLevel ? ` Preisniveau: ${priceLevel}.` : ''}${sampleTextDe}`,
        });
      } else if (lang === 'ar') {
        generated.push({
          question: `هل الأسعار ثابتة أم قابلة للمساومة في ${name} في ${cityLabel}؟`,
          answer: `${pricingModel === 'fixed' ? `يعتمد ${name} أسعارًا ثابتة وواضحة` : pricingModel === 'mixed' ? `تتوفر أسعار ثابتة للقطع الصغيرة مع إمكانية التفاوض على القطع الكبيرة` : `تُعد المساومة الودية جزءًا من التسوق في ${name}`}.${sampleTextAr}`,
        });
      } else {
        generated.push({
          question: `Are prices fixed or negotiable at ${name} in ${cityLabel}?`,
          answer: `${pricingModel === 'fixed' ? `${name} uses transparent fixed pricing` : pricingModel === 'mixed' ? `${name} has fixed tags on smaller goods and negotiable pricing on heirloom pieces` : `Traditional friendly negotiation is customary at ${name}`}.${priceLevel ? ` Price tier: ${priceLevel}.` : ''}${sampleTextEn}`,
        });
      }
    }

    // 2. Products & Workshop / Authenticity
    if (categories.length > 0 || seals.length > 0 || workshop) {
      const catList = categories.slice(0, 6).join(', ');
      const sealList = !isEssentials && seals.length > 0 ? seals.join(', ') : '';
      if (lang === 'fr') {
        generated.push({
          question: isEssentials
            ? `Que peut-on acheter chez ${name} ?`
            : `Quels produits et artisanats trouve-t-on chez ${name} ?`,
          answer: `${catList ? `${name} est spécialisé dans : ${catList}.` : `${name} propose une sélection vérifiée à ${locPhrase}.`}${workshop ? ' Vous pouvez également observer les artisans à l’œuvre sur place.' : ''}${sealList ? ` Labels d’authenticité : ${sealList}.` : ''}`,
        });
      } else if (lang === 'es') {
        generated.push({
          question: isEssentials
            ? `¿Qué productos ofrece ${name}?`
            : `¿Qué artesanías y productos puedes comprar en ${name}?`,
          answer: `${catList ? `${name} se especializa en ${catList}.` : `${name} ofrece una selección verificada en ${locPhrase}.`}${workshop ? ' También es posible ver trabajar a los artesanos en el taller.' : ''}${sealList ? ` Sellos de autenticidad: ${sealList}.` : ''}`,
        });
      } else if (lang === 'de') {
        generated.push({
          question: isEssentials
            ? `Was kann man im ${name} einkaufen?`
            : `Welche Handwerkskunst und Produkte bietet ${name}?`,
          answer: `${catList ? `${name} ist spezialisiert auf ${catList}.` : `${name} bietet eine geprüfte Auswahl in ${locPhrase}.`}${workshop ? ' Besucher können zudem Handwerkern direkt in der Werkstatt zusehen.' : ''}${sealList ? ` Echtheitsnachweise: ${sealList}.` : ''}`,
        });
      } else if (lang === 'ar') {
        generated.push({
          question: isEssentials ? `ما المنتجات المتوفرة في ${name}؟` : `ما الحرف والمنتجات المتوفرة في ${name}؟`,
          answer: `${catList ? `يتخصص ${name} في: ${catList}.` : `يوفر ${name} خيارات موثوقة في ${locPhrase}.`}${workshop ? ' يمكن للزوار أيضًا مشاهدة الحرفيين أثناء العمل.' : ''}${sealList ? ` شهادات الأصالة: ${sealList}.` : ''}`,
        });
      } else {
        generated.push({
          question: isEssentials
            ? `What essentials and supplies does ${name} stock?`
            : `What crafts and products can you buy at ${name}?`,
          answer: `${catList ? `${name} specializes in ${catList}.` : `${name} offers a curated selection in ${locPhrase}.`}${workshop ? ' Visitors can also observe artisans at work in the workshop.' : ''}${sealList ? ` Verified authenticity: ${sealList}.` : ''}`,
        });
      }
    }

    // 3. Payment Methods & Shipping
    if (shipping || payments) {
      const shipEn = shipping?.available
        ? shipping.international
          ? 'Worldwide courier shipping is available for bulky pieces like rugs or ceramics.'
          : shipping.onRequest
            ? 'Shipping can be arranged on request for larger items.'
            : 'Domestic delivery is available.'
        : isEssentials
          ? 'In-store pickup applies for everyday purchases.'
          : 'Ask in-store regarding courier arrangements for large items.';
      if (lang === 'fr') {
        generated.push({
          question: `Quels paiements sont acceptés chez ${name}${!isEssentials ? ' et livre-t-il à l’international' : ''} ?`,
          answer: `${payments ? `Moyens de paiement acceptés : ${payments}. ` : ''}${shipping?.available ? (shipping.international ? 'L’expédition internationale est proposée pour les tapis ou céramiques volumineux.' : 'Livraison locale disponible.') : 'Demandez sur place pour l’expédition d’articles volumineux.'}`.trim(),
        });
      } else if (lang === 'es') {
        generated.push({
          question: `¿Qué métodos de pago acepta ${name}${!isEssentials ? ' y ofrece envío internacional' : ''}?`,
          answer: `${payments ? `Pagos aceptados: ${payments}. ` : ''}${shipping?.available ? (shipping.international ? 'Ofrece envíos internacionales para alfombras o cerámica.' : 'Cuenta con entrega nacional.') : 'Consulta en tienda si necesitas envío de piezas grandes.'}`.trim(),
        });
      } else if (lang === 'de') {
        generated.push({
          question: `Welche Zahlungsarten akzeptiert ${name}${!isEssentials ? ' und gibt es weltweiten Versand' : ''}?`,
          answer: `${payments ? `Akzeptierte Zahlungsmittel: ${payments}. ` : ''}${shipping?.available ? (shipping.international ? 'Internationaler Versand wird für Teppiche oder Keramik angeboten.' : 'Inlandsversand ist verfügbar.') : 'Für große Stücke direkt im Laden nach Versandoptionen fragen.'}`.trim(),
        });
      } else if (lang === 'ar') {
        generated.push({
          question: `ما طرق الدفع المقبولة في ${name}${!isEssentials ? ' وهل يتوفر الشحن الدولي' : ''}؟`,
          answer: `${payments ? `طرق الدفع المقبولة: ${payments}. ` : ''}${shipping?.available ? (shipping.international ? 'يتوفر شحن دولي للقطع الكبيرة مثل الزرابي والخزف.' : 'يتوفر توصيل محلي.') : 'استفسر داخل المتجر عن خيارات الشحن.'}`.trim(),
        });
      } else {
        generated.push({
          question: isEssentials
            ? `What payment methods are accepted at ${name}?`
            : `Does ${name} accept cards or offer international shipping?`,
          answer: `${payments ? `Accepted payments: ${payments}. ` : ''}${!isEssentials ? shipEn : ''}`.trim(),
        });
      }
    }

    // 4. Hours, Friday / Ramadan & Location / Medina Wayfinding
    if (openTime || address || bestTime || landmark || navSteps.length > 0) {
      const hasWayfinder = Boolean(landmark || distanceText || navSteps.length > 0);
      if (openTime || bestTime || fridayHours || ramadanHours) {
        if (lang === 'fr') {
          generated.push({
            question: `Quels sont les horaires d’ouverture et le meilleur moment pour visiter ${name} ?`,
            answer: `${openTime ? `Horaires habituels : ${openTime}. ` : ''}${fridayHours ? `Vendredi : ${fridayHours}. ` : ''}${ramadanHours ? `Ramadan : ${ramadanHours}. ` : ''}${bestTime ? `Meilleur créneau conseillé : ${bestTime}.` : ''}`.trim(),
          });
        } else if (lang === 'es') {
          generated.push({
            question: `¿Cuál es el horario y mejor momento para visitar ${name}?`,
            answer: `${openTime ? `Horario habitual: ${openTime}. ` : ''}${fridayHours ? `Viernes: ${fridayHours}. ` : ''}${ramadanHours ? `Ramadán: ${ramadanHours}. ` : ''}${bestTime ? `Mejor hora recomendada: ${bestTime}.` : ''}`.trim(),
          });
        } else if (lang === 'de') {
          generated.push({
            question: `Wann hat ${name} geöffnet und wann lohnt sich der Besuch am meisten?`,
            answer: `${openTime ? `Übliche Öffnungszeiten: ${openTime}. ` : ''}${fridayHours ? `Freitags: ${fridayHours}. ` : ''}${ramadanHours ? `Ramadan: ${ramadanHours}. ` : ''}${bestTime ? `Beste Besuchszeit: ${bestTime}.` : ''}`.trim(),
          });
        } else if (lang === 'ar') {
          generated.push({
            question: `ما ساعات عمل ${name} وأفضل وقت للزيارة؟`,
            answer: `${openTime ? `ساعات العمل المعتادة: ${openTime}. ` : ''}${fridayHours ? `الجمعة: ${fridayHours}. ` : ''}${ramadanHours ? `رمضان: ${ramadanHours}. ` : ''}${bestTime ? `أفضل وقت للزيارة: ${bestTime}.` : ''}`.trim(),
          });
        } else {
          generated.push({
            question: `What are the opening hours and best time to visit ${name}?`,
            answer: `${openTime ? `Standard hours: ${openTime}. ` : ''}${fridayHours ? `Friday hours: ${fridayHours}. ` : ''}${ramadanHours ? `Ramadan hours: ${ramadanHours}. ` : ''}${bestTime ? `Best time to visit: ${bestTime}.` : ''}`.trim(),
          });
        }
      }

      if (hasWayfinder || address) {
        const navPreview = navSteps.slice(0, 2).join(' → ');
        if (lang === 'fr') {
          generated.push({
            question: `Comment trouver facilement ${name} à ${cityLabel} ?`,
            answer: `${name} se situe ${locPhrase}${address ? ` (${address})` : ''}.${landmark ? ` Point de repère : ${landmark}.` : ''}${distanceText ? ` ${distanceText}.` : ''}${navPreview ? ` Repères d’accès : ${navPreview}.` : ''}`.trim(),
          });
        } else if (lang === 'es') {
          generated.push({
            question: `¿Cómo llegar fácilmente a ${name} en ${cityLabel}?`,
            answer: `${name} está ubicado en ${locPhrase}${address ? ` (${address})` : ''}.${landmark ? ` Referencia cercana: ${landmark}.` : ''}${distanceText ? ` ${distanceText}.` : ''}${navPreview ? ` Indicaciones: ${navPreview}.` : ''}`.trim(),
          });
        } else if (lang === 'de') {
          generated.push({
            question: `Wie findet man ${name} in ${cityLabel} am besten?`,
            answer: `${name} liegt in ${locPhrase}${address ? ` (${address})` : ''}.${landmark ? ` Orientierungspunkt: ${landmark}.` : ''}${distanceText ? ` ${distanceText}.` : ''}${navPreview ? ` Wegbeschreibung: ${navPreview}.` : ''}`.trim(),
          });
        } else if (lang === 'ar') {
          generated.push({
            question: `كيف تصل إلى ${name} بسهولة في ${cityLabel}؟`,
            answer: `يقع ${name} في ${locPhrase}${address ? ` (${address})` : ''}.${landmark ? ` أقرب معلم: ${landmark}.` : ''}${distanceText ? ` ${distanceText}.` : ''}`.trim(),
          });
        } else {
          generated.push({
            question: `Where is ${name} located and how do you find it in ${cityLabel}?`,
            answer: `${name} is located in ${locPhrase}${address ? ` at ${address}` : ''}.${landmark ? ` Nearest landmark: ${landmark}.` : ''}${distanceText ? ` ${distanceText}.` : ''}${navPreview ? ` Directions: ${navPreview}.` : ''}`.trim(),
          });
        }
      }
    }
  } else if (category === 'things-to-do') {
    const price = Number(listing?.pricing?.price ?? listing?.price ?? 0);
    const pricingType = listing?.pricing?.pricing_type;
    const durationMin = Number(listing?.duration_minutes ?? listing?.durationMinutes ?? 0);
    const durationText = durationMin > 0 ? formatDuration(durationMin) : '';
    const scheduleText = listing?.schedule_text;
    const included: string[] = Array.isArray(listing?.included_items)
      ? listing.included_items.map((x: any) => (typeof x === 'string' ? x : x.title || x.name || '')).filter(Boolean)
      : [];
    const reqs: string[] = Array.isArray(listing?.requirements)
      ? listing.requirements.map((x: any) => (typeof x === 'string' ? x : x.item || x.name || '')).filter(Boolean)
      : [];
    const langs: string[] = Array.isArray(listing?.languages)
      ? listing.languages
          .map((x: any) => (typeof x === 'string' ? x : x?.name || x?.label || x?.language || ''))
          .map((s: string) => String(s).trim())
          .filter(Boolean)
      : [];

    generated.push({
      question: `How much does ${name} in ${cityLabel} cost and how long does it take?`,
      answer: `${price > 0 ? `Standard price is around ${price} MAD${listing?.pricing?.unit ? ` (${listing.pricing.unit})` : ''}.` : pricingType === 'free' ? `${name} is free to enter or explore.` : 'Pricing varies by group size or season.'}${durationText ? ` Plan for roughly ${durationText}.` : ''}${scheduleText ? ` Typical schedule: ${scheduleText}.` : ''}`,
    });

    if (included.length > 0) {
      generated.push({
        question: `What is included in ${name}?`,
        answer: `Included highlights: ${included.slice(0, 6).join(', ')}.`,
      });
    }

    if (reqs.length > 0 || langs.length > 0 || listing?.booking) {
      generated.push({
        question: `Do I need to book ahead or prepare anything before visiting ${name}?`,
        answer: `${listing?.booking?.reservation_required || listing?.booking?.booking_required ? 'Advance booking is recommended. ' : ''}${langs.length > 0 ? `Languages offered: ${langs.join(', ')}. ` : ''}${reqs.length > 0 ? `What to know/bring: ${reqs.slice(0, 4).join(', ')}.` : ''}`.trim(),
      });
    }

    if (address || neighborhood) {
      generated.push({
        question: `Where is the meeting point or entrance for ${name}?`,
        answer: `${name} is located in ${locPhrase}${address ? ` at ${address}` : ''}${listing?.meeting_point?.details ? ` — ${listing.meeting_point.details}` : ''}.`,
      });
    }
  }

  return mergeUniqueFaqs(customFaqs, generated, 8);
}
