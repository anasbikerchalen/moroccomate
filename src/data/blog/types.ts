import type { AppLanguage } from '../../utils/localeRouting';

export type BlogDesk = 'guides' | 'food' | 'stays' | 'craft' | 'routes' | 'transport' | 'etiquette';

export type BlogImageKey =
  | 'marrakech-courtyard'
  | 'marrakech-airport-transport'
  | 'marrakech-bus-19'
  | 'marrakech-airport-taxi'
  | 'fes-craft'
  | 'riad-courtyard'
  | 'essaouira-ramparts'
  | 'chefchaouen-blue'
  | 'sahara-dunes'
  | 'agadir-bay-dining'
  | 'agadir-marina-dining'
  | 'agadir-beachfront-table'
  | 'agadir-seaview-sunset'
  | 'agadir-traditional-dining'
  | 'agadir-seafood-dining'
  | 'marrakech-rooftop-dining'
  | 'marrakech-vegetarian-dining'
  | 'marrakech-italian-dining'
  | 'marrakech-traditional-dining'
  | 'marrakech-family-dining'
  | 'marrakech-dinner-dining'
  | 'marrakech-cheap-dining';

export type PlaceRef =
  | {
      kind: 'place';
      city: string;
      category: 'food' | 'sleep' | 'shopping';
      slug: string;
    }
  | {
      kind: 'things';
      city: string;
      slug: string;
    };

export type InlineSegment =
  | { type: 'text'; text: string }
  | { type: 'strong'; text: string }
  | { type: 'place'; label: string; ref: PlaceRef }
  | { type: 'blog'; label: string; slug: string }
  | { type: 'link'; label: string; to: string }
  | {
      type: 'finder';
      label: string;
      city: string;
      category: 'food' | 'sleep' | 'things-to-do' | 'shopping';
    };

export type ArticleBlock =
  | { type: 'paragraph'; segments: InlineSegment[] }
  | { type: 'heading'; id: string; index: string; text: string }
  | {
      type: 'subheading';
      id: string;
      rank?: string;
      text: string;
      subtitle?: string;
      ref?: PlaceRef;
      address?: string;
      mapsUrl?: string;
    }
  | {
      type: 'quick-facts';
      items: Array<{ label: string; value: string }>;
    }
  | {
      type: 'jump-nav';
      title: string;
      items: Array<{ label: string; targetId: string }>;
    }
  | {
      type: 'comparison-table';
      columns: string[];
      rows: Array<{
        cells: Array<string | { label: string; targetId?: string; ref?: PlaceRef }>;
      }>;
    }
  | {
      type: 'bullet-list';
      ordered?: boolean;
      items: Array<{ lead?: string; segments: InlineSegment[] }>;
    }
  | { type: 'pullquote'; quote: string; attribution?: string }
  | { type: 'figure'; imageKey: BlogImageKey; figNumber: string; caption: string }
  | { type: 'place-dispatch'; note: string; ref: PlaceRef; compact?: boolean }
  | {
      type: 'field-ledger';
      title: string;
      tone?: 'neutral' | 'caution';
      rows: Array<{ label: string; value: string; detail?: string }>;
    };

export interface LocalizedArticleContent {
  title: string;
  deck: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords?: string[];
  authorName: string;
  authorRole: string;
  kickerCityLabel: string;
  heroCaption: string;
  blocks: ArticleBlock[];
  faqs?: Array<{ question: string; answer: string }>;
}

export interface BlogArticle {
  slug: string;
  issueNumber: string;
  desk: BlogDesk;
  cityId: string;
  publishedAt: string;
  readTimeMinutes: number;
  heroImageKey: BlogImageKey;
  featured?: boolean;
  linkedPlaces: PlaceRef[];
  featuredRestaurants?: string[];
  translations: Record<AppLanguage, LocalizedArticleContent>;
}
