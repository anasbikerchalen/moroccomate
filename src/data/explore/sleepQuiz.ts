/**
 * =========================================================================
 * STAYS / SLEEP — DECISION-TREE QUIZ (4 branches)
 * =========================================================================
 * Step 1 ('sleep-intent') routes travelers to their stay style:
 *   - sleep-branch-riad    — Authentic Riad & Kasbah
 *   - sleep-branch-hotel   — Boutique Hotel & Resort
 *   - sleep-branch-budget  — Budget, Hostel & Social
 *   - sleep-branch-escape  — Desert Camp & Nature Escape
 *
 * Every option maps cleanly to real SleepListing structured fields
 * (type, lifestyle, nearMedina, nearBeach, locationFeel, hasPool, hasAC,
 * hasRooftop, hasBreakfast, freeCancellation, groupTypes, vibeTags, tags).
 */

import type { QuizQuestion } from './questions';

import sleepQuizRiad from '../../assets/images/quizzes/sleep/sleep_quiz_riad.webp';
import sleepQuizHotel from '../../assets/images/quizzes/sleep/sleep_quiz_hotel.webp';
import sleepQuizBudget from '../../assets/images/quizzes/sleep/sleep_quiz_budget.webp';
import sleepQuizDesert from '../../assets/images/quizzes/sleep/sleep_quiz_desert.webp';
import sleepQuizKasbah from '../../assets/images/quizzes/sleep/sleep_quiz_kasbah.webp';
import sleepQuizPool from '../../assets/images/quizzes/sleep/sleep_quiz_pool.webp';
import sleepQuizAc from '../../assets/images/quizzes/sleep/sleep_quiz_ac.webp';
import sleepQuizRooftop from '../../assets/images/quizzes/sleep/sleep_quiz_rooftop.webp';
import sleepQuizQuiet from '../../assets/images/quizzes/sleep/sleep_quiz_quiet.webp';
import sleepQuizRelax from '../../assets/images/quizzes/sleep/sleep_quiz_relax.webp';
import sleepQuizAdventure from '../../assets/images/quizzes/sleep/sleep_quiz_adventure.webp';
import sleepQuizCulture from '../../assets/images/quizzes/sleep/sleep_quiz_culture.webp';
import sleepQuizLocationMedina from '../../assets/images/quizzes/sleep/sleep_quiz_location_medina_heart.webp';
import sleepQuizLocationModern from '../../assets/images/quizzes/sleep/sleep_quiz_location_ville_nouvelle.webp';
import sleepQuizLocationCountry from '../../assets/images/quizzes/sleep/sleep_quiz_location_countryside.webp';
import sleepLifestyleLean from '../../assets/images/quizzes/sleep/sleep_lifestyle_lean_1787150699512.webp';
import sleepLifestyleBalanced from '../../assets/images/quizzes/sleep/sleep_lifestyle_balanced_1787150709928.webp';
import sleepLifestylePremium from '../../assets/images/quizzes/sleep/sleep_lifestyle_premium_1787150719862.webp';
import sleepGroupSolo from '../../assets/images/quizzes/sleep/sleep_quiz_group_solo.webp';
import sleepGroupCouple from '../../assets/images/quizzes/sleep/sleep_quiz_group_couple.webp';
import sleepGroupFamily from '../../assets/images/quizzes/sleep/sleep_quiz_group_family.webp';
import sleepGroupFriends from '../../assets/images/quizzes/sleep/sleep_quiz_group_friends.webp';
import quizSettingCoastal from '../../assets/images/quizzes/sleep/sleep_quiz_relax.webp';

export const SLEEP_TREE_ROOT_ID = 'sleep-intent';

export const SLEEP_TREE_ROOT_QUESTION: QuizQuestion = {
  id: SLEEP_TREE_ROOT_ID,
  question: 'What kind of place do you want to wake up in?',
  weight: 'hard',
  options: [
    {
      id: 'sleep-branch-riad',
      label: 'Authentic Riad & Kasbah',
      tag: 'sleep-branch-riad',
      sub: 'Courtyard fountains, zellige tiles & Moroccan heritage charm',
    },
    {
      id: 'sleep-branch-hotel',
      label: 'Boutique Hotel & Resort',
      tag: 'sleep-branch-hotel',
      sub: '24h desk, modern comfort, oceanfront pools & spacious rooms',
    },
    {
      id: 'sleep-branch-budget',
      label: 'Budget, Hostel & Social',
      tag: 'sleep-branch-budget',
      sub: 'Great value hostels, guesthouses & apartments for longer stays',
    },
    {
      id: 'sleep-branch-escape',
      label: 'Nature, Surf & Desert Escape',
      tag: 'sleep-branch-escape',
      sub: 'Starlit camps, eco-lodges, garden villas & peaceful retreats',
    },
  ],
};

const SHARED_BUDGET_QUESTION: QuizQuestion = {
  id: 'sleep-budget',
  question: 'What is your nightly spending comfort?',
  weight: 'strong',
  options: [
    { id: 'sleep-lean', label: 'Smart & Value', tag: 'lean', sub: 'Clean, well-rated stays that stretch your trip further' },
    { id: 'sleep-balanced', label: 'Balanced Comfort', tag: 'balanced', sub: 'Thoughtful mid-range riads & boutique hotels' },
    { id: 'sleep-premium', label: 'Luxury & Signature', tag: 'premium', sub: 'Top-tier palaces, spas & standout service' },
  ],
};

const SHARED_COMPANION_QUESTION: QuizQuestion = {
  id: 'sleep-group',
  question: 'Who is staying with you?',
  weight: 'strong',
  options: [
    { id: 'sleep-solo', label: 'Solo Traveler', tag: 'solo', sub: 'Safe, central & welcoming' },
    { id: 'sleep-couple', label: 'Couple / Romantic', tag: 'couple', sub: 'Intimate atmosphere & calm evenings' },
    { id: 'sleep-family', label: 'Family with Kids', tag: 'family', sub: 'Spacious rooms & kid-friendly comfort' },
    { id: 'sleep-friends', label: 'Friends Group', tag: 'friends', sub: 'Social spaces & easy gathering spots' },
  ],
};

