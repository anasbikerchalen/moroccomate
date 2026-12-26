import type { NeighborhoodRoute, NeighborhoodZoneGroup } from '../schema';
import { MARRAKECH_JEMAA_EL_FNA_ROUTES, MARRAKECH_ZONES } from './marrakech.jemaaElFna.data';
import { MARRAKECH_RESEARCHED_PAIR_ROUTES } from './marrakech.pairs.data';
import { MARRAKECH_COMPLETION_ROUTES } from './marrakech.completion.data';
import { MARRAKECH_HUB_ROUTES } from './marrakech.hubs.data';
import { AGADIR_ROUTES, AGADIR_ZONES } from './agadir.data';

/**
 * NEIGHBORHOOD ZONES (OPTIONAL GROUPING)
 * ---------------------------------------------------------------------------
 * Groups neighborhoods that share car-free access or drop-off gates
 * (e.g. Medina neighborhoods vs Ville Nouvelle).
 */
export const NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [
  ...MARRAKECH_ZONES,
  ...AGADIR_ZONES,
];

/**
 * NEIGHBORHOOD-TO-NEIGHBORHOOD ROUTES (INTRA-CITY)
 * ---------------------------------------------------------------------------
 * Defines how a tourist moves from one neighborhood to another inside a city,
 * with transport options, prices, info, guides, and advices.
 */
export const NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  ...MARRAKECH_JEMAA_EL_FNA_ROUTES,
  ...MARRAKECH_RESEARCHED_PAIR_ROUTES,
  ...MARRAKECH_COMPLETION_ROUTES,
  ...MARRAKECH_HUB_ROUTES,
  ...AGADIR_ROUTES,
];
