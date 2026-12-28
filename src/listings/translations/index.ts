import {
  NON_DEFAULT_LANGS,
  type AppLanguage,
} from '../../utils/localeRouting';
import type {
  CityCategoryLangTranslations,
  ListingLocaleOverride,
  ListingTranslationRecord,
  NonDefaultListingLang,
  TranslatableMenuItemOverride,
  TranslatableMenuSectionOverride,
  TranslatableWorryOverride,
} from './types';

import { agadirEatFr } from './eat/agadir.eat.fr';
import { agadirEatEs } from './eat/agadir.eat.es';
import { agadirEatDe } from './eat/agadir.eat.de';
import { agadirEatAr } from './eat/agadir.eat.ar';

import { agadirSleepFr } from './sleep/agadir.sleep.fr';
import { agadirSleepEs } from './sleep/agadir.sleep.es';
import { agadirSleepDe } from './sleep/agadir.sleep.de';
import { agadirSleepAr } from './sleep/agadir.sleep.ar';

import { marrakechSleepFr } from './sleep/marrakech.sleep.fr';
import { marrakechSleepEs } from './sleep/marrakech.sleep.es';
import { marrakechSleepDe } from './sleep/marrakech.sleep.de';
import { marrakechSleepAr } from './sleep/marrakech.sleep.ar';

import { casablancaSleepFr } from './sleep/casablanca.sleep.fr';
import { casablancaSleepEs } from './sleep/casablanca.sleep.es';
import { casablancaSleepDe } from './sleep/casablanca.sleep.de';
import { casablancaSleepAr } from './sleep/casablanca.sleep.ar';

import { chefchaouenSleepFr } from './sleep/chefchaouen.sleep.fr';
import { chefchaouenSleepEs } from './sleep/chefchaouen.sleep.es';
import { chefchaouenSleepDe } from './sleep/chefchaouen.sleep.de';
import { chefchaouenSleepAr } from './sleep/chefchaouen.sleep.ar';

import { fesSleepFr } from './sleep/fes.sleep.fr';
import { fesSleepEs } from './sleep/fes.sleep.es';
import { fesSleepDe } from './sleep/fes.sleep.de';
import { fesSleepAr } from './sleep/fes.sleep.ar';

import { tangierSleepFr } from './sleep/tangier.sleep.fr';
import { tangierSleepEs } from './sleep/tangier.sleep.es';
import { tangierSleepDe } from './sleep/tangier.sleep.de';
import { tangierSleepAr } from './sleep/tangier.sleep.ar';

export type {
  NonDefaultListingLang,
  TranslatableWorryOverride,
  TranslatableFaqOverride,
  TranslatableEditorialPart,
  ListingLocaleOverride,
  CityCategoryLangTranslations,
  ListingTranslationRecord,
} from './types';

/**
 * Central sidecar translation registry keyed by listing `id`.
 * Raw English data files under `src/listings/{eat,sleep,shop,things}` stay untouched.
 * Add each completed city-category batch here via `registerCityCategory(...)`.
 */
export const LISTING_TRANSLATIONS: Record<string, ListingTranslationRecord> = {};

function registerCityCategory(
  batch: Partial<Record<NonDefaultListingLang, CityCategoryLangTranslations>>
) {
  for (const lang of NON_DEFAULT_LANGS) {
    const langMap = batch[lang];
    if (!langMap) continue;
    for (const [listingId, override] of Object.entries(langMap)) {
      if (!LISTING_TRANSLATIONS[listingId]) {
        LISTING_TRANSLATIONS[listingId] = {};
      }
      LISTING_TRANSLATIONS[listingId][lang] = override;
    }
  }
}

// Completed batches:
registerCityCategory({
  fr: agadirEatFr,
  es: agadirEatEs,
  de: agadirEatDe,
  ar: agadirEatAr,
});

registerCityCategory({
  fr: agadirSleepFr,
  es: agadirSleepEs,
  de: agadirSleepDe,
  ar: agadirSleepAr,
});

registerCityCategory({
  fr: marrakechSleepFr,
  es: marrakechSleepEs,
  de: marrakechSleepDe,
  ar: marrakechSleepAr,
});

registerCityCategory({
  fr: casablancaSleepFr,
  es: casablancaSleepEs,
  de: casablancaSleepDe,
  ar: casablancaSleepAr,
});

registerCityCategory({
  fr: chefchaouenSleepFr,
  es: chefchaouenSleepEs,
  de: chefchaouenSleepDe,
  ar: chefchaouenSleepAr,
});

registerCityCategory({
  fr: fesSleepFr,
  es: fesSleepEs,
  de: fesSleepDe,
  ar: fesSleepAr,
});