export const SLEEP_BRANCH_QUESTIONS: Record<string, QuizQuestion[]> = {
  'sleep-branch-riad': [
    SHARED_BUDGET_QUESTION,
    {
      id: 'sleep-riad-location',
      question: 'How close to the medina buzz do you want to be?',
      weight: 'strong',
      options: [
        { id: 'sleep-loc-medina', label: 'Inside Medina Walls', tag: 'medina-heart', sub: 'Walk to souks, cafés & historic monuments' },
        { id: 'sleep-loc-quiet-edge', label: 'Quiet Edge / Kasbah', tag: 'quiet', sub: 'Peaceful alleys with easier taxi drop-off' },
        { id: 'sleep-loc-garden', label: 'Palm Grove & Outskirts', tag: 'countryside', sub: 'Retreat setting away from city noise' },
      ],
    },
    {
      id: 'sleep-riad-must',
      question: 'Which riad touches matter most?',
      multiSelect: true,
      weight: 'soft',
      options: [
        { id: 'sleep-feat-rooftop', label: 'Rooftop Terrace', tag: 'rooftop', sub: 'Sunset mint tea & panoramic views' },
        { id: 'sleep-feat-pool', label: 'Courtyard Pool', tag: 'pool', sub: 'Dip pool or heated basin to cool off' },
        { id: 'sleep-feat-breakfast', label: 'Breakfast Included', tag: 'breakfast', sub: 'Fresh Moroccan morning spread' },
        { id: 'sleep-feat-ac', label: 'Air Conditioning', tag: 'ac', sub: 'Cool rest on warm afternoons' },
      ],
    },
    SHARED_COMPANION_QUESTION,
  ],
  'sleep-branch-hotel': [
    SHARED_BUDGET_QUESTION,
    {
      id: 'sleep-hotel-setting',
      question: 'Which setting fits your trip best?',
      weight: 'strong',
      options: [
        { id: 'sleep-loc-beach', label: 'Beachfront & Ocean', tag: 'beachfront', sub: 'Steps from sand, promenade & waves' },
        { id: 'sleep-loc-modern', label: 'Modern City Center', tag: 'ville-nouvelle', sub: 'Wide boulevards, dining & easy parking' },
        { id: 'sleep-loc-medina', label: 'Near Historic Medina', tag: 'medina-heart', sub: 'Hotel comfort close to old-town sights' },
      ],
    },
    {
      id: 'sleep-hotel-must',
      question: 'Pick your non-negotiable facilities',
      multiSelect: true,
      weight: 'soft',
      options: [
        { id: 'sleep-feat-pool', label: 'Swimming Pool', tag: 'pool', sub: 'Resort or rooftop pool access' },
        { id: 'sleep-feat-breakfast', label: 'Breakfast Included', tag: 'breakfast', sub: 'Morning buffet or plated start' },
        { id: 'sleep-feat-freecancel', label: 'Free Cancellation', tag: 'free-cancel', sub: 'Flexible booking peace of mind' },
        { id: 'sleep-feat-spa', label: 'Spa & Hammam', tag: 'spa', sub: 'Wellness, massage & steam room' },
      ],
    },
    SHARED_COMPANION_QUESTION,
  ],
  'sleep-branch-budget': [
    {
      id: 'sleep-budget-vibe',
      question: 'What kind of atmosphere do you prefer?',
      weight: 'strong',
      options: [
        { id: 'sleep-vibe-social', label: 'Social & Meet People', tag: 'social', sub: 'Friendly hostels, surf camps & shared terraces' },
        { id: 'sleep-vibe-private', label: 'Quiet Private Room', tag: 'quiet', sub: 'Calm guesthouse or family-run dar' },
        { id: 'sleep-vibe-apt', label: 'Apartment / Longer Stay', tag: 'apartment', sub: 'Extra space, independence & self-catering' },
      ],
    },
    {
      id: 'sleep-budget-loc',
      question: 'Where should you be based?',
      weight: 'strong',
      options: [
        { id: 'sleep-loc-medina', label: 'Central Old Town', tag: 'medina-heart', sub: 'Walk everywhere without taxis' },
        { id: 'sleep-loc-beach', label: 'Near the Coast', tag: 'beachfront', sub: 'Close to beach & surf breaks' },
        { id: 'sleep-loc-modern', label: 'Modern Quarter', tag: 'ville-nouvelle', sub: 'Near train stations & modern cafés' },
      ],
    },
    {
      id: 'sleep-budget-must',
      question: 'Helpful extras to include?',
      multiSelect: true,
      weight: 'soft',
      options: [
        { id: 'sleep-feat-breakfast', label: 'Breakfast Included', tag: 'breakfast', sub: 'Save time and money every morning' },
        { id: 'sleep-feat-rooftop', label: 'Rooftop Hangout', tag: 'rooftop', sub: 'Chill sunset terrace' },
        { id: 'sleep-feat-ac', label: 'Air Conditioning', tag: 'ac', sub: 'Reliable climate control' },
        { id: 'sleep-feat-freecancel', label: 'Free Cancellation', tag: 'free-cancel', sub: 'Keep plans flexible' },
      ],
    },
  ],
  'sleep-branch-escape': [
    SHARED_BUDGET_QUESTION,
    {
      id: 'sleep-escape-vibe',
      question: 'What kind of escape are you craving?',
      weight: 'strong',
      options: [
        { id: 'sleep-esc-calm', label: 'Total Peace & Quiet', tag: 'quiet', sub: 'Gardens, olive groves & zero crowds' },
        { id: 'sleep-esc-surf', label: 'Ocean & Active Days', tag: 'surf', sub: 'Surf lodges, coastal trails & breezes' },
        { id: 'sleep-esc-heritage', label: 'Kasbah & Desert Magic', tag: 'kasbah', sub: 'Earthen walls, dunes & stargazing' },
      ],
    },
    {
      id: 'sleep-escape-must',
      question: 'Comfort details to prioritize?',
      multiSelect: true,
      weight: 'soft',
      options: [
        { id: 'sleep-feat-pool', label: 'Pool with a View', tag: 'pool', sub: 'Cool off between excursions' },
        { id: 'sleep-feat-breakfast', label: 'Meals / Breakfast', tag: 'breakfast', sub: 'Easy dining on site' },
        { id: 'sleep-feat-ac', label: 'AC & Climate Comfort', tag: 'ac', sub: 'Rest well year-round' },
        { id: 'sleep-feat-freecancel', label: 'Free Cancellation', tag: 'free-cancel', sub: 'Flexible desert & road-trip dates' },
      ],
    },
    SHARED_COMPANION_QUESTION,
  ],
};

