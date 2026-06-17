import { StyleSheet, Text, View } from 'react-native';

import { LINES } from '@/data';
import type { LineId } from '@/data';

/** Returns a readable text color (black/white) for a given background hex. */
function contrastText(hex: string): string {
  const c = hex.replace('#', '');
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? '#0B1F33' : '#FFFFFF';
}

export function LineBadge({ lineId, size = 24 }: { lineId: LineId; size?: number }) {
  const line = LINES[lineId];
  if (!line) return null;
  return (
    <View
      style={[
        styles.badge,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: line.color,
        },
      ]}
      accessibilityLabel={line.name}
    >
      <Text style={[styles.text, { color: contrastText(line.color), fontSize: size * 0.55 }]}>
        {line.shortName}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '800',
  },
});
