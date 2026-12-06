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
};