export const SLEEP_TREE_ALL_QUESTIONS: QuizQuestion[] = [
  SLEEP_TREE_ROOT_QUESTION,
  ...Object.values(SLEEP_BRANCH_QUESTIONS)
    .flat()
    .filter((q, idx, arr) => arr.findIndex((x) => x.id === q.id) === idx),
];

export const SLEEP_TREE_FOLLOW_UP_QUESTION_IDS: string[] = Array.from(
  new Set(Object.values(SLEEP_BRANCH_QUESTIONS).flat().map((q) => q.id))
);

export const SLEEP_TREE_OPTION_IDS = new Set<string>(
  SLEEP_TREE_ALL_QUESTIONS.flatMap((q) => q.options.map((o) => o.id))
);

export const SLEEP_QUIZ_OPTION_IMAGES: Record<string, string> = {
  'sleep-branch-riad': sleepQuizRiad,
  'sleep-branch-hotel': sleepQuizHotel,
  'sleep-branch-budget': sleepQuizBudget,
  'sleep-branch-escape': sleepQuizDesert,
  'sleep-lean': sleepLifestyleLean,
  'sleep-balanced': sleepLifestyleBalanced,
  'sleep-premium': sleepLifestylePremium,
  'sleep-solo': sleepGroupSolo,
  'sleep-couple': sleepGroupCouple,
  'sleep-family': sleepGroupFamily,
  'sleep-friends': sleepGroupFriends,
  'sleep-loc-medina': sleepQuizLocationMedina,
  'sleep-loc-quiet-edge': sleepQuizKasbah,
  'sleep-loc-garden': sleepQuizLocationCountry,
  'sleep-loc-beach': quizSettingCoastal,
  'sleep-loc-modern': sleepQuizLocationModern,
  'sleep-feat-rooftop': sleepQuizRooftop,
  'sleep-feat-pool': sleepQuizPool,
  'sleep-feat-breakfast': sleepQuizCulture,
  'sleep-feat-ac': sleepQuizAc,
  'sleep-feat-freecancel': sleepQuizRelax,
  'sleep-feat-spa': sleepQuizRelax,
  'sleep-vibe-social': sleepQuizBudget,
  'sleep-vibe-private': sleepQuizQuiet,
  'sleep-vibe-apt': sleepQuizLocationModern,
  'sleep-esc-calm': sleepQuizQuiet,
  'sleep-esc-surf': sleepQuizAdventure,
  'sleep-esc-heritage': sleepQuizKasbah,
};

function buildSleepHaystack(item: any): string {
  return [
    item?.type,
    item?.name,
    item?.title,
    item?.description,
    item?.locationFeel,
    item?.neighborhood,
    ...(Array.isArray(item?.vibeTags) ? item.vibeTags : []),
    ...(Array.isArray(item?.tags) ? item.tags : []),
    ...(Array.isArray(item?.amenities) ? item.amenities : []),
  ]
    .filter(Boolean)
    .map((s) => String(s).toLowerCase())
    .join(' ');
}

