import type { Bounds, Station, TransitSystem } from './types';
import {
  CURRENT_PATHS,
  FUTURE_PATHS,
  LINES,
  LINES_FOR_ERA,
  STATIONS,
} from './seattle-link';

function computeBounds(stations: Station[]): Bounds {
  const lats = stations.map((s) => s.lat);
  const lngs = stations.map((s) => s.lng);
  return {
    minLat: Math.min(...lats),
    maxLat: Math.max(...lats),
    minLng: Math.min(...lngs),
    maxLng: Math.max(...lngs),
  };
}

const seattleLink: TransitSystem = {
  id: 'seattle-link',
  name: 'Seattle Link',
  lines: LINES,
  stations: STATIONS,
  currentPaths: CURRENT_PATHS,
  futurePaths: FUTURE_PATHS,
  linesForEra: LINES_FOR_ERA,
  bounds: computeBounds(STATIONS),
};

const SYSTEMS: Record<string, TransitSystem> = {
  [seattleLink.id]: seattleLink,
};

/** The default (and, in v1, only) transit system. */
export const DEFAULT_SYSTEM = seattleLink;

/** Resolve a system by id; falls back to the default. v1 always returns Seattle Link. */
export function getSystem(id?: string): TransitSystem {
  return (id && SYSTEMS[id]) || DEFAULT_SYSTEM;
}

export * from './types';
export {
  ERAS,
  LINES,
  LINES_FOR_ERA,
  stationLinesForEra,
  stationVisibleInEra,
} from './seattle-link';
