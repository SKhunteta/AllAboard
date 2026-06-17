// Core domain types for AllAboard. These are intentionally transit-system-agnostic:
// Seattle Link is the only system in v1, but everything is loaded through a
// `TransitSystem` so a second network can be added without a rewrite.

export type Era = 'current' | 'future';

export type LineId = string;

export type StationStatus = 'open' | 'construction' | 'planned';

export type SegmentStatus = 'open' | 'planned';

/** Metadata for a single transit line. `color` is the official hex color. */
export interface LineMeta {
  name: string; // e.g. "1 Line"
  shortName: string; // e.g. "1" — matches the `line` field returned by the arrivals API
  color: string; // official hex, e.g. "#3DAE2B"
  descriptions?: {
    current: string | null;
    future: string | null;
  };
}

/** A latitude/longitude pair expressed as a [lat, lng] tuple (matches the web data). */
export type LatLng = [number, number];

/**
 * A station. Field names mirror the original web data exactly so the live backend
 * and the eventual full `constants.js` drop in without transformation.
 */
export interface Station {
  id: string;
  name: string;
  currentLines: LineId[];
  futureLines: LineId[];
  lat: number;
  lng: number;
  neighborhood: string;
  blurb: string;
  status: StationStatus;
  opened?: string; // ISO date, present for open stations
  plannedOpening?: string; // e.g. "Q3 2026", present for construction/planned stations
  notableFact: string | null;
}

/** A future-path segment that may be already open or still planned (rendered dashed). */
export interface Segment {
  status: SegmentStatus;
  points: LatLng[];
}

/** Geographic bounds used to frame the map. */
export interface Bounds {
  minLat: number;
  maxLat: number;
  minLng: number;
  maxLng: number;
}

/**
 * A complete transit system. v1 ships exactly one (Seattle Link); the picker is
 * deliberately omitted, but nothing outside the data layer hardcodes "Seattle".
 */
export interface TransitSystem {
  id: string;
  name: string;
  lines: Record<LineId, LineMeta>;
  stations: Station[];
  /** line id -> array of solid (open) polyline point arrays */
  currentPaths: Record<LineId, LatLng[][]>;
  /** line id -> array of segments (open or planned) */
  futurePaths: Record<LineId, Segment[]>;
  /** default active line set per era */
  linesForEra: Record<Era, LineId[]>;
  bounds: Bounds;
}
