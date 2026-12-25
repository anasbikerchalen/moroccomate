/**
 * Helpers to normalize legacy Google Maps links (`?q=...`, `/maps/place/...`)
 * into reliable modern Google Maps Directions and Search URLs.
 */

export interface MapsLinkInput {
  googleMapsUrl?: string;
  lat?: number | null;
  lng?: number | null;
  googlePlaceId?: string;
  query?: string;
}

function isValidCoord(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value !== 0;
}

function extractLegacyQuery(url: string): string | null {
  try {
    const parsed = new URL(url);
    const q = parsed.searchParams.get('q') || parsed.searchParams.get('query');
    return q ? q.trim() : null;
  } catch {
    return null;
  }
}

function isExactGoogleMapsUrl(url: string): boolean {
  return (
    /google\.[^/]+\/maps\/dir\//i.test(url) ||
    /google\.[^/]+\/maps\/search\/.+\/data=!/i.test(url) ||
    /google\.[^/]+\/maps\/place\//i.test(url) ||
    /maps\.app\.goo\.gl\//i.test(url) ||
    /goo\.gl\/maps\//i.test(url)
  );
}

/**
 * Returns a reliable Google Maps Directions URL (`dir/?api=1&destination=...`).
 * Preserves exact Google Maps place/CID URLs (`/data=!`, `/maps/place/`, `maps.app.goo.gl`, `/maps/dir/`).
 */
export function buildDirectionsUrl({
  googleMapsUrl,
  lat,
  lng,
  googlePlaceId,
  query,
}: MapsLinkInput): string {
  const raw = typeof googleMapsUrl === 'string' ? googleMapsUrl.trim() : '';

  if (raw && isExactGoogleMapsUrl(raw)) {
    return raw;
  }

  const placeId = typeof googlePlaceId === 'string' ? googlePlaceId.trim() : '';
  const fallbackQuery = (query || (raw ? extractLegacyQuery(raw) : '') || '').trim();

  if (placeId && fallbackQuery) {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fallbackQuery)}&destination_place_id=${encodeURIComponent(placeId)}`;
  }

  if (isValidCoord(lat) && isValidCoord(lng)) {
    return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  }

  if (fallbackQuery) {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fallbackQuery)}`;
  }

  return raw || 'https://www.google.com/maps';
}

/**
 * Returns a reliable Google Maps Place/Search URL (`search/?api=1&query=...`)
 * for viewing photos, hours, and reviews on Google Maps.
 * Preserves exact Google Maps place/CID URLs (`/data=!`, `/maps/place/`, `maps.app.goo.gl`).
 */
export function buildMapsSearchUrl({
  googleMapsUrl,
  lat,
  lng,
  googlePlaceId,
  query,
}: MapsLinkInput): string {
  const raw = typeof googleMapsUrl === 'string' ? googleMapsUrl.trim() : '';

  if (raw && (/google\.[^/]+\/maps\/search\/.+\/data=!/i.test(raw) || /google\.[^/]+\/maps\/place\//i.test(raw) || /maps\.app\.goo\.gl\//i.test(raw) || /goo\.gl\/maps\//i.test(raw))) {
    return raw;
  }

  const placeId = typeof googlePlaceId === 'string' ? googlePlaceId.trim() : '';
  const fallbackQuery = (query || (raw ? extractLegacyQuery(raw) : '') || '').trim();

  if (placeId && fallbackQuery) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fallbackQuery)}&query_place_id=${encodeURIComponent(placeId)}`;
  }

  if (isValidCoord(lat) && isValidCoord(lng)) {
    return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  }

  if (fallbackQuery) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fallbackQuery)}`;
  }

  return raw || 'https://www.google.com/maps';
}
