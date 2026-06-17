import { Pressable, StyleSheet, Text, View } from 'react-native';

import { LINES, LINES_FOR_ERA } from '@/data';
import type { Era, LineId } from '@/data';

/**
 * Colored toggle chips for the lines available in the current era. Tapping a chip
 * toggles its filter; the last active line cannot be removed (enforced upstream).
 */
export function LineFilterChips({
  era,
  activeLines,
  onToggle,
}: {
  era: Era;
  activeLines: Set<LineId>;
  onToggle: (lineId: LineId) => void;
}) {
  const lineIds = LINES_FOR_ERA[era];
  return (
    <View style={styles.row}>
      {lineIds.map((id) => {
        const line = LINES[id];
        const active = activeLines.has(id);
        return (
          <Pressable
            key={id}
            onPress={() => onToggle(id)}
            style={[
              styles.chip,
              { borderColor: line.color },
              active && { backgroundColor: line.color },
            ]}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            accessibilityLabel={`${line.name} filter`}
          >
            <Text style={[styles.label, { color: active ? '#FFFFFF' : line.color }]}>
              {line.name}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1.5,
    backgroundColor: 'rgba(255,255,255,0.92)',
  },
  label: {
    fontWeight: '700',
    fontSize: 13,
  },
});
