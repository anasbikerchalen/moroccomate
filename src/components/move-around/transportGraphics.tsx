import React, { useState } from 'react';
import {
  Bus,
  DeviceMobile,
  Horse,
  PersonSimpleWalk,
  Taxi,
  Train,
} from '@phosphor-icons/react';
import petitTaxiImg from '../../assets/images/marrakech_petit_taxi_1796852070397.jpg';
import cityBusImg from '../../assets/images/marrakech_city_bus_1796852071275.jpg';
import rideAppImg from '../../assets/images/marrakech_ride_app_1796852071810.jpg';
import medinaWalkImg from '../../assets/images/marrakech_medina_walk_1796852071246.jpg';
import calecheImg from '../../assets/images/marrakech_caleche_carriage_1796852071702.jpg';
import villeNouvelleImg from '../../assets/images/marrakech_ville_nouvelle_1796852072073.jpg';
import { normalizeKey, type MoveAroundMode } from '../../move-around';
import { cn } from '../../utils/cn';

export const TRANSPORT_ARTWORK = {
  petitTaxi: petitTaxiImg,
  cityBus: cityBusImg,
  rideApp: rideAppImg,
  medinaWalk: medinaWalkImg,
  caleche: calecheImg,
  villeNouvelle: villeNouvelleImg,
} as const;

export function getModeArtwork(mode: MoveAroundMode): {
  src: string;
  alt: string;
  bgTint: string;
} {
  switch (mode) {
    case 'walk':
      return {
        src: medinaWalkImg,
        alt: 'Marrakech Medina pedestrian walkway and archway',
        bgTint: 'from-[#F6E8D8] to-[#EAD3BA]',
      };
    case 'petit-taxi':
      return {
        src: petitTaxiImg,
        alt: 'Beige Marrakech petit taxi beside sandstone arch',
        bgTint: 'from-[#F7EEDB] to-[#EAD7B6]',
      };
    case 'ride-app':
      return {
        src: rideAppImg,
        alt: 'Ride-hailing pickup along a palm-lined Marrakech boulevard',
        bgTint: 'from-[#EAEFF4] to-[#D9E2EC]',
      };
    case 'city-bus':
    case 'ctm-bus':
    case 'supratours-bus':
    case 'other-bus':
    case 'shuttle':
      return {
        src: cityBusImg,
        alt: 'Green Marrakech Hafila city bus at shaded bus stop',
        bgTint: 'from-[#E5EFE7] to-[#D0E2D4]',
      };
    case 'caleche':
      return {
        src: calecheImg,
        alt: 'Traditional Marrakech green and gold horse-drawn caleche',
        bgTint: 'from-[#F4EFE0] to-[#E6DBC0]',
      };
    default:
      return {
        src: villeNouvelleImg,
        alt: 'Marrakech avenue with taxis and Atlas horizon',
        bgTint: 'from-[#F5E9DC] to-[#E6CFC0]',
      };
  }
}

const MEDINA_QUARTERS = new Set([
  'jemaa el fna',
  'jemaa el fnaa',
  'djemaa el fna',
  'jamaa lafna',
  'mouassine',
  'mellah',
  'kasbah',
  'bab doukkala',
  'riad laarous',
  'kaat benahid',
  'bab aylen',
  'sidi youssef ben ali',
]);

export type ArrivalHubKind = 'airport' | 'train-station' | 'bus-terminal';

export function getArrivalHubKind(name?: string): ArrivalHubKind | undefined {
  const key = normalizeKey(name);
  if (!key) return undefined;
  if (key.includes('airport') || key.includes('aeroport') || key === 'rak' || key.includes('aga')) {
    return 'airport';
  }
  if (key.includes('train station') || key.includes('gare oncf') || key.includes('gare de')) {
    return 'train-station';
  }
  if (key.includes('bus station') || key.includes('gare routiere')) {
    return 'bus-terminal';
  }
  return undefined;
}

