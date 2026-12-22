import marrakechCourtyardImg from '../../assets/images/blog_marrakech_courtyard_1795297727711.webp';
import fesCraftImg from '../../assets/images/blog_fes_tannery_craft_1795297727609.webp';
import riadCourtyardImg from '../../assets/images/blog_riad_courtyard_stay_1795297727755.webp';
import essaouiraRampartsImg from '../../assets/images/blog_essaouira_ramparts_1795297728937.webp';
import chefchaouenBlueImg from '../../assets/images/blog_chefchaouen_blue_1795297727706.webp';
import saharaDunesImg from '../../assets/images/blog_sahara_dunes_dawn_1795297727745.webp';
import agadirBayDiningImg from '../../assets/images/agadir_bay_dining_1795721803392.webp';
import agadirMarinaDiningImg from '../../assets/images/agadir_marina_dining_1795721804204.webp';
import agadirBeachfrontTableImg from '../../assets/images/agadir_beachfront_table_1795721804998.webp';
import agadirSeaviewSunsetImg from '../../assets/images/agadir_seaview_sunset_1795721805010.webp';
import agadirTraditionalDiningImg from '../../assets/images/agadir_traditional_dining_1795892897518.webp';
import agadirSeafoodDiningImg from '../../assets/images/agadir_seafood_dining_1795893585780.webp';
import marrakechAirportTransportImg from '../../assets/images/marrakech_ville_nouvelle_1796852072073.jpg';
import marrakechBus19Img from '../../assets/images/marrakech_city_bus_1796852071275.jpg';
import marrakechAirportTaxiImg from '../../assets/images/marrakech_petit_taxi_1796852070397.jpg';
import marrakechRooftopDiningImg from '../../assets/images/quizzes/eat/eat_quiz_rooftop.webp';
import marrakechVegetarianDiningImg from '../../assets/images/quizzes/eat/eat_quiz_veg.webp';
import marrakechItalianDiningImg from '../../assets/images/quizzes/eat/eat_quiz_cuisine_international_fusion.webp';
import marrakechTraditionalDiningImg from '../../assets/images/quizzes/eat/eat_quiz_cuisine_traditional_moroccan.webp';
import marrakechFamilyDiningImg from '../../assets/images/garden_courtyard_dining_1791664460105.webp';
import marrakechDinnerDiningImg from '../../assets/images/quizzes/eat/eat_quiz_dinner.webp';
import marrakechCheapDiningImg from '../../assets/images/quizzes/eat/eat_quiz_street_food_1786297402997.webp';
import type { BlogImageKey } from '../../data/blog/types';

export interface BlogImageAsset {
  src: string;
  publicPath: string;
  defaultAlt: string;
}

