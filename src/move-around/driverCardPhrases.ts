export interface LocalizedPlaceHint {
  fr: string;
  ar: string;
  gateFr?: string;
  gateAr?: string;
  phonetic?: string;
  landmarkTipFrench?: string;
}

const MARRAKECH_QUARTER_PHRASES: Record<string, LocalizedPlaceHint> = {
  'jemaa el fna': {
    fr: 'Place Jemaa el-Fna',
    ar: 'ساحة جامع الفنا',
    gateFr: 'Côté Koutoubia / Arset El Bilk',
    gateAr: 'جهة الكتبية / عرصة البيلك',
    phonetic: 'Sahat Jamaa el-Fna',
  },
  mouassine: {
    fr: 'Quartier Mouassine',
    ar: 'حي المواسين',
    gateFr: 'Rue Dar El Bacha / Koutoubia',
    gateAr: 'دار الباشا أو الكتبية',
    phonetic: 'El-Mouassine',
  },
  mellah: {
    fr: 'Le Mellah',
    ar: 'الملاح',
    gateFr: 'Place des Ferblantiers / Bab Mellah',
    gateAr: 'ساحة القزادرية / باب الملاح',
    phonetic: 'El-Mellah',
  },
  kasbah: {
    fr: 'La Kasbah',
    ar: 'القصبة',
    gateFr: 'Bab Agnaou / Place Moulay Yazid',
    gateAr: 'باب أكناو / مولاي يزيد',
    phonetic: 'El-Kasbah',
  },
  'bab doukkala': {
    fr: 'Place Bab Doukkala',
    ar: 'ساحة باب دكالة',
    phonetic: 'Bab Doukkala',
  },
  'riad laarous': {
    fr: 'Place Riad Laarous',
    ar: 'ساحة رياض العروس',
    phonetic: 'Riad Laarous',
  },
  'kaat benahid': {
    fr: 'Kaat Benahid',
    ar: 'قاعة بناهيض',
    gateFr: 'Dar El Bacha / Bab Taghzout',
    gateAr: 'دار الباشا / باب تغزوت',
    phonetic: 'Kaat Benahid',
  },
  gueliz: {
    fr: 'Guéliz',
    ar: 'كليز',
    gateFr: 'Av. Mohammed V / Place 16 Novembre',
    gateAr: 'شارع محمد الخامس / 16 نونبر',
    phonetic: 'Gueliz',
  },
  hivernage: {
    fr: 'L’Hivernage',
    ar: 'الحي الشتوي (إيفرناج)',
    gateFr: 'Avenue Echouhada / Menara Mall',
    gateAr: 'شارع الشهداء',
    phonetic: 'L’Hivernage',
  },
  majorelle: {
    fr: 'Jardin Majorelle',
    ar: 'حديقة ماجوريل',
    gateFr: 'Rue Yves Saint Laurent',
    gateAr: 'شارع إيف سان لوران',
    phonetic: 'Majorelle',
  },
  semlalia: {
    fr: 'Quartier Semlalia',
    ar: 'حي السملالية',
    gateFr: 'Faculté des Sciences',
    gateAr: 'كلية العلوم',
    phonetic: 'Semlalia',
  },
  'victor hugo': {
    fr: 'Lycée Victor Hugo',
    ar: 'ثانوية فيكتور هيغو',
    gateFr: 'Route de Targa',
    gateAr: 'طريق تاركة',
    phonetic: 'Victor Hugo',
  },
  targa: {
    fr: 'Quartier Targa',
    ar: 'حي تاركة',
    gateFr: 'Route de Targa',
    gateAr: 'طريق تاركة',
    phonetic: 'Targa',
  },
  palmeraie: {
    fr: 'La Palmeraie',
    ar: 'النخيل (لا بالميري)',
    gateFr: 'Circuit de la Palmeraie',
    gateAr: 'مدار النخيل',
    phonetic: 'La Palmeraie',
  },
  'bab aylen': {
    fr: 'Bab Aylan',
    ar: 'باب أيلان',
    gateFr: 'Porte est de la Médina',
    gateAr: 'الباب الشرقي للمدينة',
    phonetic: 'Bab Aylan',
  },
  'sidi youssef ben ali': {
    fr: 'Sidi Youssef Ben Ali',
    ar: 'سيدي يوسف بن علي',
    gateFr: 'SYBA / Bab Aghmat',
    gateAr: 'باب أغمات',
    phonetic: 'Sidi Youssef Ben Ali',
  },
  daoudiate: {
    fr: 'Daoudiate',
    ar: 'الداوديات',
    gateFr: 'Avenue Allal El Fassi',
    gateAr: 'شارع علال الفاسي',
    phonetic: 'Daoudiate',
  },
  mabrouka: {
    fr: 'Hay Mabrouka',
    ar: 'حي مبروكة',
    gateFr: 'Route de Safi',
    gateAr: 'طريق آسفي',
    phonetic: 'Hay Mabrouka',
  },
  'massira (1 3)': {
    fr: 'Hay Massira (1–3)',
    ar: 'حي المسيرة',
    phonetic: 'El-Massira',
  },
  'massira 1 3': {
    fr: 'Hay Massira (1–3)',
    ar: 'حي المسيرة',
    phonetic: 'El-Massira',
  },
  'hay hassani': {
    fr: 'Hay Hassani',
    ar: 'الحي الحسني',
    gateFr: 'Avenue d’Essaouira',
    gateAr: 'شارع الصويرة',
    phonetic: 'Hay Hassani',
  },
  azli: {
    fr: 'Quartier Azli',
    ar: 'حي أزلي',
    phonetic: 'Azli',
  },
  iziki: {
    fr: 'Quartier Iziki',
    ar: 'حي إيزيكي',
    phonetic: 'Iziki',
  },
  socoma: {
    fr: 'Quartier Socoma',
    ar: 'حي صوكوما',
    phonetic: 'Socoma',
  },
  mhamid: {
    fr: 'Quartier M’hamid',
    ar: 'حي المحاميد',
    phonetic: 'El-Mhamid',
  },
  'menara airport rak': {
    fr: 'Aéroport Marrakech-Ménara (RAK)',
    ar: 'مطار مراكش المنارة',
    gateFr: 'Hall des départs / Taxi officiel',
    gateAr: 'باب المغادرة / طاكسي رسمي',
    phonetic: 'Matar Marrakech el-Menara',
  },
  'marrakech train station gare oncf': {
    fr: 'Gare ONCF de Marrakech',
    ar: 'محطة القطار مراكش',
    gateFr: 'Avenue Hassan II / Supratours',
    gateAr: 'شارع الحسن الثاني / سوبراتور',
    phonetic: 'Mahattat el-Qitar Marrakech',
  },
};

