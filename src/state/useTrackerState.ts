import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type MapView from 'react-native-maps';
import { router, useLocalSearchParams } from 'expo-router';

import {
  DEFAULT_SYSTEM,
  LINES_FOR_ERA,
  stationLinesForEra,
  stationVisibleInEra,
  type Era,
  type LineId,
  type Station,
  type TransitSystem,
} from '@/data';

const ERAS: Era[] = ['current', 'future'];

function isEra(value: unknown): value is Era {
  return typeof value === 'string' && (ERAS as string[]).includes(value);
}

export interface TrackerState {
  system: TransitSystem;
  era: Era;
  setEra: (era: Era) => void;
  activeLines: Set<LineId>;
  toggleLineFilter: (lineId: LineId) => void;
  selectedStation: Station | null;
  selectStation: (id: string) => void;
  clearSelection: () => void;
  filteredStations: Station[];
  navigateStation: (dir: -1 | 1) => void;
  canNavigatePrev: boolean;
  canNavigateNext: boolean;
  totalStations: number;
  mapRef: React.RefObject<MapView | null>;
}

/**
 * Central state for the map experience, mirrored to the route params `view` and
 * `station` so deep links and shares round-trip. Uses replace semantics (via
 * router.setParams) for era/filter/selection changes so we don't grow history.
 */
export function useTrackerState(system: TransitSystem = DEFAULT_SYSTEM): TrackerState {
  const params = useLocalSearchParams<{ view?: string; station?: string }>();
  const mapRef = useRef<MapView | null>(null);

  const era: Era = isEra(params.view) ? params.view : 'current';

  const [activeLines, setActiveLines] = useState<Set<LineId>>(
    () => new Set(LINES_FOR_ERA[era]),
  );

  // Reset the active line set whenever the era changes (including via deep link).
  const prevEra = useRef<Era>(era);
  useEffect(() => {
    if (prevEra.current !== era) {
      prevEra.current = era;
      setActiveLines(new Set(LINES_FOR_ERA[era]));
    }
  }, [era]);

  const setEra = useCallback((next: Era) => {
    router.setParams({ view: next });
  }, []);

  const stationsById = useMemo(() => {
    const map = new Map<string, Station>();
    system.stations.forEach((s) => map.set(s.id, s));
    return map;
  }, [system]);

  const focusStation = useCallback((station: Station) => {
    mapRef.current?.animateToRegion(
      {
        latitude: station.lat,
        longitude: station.lng,
        latitudeDelta: 0.08,
        longitudeDelta: 0.08,
      },
      400,
    );
  }, []);

  const selectStation = useCallback(
    (id: string) => {
      const station = stationsById.get(id);
      if (!station) return;
      router.setParams({ station: id });
      focusStation(station);
    },
    [stationsById, focusStation],
  );

  const clearSelection = useCallback(() => {
    router.setParams({ station: undefined });
  }, []);

  const toggleLineFilter = useCallback((lineId: LineId) => {
    setActiveLines((prev) => {
      const next = new Set(prev);
      if (next.has(lineId)) {
        // Never allow zero active lines.
        if (next.size === 1) return prev;
        next.delete(lineId);
      } else {
        next.add(lineId);
      }
      return next;
    });
  }, []);

  const filteredStations = useMemo(() => {
    return system.stations.filter((station) => {
      if (!stationVisibleInEra(station, era)) return false;
      const lines = stationLinesForEra(station, era);
      return lines.some((l) => activeLines.has(l));
    });
  }, [system, era, activeLines]);

  const selectedStation = useMemo(() => {
    if (!params.station) return null;
    return stationsById.get(params.station) ?? null;
  }, [params.station, stationsById]);

  const selectedIndex = useMemo(() => {
    if (!selectedStation) return -1;
    return filteredStations.findIndex((s) => s.id === selectedStation.id);
  }, [filteredStations, selectedStation]);

  const canNavigatePrev = selectedIndex > 0;
  const canNavigateNext =
    selectedIndex >= 0 && selectedIndex < filteredStations.length - 1;

  const navigateStation = useCallback(
    (dir: -1 | 1) => {
      if (selectedIndex < 0) return;
      const nextIndex = selectedIndex + dir;
      if (nextIndex < 0 || nextIndex >= filteredStations.length) return;
      selectStation(filteredStations[nextIndex].id);
    },
    [selectedIndex, filteredStations, selectStation],
  );

  return {
    system,
    era,
    setEra,
    activeLines,
    toggleLineFilter,
    selectedStation,
    selectStation,
    clearSelection,
    filteredStations,
    navigateStation,
    canNavigatePrev,
    canNavigateNext,
    totalStations: filteredStations.length,
    mapRef,
  };
}