registerCityCategory({
  fr: tangierSleepFr,
  es: tangierSleepEs,
  de: tangierSleepDe,
  ar: tangierSleepAr,
});

function hasSubstantiveCopy(override: ListingLocaleOverride | undefined): boolean {
  if (!override) return false;
  return Boolean(
    override.description ||
      override.short_description ||
      override.tip ||
      override.customStory ||
      (override.pros && override.pros.length > 0) ||
      (override.editorialGuide && override.editorialGuide.length > 0)
  );
}

/**
 * True only when all 4 non-English locales (`fr`, `es`, `de`, `ar`) have
 * curated translations for this listing. Used to gate `hreflang` alternates,
 * sitemap URLs, and static prerendered HTML cleanly without duplicate-content issues.
 */
export function hasListingTranslations(listingId?: string | null): boolean {
  if (!listingId) return false;
  const record = LISTING_TRANSLATIONS[String(listingId)];
  if (!record) return false;
  return NON_DEFAULT_LANGS.every((lang) => hasSubstantiveCopy(record[lang]));
}

function normalizeWorryId(rawId: unknown): string {
  return String(rawId || '')
    .toLowerCase()
    .replace(/^(eat|food|sleep|stay|shop|things)[-_]/, '');
}

function mergeWorries(
  originalWorries: any,
  translatedWorries?: TranslatableWorryOverride[]
): any {
  if (!originalWorries || !Array.isArray(translatedWorries) || translatedWorries.length === 0) {
    return originalWorries;
  }

  const lookup = new Map<string, TranslatableWorryOverride>();
  for (const tw of translatedWorries) {
    if (!tw?.id) continue;
    lookup.set(String(tw.id).toLowerCase(), tw);
    lookup.set(normalizeWorryId(tw.id), tw);
  }

  const applyOne = (w: any, fallbackId?: string) => {
    if (!w || typeof w !== 'object') return w;
    const rawKey = String(w.id || fallbackId || '').toLowerCase();
    const match = lookup.get(rawKey) || lookup.get(normalizeWorryId(rawKey));
    if (!match) return w;
    return {
      ...w,
      ...(match.title ? { title: match.title } : {}),
      ...(match.tag ? { tag: match.tag } : {}),
      ...(match.description ? { description: match.description } : {}),
    };
  };

  if (Array.isArray(originalWorries)) {
    return originalWorries.map((w) => applyOne(w));
  }

  if (typeof originalWorries === 'object') {
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(originalWorries)) {
      out[k] = applyOne(v, k);
    }
    return out;
  }

  return originalWorries;
}

function mergeMenuOverride(
  originalMenu: any,
  menuOverride: ListingLocaleOverride['menu'],
  lang: AppLanguage
): any {
  if (!originalMenu || !menuOverride) return originalMenu;
  const secOverrideMap = new Map<string, TranslatableMenuSectionOverride>();
  if (Array.isArray(menuOverride.sections)) {
    for (const sec of menuOverride.sections) {
      if (sec?.id) secOverrideMap.set(sec.id, sec);
    }
  }

  const nextSections = Array.isArray(originalMenu.sections)
    ? originalMenu.sections.map((sec: any, idx: number) => {
        const secOv =
          (sec?.id ? secOverrideMap.get(sec.id) : undefined) ||
          menuOverride.sections?.[idx];
        if (!secOv) return sec;

        const itemOverrideMap = new Map<string, TranslatableMenuItemOverride>();
        if (Array.isArray(secOv.items)) {
          for (const it of secOv.items) {
            if (it?.id) itemOverrideMap.set(it.id, it);
          }
        }

        const nextItems = Array.isArray(sec.items)
          ? sec.items.map((item: any, itemIdx: number) => {
              const itOv =
                (item?.id ? itemOverrideMap.get(item.id) : undefined) ||
                secOv.items?.[itemIdx];
              if (!itOv) return item;
              return {
                ...item,
                ...(itOv.name ? { name: itOv.name } : {}),
                ...(itOv.description ? { description: itOv.description } : {}),
                ...(itOv.portionNotes ? { portionNotes: itOv.portionNotes } : {}),
                _localizedLang: lang,
              };
            })
          : sec.items;

        return {
          ...sec,
          ...(secOv.title ? { title: secOv.title } : {}),
          ...(secOv.description ? { description: secOv.description } : {}),
          ...(nextItems !== sec.items ? { items: nextItems } : {}),
          _localizedLang: lang,
        };
      })
    : originalMenu.sections;

  return {
    ...originalMenu,
    ...(menuOverride.lastUpdated ? { lastUpdated: menuOverride.lastUpdated } : {}),
    ...(nextSections !== originalMenu.sections ? { sections: nextSections } : {}),
    _localizedLang: lang,
  };
}