export function matchesSleepQuizAnswer(item: any, optionId: string): boolean {
  if (!item) return false;
  const type = String(item.type || '').toLowerCase();
  const lifestyle = String(item.lifestyle || '').toLowerCase();
  const locFeel = String(item.locationFeel || '').toLowerCase();
  const groups: string[] = Array.isArray(item.groupTypes)
    ? item.groupTypes.map((g: any) => String(g).toLowerCase())
    : [];
  const hay = buildSleepHaystack(item);

  switch (optionId) {
    // Root branches
    case 'sleep-branch-riad':
      return (
        type === 'riad' ||
        type === 'guesthouse' ||
        hay.includes('riad') ||
        hay.includes('dar ') ||
        hay.includes('kasbah') ||
        hay.includes('traditional')
      );
    case 'sleep-branch-hotel':
      return (
        type === 'hotel' ||
        type === 'resort' ||
        hay.includes('hotel') ||
        hay.includes('resort') ||
        hay.includes('boutique')
      );
    case 'sleep-branch-budget':
      return (
        type === 'hostel' ||
        type === 'apartment' ||
        type === 'guesthouse' ||
        lifestyle === 'lean' ||
        hay.includes('hostel') ||
        hay.includes('budget')
      );
    case 'sleep-branch-escape':
      return (
        locFeel === 'countryside' ||
        type === 'villa' ||
        hay.includes('camp') ||
        hay.includes('desert') ||
        hay.includes('eco') ||
        hay.includes('lodge') ||
        hay.includes('surf') ||
        hay.includes('retreat') ||
        hay.includes('kasbah') ||
        hay.includes('garden')
      );

    // Budget
    case 'sleep-lean':
      return lifestyle === 'lean';
    case 'sleep-balanced':
      return lifestyle === 'balanced';
    case 'sleep-premium':
      return lifestyle === 'premium' || lifestyle === 'luxury';

    // Companions
    case 'sleep-solo':
      return groups.includes('solo') || type === 'hostel';
    case 'sleep-couple':
      return groups.includes('couple') || hay.includes('romantic');
    case 'sleep-family':
      return groups.includes('family') || Boolean(item.kidsStayFree) || hay.includes('family');
    case 'sleep-friends':
      return groups.includes('friends') || type === 'hostel' || type === 'apartment' || type === 'villa';

    // Location & setting
    case 'sleep-loc-medina':
      return Boolean(item.nearMedina) || locFeel === 'medina' || locFeel === 'medina-heart' || hay.includes('medina');
    case 'sleep-loc-quiet-edge':
      return (
        item.crowdLevel === 'quiet' ||
        hay.includes('quiet') ||
        hay.includes('kasbah') ||
        hay.includes('peaceful') ||
        hay.includes('tranquil')
      );
    case 'sleep-loc-garden':
      return locFeel === 'countryside' || hay.includes('palmeraie') || hay.includes('garden') || hay.includes('oasis');
    case 'sleep-loc-beach':
      return Boolean(item.nearBeach) || hay.includes('beach') || hay.includes('ocean') || hay.includes('sea view') || hay.includes('coastal');
    case 'sleep-loc-modern':
      return locFeel === 'ville-nouvelle' || (!item.nearMedina && (type === 'hotel' || type === 'apartment'));

    // Features
    case 'sleep-feat-rooftop':
      return Boolean(item.hasRooftop) || hay.includes('rooftop') || hay.includes('terrace');
    case 'sleep-feat-pool':
      return Boolean(item.hasPool) || hay.includes('pool');
    case 'sleep-feat-breakfast':
      return Boolean(item.hasBreakfast) || hay.includes('breakfast');
    case 'sleep-feat-ac':
      return Boolean(item.hasAC) || hay.includes('air conditioning') || hay.includes('a/c');
    case 'sleep-feat-freecancel':
      return Boolean(item.freeCancellation) || hay.includes('free cancellation');
    case 'sleep-feat-spa':
      return hay.includes('spa') || hay.includes('hammam') || hay.includes('wellness');

    // Budget / Escape vibes
    case 'sleep-vibe-social':
      return type === 'hostel' || hay.includes('social') || hay.includes('surf') || hay.includes('lounge');
    case 'sleep-vibe-private':
      return type === 'guesthouse' || type === 'riad' || type === 'hotel' || hay.includes('quiet');
    case 'sleep-vibe-apt':
      return type === 'apartment' || type === 'villa' || hay.includes('kitchen') || hay.includes('suite');
    case 'sleep-esc-calm':
      return hay.includes('quiet') || hay.includes('peaceful') || hay.includes('garden') || hay.includes('eco') || locFeel === 'countryside';
    case 'sleep-esc-surf':
      return Boolean(item.nearBeach) || hay.includes('surf') || hay.includes('beach') || hay.includes('kite') || hay.includes('ocean');
    case 'sleep-esc-heritage':
      return hay.includes('kasbah') || hay.includes('desert') || hay.includes('dune') || hay.includes('camp') || type === 'riad';

    default:
      return false;
  }
}

export type SleepQuizTranslationTable = Record<
  string,
  Record<'fr' | 'es' | 'de' | 'ar', { question: string; options: Record<string, { label: string; sub?: string }> }>
>;

