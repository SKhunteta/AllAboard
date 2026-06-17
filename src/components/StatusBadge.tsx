import { StyleSheet, Text, View } from 'react-native';

import { statusColor, statusLabel } from '@/theme/colors';
import type { Station } from '@/data';

/**
 * Status pill. For construction/planned stations, appends the planned opening
 * (e.g. "Under Construction · Q3 2026").
 */
export function StatusBadge({ station }: { station: Station }) {
  const base = statusLabel[station.status];
  const label =
    station.status === 'open'
      ? base
      : station.plannedOpening
        ? `${base} · ${station.plannedOpening}`
        : base;

  return (
    <View style={[styles.pill, { backgroundColor: statusColor[station.status] }]}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  text: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
});
