import marrakechCourtyardImg from '../../assets/images/blog_marrakech_courtyard_1795297727711.jpg';
import fesCraftImg from '../../assets/images/blog_fes_tannery_craft_1795297727609.jpg';
import riadCourtyardImg from '../../assets/images/blog_riad_courtyard_stay_1795297727755.jpg';
import essaouiraRampartsImg from '../../assets/images/blog_essaouira_ramparts_1795297728937.jpg';
import chefchaouenBlueImg from '../../assets/images/blog_chefchaouen_blue_1795297727706.jpg';
import saharaDunesImg from '../../assets/images/blog_sahara_dunes_dawn_1795297727745.jpg';
import agadirBayDiningImg from '../../assets/images/agadir_bay_dining_1795721803392.jpg';
import agadirMarinaDiningImg from '../../assets/images/agadir_marina_dining_1795721804204.jpg';
import agadirBeachfrontTableImg from '../../assets/images/agadir_beachfront_table_1795721804998.jpg';
import agadirSeaviewSunsetImg from '../../assets/images/agadir_seaview_sunset_1795721805010.jpg';
import agadirTraditionalDiningImg from '../../assets/images/agadir_traditional_dining_1795892897518.jpg';
import agadirSeafoodDiningImg from '../../assets/images/agadir_seafood_dining_1795893585780.jpg';
import type { BlogImageKey } from '../../data/blog/types';

export interface BlogImageAsset {
  src: string;
  publicPath: string;
  defaultAlt: string;
}

export const BLOG_IMAGE_MAP: Record<BlogImageKey, BlogImageAsset> = {
  'marrakech-courtyard': {
    src: marrakechCourtyardImg,
    publicPath: '/images/blog/marrakech-courtyard.jpg',
    defaultAlt: 'Sunlit Marrakech medina courtyard restaurant table shaded by olive trees',
  },
  'fes-craft': {
    src: fesCraftImg,
    publicPath: '/images/blog/fes-craft.jpg',
    defaultAlt: 'Master zellige artisan assembling hand-cut cobalt ceramic tiles in Fès',
  },
  'riad-courtyard': {
    src: riadCourtyardImg,
    publicPath: '/images/blog/riad-courtyard.jpg',
    defaultAlt: 'Carved cedarwood balcony and marble fountain in a historic Fès riad courtyard',
  },
  'essaouira-ramparts': {
    src: essaouiraRampartsImg,
    publicPath: '/images/blog/essaouira-ramparts.jpg',
    defaultAlt: 'Atlantic swell breaking beside Essaouira sandstone ramparts and blue fishing boats',
  },
  'chefchaouen-blue': {
    src: chefchaouenBlueImg,
    publicPath: '/images/blog/chefchaouen-blue.jpg',
    defaultAlt: 'Quiet stepped blue-washed alleyway and cedar doorway in Chefchaouen',
  },
  'sahara-dunes': {
    src: saharaDunesImg,
    publicPath: '/images/blog/sahara-dunes.jpg',
    defaultAlt: 'First dawn light dividing golden Erg Chebbi sand dunes in Merzouga',
  },
  'agadir-bay-dining': {
    src: agadirBayDiningImg,
    publicPath: '/images/blog/agadir-bay-dining.jpg',
    defaultAlt: 'Sunlit Agadir Bay terrace table with ceramic tagine and grilled Atlantic sea bream',
  },
  'agadir-marina-dining': {
    src: agadirMarinaDiningImg,
    publicPath: '/images/blog/agadir-marina-dining.jpg',
    defaultAlt: 'Golden hour along Agadir Marina promenade with docked yachts and candlelit quay tables',
  },
  'agadir-beachfront-table': {
    src: agadirBeachfrontTableImg,
    publicPath: '/images/blog/agadir-beachfront-table.jpg',
    defaultAlt: 'Beachfront restaurant deck steps from Agadir Beach with grilled seafood and palm shade',
  },
  'agadir-seaview-sunset': {
    src: agadirSeaviewSunsetImg,
    publicPath: '/images/blog/agadir-seaview-sunset.jpg',
    defaultAlt: 'Elevated panoramic sea-view terrace overlooking Agadir Bay at Atlantic sunset',
  },
  'agadir-traditional-dining': {
    src: agadirTraditionalDiningImg,
    publicPath: '/images/blog/agadir-traditional-dining.jpg',
    defaultAlt: 'Traditional Moroccan clay-pot tagine, flaky pastilla, tafarnoute bread, and mint tea in Agadir',
  },
  'agadir-seafood-dining': {
    src: agadirSeafoodDiningImg,
    publicPath: '/images/blog/agadir-seafood-dining.jpg',
    defaultAlt: 'Charcoal-grilled whole sea bream, Agadir sardines, calamari, prawns, and green chermoula overlooking the fishing harbor',
  },
};