export const SLEEP_QUIZ_TRANSLATIONS: SleepQuizTranslationTable = {
  'sleep-intent': {
    fr: {
      question: 'Dans quel type de lieu souhaitez-vous vous réveiller ?',
      options: {
        'sleep-branch-riad': { label: 'Riad & Kasbah authentiques', sub: 'Patios, zelliges et charme marocain' },
        'sleep-branch-hotel': { label: 'Hôtel boutique & Resort', sub: 'Confort moderne, réception 24h et piscines' },
        'sleep-branch-budget': { label: 'Budget, Auberge & Social', sub: 'Bon rapport qualité-prix, auberges et appartements' },
        'sleep-branch-escape': { label: 'Nature, Surf & Désert', sub: 'Camps sous les étoiles, écolodges et retraites calmes' },
      },
    },
    es: {
      question: '¿En qué tipo de lugar quieres despertar?',
      options: {
        'sleep-branch-riad': { label: 'Riad y Kasbah auténticos', sub: 'Patios, azulejos y encanto tradicional marroquí' },
        'sleep-branch-hotel': { label: 'Hotel boutique y Resort', sub: 'Confort moderno, recepción 24h y piscinas' },
        'sleep-branch-budget': { label: 'Económico, Hostel y Social', sub: 'Gran relación calidad-precio, hostels y apartamentos' },
        'sleep-branch-escape': { label: 'Naturaleza, Surf y Desierto', sub: 'Campamentos, ecolodges y retiros tranquilos' },
      },
    },
    de: {
      question: 'In welcher Art Unterkunft möchtest du aufwachen?',
      options: {
        'sleep-branch-riad': { label: 'Authentisches Riad & Kasbah', sub: 'Innenhöfe, Zellige-Fliesen & marokkanischer Charme' },
        'sleep-branch-hotel': { label: 'Boutique-Hotel & Resort', sub: '24h-Rezeption, moderner Komfort & Pools' },
        'sleep-branch-budget': { label: 'Budget, Hostel & Gesellig', sub: 'Preiswerte Hostels, Gästehäuser & Apartments' },
        'sleep-branch-escape': { label: 'Natur, Surf & Wüste', sub: 'Wüstencamps, Ecolodges & ruhige Rückzugsorte' },
      },
    },
    ar: {
      question: 'ما نوع المكان الذي ترغب في الاستيقاظ فيه؟',
      options: {
        'sleep-branch-riad': { label: 'رياض وقصبة أصيلة', sub: 'أفنية مغربية، زليج وسحر تقليدي' },
        'sleep-branch-hotel': { label: 'فندق بوتيك ومنتجع', sub: 'راحة عصرية، استقبال 24 ساعة ومسابح' },
        'sleep-branch-budget': { label: 'اقتصادي ونُزل اجتماعي', sub: 'قيمة ممتازة، نُزل وشقق للإقامات الطويلة' },
        'sleep-branch-escape': { label: 'طبيعة، ركوب أمواج وصحراء', sub: 'مخيمات تحت النجوم ونُزل بيئية هادئة' },
      },
    },
  },
  'sleep-budget': {
    fr: {
      question: 'Quel est votre budget confort par nuit ?',
      options: {
        'sleep-lean': { label: 'Malin & Économique', sub: 'Adresses propres et bien notées à prix doux' },
        'sleep-balanced': { label: 'Confort Équilibré', sub: 'Riads et hôtels boutique milieu de gamme' },
        'sleep-premium': { label: 'Luxe & Signature', sub: 'Palais, spas et service haut de gamme' },
      },
    },
    es: {
      question: '¿Cuál es tu presupuesto cómodo por noche?',
      options: {
        'sleep-lean': { label: 'Práctico y Económico', sub: 'Estancias limpias y bien valoradas' },
        'sleep-balanced': { label: 'Confort Equilibrado', sub: 'Riads y hoteles boutique de gama media' },
        'sleep-premium': { label: 'Lujo y Exclusivo', sub: 'Palacios, spas y servicio sobresaliente' },
      },
    },
    de: {
      question: 'Welches Budget pro Nacht passt für dich?',
      options: {
        'sleep-lean': { label: 'Smart & Preiswert', sub: 'Saubere, gut bewertete Unterkünfte' },
        'sleep-balanced': { label: 'Ausgewogener Komfort', sub: 'Mittelklasse-Riads & Boutique-Hotels' },
        'sleep-premium': { label: 'Luxus & Signature', sub: 'Paläste, Spas & erstklassiger Service' },
      },
    },
    ar: {
      question: 'ما هي ميزانيتك المريحة لليلة الواحدة؟',
      options: {
        'sleep-lean': { label: 'ذكي واقتصادي', sub: 'إقامات نظيفة وبتقييم ممتاز بسعر مناسب' },
        'sleep-balanced': { label: 'راحة متوازنة', sub: 'رياض وفنادق بوتيك متوسطة الفئة' },
        'sleep-premium': { label: 'فاخر ومميز', sub: 'قصور ومنتجعات صحية وخدمة راقية' },
      },
    },
  },
  'sleep-group': {
    fr: {
      question: 'Avec qui séjournez-vous ?',
      options: {
        'sleep-solo': { label: 'En solo', sub: 'Sûr, central et accueillant' },
        'sleep-couple': { label: 'En couple', sub: 'Ambiance intime et soirées calmes' },
        'sleep-family': { label: 'En famille', sub: 'Chambres spacieuses et confort enfants' },
        'sleep-friends': { label: 'Entre amis', sub: 'Espaces conviviaux et terrasses' },
      },
    },
    es: {
      question: '¿Con quién te alojas?',
      options: {
        'sleep-solo': { label: 'Solo', sub: 'Seguro, céntrico y acogedor' },
        'sleep-couple': { label: 'Pareja / Romántico', sub: 'Ambiente íntimo y noches tranquilas' },
        'sleep-family': { label: 'Familia con niños', sub: 'Habitaciones amplias y cómodas' },
        'sleep-friends': { label: 'Grupo de amigos', sub: 'Espacios sociales y zonas comunes' },
      },
    },
    de: {
      question: 'Mit wem übernachtest du?',
      options: {
        'sleep-solo': { label: 'Alleinreisend', sub: 'Sicher, zentral & einladend' },
        'sleep-couple': { label: 'Paar / Romantisch', sub: 'Intime Atmosphäre & ruhige Abende' },
        'sleep-family': { label: 'Familie mit Kindern', sub: 'Geräumige Zimmer & kinderfreundlich' },
        'sleep-friends': { label: 'Freundesgruppe', sub: 'Gesellige Bereiche & Treffpunkte' },
      },
    },
    ar: {
      question: 'مع من ستقيم؟',
      options: {
        'sleep-solo': { label: 'مسافر منفرد', sub: 'آمن ومركزي ومرحّب' },
        'sleep-couple': { label: 'زوجان / رومانسي', sub: 'أجواء هادئة وأمسيات دافئة' },
        'sleep-family': { label: 'عائلة مع أطفال', sub: 'غرف واسعة ومناسبة للأطفال' },
        'sleep-friends': { label: 'مجموعة أصدقاء', sub: 'مساحات اجتماعية وتراس مريح' },
      },
    },
  },
  'sleep-riad-location': {
    fr: {
      question: 'À quelle proximité de la médina souhaitez-vous être ?',
      options: {
        'sleep-loc-medina': { label: 'Cœur de la médina', sub: 'Souks, cafés et monuments à pied' },
        'sleep-loc-quiet-edge': { label: 'Bordure calme / Kasbah', sub: 'Ruelles paisibles et accès taxi facile' },
        'sleep-loc-garden': { label: 'Palmeraie & Jardins', sub: 'Retraite loin de l’agitation' },
      },
    },
    es: {
      question: '¿Qué tan cerca del bullicio de la medina quieres estar?',
      options: {
        'sleep-loc-medina': { label: 'Dentro de la medina', sub: 'Zocos, cafés y monumentos a pie' },
        'sleep-loc-quiet-edge': { label: 'Borde tranquilo / Kasbah', sub: 'Calles serenas y fácil acceso en taxi' },
        'sleep-loc-garden': { label: 'Palmar y afueras', sub: 'Retiro lejos del ruido urbano' },
      },
    },
    de: {
      question: 'Wie nah am Trubel der Medina möchtest du wohnen?',
      options: {
        'sleep-loc-medina': { label: 'Mitten in der Medina', sub: 'Souks, Cafés & Sehenswürdigkeiten zu Fuß' },
        'sleep-loc-quiet-edge': { label: 'Ruhiger Rand / Kasbah', sub: 'Ruhige Gassen & leichter Taxi-Zugang' },
        'sleep-loc-garden': { label: 'Palmenhain & Umland', sub: 'Rückzugsort abseits der Stadt' },
      },
    },
    ar: {
      question: 'ما مدى قربك المفضل من حيوية المدينة القديمة؟',
      options: {
        'sleep-loc-medina': { label: 'داخل أسوار المدينة', sub: 'مشيًا للأسواق والمقاهي والمعالم' },
        'sleep-loc-quiet-edge': { label: 'أطراف هادئة / القصبة', sub: 'أزقة ساكنة ووصول سهل لسيارات الأجرة' },
        'sleep-loc-garden': { label: 'واحة النخيل والضواحي', sub: 'هدوء بعيدًا عن ضجيج المدينة' },
      },
    },
  },
  'sleep-riad-must': {
    fr: {
      question: 'Quels atouts comptent le plus dans votre riad ?',
      options: {
        'sleep-feat-rooftop': { label: 'Terrasse rooftop', sub: 'Thé à la menthe au coucher du soleil' },
        'sleep-feat-pool': { label: 'Bassin / Piscine', sub: 'Pour se rafraîchir dans le patio' },
        'sleep-feat-breakfast': { label: 'Petit-déjeuner inclus', sub: 'Matin marocain fait maison' },
        'sleep-feat-ac': { label: 'Climatisation', sub: 'Repos frais l’après-midi' },
      },
    },
    es: {
      question: '¿Qué detalles del riad valoras más?',
      options: {
        'sleep-feat-rooftop': { label: 'Terraza azotea', sub: 'Té a la menta al atardecer' },
        'sleep-feat-pool': { label: 'Piscina en patio', sub: 'Ideal para refrescarse' },
        'sleep-feat-breakfast': { label: 'Desayuno incluido', sub: 'Desayuno marroquí recién hecho' },
        'sleep-feat-ac': { label: 'Aire acondicionado', sub: 'Descanso fresco todo el año' },
      },
    },
    de: {
      question: 'Welche Riad-Details sind dir am wichtigsten?',
      options: {
        'sleep-feat-rooftop': { label: 'Dachterrasse', sub: 'Minztee mit Panoramablick' },
        'sleep-feat-pool': { label: 'Innenhof-Pool', sub: 'Abkühlung direkt im Patio' },
        'sleep-feat-breakfast': { label: 'Frühstück inklusive', sub: 'Frisches marokkanisches Frühstück' },
        'sleep-feat-ac': { label: 'Klimaanlage', sub: 'Angenehm kühl am Nachmittag' },
      },
    },
    ar: {
      question: 'ما أبرز المزايا التي تهمك في الرياض؟',
      options: {
        'sleep-feat-rooftop': { label: 'تراس علوي', sub: 'شاي بالنعناع وإطلالة الغروب' },
        'sleep-feat-pool': { label: 'مسبح في الفناء', sub: 'للاسترخاء والانتعاش' },
        'sleep-feat-breakfast': { label: 'إفطار مشمول', sub: 'فطور مغربي طازج كل صباح' },
        'sleep-feat-ac': { label: 'تكييف هواء', sub: 'راحة باردة طوال اليوم' },
      },
    },
  },
  'sleep-hotel-setting': {
    fr: {
      question: 'Quel cadre correspond le mieux à votre séjour ?',
      options: {
        'sleep-loc-beach': { label: 'Bord de mer & Plage', sub: 'À deux pas du sable et de la promenade' },
        'sleep-loc-modern': { label: 'Centre moderne', sub: 'Grands boulevards et parking facile' },
        'sleep-loc-medina': { label: 'Près de la médina', sub: 'Confort hôtelier proche du centre historique' },
      },
    },
    es: {
      question: '¿Qué entorno encaja mejor con tu viaje?',
      options: {
        'sleep-loc-beach': { label: 'Playa y océano', sub: 'A pasos de la arena y el paseo' },
        'sleep-loc-modern': { label: 'Centro moderno', sub: 'Avenidas amplias y aparcamiento fácil' },
        'sleep-loc-medina': { label: 'Cerca de la medina', sub: 'Comodidad de hotel junto al casco antiguo' },
      },
    },
    de: {
      question: 'Welche Umgebung passt am besten?',
      options: {
        'sleep-loc-beach': { label: 'Strand & Meer', sub: 'Direkt am Sandstrand & der Promenade' },
        'sleep-loc-modern': { label: 'Modernes Zentrum', sub: 'Breite Boulevards & einfaches Parken' },
        'sleep-loc-medina': { label: 'Nahe der Medina', sub: 'Hotelkomfort unweit der Altstadt' },
      },
    },
    ar: {
      question: 'أي موقع يناسب رحلتك أكثر؟',
      options: {
        'sleep-loc-beach': { label: 'على الشاطئ والبحر', sub: 'خطوات من الرمال والكورنيش' },
        'sleep-loc-modern': { label: 'وسط المدينة العصري', sub: 'شوارع واسعة ومواقف سيارات سهلة' },
        'sleep-loc-medina': { label: 'قريب من المدينة القديمة', sub: 'راحة الفندق قرب المعالم التاريخية' },
      },
    },
  },
  'sleep-hotel-must': {
    fr: {
      question: 'Choisissez vos équipements indispensables',
      options: {
        'sleep-feat-pool': { label: 'Piscine', sub: 'Piscine extérieure ou rooftop' },
        'sleep-feat-breakfast': { label: 'Petit-déjeuner inclus', sub: 'Buffet ou service matinal' },
        'sleep-feat-freecancel': { label: 'Annulation gratuite', sub: 'Réservation flexible et sereine' },
        'sleep-feat-spa': { label: 'Spa & Hammam', sub: 'Bien-être, massage et vapeur' },
      },
    },
    es: {
      question: 'Elige tus servicios imprescindibles',
      options: {
        'sleep-feat-pool': { label: 'Piscina', sub: 'Acceso a piscina o azotea' },
        'sleep-feat-breakfast': { label: 'Desayuno incluido', sub: 'Buffet o desayuno a la carta' },
        'sleep-feat-freecancel': { label: 'Cancelación gratis', sub: 'Reserva flexible sin estrés' },
        'sleep-feat-spa': { label: 'Spa y Hammam', sub: 'Bienestar y masajes' },
      },
    },
    de: {
      question: 'Wähle deine unverzichtbaren Extras',
      options: {
        'sleep-feat-pool': { label: 'Swimmingpool', sub: 'Resort- oder Dachpool' },
        'sleep-feat-breakfast': { label: 'Frühstück inklusive', sub: 'Morgendliches Buffet' },
        'sleep-feat-freecancel': { label: 'Kostenlose Stornierung', sub: 'Flexibel bleiben' },
        'sleep-feat-spa': { label: 'Spa & Hammam', sub: 'Wellness & Entspannung' },
      },
    },
    ar: {
      question: 'اختر المرافق الأساسية بالنسبة لك',
      options: {
        'sleep-feat-pool': { label: 'مسبح', sub: 'مسبح منتجع أو علوي' },
        'sleep-feat-breakfast': { label: 'إفطار مشمول', sub: 'بوفيه أو فطور صباحي' },
        'sleep-feat-freecancel': { label: 'إلغاء مجاني', sub: 'مرونة وراحة بال في الحجز' },
        'sleep-feat-spa': { label: 'سبا وحمّام', sub: 'عافية وتدليك واسترخاء' },
      },
    },
  },
  'sleep-budget-vibe': {
    fr: {
      question: 'Quelle ambiance préférez-vous ?',
      options: {
        'sleep-vibe-social': { label: 'Social & Rencontres', sub: 'Auberges conviviales et camps de surf' },
        'sleep-vibe-private': { label: 'Chambre privée calme', sub: 'Maison d’hôtes ou dar familial' },
        'sleep-vibe-apt': { label: 'Appartement / Long séjour', sub: 'Autonomie et espace' },
      },
    },
    es: {
      question: '¿Qué ambiente prefieres?',
      options: {
        'sleep-vibe-social': { label: 'Social y conocer gente', sub: 'Hostels amigables y terrazas compartidas' },
        'sleep-vibe-private': { label: 'Habitación privada', sub: 'Casa de huéspedes tranquila' },
        'sleep-vibe-apt': { label: 'Apartamento', sub: 'Más espacio e independencia' },
      },
    },
    de: {
      question: 'Welche Atmosphäre bevorzugst du?',
      options: {
        'sleep-vibe-social': { label: 'Gesellig & Offen', sub: 'Hostels, Surfcamps & Gemeinschaftsterrassen' },
        'sleep-vibe-private': { label: 'Ruhiges Privatzimmer', sub: 'Familiäres Gästehaus oder Dar' },
        'sleep-vibe-apt': { label: 'Apartment / Längerer Stay', sub: 'Mehr Platz & Unabhängigkeit' },
      },
    },
    ar: {
      question: 'ما الأجواء التي تفضلها؟',
      options: {
        'sleep-vibe-social': { label: 'اجتماعي وتعارف', sub: 'نُزل ودودة وتراسات مشتركة' },
        'sleep-vibe-private': { label: 'غرفة خاصة هادئة', sub: 'دار ضيافة هادئة ومريحة' },
        'sleep-vibe-apt': { label: 'شقة / إقامة طويلة', sub: 'مساحة أكبر واستقلالية' },
      },
    },
  },
  'sleep-budget-loc': {
    fr: {
      question: 'Où souhaitez-vous être basé ?',
      options: {
        'sleep-loc-medina': { label: 'Vieille ville centrale', sub: 'Tout à pied sans taxi' },
        'sleep-loc-beach': { label: 'Près de la côte', sub: 'Proche plage et spots de surf' },
        'sleep-loc-modern': { label: 'Quartier moderne', sub: 'Proche gares et cafés' },
      },
    },
    es: {
      question: '¿Dónde prefieres alojarte?',
      options: {
        'sleep-loc-medina': { label: 'Casco antiguo', sub: 'Camina a todo sin taxis' },
        'sleep-loc-beach': { label: 'Cerca de la costa', sub: 'Junto a la playa y el surf' },
        'sleep-loc-modern': { label: 'Barrio moderno', sub: 'Cerca de estaciones y cafés' },
      },
    },
    de: {
      question: 'Wo möchtest du wohnen?',
      options: {
        'sleep-loc-medina': { label: 'Zentrale Altstadt', sub: 'Alles bequem zu Fuß erreichbar' },
        'sleep-loc-beach': { label: 'Nahe der Küste', sub: 'Strand- und Surfspots in der Nähe' },
        'sleep-loc-modern': { label: 'Modernes Viertel', sub: 'Nahe Bahnhöfen & Cafés' },
      },
    },
    ar: {
      question: 'أين تفضل الإقامة؟',
      options: {
        'sleep-loc-medina': { label: 'وسط المدينة القديمة', sub: 'تجوّل مشيًا دون حاجة لتاكسي' },
        'sleep-loc-beach': { label: 'قرب الساحل', sub: 'بالقرب من الشاطئ والأمواج' },
        'sleep-loc-modern': { label: 'الحي العصري', sub: 'قريب من المحطات والمقاهي' },
      },
    },
  },
  'sleep-budget-must': {
    fr: {
      question: 'Des petits plus utiles ?',
      options: {
        'sleep-feat-breakfast': { label: 'Petit-déjeuner inclus', sub: 'Gain de temps et d’argent' },
        'sleep-feat-rooftop': { label: 'Rooftop détente', sub: 'Terrasse au coucher du soleil' },
        'sleep-feat-ac': { label: 'Climatisation', sub: 'Confort garanti' },
        'sleep-feat-freecancel': { label: 'Annulation gratuite', sub: 'Plans flexibles' },
      },
    },
    es: {
      question: '¿Extras útiles para incluir?',
      options: {
        'sleep-feat-breakfast': { label: 'Desayuno incluido', sub: 'Ahorra tiempo cada mañana' },
        'sleep-feat-rooftop': { label: 'Azotea social', sub: 'Terraza relajada al atardecer' },
        'sleep-feat-ac': { label: 'Aire acondicionado', sub: 'Temperatura ideal' },
        'sleep-feat-freecancel': { label: 'Cancelación gratis', sub: 'Mantén tus planes flexibles' },
      },
    },
    de: {
      question: 'Hilfreiche Extras?',
      options: {
        'sleep-feat-breakfast': { label: 'Frühstück inklusive', sub: 'Spart Zeit und Budget' },
        'sleep-feat-rooftop': { label: 'Dachterrasse', sub: 'Entspannter Sonnenuntergang' },
        'sleep-feat-ac': { label: 'Klimaanlage', sub: 'Zuverlässige Kühlung' },
        'sleep-feat-freecancel': { label: 'Kostenlose Stornierung', sub: 'Flexibel planen' },
      },
    },
    ar: {
      question: 'إضافات مفيدة تود توفرها؟',
      options: {
        'sleep-feat-breakfast': { label: 'إفطار مشمول', sub: 'وفّر الوقت والمال صباحًا' },
        'sleep-feat-rooftop': { label: 'تراس علوي مريح', sub: 'جلسة رائعة وقت الغروب' },
        'sleep-feat-ac': { label: 'تكييف هواء', sub: 'تبريد مريح وموثوق' },
        'sleep-feat-freecancel': { label: 'إلغاء مجاني', sub: 'مرونة كاملة في الخطط' },
      },
    },
  },
  'sleep-escape-vibe': {
    fr: {
      question: 'Quel type d’évasion recherchez-vous ?',
      options: {
        'sleep-esc-calm': { label: 'Calme absolu', sub: 'Jardins, oliviers et zéro foule' },
        'sleep-esc-surf': { label: 'Océan & Journées actives', sub: 'Lodges de surf et brise marine' },
        'sleep-esc-heritage': { label: 'Kasbah & Magie du désert', sub: 'Dunes, pisé et nuit étoilée' },
      },
    },
    es: {
      question: '¿Qué tipo de escapada te apetece?',
      options: {
        'sleep-esc-calm': { label: 'Paz y silencio total', sub: 'Jardines y cero multitudes' },
        'sleep-esc-surf': { label: 'Océano y días activos', sub: 'Surf lodges y brisa marina' },
        'sleep-esc-heritage': { label: 'Kasbah y magia del desierto', sub: 'Dunas y cielo estrellado' },
      },
    },
    de: {
      question: 'Nach welcher Auszeit sehnst du dich?',
      options: {
        'sleep-esc-calm': { label: 'Absolute Ruhe', sub: 'Gärten, Olivenhaine & kaum Menschen' },
        'sleep-esc-surf': { label: 'Ozean & Aktivtage', sub: 'Surflodges & Küstenbrise' },
        'sleep-esc-heritage': { label: 'Kasbah & Wüstenzauber', sub: 'Dünen & Sternenhimmel' },
      },
    },
    ar: {
      question: 'ما نوع الاستجمام الذي تبحث عنه؟',
      options: {
        'sleep-esc-calm': { label: 'هدوء وسكينة تامة', sub: 'حدائق وبساتين بعيدًا عن الزحام' },
        'sleep-esc-surf': { label: 'بحر وأيام نشيطة', sub: 'نُزل ركوب الأمواج ونسيم المحيط' },
        'sleep-esc-heritage': { label: 'قصبة وسحر الصحراء', sub: 'كثبان رملية وليالٍ تحت النجوم' },
      },
    },
  },
  'sleep-escape-must': {
    fr: {
      question: 'Quels conforts privilégier ?',
      options: {
        'sleep-feat-pool': { label: 'Piscine avec vue', sub: 'Pour décompresser après vos sorties' },
        'sleep-feat-breakfast': { label: 'Repas / Petit-déjeuner', sub: 'Restauration facile sur place' },
        'sleep-feat-ac': { label: 'Climatisation', sub: 'Confort toute l’année' },
        'sleep-feat-freecancel': { label: 'Annulation gratuite', sub: 'Itinéraire road-trip flexible' },
      },
    },
    es: {
      question: '¿Qué comodidades priorizas?',
      options: {
        'sleep-feat-pool': { label: 'Piscina con vistas', sub: 'Relájate entre excursiones' },
        'sleep-feat-breakfast': { label: 'Comidas / Desayuno', sub: 'Fácil comer en el lugar' },
        'sleep-feat-ac': { label: 'Aire acondicionado', sub: 'Confort todo el año' },
        'sleep-feat-freecancel': { label: 'Cancelación gratis', sub: 'Fechas flexibles' },
      },
    },
    de: {
      question: 'Welcher Komfort ist dir wichtig?',
      options: {
        'sleep-feat-pool': { label: 'Pool mit Aussicht', sub: 'Entspannen zwischen Ausflügen' },
        'sleep-feat-breakfast': { label: 'Mahlzeiten / Frühstück', sub: 'Bequem vor Ort essen' },
        'sleep-feat-ac': { label: 'Klimaanlage', sub: 'Ganzjährig angenehm' },
        'sleep-feat-freecancel': { label: 'Kostenlose Stornierung', sub: 'Flexible Reisedaten' },
      },
    },
    ar: {
      question: 'ما تفاصيل الراحة ذات الأولوية؟',
      options: {
        'sleep-feat-pool': { label: 'مسبح بإطلالة', sub: 'انتعاش بين الجولات' },
        'sleep-feat-breakfast': { label: 'وجبات / إفطار', sub: 'طعام متوفر بسهولة في المكان' },
        'sleep-feat-ac': { label: 'تكييف مريح', sub: 'راحة طوال فصول السنة' },
        'sleep-feat-freecancel': { label: 'إلغاء مجاني', sub: 'مرونة لتواريخ الرحلة' },
      },
    },
  },
};
