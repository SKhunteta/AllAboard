import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, {
  Marker,
  Polyline,
  PROVIDER_DEFAULT,
  type Region,
} from 'react-native-maps';

import {
  LINES,
  stationLinesForEra,
  stationVisibleInEra,
  type Era,
  type LatLng,
  type LineId,
  type TransitSystem,
} from '@/data';

function toCoord([lat, lng]: LatLng) {
  return { latitude: lat, longitude: lng };
}

function regionFromSystem(system: TransitSystem): Region {
  const { minLat, maxLat, minLng, maxLng } = system.bounds;
  const latPad = Math.max((maxLat - minLat) * 0.2, 0.02);
  const lngPad = Math.max((maxLng - minLng) * 0.2, 0.02);
  return {
    latitude: (minLat + maxLat) / 2,
    longitude: (minLng + maxLng) / 2,
    latitudeDelta: maxLat - minLat + latPad,
    longitudeDelta: maxLng - minLng + lngPad,
  };
}

interface Props {
  system: TransitSystem;
  era: Era;
  activeLines: Set<LineId>;
  selectedStationId: string | null;
  onSelectStation: (id: string) => void;
  mapRef: React.RefObject<MapView | null>;
}

export function LinkMap({
  system,
  era,
  activeLines,
  selectedStationId,
  onSelectStation,
  mapRef,
}: Props) {
  const initialRegion = useMemo(() => regionFromSystem(system), [system]);

  const stations = useMemo(
    () => system.stations.filter((s) => stationVisibleInEra(s, era)),
    [system, era],
  );

  return (
    <MapView
      ref={mapRef}
      style={StyleSheet.absoluteFill}
      provider={PROVIDER_DEFAULT}
      initialRegion={initialRegion}
      showsUserLocation
    >
      {/* Polylines: solid for open paths, dashed for planned future segments. */}
      {era === 'current'
        ? Object.entries(system.currentPaths).map(([lineId, paths]) =>
            activeLines.has(lineId)
              ? paths.map((points, i) => (
                  <Polyline
                    key={`cur-${lineId}-${i}`}
                    coordinates={points.map(toCoord)}
                    strokeColor={LINES[lineId]?.color ?? '#888'}
                    strokeWidth={4}
                  />
                ))
              : null,
          )
        : Object.entries(system.futurePaths).map(([lineId, segments]) =>
            activeLines.has(lineId)
              ? segments.map((seg, i) => (
                  <Polyline
                    key={`fut-${lineId}-${i}`}
                    coordinates={seg.points.map(toCoord)}
                    strokeColor={LINES[lineId]?.color ?? '#888'}
                    strokeWidth={4}
                    lineDashPattern={seg.status === 'planned' ? [10, 8] : undefined}
                  />
                ))
              : null,
          )}

      {/* Station markers. */}
      {stations.map((station) => {
        const lines = stationLinesForEra(station, era);
        const isActive = lines.some((l) => activeLines.has(l));
        const primaryLine =
          lines.find((l) => activeLines.has(l)) ?? lines[0];
        const color = LINES[primaryLine]?.color ?? '#888';
        const selected = station.id === selectedStationId;
        const planned = station.status === 'planned';

        return (
          <Marker
            key={station.id}
            coordinate={toCoord([station.lat, station.lng])}
            onPress={() => onSelectStation(station.id)}
            // Only the selected marker keeps re-rendering its custom view (so the
            // resize repaints); others freeze after first paint for performance.
            tracksViewChanges={selected}
            opacity={isActive ? 1 : 0.35}
            zIndex={selected ? 10 : 1}
          >
            <View
              style={[
                styles.marker,
                {
                  width: selected ? 22 : 16,
                  height: selected ? 22 : 16,
                  borderRadius: selected ? 11 : 8,
                  backgroundColor: planned ? '#FFFFFF' : color,
                  borderColor: color,
                  borderWidth: planned ? 3 : 2,
                },
              ]}
            />
          </Marker>
        );
      })}
    </MapView>
  );
}

const styles = StyleSheet.create({
  marker: {
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },
});
