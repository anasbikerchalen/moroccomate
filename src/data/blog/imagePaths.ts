import type { BlogImageKey } from './types';

export const BLOG_IMAGE_PUBLIC_PATHS: Record<BlogImageKey, string> = {
  'marrakech-courtyard': '/images/blog/marrakech-courtyard.webp',
  'marrakech-airport-transport': '/images/blog/marrakech-airport-transport.jpg',
  'marrakech-bus-19': '/images/blog/marrakech-bus-19.jpg',
  'marrakech-airport-taxi': '/images/blog/marrakech-airport-taxi.jpg',
  'fes-craft': '/images/blog/fes-craft.webp',
  'riad-courtyard': '/images/blog/riad-courtyard.webp',
  'essaouira-ramparts': '/images/blog/essaouira-ramparts.webp',
  'chefchaouen-blue': '/images/blog/chefchaouen-blue.webp',
  'sahara-dunes': '/images/blog/sahara-dunes.webp',
  'agadir-bay-dining': '/images/blog/agadir-bay-dining.webp',
  'agadir-marina-dining': '/images/blog/agadir-marina-dining.webp',
  'agadir-beachfront-table': '/images/blog/agadir-beachfront-table.webp',
  'agadir-seaview-sunset': '/images/blog/agadir-seaview-sunset.webp',
  'agadir-traditional-dining': '/images/blog/agadir-traditional-dining.webp',
  'agadir-seafood-dining': '/images/blog/agadir-seafood-dining.webp',
  'marrakech-rooftop-dining': '/images/blog/marrakech-rooftop-dining.webp',
  'marrakech-vegetarian-dining': '/images/blog/marrakech-vegetarian-dining.webp',
  'marrakech-italian-dining': '/images/blog/marrakech-italian-dining.webp',
  'marrakech-traditional-dining': '/images/blog/marrakech-traditional-dining.webp',
  'marrakech-family-dining': '/images/blog/marrakech-family-dining.webp',
  'marrakech-dinner-dining': '/images/blog/marrakech-dinner-dining.webp',
  'marrakech-cheap-dining': '/images/blog/marrakech-cheap-dining.webp',
};

export function resolveBlogPublicImagePath(imageKey: string): string {
  return (
    BLOG_IMAGE_PUBLIC_PATHS[imageKey as BlogImageKey] ||
    `/images/blog/${imageKey}.webp`
  );
}
