export type NormalizedResultCategory = 'food' | 'sleep' | 'things-to-do' | 'shopping';

export type SidebarFilterKind = 'boolean' | 'vibe';

export interface SidebarQuickFilterOption {
  id: string;
  kind: SidebarFilterKind;
  filterKey?:
    | 'isOpenNow'
    | 'isVegetarian'
    | 'isHalal'
    | 'servesAlcohol'
    | 'hasPool'
    | 'hasAC'
    | 'isVerified'
    | 'isFixedPrice'
    | 'isNoHassle'
    | 'isKidFriendly'
    | 'isWheelchairAccessible'
    | 'isWorkshop'
    | 'isLocalFav'
    | 'acceptsCards'
    | 'hasShipping';
  vibeTag?: string;
  labelKey: string;
  defaultLabel: string;
}

export interface SidebarRatingPreset {
  value: number;
  labelKey: string;
  defaultLabel: string;
}

export function normalizeResultCategory(category: string | null | undefined): NormalizedResultCategory {
  const c = String(category || '').toLowerCase().trim();
  if (c === 'food' || c === 'eat') return 'food';
  if (c === 'sleep' || c === 'stay') return 'sleep';
  if (c === 'shopping' || c === 'shop') return 'shopping';
  return 'things-to-do';
}

export const SIDEBAR_RATING_PRESETS: SidebarRatingPreset[] = [
  { value: 0, labelKey: 'results.sidebar.ratingAny', defaultLabel: 'Any' },
  { value: 4.0, labelKey: 'results.sidebar.rating40', defaultLabel: '4.0★+' },
  { value: 4.5, labelKey: 'results.sidebar.rating45', defaultLabel: '4.5★+' },
];

export function getSidebarQuickFilters(category: string | null | undefined): SidebarQuickFilterOption[] {
  const normalized = normalizeResultCategory(category);

  const openNowOption: SidebarQuickFilterOption = {
    id: 'open-now',
    kind: 'boolean',
    filterKey: 'isOpenNow',
    labelKey: 'results.filterChips.openNow',
    defaultLabel: 'Open Now',
  };

  if (normalized === 'food') {
    return [
      openNowOption,
      { id: 'vegetarian', kind: 'boolean', filterKey: 'isVegetarian', labelKey: 'results.filterChips.vegetarian', defaultLabel: 'Vegetarian' },
      { id: 'halal', kind: 'boolean', filterKey: 'isHalal', labelKey: 'results.filterChips.halal', defaultLabel: 'Halal' },
      { id: 'servesAlcohol', kind: 'boolean', filterKey: 'servesAlcohol', labelKey: 'results.filterChips.servesAlcohol', defaultLabel: 'Serves Alcohol' },
      { id: 'rooftop', kind: 'vibe', vibeTag: 'rooftop', labelKey: 'results.sidebar.rooftop', defaultLabel: 'Rooftop' },
      { id: 'kidFriendly', kind: 'boolean', filterKey: 'isKidFriendly', labelKey: 'results.filterChips.kidFriendly', defaultLabel: 'Kid Friendly' },
    ];
  }

  if (normalized === 'sleep') {
    return [
      { id: 'pool', kind: 'boolean', filterKey: 'hasPool', labelKey: 'results.filterChips.pool', defaultLabel: 'Pool' },
      { id: 'ac', kind: 'boolean', filterKey: 'hasAC', labelKey: 'results.filterChips.ac', defaultLabel: 'A/C' },
      { id: 'rooftop', kind: 'vibe', vibeTag: 'rooftop', labelKey: 'results.sidebar.rooftop', defaultLabel: 'Rooftop' },
      { id: 'breakfast', kind: 'vibe', vibeTag: 'breakfast', labelKey: 'results.sidebar.breakfast', defaultLabel: 'Breakfast' },
      { id: 'kidFriendly', kind: 'boolean', filterKey: 'isKidFriendly', labelKey: 'results.filterChips.kidFriendly', defaultLabel: 'Kid Friendly' },
      { id: 'accessible', kind: 'boolean', filterKey: 'isWheelchairAccessible', labelKey: 'results.filterChips.accessible', defaultLabel: 'Accessible' },
    ];
  }

  if (normalized === 'shopping') {
    return [
      openNowOption,
      { id: 'fixedPrice', kind: 'boolean', filterKey: 'isFixedPrice', labelKey: 'results.filterChips.fixedPrice', defaultLabel: 'Fixed Price' },
      { id: 'verified', kind: 'boolean', filterKey: 'isVerified', labelKey: 'results.filterChips.verified', defaultLabel: 'Verified' },
      { id: 'noHassle', kind: 'boolean', filterKey: 'isNoHassle', labelKey: 'results.filterChips.lowPressure', defaultLabel: 'Low Pressure' },
      { id: 'workshop', kind: 'boolean', filterKey: 'isWorkshop', labelKey: 'results.sidebar.liveWorkshop', defaultLabel: 'Live Workshop' },
      { id: 'acceptsCards', kind: 'boolean', filterKey: 'acceptsCards', labelKey: 'results.filterChips.cardsAccepted', defaultLabel: 'Cards Accepted' },
      { id: 'hasShipping', kind: 'boolean', filterKey: 'hasShipping', labelKey: 'results.filterChips.shippingAvailable', defaultLabel: 'Shipping Available' },
    ];
  }

  return [
    openNowOption,
    { id: 'guided', kind: 'vibe', vibeTag: 'guided', labelKey: 'results.sidebar.guided', defaultLabel: 'Guided' },
    { id: 'selfGuided', kind: 'vibe', vibeTag: 'self-guided', labelKey: 'results.sidebar.selfGuided', defaultLabel: 'Self-Guided' },
    { id: 'verified', kind: 'boolean', filterKey: 'isVerified', labelKey: 'results.filterChips.verified', defaultLabel: 'Verified' },
    { id: 'kidFriendly', kind: 'boolean', filterKey: 'isKidFriendly', labelKey: 'results.filterChips.kidFriendly', defaultLabel: 'Kid Friendly' },
    { id: 'accessible', kind: 'boolean', filterKey: 'isWheelchairAccessible', labelKey: 'results.filterChips.accessible', defaultLabel: 'Accessible' },
  ];
}

export function isSidebarQuickFilterActive(
  option: SidebarQuickFilterOption,
  filters: Record<string, any> | undefined | null
): boolean {
  if (!filters) return false;
  if (option.kind === 'boolean' && option.filterKey) {
    return Boolean(filters[option.filterKey]);
  }
  if (option.kind === 'vibe' && option.vibeTag) {
    const vibes: string[] = Array.isArray(filters.vibes) ? filters.vibes : [];
    return vibes.includes(option.vibeTag);
  }
  return false;
}

export function countActiveResultControls(params: {
  activeFilterCount: number;
  quizAnswerCount: number;
  hasActiveIntent: boolean;
}): number {
  return (
    Math.max(0, params.activeFilterCount) +
    Math.max(0, params.quizAnswerCount) +
    (params.hasActiveIntent ? 1 : 0)
  );
}

export function formatListingTypeDisplay(
  rawType: string | null | undefined,
  fallback: string
): string {
  const cleaned = String(rawType || '')
    .trim()
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ');
  return cleaned || fallback;
}
