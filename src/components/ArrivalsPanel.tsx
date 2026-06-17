import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, AppState, StyleSheet, Text, View } from 'react-native';

import { fetchArrivals, type Arrival, type ArrivalsResponse } from '@/api/arrivals';
import { LINES } from '@/data';
import type { Station } from '@/data';
import { colors } from '@/theme/colors';

const POLL_MS = 30_000;

/** Find a line id by its API shortName (e.g. "1" -> "1-line") for badge coloring. */
function lineIdForShortName(shortName: string): string | undefined {
  return Object.keys(LINES).find((id) => LINES[id].shortName === shortName);
}

function minutesLabel(minutes: number): string {
  return minutes <= 0 ? 'Now' : `${minutes} min`;
}

export function ArrivalsPanel({ station }: { station: Station }) {
  const [state, setState] = useState<
    { status: 'loading' } | { status: 'loaded'; data: ArrivalsResponse }
  >({ status: 'loading' });
  const abortRef = useRef<AbortController | null>(null);

  const load = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const data = await fetchArrivals(station.id, station.lat, station.lng, controller.signal);
      if (!controller.signal.aborted) setState({ status: 'loaded', data });
    } catch {
      // AbortError — a newer request superseded this one; ignore.
    }
  }, [station.id, station.lat, station.lng]);

  useEffect(() => {
    setState({ status: 'loading' });
    load();

    let interval: ReturnType<typeof setInterval> | null = setInterval(load, POLL_MS);

    // Pause polling while backgrounded; refresh immediately on return to foreground.
    const sub = AppState.addEventListener('change', (next) => {
      if (next === 'active') {
        if (!interval) {
          load();
          interval = setInterval(load, POLL_MS);
        }
      } else if (interval) {
        clearInterval(interval);
        interval = null;
      }
    });

    return () => {
      if (interval) clearInterval(interval);
      sub.remove();
      abortRef.current?.abort();
    };
  }, [load]);

  if (state.status === 'loading') {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color={colors.accent} />
        <Text style={styles.muted}>Loading live arrivals…</Text>
      </View>
    );
  }

  const { data } = state;
  if (!data.available) {
    return (
      <View style={styles.centered}>
        <Text style={styles.unavailableTitle}>Live arrivals unavailable</Text>
        <Text style={styles.muted}>Check back in a moment.</Text>
      </View>
    );
  }

  if (data.arrivals.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.muted}>No upcoming arrivals.</Text>
      </View>
    );
  }

  return (
    <View>
      {data.arrivals.map((arrival, idx) => (
        <ArrivalRow key={`${arrival.line}-${arrival.headsign}-${idx}`} arrival={arrival} />
      ))}
    </View>
  );
}

function ArrivalRow({ arrival }: { arrival: Arrival }) {
  const lineId = lineIdForShortName(arrival.line);
  const color = lineId ? LINES[lineId].color : colors.textMuted;
  return (
    <View style={styles.row}>
      <View style={[styles.lineDot, { backgroundColor: color }]}>
        <Text style={styles.lineDotText}>{arrival.line}</Text>
      </View>
      <View style={styles.rowMain}>
        <Text style={styles.headsign} numberOfLines={1}>
          {arrival.headsign}
        </Text>
        {!arrival.realtime && <Text style={styles.scheduled}>Scheduled</Text>}
      </View>
      <Text style={styles.minutes}>{minutesLabel(arrival.minutes)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  centered: {
    alignItems: 'center',
    paddingVertical: 20,
    gap: 4,
  },
  muted: { color: colors.textMuted, fontSize: 14 },
  unavailableTitle: { color: colors.text, fontWeight: '700', fontSize: 15 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    gap: 12,
  },
  lineDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lineDotText: { color: '#FFFFFF', fontWeight: '800', fontSize: 13 },
  rowMain: { flex: 1 },
  headsign: { color: colors.text, fontSize: 15, fontWeight: '600' },
  scheduled: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  minutes: { color: colors.text, fontSize: 15, fontWeight: '700' },
});