const AGADIR_QUARTER_PHRASES: Record<string, LocalizedPlaceHint> = {
  'secteur balneaire': {
    fr: 'Secteur Balnéaire (Plage / Corniche)',
    ar: 'القطاع السياحي (الكورنيش)',
    gateFr: 'Boulevard du 20 Août / Corniche promenade',
    phonetic: 'Sek-ter Bal-nay-er',
    landmarkTipFrench: 'Boulevard du 20 Août / Corniche promenade',
  },
  'marina agadir': {
    fr: 'Marina d’Agadir',
    ar: 'مارينا أكادير',
    gateFr: 'Marina Agadir roundabout / Bd Mohammed V',
    phonetic: 'Ma-ri-na d-A-ga-dir',
    landmarkTipFrench: 'Marina Agadir roundabout / Boulevard Mohammed V',
  },
  'founty baie des palmiers': {
    fr: 'Founty (Baie des Palmiers)',
    ar: 'فونتي (خليج النخيل)',
    gateFr: 'Boulevard du 20 Août Sud',
    phonetic: 'Foun-ti',
    landmarkTipFrench: 'Boulevard du 20 Août South (resort avenue)',
  },
  'secteur residentiel suisse': {
    fr: 'Quartier Suisse (Secteur Résidentiel)',
    ar: 'الحي السويسري',
    gateFr: 'Av. du Général Kettani / Bd Hassan II',
    phonetic: 'Kar-tyeh Swees',
    landmarkTipFrench: 'Avenue du Général Kettani / Boulevard Hassan II',
  },
  'nouveau talborjt': {
    fr: 'Nouveau Talborjt',
    ar: 'تالبرجت الجديدة',
    gateFr: 'Bd Mohammed V / Av. des FAR',
    phonetic: 'Nou-vo Tal-borjt',
    landmarkTipFrench: 'Boulevard Mohammed V / Avenue des FAR',
  },
  talborjt: {
    fr: 'Talborjt (Avenue Kennedy)',
    ar: 'تالبرجت',
    gateFr: 'Place Talborjt / Av. du Président Kennedy',
    phonetic: 'Tal-borjt',
    landmarkTipFrench: 'Place Talborjt / Avenue du Président Kennedy',
  },
  charaf: {
    fr: 'Quartier Charaf',
    ar: 'حي شرف',
    gateFr: 'Bd Hassan II / Hôpital Hassan II',
    phonetic: 'Cha-raf',
    landmarkTipFrench: 'Boulevard Hassan II / Hôpital Hassan II',
  },
  'anza plage': {
    fr: 'Anza Plage',
    ar: 'شاطئ أنزا',
    gateFr: 'Corniche d’Anza / Route d’Essaouira (N1)',
    phonetic: 'Cha-ti An-za',
    landmarkTipFrench: 'Corniche d’Anza / Route d’Essaouira (N1)',
  },
  bensergao: {
    fr: 'Bensergao',
    ar: 'بنسركاو',
    gateFr: 'Av. des FAR / Centre Bensergao',
    phonetic: 'Ben-ser-gao',
    landmarkTipFrench: 'Avenue des Forces Armées Royales / Bensergao center',
  },
  dakhla: {
    fr: 'Cité Dakhla',
    ar: 'حي الداخلة',
    gateFr: 'Av. Abderrahim Bouabid / Rond-point Dakhla',
    phonetic: 'Dakh-la',
    landmarkTipFrench: 'Avenue Abderrahim Bouabid / Rond-point Dakhla',
  },
  salam: {
    fr: 'Cité Salam',
    ar: 'حي السلام',
    gateFr: 'Av. Abderrahim Bouabid / Mosquée Salam',
    phonetic: 'Sa-lam',
    landmarkTipFrench: 'Avenue Abderrahim Bouabid / Mosquée Salam',
  },
  'al houda': {
    fr: 'Cité Al Houda',
    ar: 'حي الهدى',
    gateFr: 'Avenue Taza / Station BHNS Al Houda',
    phonetic: 'El Hou-da',
    landmarkTipFrench: 'Avenue Taza / BHNS Al Houda station',
  },
  tilila: {
    fr: 'Quartier Tilila',
    ar: 'حي تيليلا',
    gateFr: 'Avenue Al Khawarizmi / Place Tilila',
    phonetic: 'Ti-li-la',
    landmarkTipFrench: 'Avenue Al Khawarizmi / Tilila main square',
  },
  'hay mohammadi': {
    fr: 'Hay Mohammadi',
    ar: 'الحي المحمدي',
    gateFr: 'Bd du 11 Janvier / Rond-point Hay Mohammadi',
    phonetic: 'Hay Mo-ham-ma-di',
    landmarkTipFrench: 'Boulevard du 11 Janvier / Hay Mohammadi roundabout',
  },
  'al wifaq': {
    fr: 'Cité Al Wifaq',
    ar: 'حي الوفاق',
    gateFr: 'Avenue Hassan I / Al Wifaq',
    phonetic: 'El Wi-faq',
    landmarkTipFrench: 'Avenue Hassan I / Al Wifaq boulevard',
  },
  tikiouine: {
    fr: 'Tikiouine',
    ar: 'تيكيوين',
    gateFr: 'Av. des FAR / Terminus BHNS El Hajeb',
    phonetic: 'Ti-ki-win',
    landmarkTipFrench: 'Avenue des FAR / El Hajeb BHNS terminus',
  },
  'agadir al massira airport aga': {
    fr: 'Aéroport Agadir Al Massira (AGA)',
    ar: 'مطار أكادير المسيرة',
    gateFr: 'Départs / Station Grand Taxi officiel',
    phonetic: 'Ma-tar A-ga-dir El Ma-si-ra',
    landmarkTipFrench: 'Official Grand Taxi rank & AE Aerobus bay outside Arrivals',
  },
  'agadir bus station gare routiere al massira': {
    fr: 'Gare Routière d’Agadir (Al Massira)',
    ar: 'المحطة الطرقية أكادير (المسيرة)',
    gateFr: 'Boulevard Hassan I / Al Massira',
    phonetic: 'El Ma-ha-ta Et-tou-rou-qi-ya',
    landmarkTipFrench: 'Main coach exit on Boulevard Hassan I / Al Massira',
  },
};

function normalizeLookup(value?: string): string {
  return (value ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`]/g, '')
    .replace(/[-–—_/()]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function findNeighborhoodDriverHint(
  cityId?: string,
  neighborhood?: string
): LocalizedPlaceHint | undefined {
  const key = normalizeLookup(neighborhood);
  if (!key) return undefined;
  const cityKey = normalizeLookup(cityId);
  if (cityKey === 'agadir') return AGADIR_QUARTER_PHRASES[key];
  if (cityKey === 'marrakech') return MARRAKECH_QUARTER_PHRASES[key];
  return MARRAKECH_QUARTER_PHRASES[key] ?? AGADIR_QUARTER_PHRASES[key];
}