export const BLOG_IMAGE_MAP: Record<BlogImageKey, BlogImageAsset> = {
  'marrakech-courtyard': {
    src: marrakechCourtyardImg,
    publicPath: '/images/blog/marrakech-courtyard.webp',
    defaultAlt: 'Sunlit Marrakech medina courtyard restaurant table shaded by olive trees',
  },
  'marrakech-airport-transport': {
    src: marrakechAirportTransportImg,
    publicPath: '/images/blog/marrakech-airport-transport.jpg',
    defaultAlt: 'Marrakech avenue lined with beige taxis heading toward the city center and Atlas Mountains',
  },
  'marrakech-bus-19': {
    src: marrakechBus19Img,
    publicPath: '/images/blog/marrakech-bus-19.jpg',
    defaultAlt: 'Marrakech urban shuttle bus stopping along a palm-lined avenue near the Medina',
  },
  'marrakech-airport-taxi': {
    src: marrakechAirportTaxiImg,
    publicPath: '/images/blog/marrakech-airport-taxi.jpg',
    defaultAlt: 'Beige Marrakech petit taxi driving past historic sandstone Medina walls',
  },
  'fes-craft': {
    src: fesCraftImg,
    publicPath: '/images/blog/fes-craft.webp',
    defaultAlt: 'Master zellige artisan assembling hand-cut cobalt ceramic tiles in Fès',
  },
  'riad-courtyard': {
    src: riadCourtyardImg,
    publicPath: '/images/blog/riad-courtyard.webp',
    defaultAlt: 'Carved cedarwood balcony and marble fountain in a historic Fès riad courtyard',
  },
  'essaouira-ramparts': {
    src: essaouiraRampartsImg,
    publicPath: '/images/blog/essaouira-ramparts.webp',
    defaultAlt: 'Atlantic swell breaking beside Essaouira sandstone ramparts and blue fishing boats',
  },
  'chefchaouen-blue': {
    src: chefchaouenBlueImg,
    publicPath: '/images/blog/chefchaouen-blue.webp',
    defaultAlt: 'Quiet stepped blue-washed alleyway and cedar doorway in Chefchaouen',
  },
  'sahara-dunes': {
    src: saharaDunesImg,
    publicPath: '/images/blog/sahara-dunes.webp',
    defaultAlt: 'First dawn light dividing golden Erg Chebbi sand dunes in Merzouga',
  },
  'agadir-bay-dining': {
    src: agadirBayDiningImg,
    publicPath: '/images/blog/agadir-bay-dining.webp',
    defaultAlt: 'Sunlit Agadir Bay terrace table with ceramic tagine and grilled Atlantic sea bream',
  },
  'agadir-marina-dining': {
    src: agadirMarinaDiningImg,
    publicPath: '/images/blog/agadir-marina-dining.webp',
    defaultAlt: 'Golden hour along Agadir Marina promenade with docked yachts and candlelit quay tables',
  },
  'agadir-beachfront-table': {
    src: agadirBeachfrontTableImg,
    publicPath: '/images/blog/agadir-beachfront-table.webp',
    defaultAlt: 'Beachfront restaurant deck steps from Agadir Beach with grilled seafood and palm shade',
  },
  'agadir-seaview-sunset': {
    src: agadirSeaviewSunsetImg,
    publicPath: '/images/blog/agadir-seaview-sunset.webp',
    defaultAlt: 'Elevated panoramic sea-view terrace overlooking Agadir Bay at Atlantic sunset',
  },
  'agadir-traditional-dining': {
    src: agadirTraditionalDiningImg,
    publicPath: '/images/blog/agadir-traditional-dining.webp',
    defaultAlt: 'Traditional Moroccan clay-pot tagine, flaky pastilla, tafarnoute bread, and mint tea in Agadir',
  },
  'agadir-seafood-dining': {
    src: agadirSeafoodDiningImg,
    publicPath: '/images/blog/agadir-seafood-dining.webp',
    defaultAlt: 'Charcoal-grilled whole sea bream, Agadir sardines, calamari, prawns, and green chermoula overlooking the fishing harbor',
  },
  'marrakech-rooftop-dining': {
    src: marrakechRooftopDiningImg,
    publicPath: '/images/blog/marrakech-rooftop-dining.webp',
    defaultAlt: 'Sunset terrace dining overlooking Marrakech medina rooftops with lanterns and warm terracotta walls',
  },
  'marrakech-vegetarian-dining': {
    src: marrakechVegetarianDiningImg,
    publicPath: '/images/blog/marrakech-vegetarian-dining.webp',
    defaultAlt: 'Colorful plant-based Moroccan salads, vegetable tagines, and fresh herbs served on a sunlit Marrakech table',
  },
  'marrakech-italian-dining': {
    src: marrakechItalianDiningImg,
    publicPath: '/images/blog/marrakech-italian-dining.webp',
    defaultAlt: 'Refined Mediterranean and Italian dishes plated in a warm candlelit Marrakech restaurant',
  },
  'marrakech-traditional-dining': {
    src: marrakechTraditionalDiningImg,
    publicPath: '/images/blog/marrakech-traditional-dining.webp',
    defaultAlt: 'Traditional Moroccan clay-pot tagine, slow-cooked lamb, salads, and khobz bread in Marrakech',
  },
  'marrakech-family-dining': {
    src: marrakechFamilyDiningImg,
    publicPath: '/images/blog/marrakech-family-dining.webp',
    defaultAlt: 'Spacious shaded garden courtyard table in Marrakech suited for relaxed family meals',
  },
  'marrakech-dinner-dining': {
    src: marrakechDinnerDiningImg,
    publicPath: '/images/blog/marrakech-dinner-dining.webp',
    defaultAlt: 'Atmospheric candlelit evening dinner table in Marrakech with warm lighting and refined plating',
  },
  'marrakech-cheap-dining': {
    src: marrakechCheapDiningImg,
    publicPath: '/images/blog/marrakech-cheap-dining.webp',
    defaultAlt: 'Affordable Marrakech street food grills, fresh khobz bread, and classic local snacks',
  },
};