export function getNeighborhoodArtwork(neighborhood?: string): {
  src: string;
  districtType:
    | 'Airport & Train Station'
    | 'Medina Quarter'
    | 'Modern Avenue & Garden'
    | 'Oasis & Outer District';
  shortCue: string;
  hubKind?: ArrivalHubKind;
} {
  const hubKind = getArrivalHubKind(neighborhood);
  const norm = normalizeKey(neighborhood);
  if (hubKind === 'airport') {
    const isAga = norm.includes('agadir') || norm.includes('massira') || norm.includes('aga');
    return {
      src: villeNouvelleImg,
      districtType: 'Airport & Train Station',
      shortCue: isAga ? 'Flights · AGA arrivals' : 'Flights · RAK arrivals',
      hubKind: 'airport',
    };
  }
  if (hubKind === 'train-station') {
    return {
      src: villeNouvelleImg,
      districtType: 'Airport & Train Station',
      shortCue: 'ONCF rail · Avenue Hassan II',
      hubKind: 'train-station',
    };
  }
  if (hubKind === 'bus-terminal') {
    return {
      src: cityBusImg,
      districtType: 'Airport & Train Station',
      shortCue: 'Intercity coaches · Al Massira',
      hubKind: 'bus-terminal',
    };
  }
  const key = normalizeKey(neighborhood);
  if (key.includes('palmeraie')) {
    return {
      src: calecheImg,
      districtType: 'Oasis & Outer District',
      shortCue: 'Palm oasis roads',
    };
  }
  if (MEDINA_QUARTERS.has(key)) {
    return {
      src: medinaWalkImg,
      districtType: 'Medina Quarter',
      shortCue: 'Historic gates & lanes',
    };
  }
  return {
    src: villeNouvelleImg,
    districtType: 'Modern Avenue & Garden',
    shortCue: 'Wide taxi boulevards',
  };
}

function ModeFallbackIcon({ mode, className }: { mode?: MoveAroundMode; className?: string }) {
  switch (mode) {
    case 'walk':
      return <PersonSimpleWalk weight="duotone" className={className} />;
    case 'ride-app':
      return <DeviceMobile weight="duotone" className={className} />;
    case 'city-bus':
    case 'ctm-bus':
    case 'supratours-bus':
    case 'other-bus':
    case 'shuttle':
      return <Bus weight="duotone" className={className} />;
    case 'train':
    case 'tram':
      return <Train weight="duotone" className={className} />;
    case 'caleche':
      return <Horse weight="duotone" className={className} />;
    default:
      return <Taxi weight="duotone" className={className} />;
  }
}

export const TransportGraphicFrame: React.FC<{
  src: string;
  alt: string;
  mode?: MoveAroundMode;
  className?: string;
  imgClassName?: string;
}> = ({ src, alt, mode, className, imgClassName }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-gradient-to-br from-[#F7EFE2] to-[#ECE0CC] select-none',
        className
      )}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={cn('w-full h-full object-cover', imgClassName)}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 text-[#173042]/75 p-3">
          <ModeFallbackIcon mode={mode} className="w-7 h-7" />
        </div>
      )}
    </div>
  );
};

/**
 * Splits dense paragraphs into short, eye-scannable bullets without dropping factual data.
 */
export function splitTextToBullets(text?: string, maxItems = 3): string[] {
  if (!text) return [];
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];

  // Split on sentence boundaries or em-dash / semicolon pivots while preserving parenthetical figures
  const parts = cleaned
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"“])|\s+—\s+|;\s+/)
    .map((s) => s.trim().replace(/[.;]+$/, ''))
    .filter((s) => s.length > 3);

  if (parts.length <= 1 && cleaned.length > 130) {
    const commaParts = cleaned
      .split(/,\s+(?=[a-zA-Z0-9])/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (commaParts.length >= 2) {
      return commaParts.slice(0, maxItems);
    }
  }

  return parts.slice(0, maxItems);
}

/**
 * Returns a short lead sentence (<= ~140 chars) plus optional remaining bullets.
 */
export function splitHeadlineAndBullets(text?: string, maxBullets = 2): {
  lead: string;
  bullets: string[];
} {
  const all = splitTextToBullets(text, maxBullets + 1);
  if (all.length === 0) return { lead: '', bullets: [] };
  return {
    lead: all[0],
    bullets: all.slice(1, 1 + maxBullets),
  };
}