/**
 * Overlays translated prose fields onto a cloned listing object while
 * leaving English or untranslated listings untouched. Preserves non-text
 * metadata (tone, tagColor, icons, coordinates, images, pricing, ratings).
 */
export function localizeListing<T extends Record<string, any>>(
  listing: T,
  lang: AppLanguage
): T {
  if (!listing || lang === 'en') return listing;
  const override = LISTING_TRANSLATIONS[String(listing.id || '')]?.[lang];
  if (!override) return listing;

  const topOverlay: Record<string, any> = {};
  if (override.description) topOverlay.description = override.description;
  if (override.short_description) topOverlay.short_description = override.short_description;
  if (override.tip) topOverlay.tip = override.tip;
  if (override.pros) topOverlay.pros = override.pros;
  if (override.cons) topOverlay.cons = override.cons;
  if (override.bestTimeToVisit) topOverlay.bestTimeToVisit = override.bestTimeToVisit;
  if (override.seasonalHoursNote) topOverlay.seasonalHoursNote = override.seasonalHoursNote;
  if (override.customStory) topOverlay.customStory = override.customStory;
  if (override.branchNote) topOverlay.branchNote = override.branchNote;
  if (override.quickFacts) topOverlay.quickFacts = override.quickFacts;
  if (override.editorialGuide) topOverlay.editorialGuide = override.editorialGuide;
  if (override.knowBeforeYouGo) topOverlay.knowBeforeYouGo = override.knowBeforeYouGo;
  if (override.faqs) {
    topOverlay.faqs = override.faqs;
    if (listing.faq !== undefined) topOverlay.faq = override.faqs;
  }
  if (override.highlights) topOverlay.highlights = override.highlights;
  if (override.goodToKnow) topOverlay.goodToKnow = override.goodToKnow;
  if (override.includedItems) topOverlay.includedItems = override.includedItems;
  if (override.requirements) topOverlay.requirements = override.requirements;
  if (override.houseRules) topOverlay.houseRules = override.houseRules;
  if (override.ownerAnswer) topOverlay.ownerAnswer = override.ownerAnswer;

  // Stay-specific top-level fields
  if (override.locationSummary) topOverlay.locationSummary = override.locationSummary;
  if (override.neighborhoodOverview) topOverlay.neighborhoodOverview = override.neighborhoodOverview;
  if (override.hiddenFeesNotice) topOverlay.hiddenFeesNotice = override.hiddenFeesNotice;
  if (override.availabilityText) topOverlay.availabilityText = override.availabilityText;
  if (override.cancellationPolicy) topOverlay.cancellationPolicy = override.cancellationPolicy;
  if (override.childPolicy) topOverlay.childPolicy = override.childPolicy;
  if (override.foodStyles) topOverlay.foodStyles = override.foodStyles;
  if (override.bestDishes) topOverlay.bestDishes = override.bestDishes;

  if (override.logistics && listing.logistics && typeof listing.logistics === 'object') {
    topOverlay.logistics = {
      ...listing.logistics,
      ...(override.logistics.checkIn ? { checkIn: override.logistics.checkIn } : {}),
      ...(override.logistics.checkOut ? { checkOut: override.logistics.checkOut } : {}),
      ...(override.logistics.luggageStorage ? { luggageStorage: override.logistics.luggageStorage } : {}),
      ...(override.logistics.parking ? { parking: override.logistics.parking } : {}),
      ...(override.logistics.airportTransfer ? { airportTransfer: override.logistics.airportTransfer } : {}),
    };
  }

  if (Array.isArray(override.roomTypes) && Array.isArray(listing.roomTypes)) {
    topOverlay.roomTypes = listing.roomTypes.map((room: any, idx: number) => {
      const ov = override.roomTypes?.[idx];
      if (!ov) return room;
      return {
        ...room,
        ...(ov.name ? { name: ov.name } : {}),
        ...(ov.view ? { view: ov.view } : {}),
        ...(ov.beds ? { beds: ov.beds } : {}),
        ...(ov.urgentText ? { urgentText: ov.urgentText } : {}),
      };
    });
  }

  if (Array.isArray(override.neighborhoodDistances) && Array.isArray(listing.neighborhoodDistances)) {
    topOverlay.neighborhoodDistances = listing.neighborhoodDistances.map((dist: any, idx: number) => {
      const ov = override.neighborhoodDistances?.[idx];
      if (!ov) return dist;
      return {
        ...dist,
        ...(ov.label ? { label: ov.label } : {}),
        ...(ov.distance ? { distance: ov.distance } : {}),
        ...(ov.time ? { time: ov.time } : {}),
      };
    });
  }

  if (override.reviewHighlights && listing.reviewHighlights && typeof listing.reviewHighlights === 'object') {
    topOverlay.reviewHighlights = {
      ...listing.reviewHighlights,
      ...override.reviewHighlights,
    };
  }

  if (override.menu && listing.menu) {
    topOverlay.menu = mergeMenuOverride(listing.menu, override.menu, lang);
  }

  // Shop-specific top-level fields
  if (override.productCategories) topOverlay.productCategories = override.productCategories;
  if (override.navSteps) topOverlay.navSteps = override.navSteps;
  if (override.landmark) topOverlay.landmark = override.landmark;
  if (override.distanceText) topOverlay.distanceText = override.distanceText;
  if (override.returnPolicy) topOverlay.returnPolicy = override.returnPolicy;
  if (override.atmosphere) topOverlay.atmosphere = override.atmosphere;
  if (override.history) topOverlay.history = override.history;
  if (override.ownerBio) topOverlay.ownerBio = override.ownerBio;
  if (override.fridayHours) topOverlay.fridayHours = override.fridayHours;
  if (override.ramadanHours) topOverlay.ramadanHours = override.ramadanHours;
  if (override.reviewSummary) topOverlay.reviewSummary = override.reviewSummary;
  if (override.shippingDetails && listing.shipping && typeof listing.shipping === 'object') {
    topOverlay.shipping = { ...listing.shipping, details: override.shippingDetails };
  }
  if (override.haggleNote && listing.haggleGuide && typeof listing.haggleGuide === 'object') {
    topOverlay.haggleGuide = { ...listing.haggleGuide, note: override.haggleNote };
  }
  if (Array.isArray(override.whatTheySell) && Array.isArray(listing.whatTheySell)) {
    topOverlay.whatTheySell = listing.whatTheySell.map((entry: any, idx: number) => {
      const ov = override.whatTheySell?.[idx];
      if (!ov) return entry;
      return {
        ...entry,
        ...(ov.item ? { item: ov.item } : {}),
        ...(ov.range ? { range: ov.range } : {}),
        ...(ov.priceEstimate ? { priceEstimate: ov.priceEstimate } : {}),
        ...(ov.unit ? { unit: ov.unit } : {}),
      };
    });
  }

  const nextTopWorries = listing.worries
    ? mergeWorries(listing.worries, override.worries)
    : undefined;

  let nextUi = listing.ui;
  if (listing.ui && typeof listing.ui === 'object') {
    const uiOverlay: Record<string, any> = {};
    if (override.description) uiOverlay.description = override.description;
    if (override.short_description) uiOverlay.short_description = override.short_description;
    if (override.tip) uiOverlay.tip = override.tip;
    if (override.bestTimeToVisit) uiOverlay.bestTimeToVisit = override.bestTimeToVisit;
    if (override.seasonalHoursNote) uiOverlay.seasonalHoursNote = override.seasonalHoursNote;
    if (override.customStory) uiOverlay.customStory = override.customStory;
    if (override.branchNote) uiOverlay.branchNote = override.branchNote;
    if (override.quickFacts) uiOverlay.quickFacts = override.quickFacts;
    if (override.editorialGuide) uiOverlay.editorialGuide = override.editorialGuide;
    if (override.knowBeforeYouGo) uiOverlay.knowBeforeYouGo = override.knowBeforeYouGo;
    if (override.bestDishes) uiOverlay.bestDishes = override.bestDishes;
    if (override.faqs) {
      uiOverlay.faqs = override.faqs;
      if (listing.ui.faq !== undefined) uiOverlay.faq = override.faqs;
    }
    if (override.menu && listing.ui.menu) {
      uiOverlay.menu = mergeMenuOverride(listing.ui.menu, override.menu, lang);
    }
    if (listing.ui.worries) {
      uiOverlay.worries = mergeWorries(listing.ui.worries, override.worries);
    }
    nextUi = {
      ...listing.ui,
      ...uiOverlay,
    };
  }

  let nextData = listing.data;
  if (listing.data && typeof listing.data === 'object' && listing.data.worries) {
    nextData = {
      ...listing.data,
      worries: mergeWorries(listing.data.worries, override.worries),
    };
  }

  return {
    ...listing,
    ...topOverlay,
    ...(nextTopWorries !== undefined ? { worries: nextTopWorries } : {}),
    ...(nextUi !== listing.ui ? { ui: nextUi } : {}),
    ...(nextData !== listing.data ? { data: nextData } : {}),
    _localizedLang: lang,
  };
}
